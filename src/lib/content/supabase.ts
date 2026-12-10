import "server-only";
import matter from "gray-matter";
import { schema } from "./schema";

export function hasSupabase() {
  if (
    Boolean(process.env.SUPABASE_URL) !==
    Boolean(process.env.SUPABASE_SECRET_KEY)
  )
    throw new Error("Configure both Supabase server environment variables.");
  return Boolean(process.env.SUPABASE_URL);
}

export function parseGuide(raw: string) {
  if (!/^---\r?\n/.test(raw)) throw new Error("Expected YAML frontmatter.");
  const { data, content } = matter(raw);
  const guide = schema.parse(data);
  if (!content.trim()) throw new Error("The article body is empty.");
  return { ...guide, body: content.trim() };
}

export async function supabase(path: string, init: RequestInit = {}) {
  const key = process.env.SUPABASE_SECRET_KEY!;
  return fetch(new URL(path, process.env.SUPABASE_URL), {
    ...init,
    redirect: "error",
    cache: "no-store",
    headers: { apikey: key, ...init.headers },
  });
}

export async function storedEntries(): Promise<
  { slug: string; raw: string }[]
> {
  const response = await supabase("/rest/v1/guides?select=slug,raw&order=slug");
  if (!response.ok) throw new Error("Could not read the FunHaus guides table.");
  return response.json();
}
