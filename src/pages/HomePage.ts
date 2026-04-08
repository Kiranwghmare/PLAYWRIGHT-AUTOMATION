import { Page, expect } from '@playwright/test';
import { clickNestedMenu } from '../utils/menuUtils';
import { openNewWindow } from '../utils/windowUtils';
import { BulkUpdatePage } from './BulkUpdatePage';
import { LocationMaster } from './LocationMasterPage';
import { UserMaster } from './UserCreationPage';

export class HomePage {

  constructor(private page: Page) {}

  dashboardTitle = this.page.locator('#ctl00_lblPgtitle');

  async verifyHomePageLoaded() {
    await expect(this.dashboardTitle).toHaveText('Home');
  }

async navigateToBulkUpdate(): Promise<BulkUpdatePage> {

  const [bulkPage] = await Promise.all([
    this.page.context().waitForEvent("page"),
    this.page.getByRole("link", { name: "Bulk Update" }).click()
  ]);

  await bulkPage.waitForLoadState("domcontentloaded");
  await bulkPage.bringToFront();

  return new BulkUpdatePage(bulkPage);
}

 async navigateToLocation(): Promise<LocationMaster> {
        await clickNestedMenu(this.page, "Admin", "Location","CreateLocation");

        return new LocationMaster(this.page);
    }

    async navigateToUserMaster() : Promise<UserMaster> {
      await clickNestedMenu(this.page, "Admin", "UserMaster", "Create User")
      return new  UserMaster(this.page);

    }
}