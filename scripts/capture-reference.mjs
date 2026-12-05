// Nasnímá původní Wix web (desktop + mobil) jako referenci pro porovnání věrnosti.
// Použití: node scripts/capture-reference.mjs <výstupní-složka> [url]
import { chromium, devices } from '@playwright/test';

const out = process.argv[2] ?? 'reference';
const url = process.argv[3] ?? 'https://vohankova.wixsite.com/nadace-1';
const variants = {
  desktop: { viewport: { width: 1440, height: 900 } },
  mobile: devices['iPhone 13'],
};

const browser = await chromium.launch();
for (const [name, opts] of Object.entries(variants)) {
  const ctx = await browser.newContext({ ...opts, locale: 'cs-CZ' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'load', timeout: 60_000 });
  await page.waitForTimeout(2000);
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 300) {
    await page.evaluate((top) => scrollTo(0, top), y);
    await page.waitForTimeout(120);
  }
  await page.evaluate(() => scrollTo(0, 0));
  await page.waitForTimeout(1500);
  await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
  console.log(`${name}: ${out}/${name}.png`);
  await ctx.close();
}
await browser.close();
