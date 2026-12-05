// Obrázky: načtou se, mají alt, jsou v moderních formátech a rozumně velké.
import { test, expect } from "@playwright/test";
import { scrollThroughPage } from "./helpers.js";

test("všechny viditelné obrázky se načtou a mají alt", async ({ page }) => {
  await page.goto("/");
  // Líné načítání testuje jiný test; tady ověřujeme, že každý soubor existuje a jde dekódovat.
  await page.locator('img[loading="lazy"]').evaluateAll((imgs) => imgs.forEach((img) => (img.loading = "eager")));
  const visibleImages = () =>
    page.locator("img").evaluateAll((imgs) => imgs.filter((img) => img.getClientRects().length > 0).map((img) => ({
      src: img.getAttribute("src"),
      loaded: img.complete && img.naturalWidth > 0,
      hasAlt: img.hasAttribute("alt"),
    })));

  const images = await visibleImages();
  expect(images.length).toBeGreaterThan(10);
  expect(images.filter((img) => !img.hasAlt).map((img) => img.src)).toEqual([]);
  await expect
    .poll(async () => (await visibleImages()).filter((img) => !img.loaded).map((img) => img.src), { timeout: 15_000 })
    .toEqual([]);
});

test("prohlížeč dostává AVIF a nic nad 300 kB", async ({ page }) => {
  const responses = [];
  page.on("response", async (response) => {
    if (response.request().resourceType() !== "image") return;
    const body = await response.body().catch(() => null);
    responses.push({ url: response.url(), type: response.headers()["content-type"], size: body?.length ?? 0 });
  });
  await page.goto("/");
  await scrollThroughPage(page);
  await page.waitForLoadState("networkidle");

  const photos = responses.filter((r) => !r.url.includes("/assets/icons/"));
  expect(photos.length).toBeGreaterThanOrEqual(5);
  for (const r of photos) {
    expect(r.type, r.url).toBe("image/avif");
    expect(r.size, r.url).toBeLessThan(300 * 1024);
  }
});

test("úvodní fotka se načítá přednostně a ostatní líně", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".hero img")).toHaveAttribute("fetchpriority", "high");
  await expect(page.locator(".hero img")).toHaveAttribute("loading", "eager");
  await expect(page.locator(".help img").first()).toHaveAttribute("loading", "lazy");
});
