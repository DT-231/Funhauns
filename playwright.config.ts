import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3191";
export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  use: { baseURL },
  webServer: {
    command: "node_modules/.bin/next start --hostname 127.0.0.1 --port 3191",
    url: baseURL,
  },
});
