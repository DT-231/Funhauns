import { z } from "zod";
import { createHash } from "node:crypto";
import {
  hasSupabase,
  parseGuide,
  supabase,
} from "../../../../lib/content/supabase";
import { repository } from "../../../../lib/cms/repository";

const guidePath = /^content\/guides\/([a-z0-9]+(?:-[a-z0-9]+)*)\.mdx$/;
const mediaPath = /^public\/images\/uploads\/([a-z0-9]+(?:-[a-z0-9]+)*\.jpg)$/;
const bucket = "/storage/v1/object/funhaus-images/";
const media = z.object({
  path: z.string().regex(mediaPath),
  content: z.string().min(4).max(400000),
  encoding: z.literal("base64"),
});
const file = z.object({
  path: z.string().regex(guidePath),
  raw: z.string().min(1).max(500000),
});
const command = z.discriminatedUnion("action", [
  z.object({ action: z.literal("entriesByFolder") }),
  z.object({
    action: z.literal("getEntry"),
    params: z.object({ path: z.string().regex(guidePath) }),
  }),
  z.object({
    action: z.literal("persistEntry"),
    version: z
      .string()
      .regex(/^[a-f0-9]{32}$/)
      .optional(),
    params: z.object({
      dataFiles: z.tuple([file]),
      assets: z.array(media),
      options: z.object({ newEntry: z.boolean() }),
    }),
  }),
  z.object({
    action: z.literal("deleteFiles"),
    version: z
      .string()
      .regex(/^[a-f0-9]{32}$/)
      .optional(),
    params: z.object({ paths: z.tuple([z.string().regex(guidePath)]) }),
  }),
  z.object({
    action: z.literal("persistMedia"),
    params: z.object({ asset: media }),
  }),
  z.object({
    action: z.literal("getMediaFile"),
    params: z.object({ path: z.string().regex(mediaPath) }),
  }),
  z.object({ action: z.literal("listImages") }),
]);
function error(message: string, status: number) {
  return Response.json({ error: message }, { status });
}
function entry(row: { slug: string; raw: string; version: string }) {
  return {
    file: { path: "content/guides/" + row.slug + ".mdx", id: row.version },
    data: row.raw,
  };
}
async function upload(asset: z.infer<typeof media>) {
  const bytes = Buffer.from(asset.content, "base64");
  if (
    bytes.length >= 300000 ||
    !bytes.subarray(0, 3).equals(Buffer.from([255, 216, 255])) ||
    !bytes.subarray(-2).equals(Buffer.from([255, 217]))
  )
    return error("Choose a JPG smaller than 300 KB.", 400);
  const name = mediaPath.exec(asset.path)![1];
  const result = await supabase(bucket + name, {
    method: "POST",
    headers: { "Content-Type": "image/jpeg" },
    body: bytes,
  });
  if (!result.ok) {
    // Retrying a partially completed publish can upload the same file again.
    const existing = await supabase(bucket + name);
    if (
      !existing.ok ||
      !bytes.equals(Buffer.from(await existing.arrayBuffer()))
    )
      return error(
        "Image upload failed. For a different photo, choose a unique filename.",
        409,
      );
  }
  return Response.json({
    ...asset,
    id: createHash("sha256").update(bytes).digest("hex"),
    name,
  });
}
async function editor(authorization: string) {
  const repo = repository();
  if (
    !repo ||
    !/^Bearer [^\s]+$/.test(authorization) ||
    !/^\d+$/.test(process.env.CMS_GITHUB_USER_ID ?? "")
  )
    return false;
  const options = {
    headers: { Authorization: authorization },
    cache: "no-store" as const,
    redirect: "error" as const,
  };
  const identity = await fetch("https://api.github.com/user", options);
  if (
    !identity.ok ||
    String((await identity.json()).id) !== process.env.CMS_GITHUB_USER_ID
  )
    return false;
  const permission = await fetch(
    "https://api.github.com/repos/" + repo,
    options,
  );
  return permission.ok && (await permission.json()).permissions?.push === true;
}
export async function POST(request: Request) {
  if (!hasSupabase()) return error("Database editor is disabled.", 404);
  if (request.headers.get("origin") !== process.env.CMS_SITE_URL)
    return error("Use the configured FunHaus domain.", 403);
  try {
    if (!(await editor(request.headers.get("authorization") || "")))
      return error("Sign in with the authorized editor account.", 403);
    const parsed = command.safeParse(await request.json().catch(() => null));
    if (!parsed.success)
      return error(
        "Unsupported editor request. To remove an unused image, use the Storage dashboard.",
        400,
      );
    const cmd = parsed.data;
    const table = "/rest/v1/guides";
    const headers = {
      "Content-Type": "application/json",
      Prefer: "return=representation",
    };
    switch (cmd.action) {
      case "persistMedia":
        return await upload(cmd.params.asset);
      case "getMediaFile": {
        const name = mediaPath.exec(cmd.params.path)![1];
        const image = await supabase(bucket + name);
        if (!image.ok) return error("Image unavailable.", 404);
        return Response.json({
          id: name,
          name,
          path: cmd.params.path,
          content: Buffer.from(await image.arrayBuffer()).toString("base64"),
          encoding: "base64",
        });
      }
      case "listImages": {
        const images = [];
        for (let offset = 0; ; offset += 100) {
          const result = await supabase(
            "/storage/v1/object/list/funhaus-images",
            {
              method: "POST",
              headers,
              body: JSON.stringify({
                prefix: "",
                offset,
                limit: 100,
                sortBy: { column: "name", order: "asc" },
              }),
            },
          );
          if (!result.ok) throw new Error("list");
          const rows = await result.json();
          for (const row of rows) {
            const path = "public/images/uploads/" + row.name;
            if (mediaPath.test(path))
              images.push({
                id: row.id,
                name: row.name,
                path,
                size: row.metadata?.size,
                displayURL: path.slice(6),
                url: path.slice(6),
              });
          }
          if (rows.length < 100) break;
        }
        return Response.json(images);
      }
      case "entriesByFolder":
      case "getEntry": {
        const query =
          cmd.action === "getEntry"
            ? "&slug=eq." + guidePath.exec(cmd.params.path)![1]
            : "";
        const res = await supabase(
          table + "?select=slug,raw,version&order=slug" + query,
        );
        if (!res.ok) throw new Error("read");
        const rows = await res.json();
        if (cmd.action === "entriesByFolder")
          return Response.json(rows.map(entry));
        return rows.length
          ? Response.json(entry(rows[0]))
          : error("Guide not found.", 404);
      }
      case "deleteFiles":
      case "persistEntry": {
        const saving = cmd.action === "persistEntry";
        const path = saving
          ? cmd.params.dataFiles[0].path
          : cmd.params.paths[0];
        const slug = guidePath.exec(path)![1];
        const creating = saving && cmd.params.options.newEntry;
        if (!creating && !cmd.version)
          return error("Reopen the guide to load the latest version.", 409);
        let body;
        if (saving) {
          const raw = cmd.params.dataFiles[0].raw;
          let guide;
          try {
            guide = parseGuide(raw);
            if (guide.slug !== slug || guide.readTime > 30)
              throw new Error("fields");
          } catch {
            return error(
              "Check the article fields, slug, JPG path and Markdown body.",
              400,
            );
          }
          for (const asset of cmd.params.assets) {
            const res = await upload(asset);
            if (!res.ok) return res;
          }
          const imageURL = guide.heroImage.startsWith("/images/uploads/")
            ? new URL(
                "/storage/v1/object/public/funhaus-images/" +
                  guide.heroImage.slice("/images/uploads/".length),
                process.env.SUPABASE_URL,
              )
            : new URL(guide.heroImage, process.env.CMS_SITE_URL);
          const image = await fetch(imageURL, {
            method: "HEAD",
            redirect: "error",
            cache: "no-store",
          });
          if (!image.ok)
            return error("Upload the hero image before publishing.", 400);
          body = JSON.stringify({ slug, raw });
        }
        const res = await supabase(
          table +
            (creating ? "" : "?slug=eq." + slug + "&version=eq." + cmd.version),
          {
            method: creating ? "POST" : saving ? "PATCH" : "DELETE",
            headers,
            body,
          },
        );
        if (res.status === 409) return error("This slug already exists.", 409);
        if (!res.ok) throw new Error("write");
        const rows = await res.json();
        if (!rows.length)
          return error("The guide changed. Reopen it before saving.", 409);
        return Response.json(saving ? entry(rows[0]) : {});
      }
    }
  } catch {
    return error("Content service unavailable. Please retry.", 502);
  }
}
