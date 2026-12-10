// @vitest-environment jsdom
import { expect, test, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { ArticleBody } from "../../src/features/articles/ArticleBody";
vi.mock("server-only", () => ({}));
test("article TOC links target real unique headings, including repeated titles", async () => {
  render(
    await ArticleBody({
      source: "Intro.\n\n## First *idea*\n\nBody.\n\n## First idea\n\nAgain.",
      tips: ["Fixture tip"],
      faq: [{ question: "Fixture question?", answer: "Fixture answer." }],
    }),
  );
  const links = screen.getAllByRole("link");
  expect(links.length).toBeGreaterThanOrEqual(4);
  for (const link of links)
    expect(
      document.getElementById(link.getAttribute("href")!.slice(1)),
    ).toBeTruthy();
  expect(
    new Set(screen.getAllByRole("heading", { level: 2 }).map((h) => h.id)).size,
  ).toBe(4);
  expect(
    screen
      .getByText("Fixture question?")
      .closest("details")
      ?.getAttribute("name"),
  ).toBe("guide-faq");
});
