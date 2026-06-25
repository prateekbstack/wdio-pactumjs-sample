/**
 * Base Page object containing functionality shared across all pages.
 */
class Page {
  /**
   * Opens a sub page of the application relative to the configured baseUrl.
   * @param {string} path path of the sub page (e.g. /login)
   */
  open(path) {
    return browser.url(path);
  }
}

module.exports = Page;
