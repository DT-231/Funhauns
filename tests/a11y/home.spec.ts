import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("home has no serious accessibility violations", async ({ page }) => {
  await page.goto("/");
  const result = await new AxeBuilder({ page }).analyze();
  expect(
    result.violations.filter(
      ({ impact }) => impact === "serious" || impact === "critical",
    ),
  ).toEqual([]);
});
