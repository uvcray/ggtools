import { expect, test } from "@playwright/test";
import { PDFDocument } from "pdf-lib";
import JSZip from "jszip";

test("localized home pages render with the correct document language", async ({ page }) => {
  for (const locale of ["tr", "en"]) {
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

test("production security headers are served and the page has no CSP violations", async ({ page }) => {
  await page.addInitScript(() => {
    (window as Window & { __cspViolations?: string[] }).__cspViolations = [];
    window.addEventListener("securitypolicyviolation", (event) => {
      (window as Window & { __cspViolations?: string[] }).__cspViolations?.push(
        event.violatedDirective + ": " + event.blockedURI
      );
    });
  });
  const response = await page.goto("/tr/");
  expect(response).not.toBeNull();
  const headers = response!.headers();
  expect(headers["content-security-policy"]).toContain("default-src 'self'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  await page.waitForLoadState("networkidle");
  const violations = await page.evaluate(() => (window as Window & { __cspViolations?: string[] }).__cspViolations ?? []);
  expect(violations, violations.join("\n")).toEqual([]);
});

test("PDF text extractor previews selectable text and downloads TXT", async ({ page }) => {
  const source = await PDFDocument.create();
  source.addPage([300, 300]).drawText("Hello Raykit PDF extraction");
  const pdf = Buffer.from(await source.save());
  await page.goto("/tr/pdf/pdf-text-extractor");
  await page.locator('input[type="file"]').setInputFiles({ name: "sample.pdf", mimeType: "application/pdf", buffer: pdf });
  await page.getByRole("button", { name: "Metni çıkar" }).click();
  await expect(page.locator(".result-text")).toContainText("Hello Raykit PDF extraction");
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "TXT indir" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("sample.txt");
});

test("PDF merger combines two generated PDFs into a two-page download", async ({ page }) => {
  const makePdf = async (label: string) => {
    const pdf = await PDFDocument.create();
    pdf.addPage([300, 300]).drawText(label);
    return Buffer.from(await pdf.save());
  };
  await page.goto("/tr/pdf/pdf-merger");
  await page.locator('input[type="file"]').setInputFiles([
    { name: "first.pdf", mimeType: "application/pdf", buffer: await makePdf("First page") },
    { name: "second.pdf", mimeType: "application/pdf", buffer: await makePdf("Second page") }
  ]);
  await page.getByRole("button", { name: "Dosyaları işle" }).click();
  await expect(page.getByText("Sonucun hazır")).toBeVisible({ timeout: 30_000 });
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Sonucu indir" }).click();
  const download = await downloadPromise;
  const stream = await download.createReadStream();
  expect(stream).not.toBeNull();
  const chunks: Buffer[] = [];
  for await (const chunk of stream!) chunks.push(Buffer.from(chunk));
  const merged = await PDFDocument.load(Buffer.concat(chunks));
  expect(merged.getPageCount()).toBe(2);
});

test("CSV to JSON converts data and downloads valid JSON", async ({ page }) => {
  await page.goto("/tr/developer/csv-json-converter");
  await page.getByRole("textbox", { name: "Girdi" }).fill("name,city\nAda,Istanbul");
  await page.getByRole("button", { name: "Dönüştür" }).click();
  await expect(page.locator(".csv-output")).toContainText('"name": "Ada"');
  await expect(page.locator(".csv-output")).toContainText('"city": "Istanbul"');
  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "İndir" }).click();
  const download = await downloadPromise;
  const stream = await download.createReadStream();
  expect(stream).not.toBeNull();
  const chunks: Buffer[] = [];
  for await (const chunk of stream!) chunks.push(Buffer.from(chunk));
  const json = JSON.parse(Buffer.concat(chunks).toString("utf8"));
  expect(json).toEqual([{ name: "Ada", city: "Istanbul" }]);
});

test("QR generation returns an image without leaving the browser", async ({ page }) => {
  await page.goto("/tr/developer/qr-code-generator");
  await page.locator("textarea").fill("https://raykit.online");
  await page.locator("button.primary-button").click();
  const preview = page.locator("img.qr-preview");
  await expect(preview).toBeVisible();
  await expect(preview).toHaveAttribute("src", /^data:image\/(svg\+xml|png)/);
});

test("QR scanner explains unsupported BarcodeDetector browsers", async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "BarcodeDetector", { configurable: true, value: undefined });
  });
  await page.goto("/tr/images/qr-code-scanner");
  await page.getByRole("button", { name: "Kamerayı başlat" }).click();
  await expect(page.locator(".image-error")).toContainText("Bu tarayıcı QR okumayı desteklemiyor");
});

