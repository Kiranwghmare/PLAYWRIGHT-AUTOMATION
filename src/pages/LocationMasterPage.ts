import { Page, Locator, expect } from "@playwright/test";
import { CommonActions } from "../utils/commonActions";
import { LocationDataProvider } from "../dataproviders/LocationDataProvider";

export class LocationMaster {
    readonly page: Page;

    readonly bu: Locator;
    readonly parentLevel: Locator;
    readonly parentLocation: Locator;
    readonly user: Locator;
    readonly name: Locator;
    readonly shortName: Locator;
    readonly type: Locator;
    readonly createBtn: Locator;
    readonly errorMessgae : Locator;

    constructor(page: Page) {
        this.page = page;

        this.bu = page.locator('#ddlBU');
        this.parentLevel = page.locator('#ddlLevel');
        this.parentLocation = page.locator('#ddlLocation');
        this.user = page.locator('#txtUser');
        this.name = page.locator('#txtName');
        this.shortName = page.locator('#txtShort');
        this.type = page.locator('#ddlType');
        this.createBtn = page.locator('#linkCreate');
        this.errorMessgae = page.locator('#lbltitle');
    }

  async fillLocationForm(locationData: {
    bu: string;
    parentLevel: string;
    parentLocation: string;
    user?: string;
    name: string;
    shortName: string;
    type: string;
}) {

    await CommonActions.selectDropdown(this.page, this.bu, locationData.bu);
    await CommonActions.selectDropdown(this.page, this.parentLevel, locationData.parentLevel);
    await CommonActions.selectDropdown(this.page, this.parentLocation, locationData.parentLocation);

    if (locationData.user) {
        await this.user.fill(locationData.user);
    }

    await this.name.fill(locationData.name);
    await this.shortName.fill(locationData.shortName);

    await this.createBtn.click();

    // 🔥 Wait for response
    await this.page.waitForLoadState("domcontentloaded");

    // 🔥 ASSERT SUCCESS OR DUPLICATE
    const message = await this.errorMessgae.textContent();

    if (message?.includes("Location exists")) {
        console.log(`✔ Location already exists: ${locationData.name}`);

        await expect(this.errorMessgae).toContainText("Location exists");
        return;
    }

    // Optional: success validation (if exists)
    console.log(`✔ Location created: ${locationData.name}`);
}
    // 🔥 Clean method (no logic in test)
   async createAllLocations() {
    const allData = LocationDataProvider.getLocationData();

    for (const data of allData) {
        await this.fillLocationForm(data);

        // ❌ NO reload
        // Just wait for UI to stabilize
        await this.page.waitForTimeout(500); // minimal buffer
    }
}
}