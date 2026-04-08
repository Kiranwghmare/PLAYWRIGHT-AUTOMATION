import { Page, Locator, expect } from "@playwright/test";

export class CommonActions {
static async selectDropdown(
  page: Page,
  locator: Locator,
  value: string
) {
  await locator.waitFor({ state: "visible" });

  // wait until enabled
  await expect(locator).toBeEnabled();

  await locator.selectOption({ label: value.trim().toUpperCase() });

  await page.waitForLoadState("domcontentloaded");
}
}