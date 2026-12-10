import { expect, test } from "@playwright/test";

for (const width of [390, 1280]) {
  test(`home fits a ${width}px viewport`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
    await testInfo.attach("home", {
      body: await page.screenshot({ fullPage: true }),
      contentType: "image/png",
    });
  });
}

test("hero photo precedes the headline on mobile and sits on its right on desktop", async ({
  page,
}) => {
  for (const width of [390, 1280]) {
    await page.setViewportSize({ width, height: 850 });
    await page.goto("/");
    const image = page.locator(".hero-image");
    await image.evaluate((el: HTMLImageElement) => el.decode());
    const photo = await image.boundingBox(),
      heading = await page.getByRole("heading", { level: 1 }).boundingBox();
    expect(photo).toBeTruthy();
    expect(heading).toBeTruthy();
    if (width === 390) {
      const source = await image.evaluate(
        (el: HTMLImageElement) => el.currentSrc,
      );
      const preload = page.locator(
        'link[rel="preload"][as="image"][type="image/avif"]',
      );
      expect(new URL(source).pathname).toBe(await preload.getAttribute("href"));
      expect(photo!.y + photo!.height).toBeLessThanOrEqual(heading!.y);
    } else {
      expect(photo!.x).toBeGreaterThanOrEqual(heading!.x + heading!.width);
    }
  }
});

test("homepage gallery photos load when the reader approaches the gallery", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 750 });
  await page.goto("/");
  const card = page.locator(".guide-card").first();
  test.skip(!(await card.count()), "No published guides");
  await expect(card.locator("img")).toHaveCount(0);
  await card.scrollIntoViewIfNeeded();
  await expect(card.locator("img")).toBeVisible();
  await card
    .locator("img")
    .evaluate((image: HTMLImageElement) => image.decode());
});
