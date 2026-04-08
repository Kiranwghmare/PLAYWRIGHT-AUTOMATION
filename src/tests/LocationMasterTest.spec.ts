import { LoginPage } from "../pages/LoginPage";
import { test } from "../pages/pageFixtures";

test.describe("Location Module", () => {
  test("TC01 -Verify Create Locations", async ({ loginPage }) => {
    const homePage = await loginPage.login("UATSUN", "Admin", "aaaa");
    const locationPage = await homePage.navigateToLocation();
    await locationPage.createAllLocations();
  });
});



  test('TC02 - Verify that Already Create Locations', async ({loginPage}) => {
   const homepage =  await loginPage.login("UATSUN", "Admin","aaaa");

   });
