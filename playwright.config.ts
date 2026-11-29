import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests",
  timeout: 90000, workers: 1,
  use: { baseURL: "http://127.0.0.1:1420", channel: "msedge" },
  webServer: {
    command: "npm run preview",
    url: "http://127.0.0.1:1420",
    reuseExistingServer: false,
  },
});

