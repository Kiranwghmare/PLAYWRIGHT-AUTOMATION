import { test as base } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";
import { BulkUpdatePage } from "../pages/BulkUpdatePage";
import { LocationMaster } from "../pages/LocationMasterPage";

type MyFixtures = {
  loginPage: LoginPage;
  homePage: HomePage;
  bulkUpdatePage: BulkUpdatePage;
  locationMasterPage: LocationMaster;
};

export const test = base.extend<MyFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  bulkUpdatePage: async ({ page }, use) => {
    await use(new BulkUpdatePage(page));
  },

  locationMasterPage: async ({ page }, use) => {
    await use(new LocationMaster(page));
  },
});