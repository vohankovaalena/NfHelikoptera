// Věrnost kopie: porovnání s hodnotami naměřenými na původním Wix webu
// (tests/fixtures/wix-reference.json). Nejde o pixelovou shodu, ale o rozměry,
// pořadí sekcí, barvy a typografii v rozumné toleranci.
import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
import { openStatic } from "./helpers.js";

const reference = JSON.parse(readFileSync(new URL("./fixtures/wix-reference.json", import.meta.url), "utf8"));
const HEIGHT_TOLERANCE = 0.1; // ±10 %
const FONT_TOLERANCE = 0.1; // ±10 %

test.use({ viewport: reference.viewport });
test.skip(({ isMobile }) => isMobile, "reference je naměřená na desktopu");

test.beforeEach(async ({ page }) => {
  await openStatic(page);
});

const box = (page, selector) =>
  page.locator(selector).first().evaluate((el) => {
    const rect = el.getBoundingClientRect();
    return { top: rect.top + window.scrollY, height: rect.height };
  });

test("sekce jdou ve stejném pořadí a mají podobnou výšku jako na Wixu", async ({ page }) => {
  let previousTop = -1;
  for (const section of reference.sections) {
    const { top, height } = await box(page, section.selector);
    expect(top, `${section.name}: pořadí`).toBeGreaterThan(previousTop);
    previousTop = top;
    const diff = Math.abs(height - section.height) / section.height;
    expect(diff, `${section.name}: výška ${Math.round(height)} px vs. Wix ${section.height} px`).toBeLessThanOrEqual(HEIGHT_TOLERANCE);
  }
});

test("celková délka stránky odpovídá Wixu", async ({ page }) => {
  const expected = reference.sections.reduce((sum, s) => sum + s.height, 0);
  const actual = await page.evaluate(() => document.documentElement.scrollHeight);
  expect(Math.abs(actual - expected) / expected).toBeLessThanOrEqual(0.05);
});

test("barvy ploch odpovídají Wixu", async ({ page }) => {
  for (const item of [...reference.sections.filter((s) => s.background), ...reference.colors]) {
    const color = await page.locator(item.selector).first().evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(color, item.name).toBe(item.background);
  }
});

test("typografie odpovídá Wixu (písmo, velikost, kurzíva)", async ({ page }) => {
  for (const item of reference.typography) {
    const style = await page.locator(item.selector).first().evaluate((el) => {
      const cs = getComputedStyle(el);
      return { size: parseFloat(cs.fontSize), family: cs.fontFamily, italic: cs.fontStyle === "italic" };
    });
    expect(style.family, item.name).toContain(item.family);
    expect(Math.abs(style.size - item.fontSize) / item.fontSize, `${item.name}: ${style.size} px vs. Wix ${item.fontSize} px`).toBeLessThanOrEqual(FONT_TOLERANCE);
    expect(style.italic, `${item.name}: kurzíva`).toBe(Boolean(item.italic));
  }
});

test("webová písma jsou opravdu načtená", async ({ page }) => {
  const loaded = await page.evaluate(() => ({
    poppins: document.fonts.check('600 16px "Poppins"'),
    nunito: document.fonts.check('400 16px "Nunito Sans"'),
  }));
  expect(loaded).toEqual({ poppins: true, nunito: true });
});
