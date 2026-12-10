import { expect, test } from "@playwright/test";
test("static pages and the missing page offer working navigation", async ({
  page,
}) => {
  for (const path of ["/about", "/contact", "/privacy", "/disclosure"]) {
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  }
  expect((await page.goto("/missing-room"))?.status()).toBe(404);
  await page.getByRole("link", { name: "Back to Home" }).click();
  await expect(page).toHaveURL(/\/$/);
});
