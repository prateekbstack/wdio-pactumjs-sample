/**
 * Shared constants used across UI (WebdriverIO) and API (PactumJS) tests.
 * Override the base URL at runtime with the BASE_URL environment variable.
 */
module.exports = {
  BASE_URL: process.env.BASE_URL || 'https://the-internet.herokuapp.com',

  /** Default request/wait timeout (ms) for API calls. */
  DEFAULT_TIMEOUT: 20000,

  /** Valid credentials accepted by the demo login form. */
  VALID_CREDENTIALS: {
    username: 'tomsmith',
    password: 'SuperSecretPassword!',
  },

  /**
   * restful-booker-platform — a demo app with both an admin API and an admin UI
   * backed by the same data. Used by the API+UI integration test.
   */
  PLATFORM_BASE_URL: process.env.PLATFORM_BASE_URL || 'https://automationintesting.online',
  ADMIN_CREDENTIALS: {
    username: 'admin',
    password: 'password',
  },

  /**
   * Contact List App — a demo app with a REST API and a UI over the same data.
   * Used by the second API+UI integration test. Each run registers its own
   * throwaway user, so no fixed credentials are needed.
   */
  CONTACT_LIST_BASE_URL:
    process.env.CONTACT_LIST_BASE_URL || 'https://thinking-tester-contact-list.herokuapp.com',
};
