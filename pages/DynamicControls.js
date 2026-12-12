import assert from 'assert';
import { By } from 'selenium-webdriver';
import { Base } from './Base.js';

class DynamicControls extends Base {
  constructor() {
    super();

    this.checkbox = By.id('checkbox');
    this.removeBtn = By.xpath("//*[@id='checkbox-example']/button");
    this.textField = By.xpath("//*[@id='input-example']/input");
    this.enableBtn = By.xpath("//*[@id='input-example']/button");
    this.message = By.id('message');
  }

  async clickRemove() {
    await this.waitForElement(this.removeBtn);
    await this.driver.findElement(this.removeBtn).click();
  }

  async verifyCheckboxRemoved() {
    await this.waitForText(this.message, "It's gone!");

    const checkboxes = await this.driver.findElements(this.checkbox);
    assert.strictEqual(checkboxes.length, 0);
  }

  async verifyTextFieldDisabled() {
    const textField = await this.waitForElement(this.textField);
    assert.strictEqual(await textField.isEnabled(), false);
  }

  async clickEnable() {
    await this.waitForElement(this.enableBtn);
    await this.driver.findElement(this.enableBtn).click();
  }

  async enterName() {
    const textField = await this.waitForEnabled(this.textField);
    await textField.sendKeys('Salman');
    assert.strictEqual(await textField.getAttribute('value'), 'Salman');
  }

  async verifyEnabledMessage() {
    await this.waitForText(this.message, "It's enabled!");
  }
}

export { DynamicControls };
