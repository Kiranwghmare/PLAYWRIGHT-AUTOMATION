import { Page, Locator } from "@playwright/test";

export class BulkUpdatePage {

  readonly page: Page;

  // Table actions
  readonly searchBox: Locator;
  readonly editButton: Locator;

  // Form fields
  readonly classDropdown: Locator;
  readonly vfDropdown: Locator;
  readonly ppdInput: Locator;
  readonly rxPotentialInput: Locator;
  readonly rxSupportInput: Locator;

  readonly ageBracketDropdown: Locator;
  readonly subSpecialityDropdown: Locator;
  readonly likingAcademicDropdown: Locator;

  readonly specialityDropdown: Locator;
  readonly physicianPracticeDropdown: Locator;
  readonly yearOfPracticeDropdown: Locator;
  readonly facilityDropdown: Locator;
  readonly category: Locator;

  readonly saveButton: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {

    this.page = page;

    // Table locators
    this.searchBox = page.getByPlaceholder("Search...");
    this.editButton = page.getByRole("button", { name: "Edit" });

    // Form locators
    this.classDropdown = page.locator("#textitem_CLASSCODE");
    this.vfDropdown = page.locator("#textitem_VFCODE");

    this.ppdInput = page.locator('input[id="PPD"]');
    this.rxPotentialInput = page.locator('input[id="Rx Potential"]');
    this.rxSupportInput = page.locator('input[id="Rx Support"]');

    this.ageBracketDropdown = page.locator("#textitem_AGEBRACKETCODE");
    this.subSpecialityDropdown = page.locator("#textitem_SUBSPECIALITYCODE");
    this.likingAcademicDropdown = page.locator("#textitem_ACADEMICCODE");

    this.specialityDropdown = page.locator("#textitem_SPCLCODE");
    this.physicianPracticeDropdown = page.locator("#textitem_PRACTICECODE");
    this.yearOfPracticeDropdown = page.locator("#textitem_YEARCODE");
    this.facilityDropdown = page.locator("#textitem_FACILITYCODE");
    this.category = page.locator("#textitem_CATEGORYCODE");

    this.saveButton = page.getByRole("button", { name: "SAVE" });
    this.submitButton = page.getByRole("button", { name: "SUBMIT" });

  }

  // Search customer
  async searchCustomer(name: string) {
    await this.searchBox.fill(name);
    await this.page.keyboard.press("Enter");
  }

  // Open first edit
  async openEdit() {
    await this.editButton.first().click();
  }

  // Open edit for specific customer
  async openEditForCustomer(customerName: string) {

    const row = this.page.locator("tr", {
      has: this.page.getByText(customerName)
    });

    await row.getByRole("button", { name: "Edit" }).click();
  }

 async performSearch(locator: Locator, value: string) {

  // click dropdown container instead of input
  const dropdown = locator.locator("xpath=ancestor::div[contains(@class,'ant-select')]");

  await dropdown.click();

  // type in the active search input
  const searchInput = this.page.locator(".ant-select-selection-search-input").last();

  await searchInput.fill(value);

  // wait and select option
  const option = this.page.locator(".ant-select-item-option-content", { hasText: value }).first();

  await option.waitFor({ state: "visible" });

  await option.click();
}
  // Fill update form
  async fillUpdateForm(data: any) {

  await this.performSearch(this.classDropdown, data.class);
  await this.performSearch(this.vfDropdown, data.vf);

  await this.ppdInput.fill(data.ppd);
  await this.rxPotentialInput.fill(data.rxPotential);
  await this.rxSupportInput.fill(data.rxSupport);

  await this.performSearch(this.ageBracketDropdown, data.ageBracket);
  await this.performSearch(this.subSpecialityDropdown, data.subSpeciality);
  await this.performSearch(this.likingAcademicDropdown, data.likingAcademic);

  await this.performSearch(this.specialityDropdown, data.speciality);
  await this.performSearch(this.physicianPracticeDropdown, data.physicianPractice);
  await this.performSearch(this.yearOfPracticeDropdown, data.yearOfPractice);
  await this.performSearch(this.facilityDropdown, data.facility);
  await this.performSearch(this.category, data.category);
}
  // Save
  async saveChanges() {
    await this.saveButton.click();
  }

  // Submit
  async clickSubmit() {
    await this.submitButton.click();
  }

async updateAllRows(data: any) {

  // go to page 1
  const pageOne = this.page.locator(".ant-pagination-item-1");
  if (await pageOne.isVisible()) {
    await pageOne.click();
    await this.page.waitForLoadState("networkidle");
  }

  while (true) {

    const rows = this.page.locator("tbody tr:has(button:has-text('Edit'))");
    const count = await rows.count();

    for (let i = 0; i < count; i++) {

      const row = rows.nth(i);

      await row.getByRole("button", { name: "Edit" }).click();

      const dialog = this.page.locator(".ant-modal");
      await dialog.waitFor({ state: "visible" });

      await this.fillUpdateForm(data);

      await this.saveChanges();

      // wait for success toast
      await this.page.getByText("Data save successfully").waitFor();

      // modal closes automatically
      await dialog.waitFor({ state: "hidden" });

      await this.page.waitForTimeout(300);
    }

    const nextButton = this.page.locator(".ant-pagination-next");
    const disabled = await nextButton.getAttribute("aria-disabled");

    if (disabled === "true") break;

    await nextButton.click();
    await this.page.waitForLoadState("networkidle");
  }

  await this.clickSubmit();
}
}