export class Menu {
  constructor(page) {
    this.page = page;
    this.burgerButton = page.locator("#react-burger-menu-btn");
    this.logoutLink = page.locator("#logout_sidebar_link");
  }

  async logout() {
    await this.burgerButton.click();
    await this.logoutLink.click();
  }
}
