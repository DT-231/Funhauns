// @vitest-environment jsdom
import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";
import Home from "../../src/app/page";
import { websiteGuides, type Guide } from "../../src/lib/content/guides";
vi.mock("../../src/lib/content/guides", () => ({
  websiteGuides: vi.fn(async () => []),
}));
afterEach(cleanup);
test("home offers five room routes before the first guide is published", async () => {
  render(await Home());
  expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(
    "Bold Rooms, Big Pattern, Zero Boring Walls.",
  );
  expect(
    within(screen.getByRole("region", { name: "Browse by room" })).getAllByRole(
      "link",
    ),
  ).toHaveLength(5);
  expect(screen.queryByText(/0 guides/)).toBeNull();
  expect(screen.queryByText("Fresh From the Blog")).toBeNull();
  expect(screen.queryByText(/Start with striped ceilings/)).toBeNull();
});

test("latest selects six guides and features the most recent one", async () => {
  const guides: Guide[] = Array.from({ length: 7 }, (_, i) => ({
    slug: "sample-" + i,
    room: i === 1 ? "Striped Ceilings" : "Bedroom",
    title: "Fixture " + i,
    body: "Example",
    published: true,
    affiliate: false,
    keywords: ["fixture"],
    readTime: 1,
    date: "2020-01-01",
    heroImage: "/images/test.jpg",
    heroAlt: "Fixture photo",
    excerpt: "Fixture excerpt",
  }));
  vi.mocked(websiteGuides).mockResolvedValueOnce(guides);
  const { container } = render(await Home());
  expect(
    screen.getByText(/Start with striped ceilings/).getAttribute("href"),
  ).toBe("/guides/sample-1");
  expect(screen.getByText("Fresh From the Blog")).toBeTruthy();
  expect(
    Array.from(container.querySelectorAll(".guide-card")).map((a) =>
      a.getAttribute("href"),
    ),
  ).toEqual(guides.slice(0, 6).map((g) => "/guides/" + g.slug));
  expect(
    screen.getByRole("link", { name: "Read More" }).getAttribute("href"),
  ).toBe("/guides/sample-0");
});
