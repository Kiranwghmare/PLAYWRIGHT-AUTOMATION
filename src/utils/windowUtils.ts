import { Page, Locator } from "@playwright/test";

export async function openNewWindow(page: Page, locator: Locator) {

  const [newPage] = await Promise.all([
    page.context().waitForEvent("page"),
    locator.click()
  ]);

  await newPage.waitForLoadState();
  return newPage;
}