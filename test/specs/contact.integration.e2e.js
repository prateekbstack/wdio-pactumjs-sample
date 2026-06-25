const { expect } = require('@wdio/globals');
const contactApi = require('../../utils/contact-api');
const { ContactListPage } = require('../pageobjects/contact.page');
const { buildContactTestData } = require('../../data/contact.data');

/**
 * End-to-end integration against the Contact List App: the API generates test
 * data, the UI validates it, and the API cleans up afterwards.
 *
 *   1. API  — register a user (token), then add a contact (capture its id)
 *   2. UI   — log in and confirm the contact appears in the contact list
 *   3. API  — delete the contact and the user
 */
describe('Integration: API creates a contact, UI validates it, API cleans up', () => {
  const { user, contact, fullName } = buildContactTestData();

  let token;
  let contactId;

  before(async () => {
    // 1. API: register a user and generate test data (token -> add contact -> id).
    token = await contactApi.register(user);
    contactId = await contactApi.addContact(token, contact);
    expect(contactId).toBeDefined();
  });

  it('shows the API-created contact in the UI contact list', async () => {
    // 2. UI: validate the data created via the API is visible in the UI.
    await ContactListPage.open();
    await ContactListPage.login(user.email, user.password);

    expect(await ContactListPage.isContactListed(fullName)).toBe(true);
  });

  after(async () => {
    // 3. API: clean up the test data (runs even if the UI step fails).
    if (token && contactId) {
      await contactApi.deleteContact(token, contactId);
    }
    if (token) {
      await contactApi.deleteUser(token);
    }
  });
});
