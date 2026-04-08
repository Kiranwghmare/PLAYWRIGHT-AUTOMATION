import { test } from "../pages/pageFixtures";
import bulkUpdateData from "../test-data/bulkUpdateData.json";

test.describe("Bulk Update Module", () => {

  test("Bulk Update Edit Flow", async ({ loginPage }) => {

    const homePage = await loginPage.login("UATSUN", "TestVegaSe7", "aaaa");

    const bulkUpdatePage = await homePage.navigateToBulkUpdate();

    const updateData = bulkUpdateData.bulkUpdateUsers[0];

    await bulkUpdatePage.updateAllRows(updateData);

  });
});