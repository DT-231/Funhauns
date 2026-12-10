import { readFileSync } from "node:fs";
import { expect, test } from "vitest";
const css = readFileSync("src/styles/tokens.css", "utf8");
function luminance(token: string) {
  const hex = css.match(
    new RegExp("--color-" + token + ":\\s*#([0-9a-f]{6})", "i"),
  )![1];
  const channels = hex.match(/../g)!.map((value) => {
    const v = parseInt(value, 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}
test("room headers have readable text", () => {
  for (const [bg, fg] of [
    ["accent", "on-primary"],
    ["secondary-container", "primary"],
    ["tertiary-container", "primary"],
    ["dark-section", "on-primary"],
    ["editorial-deep", "on-primary"],
  ]) {
    const [light, dark] = [luminance(bg), luminance(fg)].sort((a, b) => b - a);
    expect((light + 0.05) / (dark + 0.05)).toBeGreaterThanOrEqual(4.5);
  }
});