test("calculator output reacts to input changes", async ({ page }) => {
  await page.goto("/tr/calculators/financial-calculators");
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


test("image compressor accepts dropped images and ZIP archives and produces downloads", async ({ page }) => {
  const png = await page.evaluate(async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 2;
    canvas.height = 2;
    const context = canvas.getContext("2d")!;
    context.fillStyle = "#3366ff";
    context.fillRect(0, 0, 2, 2);
    const blob = await new Promise<Blob>((resolve) => canvas.toBlob((value) => resolve(value!), "image/png"));
    return Array.from(new Uint8Array(await blob.arrayBuffer()));
  });
  const archive = new JSZip();
  archive.file("tiny.png", png);
  const zip = await archive.generateAsync({ type: "nodebuffer" });

  await page.goto("/tr/images/image-compressor");
  const upload = page.locator(".image-compressor-upload");
  await upload.evaluate((element, bytes) => {
    const transfer = new DataTransfer();
    transfer.items.add(new File([new Uint8Array(bytes)], "dropped.png", { type: "image/png" }));
    element.dispatchEvent(new DragEvent("dragenter", { bubbles: true, cancelable: true, dataTransfer: transfer }));
    element.dispatchEvent(new DragEvent("dragover", { bubbles: true, cancelable: true, dataTransfer: transfer }));
    element.dispatchEvent(new DragEvent("drop", { bubbles: true, cancelable: true, dataTransfer: transfer }));
  }, png);
  await expect(page.locator(".pdf-file-row")).toHaveCount(1);

  await page.locator('input[type="file"]').setInputFiles({
    name: "images.zip",
    mimeType: "application/zip",
    buffer: zip
  });
  await expect(page.locator(".pdf-file-row")).toHaveCount(2);

  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: "Sıkıştırmayı başlat" }).click();
  await expect(page.locator(".pdf-file-row").filter({ hasText: "Tamamlandı" })).toHaveCount(2, { timeout: 30_000 });

  const downloadPromise = page.waitForEvent("download");
  await page.getByRole("button", { name: "Tümünü ZIP indir" }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe("raykit-compressed-images.zip");
  const stream = await download.createReadStream();
  expect(stream).not.toBeNull();
  const chunks: Buffer[] = [];
  for await (const chunk of stream!) chunks.push(Buffer.from(chunk));
  const resultArchive = await JSZip.loadAsync(Buffer.concat(chunks));
  expect(Object.keys(resultArchive.files).some((name) => name.endsWith(".png"))).toBe(true);
});

test("image compressor ignores unrelated files in ZIP archives", async ({ page }) => {
  await page.goto("/tr/images/image-compressor");
  const png = Buffer.from(await page.evaluate(async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 2;
    canvas.height = 2;
    const context = canvas.getContext("2d")!;
    context.fillStyle = "#3366ff";
    context.fillRect(0, 0, 2, 2);
    const blob = await new Promise<Blob>((resolve) => canvas.toBlob((value) => resolve(value!), "image/png"));
    return Array.from(new Uint8Array(await blob.arrayBuffer()));
  }));
  const archive = new JSZip();
  archive.file("images/valid.png", png);
  for (let index = 0; index < 125; index++) archive.file(`metadata/file-${index}.txt`, "not an image");
  const zip = await archive.generateAsync({ type: "nodebuffer" });

  await page.locator('input[type="file"]').setInputFiles({
    name: "mixed-content.zip",
    mimeType: "application/zip",
    buffer: zip
  });
  await expect(page.locator(".pdf-file-row")).toHaveCount(1);
  await expect(page.locator(".image-error")).toHaveCount(0);
});

test("image compressor converts GIF and BMP inputs to JPEG", async ({ page }) => {
  const bmp = Buffer.alloc(70);
  bmp.write("BM", 0);
  bmp.writeUInt32LE(70, 2);
  bmp.writeUInt32LE(54, 10);
  bmp.writeUInt32LE(40, 14);
  bmp.writeInt32LE(2, 18);
  bmp.writeInt32LE(2, 22);
  bmp.writeUInt16LE(1, 26);
  bmp.writeUInt16LE(24, 28);
  bmp.writeUInt32LE(16, 34);
  bmp.set([0x33, 0x66, 0x99, 0, 0x66, 0x99, 0xcc, 0, 0x99, 0xcc, 0x33, 0, 0xcc, 0x33, 0x66, 0], 54);
  const gif = Buffer.from("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7", "base64");

  await page.goto("/tr/images/image-compressor");
  await page.locator('input[type="file"]').setInputFiles([
    { name: "sample.gif", mimeType: "image/gif", buffer: gif },
    { name: "sample.bmp", mimeType: "image/bmp", buffer: bmp }
  ]);
  await expect(page.locator(".pdf-file-row")).toHaveCount(2);
  await page.getByRole("button", { name: "Sıkıştırmayı başlat" }).click();
  await expect(page.locator(".pdf-file-row").filter({ hasText: "Tamamlandı" })).toHaveCount(2, { timeout: 30_000 });

  for (const filename of ["sample.gif", "sample.bmp"]) {
    const row = page.locator(".pdf-file-row").filter({ hasText: filename });
    const downloadPromise = page.waitForEvent("download");
    await row.getByRole("button", { name: "İndir" }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe("sample.jpg");
  }
});

test("dark theme is the initial browser preference", async ({ page }) => {
  await page.goto("/tr/");
  await expect.poll(() => page.locator("html").getAttribute("class")).toContain("dark");
});
