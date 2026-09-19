import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "tests/consumers",
  workers: 2,
  reporter: "list",
  use: { trace: "retain-on-failure" },
  webServer: [
    {
      command:
        "pnpm -C .artifacts/consumers/vite exec vite preview --host 127.0.0.1 --port 14311 --strictPort",
      url: "http://127.0.0.1:14311",
      reuseExistingServer: false,
    },
    {
      command:
        "pnpm -C .artifacts/consumers/next exec next start --hostname 127.0.0.1 --port 14312",
      url: "http://127.0.0.1:14312",
      reuseExistingServer: false,
    },
  ],
});
