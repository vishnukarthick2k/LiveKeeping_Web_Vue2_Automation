export class FormUtils {
  constructor(page) {
    this.page = page;
  }

/*async saveAndVerifySuccessOutDetails(saveLocatorStr, successLocatorStr) {
  try {
    const SaveButton = this.page.locator(saveLocatorStr);
    const SuccessMessage = this.page.locator(successLocatorStr).first();

    await SaveButton.waitFor({ state: 'visible', timeout: 5000 });
    await SaveButton.click();
    console.log("✅ Save button clicked.");

    // Optional: wait for page/network if needed
    await this.page.waitForLoadState('networkidle');

    // Step 1: Wait for success element to be attached in DOM
    await SuccessMessage.waitFor({ state: 'attached', timeout: 5000 });

    // Step 2: Poll for visibility manually for up to 5 seconds
    let visible = false;
    for (let i = 0; i < 10; i++) {
      if (await SuccessMessage.isVisible()) {
        visible = true;
        break;
      }
      await this.page.waitForTimeout(500);
    }

    if (!visible) {
      console.warn("⚠️ Success message is in the DOM but still hidden after 5 seconds.");
    }

    const successText = await SuccessMessage.innerText();
    console.log(`✅ Success message (hidden or visible): "${successText}"`);

  } catch (error) {
    console.error(`❌ Save or success verification failed: ${error.message}`);
    throw new Error(`Test Failed: Save Failed: ${error.message}`);
  }
}


async saveAndVerifySuccessOutDetails(saveLocatorStr, successLocatorStr) {
  const SaveButton = this.page.locator(saveLocatorStr);
  const SuccessMessage = this.page.locator(successLocatorStr).first(); // Prevent strict mode error

  try {
    await SaveButton.waitFor({ state: 'visible', timeout: 5000 });
    await SaveButton.click();
    console.log("💾 Save button clicked.");

    await SuccessMessage.waitFor({ state: 'visible', timeout: 2000 });
    const successText = await SuccessMessage.innerText();
    console.log(`✅ Success message: "${successText}"`);
  } catch (error) {
    console.error(`❌ Save or success verification failed: ${error.message}`);
    throw new Error(`Save Failed: ${error.message}`);
  }
}
*/


async saveAndVerifySuccessOutDetails(saveLocatorStr, successLocatorStr) {
  const SaveButton = this.page.locator(saveLocatorStr);
  const SuccessMessage = this.page.locator(successLocatorStr).first(); // Prevent strict mode error

  try {
    await SaveButton.waitFor({ state: 'visible', timeout: 5000 });
    await SaveButton.click();
    console.log(" Save button clicked.");

    await SuccessMessage.waitFor({ state: 'visible', timeout: 2000 });
    const successText = await SuccessMessage.innerText();
    console.log(` Success message: "${successText}"`);
  } catch (error) {
    console.error(` Save or success verification failed: ${error.message}`);
    throw new Error(`Save Failed: ${error.message}`);
  }
}
 async clickAnchorByLabelUtilitiesMethod(locatorStr, labelText) {
  const anchorLocator = this.page.locator(locatorStr);

  try {
    await anchorLocator.waitFor({ state: 'visible', timeout: 5000 });
    console.log(` Found label: '${labelText}'`);
    await anchorLocator.click();
    console.log(` Clicked element: '${labelText}'`);
  } catch (error) {
    const currentURL = this.page.url();
    console.error(` Failed to find or click element with label: '${labelText}'`);
    console.error(` Current URL: ${currentURL}`);
    throw new Error(`Test Failed: Element '${labelText}' not found or not clickable.`);
  }
}
async textAndCheckboxUtilitiesMethod(labelXpath, labelText, checkboxXpath, checkboxId) {
  const labelLocator = this.page.locator(labelXpath);
  const checkboxLocator = this.page.locator(checkboxXpath);

  try {
    await labelLocator.waitFor({ state: 'visible', timeout: 5000 });
    const labelContent = await labelLocator.innerText().catch(() => labelText);
    console.log(` Found label: '${labelContent}'`);

    await checkboxLocator.waitFor({ state: 'visible', timeout: 5000 });
    console.log(` Found checkbox: '${checkboxId}'`);

    const isEnabled = await checkboxLocator.isEnabled();
    if (!isEnabled) throw new Error(` Checkbox '${checkboxId}' is disabled.`);

    const isChecked = await checkboxLocator.isChecked();
    if (!isChecked) {
      await checkboxLocator.check();
      console.log(` Checked checkbox: '${checkboxId}'`);

    } else {
      console.log(` Checkbox '${checkboxId}' is already checked.`);
    }

  } catch (error) {
    const url = this.page.url();
    console.error(` Error on label '${labelText}' / checkbox '${checkboxId}'`);
    console.error(` URL: ${url}`);
    throw new Error(`Test Failed: Could not interact with checkbox '${checkboxId}'`);
  }
}     



async textAndToggleUtilitiesMethod(labelXpath, labelText, inputXpath, toggleXpath, toggleId) {
  const labelLocator = this.page.locator(labelXpath);
  const inputLocator = this.page.locator(inputXpath);
  const toggleLocator = this.page.locator(toggleXpath);

  try {
    await labelLocator.waitFor({ state: 'visible', timeout: 5000 });
    const labelContent = await labelLocator.innerText().catch(() => labelText);
    console.log(` Found label: '${labelContent}'`);

    await inputLocator.waitFor({ state: 'attached', timeout: 5000 });
    console.log(` Found toggle input: '${toggleId}'`);

    await toggleLocator.scrollIntoViewIfNeeded();

    const isEnabled = await toggleLocator.isEnabled();
    if (!isEnabled) throw new Error(` Toggle '${toggleId}' is disabled.`);

    const isChecked = await inputLocator.isChecked();
    if (isChecked) {
      console.log(` Toggle '${toggleId}' is ON. Turning it OFF...`);
    } else {
      console.log(` Toggle '${toggleId}' is OFF. Turning it ON...`);
    }

    await toggleLocator.click({ force: true });

  } catch (error) {
    const url = this.page.url();
    console.error(` Error on label '${labelText}' / toggle '${toggleId}'`);
    console.error(` URL: ${url}`);
    throw new Error(`Test Failed: Could not interact with toggle '${toggleId}'`);
  }
}



}