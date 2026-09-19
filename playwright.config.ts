import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests/browser",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 3,
  reporter: "list",
  use: { baseURL: "http://127.0.0.1:14310", trace: "retain-on-failure" },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 1000 } },
    },
    { name: "mobile", use: { ...devices["iPhone 13"], defaultBrowserType: "chromium" } },
  ],
  webServer: {
    command:
      "pnpm exec vite preview --config playground/vite.config.ts --host 127.0.0.1 --port 14310 --strictPort",
    url: "http://127.0.0.1:14310",
    reuseExistingServer: false,
  },
});
