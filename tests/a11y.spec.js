// Přístupnost: automatická kontrola axe-core (WCAG 2.1 AA) a ovládání klávesnicí.
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { openStatic, scrollThroughPage } from "./helpers.js";

test("bez porušení WCAG 2.1 AA", async ({ page }) => {
  await openStatic(page);
  await scrollThroughPage(page);
  const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
  const summary = results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
  expect(summary).toEqual([]);
});

test("první Tab ukáže odkaz „Přeskočit na obsah“", async ({ page }) => {
  await openStatic(page);
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Přeskočit na obsah" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
});
