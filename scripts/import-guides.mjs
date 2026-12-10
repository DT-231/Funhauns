// Run from a checkout containing the published MDX files. Existing rows are preserved.
import { readdir, readFile } from "node:fs/promises";
import { schema } from "../src/lib/content/schema.ts";
import { access } from "node:fs/promises";
import matter from "gray-matter";
const { SUPABASE_URL, SUPABASE_SECRET_KEY } = process.env;
if (!SUPABASE_URL || !SUPABASE_SECRET_KEY)
  throw Error("Set Supabase server environment variables.");
const rows = [];
for (const name of await readdir("content/guides")) {
  if (!name.endsWith(".mdx")) continue;
  const raw = await readFile("content/guides/" + name, "utf8");
  if (!/^---\r?\n/.test(raw)) throw Error("Expected YAML in " + name);
  const { data, content } = matter(raw);
  const { slug, heroImage } = schema.parse(data);
  await access("public" + heroImage);
  if (!content.trim()) throw Error("Empty guide body in " + name);
  if (rows.some((r) => r.slug === slug))
    throw Error("Invalid or duplicate slug in " + name);
  rows.push({ slug, raw });
}
if (!rows.length)
  throw Error(
    "No guides found. Use the latest production branch before switching.",
  );
const response = await fetch(
  new URL("/rest/v1/guides?on_conflict=slug", SUPABASE_URL),
  {
    method: "POST",
    redirect: "error",
    headers: {
      apikey: SUPABASE_SECRET_KEY,
      "Content-Type": "application/json",
      Prefer: "resolution=ignore-duplicates",
    },
    body: JSON.stringify(rows),
  },
);
if (!response.ok) throw Error("Import failed with status " + response.status);
console.log("Imported or preserved " + rows.length + " guide(s).");
