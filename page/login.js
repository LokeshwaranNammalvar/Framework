export class LoginPage
{
  constructor(page)
  {
    this.page = page;

    // locators
    this.username = page.locator('//input[@id="user-name"]');
    this.password = page.locator('//input[@id="password"]');
    this.loginButton = page.locator('//input[@id="login-button"]');
    this.threeDots = page.locator('//button[@id="react-burger-menu-btn"]');
    this.logout = page.locator('//a[@id="logout_sidebar_link"]');
  }
  // method
  async login(username, password)
  {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
  async dots()
  {
    await this.threeDots.click();
    await this.logout.click();
  }
}