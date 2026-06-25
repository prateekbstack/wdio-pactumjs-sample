const { expect } = require('@wdio/globals');
const { LoginPage } = require('../pageobjects/login.page');
const { SecurePage } = require('../pageobjects/secure.page');
const { VALID_CREDENTIALS } = require('../../config/constants');

describe('UI: Login flow (the-internet.herokuapp.com)', () => {
  beforeEach(async () => {
    // Start every test in a brand-new browser session. A single long-lived
    // session against this public demo site degrades after a few page loads
    // (stale connections), so a fresh session keeps each test independent.
    await browser.reloadSession();
    await LoginPage.open();
  });

  it('should log in with valid credentials', async () => {
    await LoginPage.login(VALID_CREDENTIALS.username, VALID_CREDENTIALS.password);

    expect(await SecurePage.getFlashMessage()).toContain('You logged into a secure area!');
    expect(await SecurePage.isLogoutButtonDisplayed()).toBe(true);
  });

  it('should reject an invalid username', async () => {
    await LoginPage.login('wrong-user', VALID_CREDENTIALS.password);

    expect(await LoginPage.getFlashMessage()).toContain('Your username is invalid!');
  });

  it('should reject an invalid password', async () => {
    await LoginPage.login(VALID_CREDENTIALS.username, 'wrong-password');

    expect(await LoginPage.getFlashMessage()).toContain('Your password is invalid!');
  });
});
