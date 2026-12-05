// Obsah: všechny texty z dat jsou na stránce, metadata a struktura nadpisů sedí.
import { test, expect } from "@playwright/test";
import site from "../src/_data/site.js";
import home from "../src/_data/home.js";

const stripHtml = (html) => html.replace(/<br\s*\/?>/g, " ").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("metadata stránky", async ({ page }) => {
  await expect(page).toHaveTitle(site.title);
  await expect(page.locator("html")).toHaveAttribute("lang", "cs");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", site.description);
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /^https?:\/\/.+\.jpeg$/);
  await expect(page.locator('link[rel="icon"]')).toHaveAttribute("href", /favicon-32\.png$/);
});

test("právě jeden h1 a smysluplná hierarchie nadpisů", async ({ page }) => {
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("h1")).toHaveText(home.hero.title);
  const levels = await page.locator("h1, h2, h3").evaluateAll((els) => els.map((el) => Number(el.tagName[1])));
  levels.forEach((level, i) => {
    if (i > 0) expect(level - levels[i - 1], `skok v úrovni nadpisů na pozici ${i}`).toBeLessThanOrEqual(1);
  });
});

test("všechny texty z původního webu jsou na stránce", async ({ page }) => {
  const body = (await page.locator("body").innerText()).replace(/\s+/g, " ");
  const texts = [
    home.hero.title,
    home.hero.tagline,
    ...home.tiles.flatMap((t) => [t.title, t.subtitle]),
    ...home.about.items.flatMap((i) => [i.title, i.text]),
    home.quote,
    ...home.founders.people.flatMap((p) => [p.name, p.role, p.intro, ...p.bio.map(stripHtml)]),
    home.book.text,
    home.book.cta.label,
    home.help.heading,
    ...home.help.tiers.flatMap((t) => [t.title, t.text]),
    home.help.cta.label,
    home.partners.heading,
    home.partners.text,
    home.partners.cta.label,
    stripHtml(home.contact.heading),
    home.contact.lead,
    home.footer.heading,
    home.footer.text,
    site.contact.email,
    site.contact.phone,
  ];
  for (const text of texts) expect(body, `chybí text: „${text.slice(0, 50)}…“`).toContain(text);
});

test("kotvy z menu odpovídají sekcím ve správném pořadí", async ({ page }) => {
  const tops = [];
  for (const { href } of site.nav) {
    const section = page.locator(href);
    await expect(section, `sekce ${href}`).toHaveCount(1);
    tops.push(await section.evaluate((el) => el.getBoundingClientRect().top + window.scrollY));
  }
  expect(tops).toEqual([...tops].sort((a, b) => a - b));
});
