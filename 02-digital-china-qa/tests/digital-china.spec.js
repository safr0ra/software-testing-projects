/**
 * Non-destructive checks against the live Digital China site.
 * Does not submit a valid contact message and does not change WordPress.
 *
 * Cases marked test.fail() document confirmed defects. They are expected to
 * fail until the site is fixed. A passing result means the defect is gone
 * and the marker should be removed.
 */
import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  const original = page.goto.bind(page);
  page.goto = (url, options = {}) => original(url, { waitUntil: "domcontentloaded", timeout: 60_000, ...options });
});

const CHAPTERS = [
  "/language/",
  "/mythology/",
  "/history/",
  "/culture/",
  "/clothing/",
  "/beliefs/",
  "/landmarks/",
  "/nature/",
  "/modern/",
];

test.describe("smoke", () => {
  test("homepage exposes one heading and nine chapter links", async ({ page }) => {
    const response = await page.goto("/");
    expect(response.status()).toBe(200);
    await expect(page).toHaveTitle(/Digital China/i);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("main")).toBeVisible();
    const hrefs = await page.locator(".main-nav a").evaluateAll((links) => links.map((link) => new URL(link.href).pathname));
    expect(hrefs).toEqual(CHAPTERS);
  });

  test("character of the day renders hanzi, pinyin and meaning", async ({ page }) => {
    await page.goto("/language/");
    const hanzi = page.locator("[data-character-hanzi]");
    await expect(hanzi).not.toHaveText("", { timeout: 15000 });
    await expect(page.locator("[data-character-pinyin]")).not.toHaveText("");
    await expect(page.locator("[data-character-meaning]")).not.toHaveText("");
    await expect(page.locator("[data-character-kicker]")).toHaveText("Today");
  });

  test("Shanghai weather renders an integer temperature", async ({ page }) => {
    await page.goto("/modern/");
    await expect(page.locator("[data-weather-name]")).toHaveText("Shanghai", { timeout: 20000 });
    await expect(page.locator("[data-weather-temp]")).toHaveText(/^-?\d+$/);
    await expect(page.locator("[data-weather-body]")).toBeVisible();
  });

  test("load more appends culture notes", async ({ page }) => {
    await page.goto("/culture/");
    const list = page.locator("[data-ajax-facts-list] article");
    const before = await list.count();
    expect(before).toBeGreaterThan(0);
    await page.locator("[data-ajax-facts-button]").click();
    await expect.poll(async () => list.count(), { timeout: 15000 }).toBeGreaterThan(before);
  });

  test("mythology dialog opens and Escape closes it", async ({ page }) => {
    await page.goto("/mythology/");
    await page.locator("[data-dialog-open]").first().click();
    await expect(page.locator("#info-dialog")).toHaveAttribute("open", "");
    await page.keyboard.press("Escape");
    await expect(page.locator("#info-dialog")).not.toHaveAttribute("open", "");
  });

  test("390px menu button opens the navigation overlay", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    const toggle = page.locator(".menu-toggle");
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(page.locator(".main-nav")).toBeVisible();
  });

  test("homepage does not scroll horizontally at 320 and 1440", async ({ page }) => {
    for (const width of [320, 1440]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/");
      const delta = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(delta, `width ${width}`).toBeLessThanOrEqual(1);
    }
  });
});

test.describe("chromium checks", () => {
  test.beforeEach(({ browserName }) => {
    test.skip(browserName !== "chromium", "Kept on Chromium so the suite does not triple live traffic.");
  });

  test("empty contact form asks for a name", async ({ page }) => {
    await page.goto("/contact/");
    await page.locator("[data-contact-submit]").click();
    const status = page.locator("[data-contact-status]");
    await expect(status).toBeVisible();
    await expect(status).toContainText(/name/i);
    await expect(status).toHaveClass(/is-error/);
  });

  test("weather without coordinates is rejected", async ({ request }) => {
    const response = await request.get("/wp-json/digital-china/v1/weather");
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.code).toBe("rest_missing_callback_param");
    expect(body.data.params).toEqual(expect.arrayContaining(["latitude", "longitude"]));
  });

  test("unknown weather coordinates are rejected", async ({ request }) => {
    const response = await request.get("/wp-json/digital-china/v1/weather?latitude=999&longitude=10");
    expect(response.status()).toBe(400);
    const body = await response.json();
    expect(body.code).toBe("digital_china_weather_city");
  });
});

test.describe("confirmed defects", () => {
  test.beforeEach(({ browserName }) => {
    test.skip(browserName !== "chromium", "Defect checks run once.");
  });

  test("WordPress sitemap index is XML", async ({ page }) => {
    test.fail(true, "DC-001: /wp-sitemap.xml returns an HTML 404 that contains the Hello World post.");
    const response = await page.goto("/wp-sitemap.xml");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"] || "").toContain("xml");
  });

  test("the final Load more control is removed", async ({ page }) => {
    test.fail(true, "DC-003: the button stays visible, disabled, and labelled LOADING after the archive ends.");
    await page.goto("/culture/");
    const button = page.locator("[data-ajax-facts-button]");
    for (let attempt = 0; attempt < 4; attempt += 1) {
      if (!(await button.isVisible())) break;
      const pending = page.waitForResponse((response) => response.url().includes("admin-ajax.php"));
      await button.click();
      await pending;
    }
    await expect(button).toBeHidden();
  });

  test("a negative facts page is rejected", async ({ request }) => {
    test.fail(true, "DC-007: page=-1 returns the first page instead of the invalid-page error.");
    const html = await (await request.get("/culture/")).text();
    const nonce = html.match(/"ajaxNonce":"([a-f0-9]+)"/);
    expect(nonce).toBeTruthy();
    const response = await request.post("/wp-admin/admin-ajax.php", {
      form: {
        action: "digital_china_load_facts",
        nonce: nonce[1],
        page: "-1",
      },
    });
    const body = await response.json();
    expect(body.success).toBe(false);
  });
});
