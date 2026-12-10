import { expect, test } from "@playwright/test";

test("the same-origin admin is unlisted and serves the pinned CMS bundle", async ({
  page,
  request,
}) => {
  await page.goto("/");
  await expect(
    page.locator('header a[href^="/admin"], footer a[href^="/admin"]'),
  ).toHaveCount(0);
  const response = await page.goto("/admin");
  expect(response?.status()).toBe(200);
  expect(response?.headers()["x-robots-tag"]).toContain("noindex");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  const config = await request.get("/admin/config.yml");
  expect(await config.text()).toContain("folder: content/guides");
  expect((await request.head("/admin/vendor/decap-cms.js")).status()).toBe(200);
});
