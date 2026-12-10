import "server-only";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { cache } from "react";
import { connection } from "next/server";
import { hasSupabase, storedEntries, parseGuide } from "./supabase";
import matter from "gray-matter";
import { schema, type Guide } from "./schema";
export type { Guide } from "./schema";
export function publishedGuides(root = process.cwd()): Guide[] {
  const folder = join(root, "content/guides");
  const seen = new Set<string>();
  const guides: Guide[] = [];
  const today = new Date().toISOString().slice(0, 10);
  for (const file of readdirSync(folder).filter((name) =>
    name.endsWith(".mdx"),
  )) {
    const { data, content } = matter(readFileSync(join(folder, file), "utf8"));
    const meta = schema.safeParse(data);
    if (!meta.success) throw new Error(file + ": " + meta.error.message);
    const guide = meta.data;
    if (seen.has(guide.slug))
      throw new Error("Duplicate guide slug: " + guide.slug);
    seen.add(guide.slug);
    if (!guide.published || guide.affiliate || guide.date > today) continue;
    if (
      !statSync(join(root, "public", guide.heroImage), {
        throwIfNoEntry: false,
      })?.isFile() ||
      !content.trim()
    )
      throw new Error(file + " needs a local hero image and article body");
    guides.push({ ...guide, body: content.trim() });
  }
  return guides.sort(
    (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
  );
}

export const websiteGuides = cache(async (): Promise<Guide[]> => {
  if (!hasSupabase()) return publishedGuides();
  await connection();
  const today = new Date().toISOString().slice(0, 10);
  return (await storedEntries())
    .map(({ raw }) => parseGuide(raw))
    .filter((g) => g.published && !g.affiliate && g.date <= today)
    .sort(
      (a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug),
    );
});
