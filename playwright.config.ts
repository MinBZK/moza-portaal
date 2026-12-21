import { defineConfig } from "@playwright/test";

const port = process.env.SMOKE_TEST_PORT ?? "3000";
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  reporter: "list",
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "node .next/standalone/server.js",
    url: `${baseURL}/v1`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    env: {
      API_URL_KVK_MOCK: "http://127.0.0.1:9",
      API_URL_KVK_BASISPROFIEL: "http://127.0.0.1:9",
      HOSTNAME: "0.0.0.0",
      PORT: port,
    },
  },
});
