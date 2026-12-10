import { expect, test } from "@playwright/test";

test("home responds with a visible main heading", async ({ page }) => {
  expect((await page.goto("/"))?.status()).toBe(200);
  await expect(
    page.getByRole("main").getByRole("heading", { level: 1 }),
  ).toBeVisible();
});

test("unpublished guides return 404", async ({ page }) => {
  for (const slug of ["unpublished-fixture", "best-red-striped-curtains"]) {
    expect((await page.goto("/guides/" + slug))?.status()).toBe(404);
  }
});
