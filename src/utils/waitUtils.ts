import { Page } from "@playwright/test";

export async function waitForPageLoad(page: Page) {
  await page.waitForLoadState("networkidle");
}

export async function waitForSelector(page: Page, selector: string) {
  await page.waitForSelector(selector);
}
