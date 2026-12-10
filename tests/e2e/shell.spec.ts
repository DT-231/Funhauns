import { expect, test } from "@playwright/test";

test("mobile drawer supports keyboard dismissal and newsletter navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const trigger = page.getByRole("button", { name: "Open menu" });
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(trigger).toBeFocused();
  await trigger.click();
  await page
    .getByRole("dialog")
    .getByRole("link", { name: "Subscribe" })
    .click();
  await expect(page).toHaveURL(/#newsletter$/);
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByRole("button", { name: "Dismiss announcement" }).click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Dismiss announcement" }),
  ).toHaveCount(0);
});
