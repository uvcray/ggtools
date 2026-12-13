import { expect, test } from "@playwright/test";

test("localized home pages render with the correct document language", async ({ page }) => {
  for (const locale of ["tr", "en", "ru"]) {
    await page.goto("/" + locale + "/");
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
    await expect(page.locator("h1").first()).toBeVisible();
  }
});

test("primary tool categories are reachable", async ({ page }) => {
  for (const href of ["/tr/pdf", "/tr/tools/text", "/tr/calculators", "/tr/images", "/tr/developer"]) {
    await page.goto(href);
    await expect(page.locator("h1").first()).toBeVisible();
  }
});

test("tool detail pages expose localized metadata and structured data", async ({ page }) => {
  await page.goto("/tr/developer/qr-code-generator");
  await expect(page.locator("h1")).toContainText("QR Kod Oluşturucu");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /QR kod/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /raykit\.online\/tr\/developer\/qr-code-generator/);
  const structuredData = await page.locator('script[type="application/ld+json"]').evaluate((element) => element.textContent || "");
  expect(structuredData).toContain("SoftwareApplication");
});

test("QR generation returns an image without leaving the browser", async ({ page }) => {
  await page.goto("/tr/developer/qr-code-generator");
  await page.locator("textarea").fill("https://raykit.online");
  await page.locator("button.primary-button").click();
  const preview = page.locator("img.qr-preview");
  await expect(preview).toBeVisible();
  await expect(preview).toHaveAttribute("src", /^data:image\/(svg\+xml|png)/);
});

test("calculator output reacts to input changes", async ({ page }) => {
  await page.goto("/tr/calculators/percentage-calculator");
  const fields = page.locator('.calc-fields input[type="number"]');
  await fields.nth(0).fill("25");
  await fields.nth(1).fill("200");
  await expect(page.locator(".calc-output")).toContainText("50");
});

test("mobile homepage has no horizontal document overflow", async ({ page }) => {
  await page.goto("/tr/");
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    content: document.documentElement.scrollWidth
  }));
  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
});

test("QR generation falls back to the main thread when Web Workers are unavailable", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "Worker", { configurable: true, value: undefined });
  });
  await page.goto("/tr/developer/qr-code-generator");
  await page.locator("textarea").fill("fallback-check");
  await page.locator("button.primary-button").click();
  await expect(page.locator("img.qr-preview")).toBeVisible();
});
