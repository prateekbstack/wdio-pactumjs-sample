const Page = require('./page');
const { wdioWebdriverHelper: wdioHelper } = require('../../utils/wdio');
const { elements } = require('../../locators/login/login.locator');
const wait = require('../../constants/waits/constant_waits');

/**
 * Page object for the Login page (https://the-internet.herokuapp.com/login).
 */
class LoginPage extends Page {
  open() {
    return super.open('/login');
  }

  /**
   * Perform a login with the given credentials and wait for the result banner.
   * @param {string} username
   * @param {string} password
   */
  async login(username, password) {
    await wdioHelper.setValue(elements.USERNAME, username);
    await wdioHelper.setValue(elements.PASSWORD, password);
    await wdioHelper.clickElement(elements.SUBMIT);
    // The submit triggers a server-side redirect; wait for the result page
    // (flash banner) to render before the test makes assertions.
    await wdioHelper.waitForElementVisible(elements.FLASH, wait.DEFAULT_WAIT);
  }

  /** Text of the flash banner shown after a login attempt. */
  async getFlashMessage() {
    return wdioHelper.getText(elements.FLASH);
  }
}

module.exports.LoginPage = new LoginPage();
