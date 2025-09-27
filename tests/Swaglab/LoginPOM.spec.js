import { test } from "@playwright/test";
import swaglabLogin from "../../pageObject/swagLoginPo";
let loginpage;
test.beforeEach(async ({ page }) => {
  loginpage = new swaglabLogin(page);
  await loginpage.swagNavigation();
});
test("verify the login with valid credential", async ({page}) => {
  await loginpage.LoginForm(
    process.env.SWAG_USERNAME,
    process.env.SWAG_PASSWORD
  );
  await loginpage.successMsg();
});
test("verify the login with valid username and Invalid password", async ({
  page,
}) => {
  await loginpage.LoginForm(
    process.env.SWAG_USERNAME,
    process.env.WRONG_PASSWORD
  );
  await loginpage.errorMsg();
});

test("verify the login with invalid Username and valid Password", async ({
  page,
}) => {
  await loginpage.LoginForm(
    process.env.WRONG_USERNAME,
    process.env.SWAG_PASSWORD
  );
  await loginpage.errorMsg();
});

test("verify the login with invalid Username and invalid Password", async ({
  page,
}) => {
  await loginpage.LoginForm(
    process.env.WRONG_USERNAME,
    process.env.WRONG_PASSWORD
  );
  await loginpage.errorMsg();
});
