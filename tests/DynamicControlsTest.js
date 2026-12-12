import { DynamicControls } from '../pages/DynamicControls.js';

describe('Dynamic Controls Test', () => {
  it('Remove the checkbox', async () => {
    const result = new DynamicControls();

    try {
      await result.browserOpen();
      await result.clickRemove();
      await result.verifyCheckboxRemoved();
    } 
    
    finally {
      await result.browserClose();
    }

  });

  it('Enable the text field', async () => {
    const result = new DynamicControls();

    try {
      await result.browserOpen();
      await result.verifyTextFieldDisabled();
      await result.clickEnable();
      await result.enterName();
      await result.verifyEnabledMessage();
    } 
    
    finally {
      await result.browserClose();
    }

  });

});
