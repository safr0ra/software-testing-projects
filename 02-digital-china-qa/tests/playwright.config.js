import { defineConfig, devices } from "@playwright/test";

const desktop = { viewport: { width: 1440, height: 900 }, timezoneId: "Europe/Tallinn", locale: "en-GB" };

export default defineConfig({
  testDir: ".",
  timeout: 90_000,
  expect: { timeout: 20_000 },
  fullyParallel: false,
  workers: 1,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: "https://arina.vt25.ee",
    navigationTimeout: 60_000,
    actionTimeout: 15_000,
    trace: "off",
    screenshot: "off",
    video: "off",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"], ...desktop } },
    { name: "firefox", use: { ...devices["Desktop Firefox"], ...desktop } },
    { name: "webkit", use: { ...devices["Desktop Safari"], ...desktop } },
  ],
});
