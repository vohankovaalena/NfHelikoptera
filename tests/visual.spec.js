// Vizuální regrese (@visual): porovná celou stránku s uloženým snímkem.
// Snímky jsou vázané na OS, kde vznikly; v CI se nespouští. Aktualizace: npm run test:update
import { test, expect } from "@playwright/test";
import { openStatic, scrollThroughPage } from "./helpers.js";

test("celá stránka vypadá jako schválený snímek @visual", async ({ page }) => {
  await openStatic(page);
  await scrollThroughPage(page);
  await page.waitForLoadState("networkidle");
  await expect(page).toHaveScreenshot("homepage.png", { fullPage: true });
});
