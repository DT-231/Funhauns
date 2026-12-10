import { expect, test } from "@playwright/test";
import { roomNames, roomPath } from "../../src/config/rooms";
test("all room links and the guides index lead to matching pages", async ({
  page,
}) => {
  for (const name of [...roomNames, "Guides"]) {
    const route =
      name === "Guides"
        ? "/guides"
        : roomPath(name as (typeof roomNames)[number]);
    expect((await page.goto(route))?.status()).toBe(200);
    await expect(
      page
        .getByRole("navigation", { name: "Breadcrumb" })
        .locator('[aria-current="page"]'),
    ).toHaveText(name);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  }
});
