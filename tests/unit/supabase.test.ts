import { expect, test, vi } from "vitest";
import { parseGuide } from "../../src/lib/content/supabase";
vi.mock("server-only", () => ({}));
test("rejects non-YAML frontmatter before parsing a stored article", () => {
  expect(() => parseGuide("---js\n{}\n---\nBody")).toThrow(/frontmatter/i);
});

import { afterEach, beforeEach } from "vitest";
import { POST } from "../../src/app/api/cms/data/route";
const fixture =
  "---\ntitle: Test\nslug: guide\nroom: Bedroom\ndate: '2020-01-01'\nreadTime: 2\nheroImage: /images/living-room-hero.jpg\nheroAlt: Room\nexcerpt: Decor\nkeywords: [decor]\naffiliate: false\n---\nBody";
function post(action: string, params: unknown, version?: string) {
  return POST(
    new Request("https://site.example/api/cms/data", {
      method: "POST",
      headers: {
        Origin: "https://site.example",
        Authorization: "Bearer fixture",
      },
      body: JSON.stringify({ action, params, version }),
    }),
  );
}
beforeEach(() => {
  for (const [k, v] of Object.entries({
    CMS_SITE_URL: "https://site.example",
    CMS_GITHUB_REPO: "fixture/site",
    CMS_GITHUB_USER_ID: "42",
    SUPABASE_URL: "https://db.example",
    SUPABASE_SECRET_KEY: "fixture-key",
  }))
    vi.stubEnv(k, v);
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
function authorized() {
  const fetch = vi
    .fn()
    .mockResolvedValueOnce(Response.json({ id: 42 }))
    .mockResolvedValueOnce(Response.json({ permissions: { push: true } }));
  vi.stubGlobal("fetch", fetch);
  return fetch;
}
test("only the configured editor can reach the database", async () => {
  const fetch = vi.fn().mockResolvedValue(Response.json({ id: 43 }));
  vi.stubGlobal("fetch", fetch);
  expect((await post("entriesByFolder", {})).status).toBe(403);
  expect(fetch).toHaveBeenCalledTimes(1);
});
const dataFiles = [{ path: "content/guides/guide.mdx", raw: fixture }];
test("publishes to Postgres and returns the revision to Decap", async () => {
  const fetch = authorized()
    .mockResolvedValueOnce(new Response(null))
    .mockResolvedValueOnce(
      Response.json([{ slug: "guide", raw: fixture, version: "hash" }]),
    );
  const response = await post("persistEntry", {
    dataFiles,
    assets: [],
    options: { newEntry: true },
  });
  expect((await response.json()).file.id).toBe("hash");
  expect(fetch.mock.calls[3][0].href).toBe("https://db.example/rest/v1/guides");
  expect(fetch.mock.calls[3][1].method).toBe("POST");
});
test("rejects concurrent edits and deletes using the loaded revision", async () => {
  for (const action of ["persistEntry", "deleteFiles"]) {
    const fetch = authorized();
    if (action === "persistEntry")
      fetch.mockResolvedValueOnce(new Response(null));
    fetch.mockResolvedValueOnce(Response.json([]));
    const version = "a".repeat(32);
    const result = await post(
      action,
      {
        paths: [dataFiles[0].path],
        dataFiles,
        assets: [],
        options: { newEntry: false },
      },
      version,
    );
    expect(result.status).toBe(409);
    expect(fetch.mock.calls.at(-1)![0].searchParams.get("version")).toBe(
      "eq." + version,
    );
  }
});
test("rejects a non-JPEG upload before accessing Storage", async () => {
  const fetch = authorized();
  expect(
    (
      await post("persistMedia", {
        asset: {
          path: "public/images/uploads/sofa.jpg",
          encoding: "base64",
          content: "bm90LWpwZWc=",
        },
      })
    ).status,
  ).toBe(400);
  expect(fetch).toHaveBeenCalledTimes(2);
});
