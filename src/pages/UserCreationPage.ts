import { Page, Locator, expect } from "@playwright/test";
import { CommonActions } from "../utils/commonActions";
import { UserMasterDataProvider } from "../dataproviders/UserMasterDataProvider";

export class UserMaster {
    readonly page: Page;

    readonly userName: Locator;
    readonly userShortName: Locator;
    readonly desgination: Locator;
    readonly legacyCode: Locator;
    readonly city: Locator;
    readonly bu: Locator;
    readonly level: Locator;
    readonly role: Locator;
    readonly lastDarDate: Locator;
    readonly location: Locator;

    // Attachment and Reporting Date
    readonly attachmentDate: Locator;
    readonly reportingStartDate: Locator;

    // Contact Details
    readonly address: Locator;
    readonly mobileNo: Locator;
    readonly email: Locator;
    readonly telePhoneNo: Locator;

    readonly createUserButton: Locator;
    readonly clearButton: Locator;
    readonly exitButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.userName = page.locator('#txtusername');
        this.userShortName = page.locator('#txtshortname');
        this.desgination = page.locator('#ddldesignation');
        this.legacyCode = page.locator('#txtlegacycode');
        this.city = page.locator('#ddlCity');
        this.bu = page.locator('#ddlBu');
        this.level = page.locator('#ddlLevel');
        this.role = page.locator('#txtrole');
        this.lastDarDate = page.locator('#txtlstdar');
        this.location = page.locator('#ddlLoc');

        this.attachmentDate = page.locator('#txtAttachMentDate');
        this.reportingStartDate = page.locator('#txtmpowerdate');

        this.address = page.locator('#txtadd1');
        this.mobileNo = page.locator('#txtmobileno');
        this.telePhoneNo = page.locator('#txttelno');
        this.email = page.locator('#txtemailid');

        this.createUserButton = page.locator('#lnkbtncreate');
        this.clearButton = page.locator('#lnkclear');
        this.exitButton = page.locator('#lnlexit');
    }

    async fillUserCreationForm(users: UserMasterDataProvider) {

        await this.userName.fill(users.userName);
        await this.userShortName.fill(users.shortName);

        await CommonActions.selectDropdown(this.page, this.desgination, users.designation);
        await this.legacyCode.fill(users.legacyCode);

        await CommonActions.selectDropdown(this.page, this.city, users.city);
        await CommonActions.selectDropdown(this.page, this.level, users.level);

        await this.role.fill(users.role);
        await this.lastDarDate.fill(users.lastDarDate);

        await CommonActions.selectDropdown(this.page, this.location, users.location);

        await this.attachmentDate.fill(users.attachmentDate);
        await this.reportingStartDate.fill(users.reportingStartDate);

        await this.address.fill(users.address);
        await this.mobileNo.fill(users.mobileNo);
        await this.telePhoneNo.fill(users.telePhoneNo);
        await this.email.fill(users.email);
    }

    async clickCreateUser() {
        await this.createUserButton.click();
    }

     async createAllUsers() {
        const allData = UserMasterDataProvider.getLocationData();
    
        for (const data of allData) {
            await this.fillUserCreationForm(data);
                await this.page.waitForTimeout(500); // minimal buffer
        }
    } 
}