import { Page, Locator } from "@playwright/test";

export class AddDoctorInRepMslPage {

    readonly page: Page;
    readonly legacycode: Locator;

    constructor(page: Page) {
        this.page = page;
        this.legacycode = page.locator('#txtLegcCode');
    }

}   