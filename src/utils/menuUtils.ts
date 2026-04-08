import { Page } from "@playwright/test";

export async function clickNestedMenu(page: Page, ...menuItems: string[]) {
  for (let i = 0; i < menuItems.length; i++) {
    const label = menuItems[i];

    const menuElement = page.locator(
      `//span[normalize-space(text())='${label}']`,
    );

    await menuElement.waitFor({ state: "visible" });

    if (i === menuItems.length - 1) {
      // Final menu click
      await menuElement.scrollIntoViewIfNeeded();

      try {
        await menuElement.click();
      } catch {
        // fallback JS click
        await page.evaluate(
          (el) => (el as HTMLElement).click(),
          await menuElement.elementHandle(),
        );
      }
    } else {
      // Hover intermediate menu
      await menuElement.hover();
    }
  }
}
