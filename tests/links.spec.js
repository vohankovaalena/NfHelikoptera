// Odkazy: e-mail, telefon, sociální sítě, externí odkazy.
import { test, expect } from "@playwright/test";
import site from "../src/_data/site.js";
import home from "../src/_data/home.js";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("e-mailové odkazy vedou na správnou adresu", async ({ page }) => {
  const mailLinks = page.locator('a[href^="mailto:"]');
  expect(await mailLinks.count()).toBeGreaterThanOrEqual(2);
  for (const href of await mailLinks.evaluateAll((els) => els.map((a) => a.getAttribute("href")))) {
    expect(href).toBe(site.contact.emailHref);
  }
});

test("telefon je klikací", async ({ page }) => {
  await expect(page.locator(`a[href="${site.contact.phoneHref}"]`)).toHaveText(site.contact.phone);
});

test("odkaz na knihu", async ({ page }) => {
  await expect(page.getByRole("link", { name: /Koupit knihu/ })).toHaveAttribute("href", home.book.cta.href);
});

test("výzvy k zapojení vedou na kontaktní sekci", async ({ page }) => {
  for (const name of [home.help.cta.label, home.partners.cta.label]) {
    await expect(page.getByRole("link", { name })).toHaveAttribute("href", "#zapojitse");
  }
});

test("sociální sítě nadace jsou na stránce s přístupným názvem", async ({ page }) => {
  for (const { href, label } of site.social) {
    const links = page.locator(`a[href="${href}"]`);
    expect(await links.count(), label).toBeGreaterThanOrEqual(2);
    await expect(links.filter({ visible: true }).first()).toHaveAccessibleName(new RegExp(label.replace(/[()]/g, "\\$&")));
  }
});

test("externí odkazy se otevírají bezpečně v novém okně", async ({ page }) => {
  const external = await page.locator('a[href^="http"]').evaluateAll((els) =>
    els.map((a) => ({ href: a.href, target: a.target, rel: a.rel })),
  );
  expect(external.length).toBeGreaterThan(0);
  for (const link of external) {
    expect(link.target, link.href).toBe("_blank");
    expect(link.rel, link.href).toContain("noopener");
  }
});
