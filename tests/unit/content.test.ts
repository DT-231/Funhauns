import {
  readFileSync,
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { beforeEach, afterEach, expect, test, vi } from "vitest";
import { publishedGuides } from "../../src/lib/content/guides";
vi.mock("server-only", () => ({}));
let root: string;
beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "funhaus-content-"));
  mkdirSync(join(root, "public/images"), { recursive: true });
  mkdirSync(join(root, "content/guides"), { recursive: true });
  writeFileSync(join(root, "public/images/test.jpg"), "fixture");
});
afterEach(() => rmSync(root, { recursive: true, force: true }));
function fixture(file: string, overrides: Record<string, unknown> = {}) {
  const data = {
    title: "Fixture",
    slug: file,
    room: "Bedroom",
    date: "2020-01-01",
    readTime: 3,
    excerpt: "Test excerpt",
    heroImage: "/images/test.jpg",
    heroAlt: "Test room",
    keywords: ["decor"],
    affiliate: false,
    published: true,
    ...overrides,
  };
  writeFileSync(
    join(root, "content/guides", file + ".mdx"),
    "---\n" +
      Object.entries(data)
        .map(([k, v]) => k + ": " + JSON.stringify(v))
        .join("\n") +
      "\n---\nFixture body",
  );
}
test("lists only published editorial guides, newest first", () => {
  fixture("old");
  fixture("new", { date: "2021-02-10" });
  fixture("future", { date: "2099-01-01" });
  fixture("affiliate", { affiliate: true });
  fixture("draft", { published: false });
  expect(publishedGuides(root).map((g) => g.slug)).toEqual(["new", "old"]);
});
test.each([
  { room: "Other" },
  { heroAlt: "" },
  { date: "2021-02-30" },
  { readTime: 0 },
  { heroImage: "/images/missing.jpg" },
])("rejects invalid data %o", (fields) => {
  fixture("bad", fields);
  expect(() => publishedGuides(root)).toThrow();
});
test("duplicate slugs stop the build", () => {
  fixture("one");
  fixture("two", { slug: "one" });
  expect(() => publishedGuides(root)).toThrow(/duplicate/i);
});

test("direct-publish Decap frontmatter appears, updates and disappears with its file", () => {
  fixture("editorial");
  const path = join(root, "content/guides/editorial.mdx");
  // YAML date-only scalars can be emitted without quotes by the CMS.
  const source = readFileSync(path, "utf8")
    .replace("published: true\n", "")
    .replace('"2020-01-01"', "2020-01-01");
  writeFileSync(path, source);
  expect(publishedGuides(root)[0]?.title).toBe("Fixture");
  writeFileSync(path, source.replace('Fixture"', 'Revised"'));
  expect(publishedGuides(root)[0]?.title).toBe("Revised");
  rmSync(path);
  expect(publishedGuides(root)).toEqual([]);
});
