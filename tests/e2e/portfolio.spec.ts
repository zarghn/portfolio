import { expect, test } from "@playwright/test";

test("loads the 3D portfolio experience cleanly without overflow", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(err.message));

  await page.goto("/");
  const frame = page.frameLocator('iframe[title*="ZAHRA QORBANY"]');

  await expect(frame.locator("canvas").first()).toBeVisible({ timeout: 15_000 });
  await expect(frame.locator('[data-i18n="w1Cta"]')).toContainText("OPEN LIVE PORTFOLIO");
  await expect(frame.locator('[data-i18n="w4Cta"]')).toContainText("OPEN LIVE PORTFOLIO");

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth + 1
  );
  expect(overflow).toBe(false);
  expect(errors).toEqual([]);
});
