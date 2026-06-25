const Page = require('./page');
const { wdioWebdriverHelper: wdioHelper } = require('../../utils/wdio');
const { elements } = require('../../locators/secure/secure.locator');

/**
 * Page object for the Secure area shown after a successful login.
 */
class SecurePage extends Page {
  /** Text of the flash banner shown in the secure area. */
  async getFlashMessage() {
    return wdioHelper.getText(elements.FLASH);
  }

  /** Whether the logout button is visible (i.e. the user is logged in). */
  async isLogoutButtonDisplayed() {
    return wdioHelper.isDisplayed(elements.LOGOUT);
  }
}

module.exports.SecurePage = new SecurePage();
