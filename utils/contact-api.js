/**
 * PactumJS client for the Contact List App API.
 * Encapsulates the request chaining used by the API+UI integration test:
 *   register -> token  ->  add contact -> contact id  ->  delete contact + user
 */
const pactum = require('pactum');
const { spec } = pactum;
const { CONTACT_LIST_BASE_URL } = require('../config/constants');

const BASE = CONTACT_LIST_BASE_URL;

module.exports = {
  /** Register a new user (test data) and return the auth token. */
  async register(user) {
    return spec()
      .post(`${BASE}/users`)
      .withJson(user)
      .expectStatus(201)
      .returns('token');
  },

  /** Create a contact for the authenticated user and return its id. */
  async addContact(token, contact) {
    return spec()
      .post(`${BASE}/contacts`)
      .withHeaders('Authorization', `Bearer ${token}`)
      .withJson(contact)
      .expectStatus(201)
      .returns('_id');
  },

  /** Delete a contact by id (cleanup). */
  async deleteContact(token, contactId) {
    await spec()
      .delete(`${BASE}/contacts/${contactId}`)
      .withHeaders('Authorization', `Bearer ${token}`)
      .expectStatus(200);
  },

  /** Delete the authenticated user (cleanup). */
  async deleteUser(token) {
    await spec()
      .delete(`${BASE}/users/me`)
      .withHeaders('Authorization', `Bearer ${token}`)
      .expectStatus(200);
  },
};
