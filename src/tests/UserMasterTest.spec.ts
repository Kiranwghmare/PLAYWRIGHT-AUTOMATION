import { LoginPage } from "../pages/LoginPage";
import { test } from "../pages/pageFixtures";


test.describe("User Creation Module", () => {
  test("TC01 -Verify Create Locations", async ({ loginPage }) => {
    const homePage = await loginPage.login("UATSUN", "Admin", "aaaa");
    const UserMaster = await homePage.navigateToUserMaster();
   // UserMaster.fillUserCreationForm();
    
   
  });
});

 