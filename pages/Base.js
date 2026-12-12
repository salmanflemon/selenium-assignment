import { Builder, Browser, until } from 'selenium-webdriver';

class Base {
  constructor() {
    this.driver = new Builder().forBrowser(Browser.CHROME).build();
  }

  async waitForElement(locator) {
    return await this.driver.wait(until.elementLocated(locator), 10000);
  }

  async waitForText(locator, text) {
    const element = await this.waitForElement(locator);
    await this.driver.wait(until.elementTextContains(element, text), 10000);
  }

  async waitForEnabled(locator) {
    const element = await this.waitForElement(locator);
    await this.driver.wait(until.elementIsEnabled(element), 10000);
    return element;
  }

  async browserOpen() {
    await this.driver.get('https://the-internet.herokuapp.com/dynamic_controls');
    await this.driver.manage().window().maximize();
  }

  async browserClose() {
    await this.driver.quit();
  }
}

export { Base };
