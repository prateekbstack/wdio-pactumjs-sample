const Page = require('./page');
const { wdioWebdriverHelper: wdioHelper } = require('../../utils/wdio');
const { elements } = require('../../locators/contact/contact.locator');
const { CONTACT_LIST_BASE_URL } = require('../../config/constants');

/**
 * Page object for the Contact List App
 * (https://thinking-tester-contact-list.herokuapp.com).
 */
class ContactListPage extends Page {
  // Absolute URL: this app lives on a different host than the default baseUrl.
  open() {
    return super.open(`${CONTACT_LIST_BASE_URL}/`);
  }

  /**
   * Log in and wait for the contact list to render. The app redirects straight
   * to the contact list when a session already exists, so the login form is
   * filled only if it is shown.
   */
  async login(email, password) {
    await browser.waitUntil(
      async () =>
        (await wdioHelper.isExisting(elements.EMAIL)) ||
        (await wdioHelper.isExisting(elements.CONTACT_ROW)),
      { timeout: 30000, timeoutMsg: 'Contact List app did not load' }
    );

    if (await wdioHelper.isExisting(elements.EMAIL)) {
      await wdioHelper.setValue(elements.EMAIL, email);
      await wdioHelper.setValue(elements.PASSWORD, password);
      await wdioHelper.clickElement(elements.SUBMIT);
      await wdioHelper.waitForElementVisible(elements.CONTACT_ROW);
    }
  }

  /** Whether a contact with the given name is shown in the contact list. */
  async isContactListed(name) {
    await wdioHelper.waitForElementVisible(elements.CONTACT_ROW);
    const rows = await wdioHelper.mapElements(elements.CONTACT_ROW, (el) => el.getText());
    return rows.some((text) => text.includes(name));
  }
}

module.exports.ContactListPage = new ContactListPage();
