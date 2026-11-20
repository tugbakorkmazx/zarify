import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/showcase-e2e", workers: 1, timeout: 60000,
  outputDir: "../artifacts/showcase-playwright",
  use: { baseURL: "http://127.0.0.1:45432", channel: "msedge", headless: true },
  webServer: {
    command: "node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 45432",
    cwd: process.env.SHOWCASE_TEST_ROOT ?? ".",
    url: "http://127.0.0.1:45432", reuseExistingServer: false, timeout: 60000,
    env: { ZARIFY_MODE: "app", NEXT_TELEMETRY_DISABLED: "1" },
  },
});
