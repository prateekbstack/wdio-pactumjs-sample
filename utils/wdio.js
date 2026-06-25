/**
 * Local stand-in for `bstackautomation-helpers/wdio`.
 *
 * Wraps the common WebdriverIO interactions so page objects never call `$()` or
 * `browser` directly — they speak to locator objects ({ selector }) through this
 * helper. Mirrors the `wdioWebdriverHelper` API used in the production framework.
 *
 * The WebdriverIO globals `$` and `browser` are injected by the test runner at
 * runtime, so they are referenced lazily inside each method.
 */
const wait = require('../constants/waits/constant_waits');

class WdioWebdriverHelper {
  /** Resolve a locator object to a live WebdriverIO element. */
  async getElement(locator) {
    return $(locator.selector);
  }

  /** Wait until the element is displayed, then return it. */
  async waitForElementVisible(locator, timeout = wait.DEFAULT_WAIT) {
    const element = await this.getElement(locator);
    await element.waitForDisplayed({ timeout });
    return element;
  }

  /** Type a value into an input. */
  async setValue(locator, value) {
    const element = await this.waitForElementVisible(locator);
    await element.setValue(value);
  }

  /** Click an element once it is visible. */
  async clickElement(locator) {
    const element = await this.waitForElementVisible(locator);
    await element.click();
  }

  /** Read the visible text of an element. */
  async getText(locator) {
    const element = await this.waitForElementVisible(locator);
    return element.getText();
  }

  /** Whether an element is currently displayed (no throw if missing). */
  async isDisplayed(locator) {
    const element = await this.getElement(locator);
    return element.isDisplayed();
  }

  /** Whether an element is present in the DOM (no throw if missing). */
  async isExisting(locator) {
    const element = await this.getElement(locator);
    return element.isExisting();
  }

  /** Resolve a locator to all matching elements. */
  async getElements(locator) {
    return $$(locator.selector);
  }

  /** Map every element matching the locator through `fn`. */
  async mapElements(locator, fn) {
    const elements = await this.getElements(locator);
    const results = [];
    let index = 0;
    for (const element of elements) {
      // eslint-disable-next-line no-await-in-loop
      results.push(await fn(element, index));
      index += 1;
    }
    return results;
  }

  /**
   * Build a concrete locator from a templated one by substituting each `%s`
   * placeholder with the supplied arguments, in order.
   */
  createDynamicLocator(locator, ...args) {
    let selector = locator.selector;
    args.forEach((arg) => {
      selector = selector.replace('%s', arg);
    });
    return { selector };
  }
}

module.exports.wdioWebdriverHelper = new WdioWebdriverHelper();
