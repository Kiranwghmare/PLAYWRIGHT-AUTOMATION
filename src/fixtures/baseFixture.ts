import { test as base, expect } from "@playwright/test";
import { ENV } from "../constants/env";

export const test = base.extend({
  page: async ({ page }, use) => {
    await page.goto(ENV.baseUrl);

    await use(page);
  },
});

export { expect };
