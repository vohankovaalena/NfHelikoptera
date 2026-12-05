// Sdílené pomocníky pro testy.

/** Projede stránku shora dolů, aby se načetly lazy obrázky a spustily animace. */
export async function scrollThroughPage(page) {
  await page.evaluate(async () => {
    const step = Math.round(window.innerHeight * 0.6);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    window.scrollTo(0, 0);
  });
}

/** Otevře stránku bez animací (stabilní měření a snímky). */
export async function openStatic(page) {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
}

/** Výška pevné hlavičky v px. */
export const headerHeight = (page) =>
  page.locator("[data-header]").evaluate((el) => el.getBoundingClientRect().height);
