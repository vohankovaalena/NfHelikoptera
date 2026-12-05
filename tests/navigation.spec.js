// Navigace: kotvy, zvýraznění aktivní sekce, mobilní menu, plovoucí lišta.
import { test, expect } from "@playwright/test";
import site from "../src/_data/site.js";
import { openStatic, headerHeight } from "./helpers.js";

test.beforeEach(async ({ page }) => {
  await openStatic(page);
});

test("hlavička zůstává při scrollování nahoře", async ({ page }) => {
  await page.mouse.wheel(0, 3000);
  await expect(page.locator("[data-header]")).toBeInViewport();
  const top = await page.locator("[data-header]").evaluate((el) => el.getBoundingClientRect().top);
  expect(top).toBe(0);
});

test.describe("desktop", () => {
  test.skip(({ isMobile }) => isMobile, "jen desktop");

  test("odkazy v menu odscrollují na sekci, kterou nezakryje hlavička", async ({ page }) => {
    const header = await headerHeight(page);
    for (const { label, href } of site.nav) {
      await page.getByRole("navigation", { name: "Hlavní navigace" }).getByRole("link", { name: label }).click();
      await expect(page).toHaveURL(new RegExp(`${href}$`));
      const section = page.locator(href);
      await expect(section).toBeInViewport();
      const top = await section.evaluate((el) => el.getBoundingClientRect().top);
      expect(top, `${href} je pod hlavičkou`).toBeGreaterThanOrEqual(header - 2);
    }
  });

  test("aktivní sekce je v menu označená", async ({ page }) => {
    await page.locator("#jakpomoci").scrollIntoViewIfNeeded();
    await page.evaluate(() => window.scrollBy(0, 50));
    const active = page.locator('[data-nav-link][aria-current="location"]');
    await expect(active).toHaveText("Jak pomoci");
  });

  test("dlaždice pod úvodní fotkou vedou na sekce", async ({ page }) => {
    await page.getByRole("navigation", { name: "Rozcestník" }).getByRole("link", { name: /Zakladatelé/ }).click();
    await expect(page.locator("#zakladatel")).toBeInViewport();
  });

  test("plovoucí lišta sociálních sítí je vidět", async ({ page }) => {
    await expect(page.getByRole("complementary", { name: "Sledujte nás" })).toBeVisible();
  });

  test("hamburger je na desktopu skrytý", async ({ page }) => {
    await expect(page.locator("[data-nav-toggle]")).toBeHidden();
  });
});

test.describe("mobil", () => {
  test.skip(({ isMobile }) => !isMobile, "jen mobil");

  test("menu se otevře, zavře Escapem a vrátí fokus", async ({ page }) => {
    const toggle = page.getByRole("button", { name: "Menu" });
    const nav = page.getByRole("navigation", { name: "Hlavní navigace" });
    await expect(nav.getByRole("link", { name: "O nás" })).toBeHidden();

    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(nav.getByRole("link", { name: "O nás" })).toBeVisible();
    await expect(nav.getByRole("link", { name: "O nás" })).toBeFocused();

    await page.keyboard.press("Escape");
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(nav.getByRole("link", { name: "O nás" })).toBeHidden();
    await expect(toggle).toBeFocused();
  });

  test("výběr položky menu zavře menu a přejde na sekci", async ({ page }) => {
    const toggle = page.getByRole("button", { name: "Menu" });
    await toggle.click();
    await page.getByRole("navigation", { name: "Hlavní navigace" }).getByRole("link", { name: "Kontakt" }).click();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("#kontakt")).toBeInViewport();
  });

  test("plovoucí lišta je skrytá, ikony jsou v kontaktu", async ({ page }) => {
    await expect(page.getByRole("complementary", { name: "Sledujte nás" })).toBeHidden();
    await expect(page.locator("#zapojitse .social")).toBeVisible();
  });

  test("stránka nemá vodorovný scroll", async ({ page }) => {
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test("menu nepřekrývá logo ani na užším desktopu", async ({ page, isMobile }) => {
  test.skip(isMobile, "jen desktop");
  for (const width of [1024, 1100, 1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    const logo = await page.locator(".site-header__logo").boundingBox();
    const nav = await page.locator(".site-nav__list").boundingBox();
    expect(nav.x, `šířka ${width} px`).toBeGreaterThanOrEqual(logo.x + logo.width);
  }
});
