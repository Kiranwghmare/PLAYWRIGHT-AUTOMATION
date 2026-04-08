import { Page } from "@playwright/test";
import { ENV } from "../constants/env";
import { HomePage } from "./HomePage";

export class LoginPage {
  constructor(private page: Page) {}

  async login(clientId: string, username: string, password: string): Promise<HomePage> {

    await this.page.goto(ENV.baseUrl);

    await this.page.getByPlaceholder("Client ID").fill(clientId);
    await this.page.getByPlaceholder("Username").fill(username);
    await this.page.getByPlaceholder("Password").fill(password);

    await this.page.getByRole("button", { name: "SIGN IN" }).click();

    return new HomePage(this.page);
  }
}