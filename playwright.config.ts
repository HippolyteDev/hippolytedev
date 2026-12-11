import { defineConfig } from "@playwright/test";

const host = "127.0.0.1";
const port = 4331;
const baseURL = `http://${host}:${port}`;

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL,
    browserName: "chromium",
    javaScriptEnabled: false,
  },
  webServer: {
    command: `npm run build && npm run preview -- --host ${host} --port ${port} --ignore-lock`,
    url: baseURL,
  },
});
