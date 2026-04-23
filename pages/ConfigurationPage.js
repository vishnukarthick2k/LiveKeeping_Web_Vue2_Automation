   
import { expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { FormUtils } from '../Helpers/FormUtils.js';
const path = require('path');


export class ConfigurationPage extends BasePage { // ✅ Extend BasePage
    constructor(page) {
        super(page); // ✅ Call BasePage constructor
        this.page = page; 
        
          this.utils = new FormUtils(page); 


//a[normalize-space()='Invoice']


      }  
       
async clickAnchorByLabelk(labelText) {
          const anchorLocator = this.page.locator(`//label[normalize-space()='${labelText}']`);
          try {
            await anchorLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(` Found  label: "${labelText}"`);
          //  await anchorLocator.click();
          } catch (error) {
          //  const currentURL = this.page.url();
            console.error(` Failed to find or click anchor with label "${labelText}"`);
          //  console.error(` Current URL: ${currentURL}`);
            throw new Error(`Test Failed: Anchor with label "${labelText}" not found or not clickable.`);
          }

          //th[normalize-space()='Prefix']
        }

      async clickAnchorByLabel(labelText) {
          const anchorLocator = this.page.locator(`//a[normalize-space()='${labelText}']`);
          try {
            await anchorLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(` Found  label: "${labelText}", clicking...`);
            await anchorLocator.click();
          } catch (error) {
          //  const currentURL = this.page.url();
            console.error(` Failed to find or click anchor with label "${labelText}"`);
          //  console.error(` Current URL: ${currentURL}`);
            throw new Error(`Test Failed: Anchor with label "${labelText}" not found or not clickable.`);
          }

          //th[normalize-space()='Prefix']
        }
        async clickAnchorByLabel3(labelText) {
          const anchorLocator = this.page.locator(`//th[normalize-space()='${labelText}']`);
          try {                
            await anchorLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(` Found  label: "${labelText}"`);
           // await anchorLocator.click();
          } catch (error) {
          //  const currentURL = this.page.url();
            console.error(` Failed to find or click anchor with label "${labelText}"`);
          //  console.error(` Current URL: ${currentURL}`);
            throw new Error(`Test Failed: Anchor with label "${labelText}" not found or not clickable.`);
          }
        }
        async clickAnchorByLabel1() {
          const anchorLocator = this.page.locator(`//ul[@class='d-flex justify-content-between']//a[@class='inner_link active'][normalize-space()='Details']`);
          try {
            await anchorLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(` Found label: Details `);
            await anchorLocator.click();
          } catch (error) {
          //  const currentURL = this.page.url();
            console.error(` Failed to find or click anchor with label, clicking... `);
          //  console.error(` Current URL: ${currentURL}`);
            throw new Error(`Test Failed: Anchor with label  not found or not clickable.`);
          }
        }
         async clickAnchorByLabelT(labelText) {
          const anchorLocator = this.page.locator(`//p[normalize-space()='${labelText}']`);
          try {
            await anchorLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(` Found label: '${labelText}' `);
          //  await anchorLocator.click();
          } catch (error) {
          //  const currentURL = this.page.url();
            console.error(` Failed to find or click anchor with label, clicking... `);
          //  console.error(` Current URL: ${currentURL}`);
            throw new Error(`Test Failed: Anchor with label  not found or not clickable.`);
          }
        }
          async clickAnchorByLabel0() {
          const anchorLocator = this.page.locator(`//ul[@class='d-flex justify-content-around']//a[@class='inner_link active'][normalize-space()='Details']`);
          try {
            await anchorLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(` Found label: Details `);
            await anchorLocator.click();
          } catch (error) {
          //  const currentURL = this.page.url();
            console.error(` Failed to find or click anchor with label, clicking... `);
          //  console.error(` Current URL: ${currentURL}`);
            throw new Error(`Test Failed: Anchor with label  not found or not clickable.`);
          }
        }

        async clickAnchorByLabel2() {
          const anchorLocator = this.page.locator(`//a[@href='#'][normalize-space()='Details']`);
          try {
            await anchorLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(` Found label: Details `);
            await anchorLocator.click();
          } catch (error) {
          //  const currentURL = this.page.url();
            console.error(` Failed to find or click anchor with label, clicking... `);
          //  console.error(` Current URL: ${currentURL}`);
            throw new Error(`Test Failed: Anchor with label  not found or not clickable.`);
          }
        }  

        
        //TextandCheckbox
        async TextandCheckbox(labelText, CheckBoxT) {
          const TextLocator = this.page.locator(`//label[normalize-space()='${labelText}']`);
          const CheckLocator = this.page.locator(`//input[@id='${CheckBoxT}']`);
          const SaveButton = this.page.locator("//div[@class='container-fluid p-0']//button[@class='form_button black_button'][normalize-space()='Save']");
          const SuccessMessage = this.page.locator(".detail_inner_content .success_message");
        //div[@class='custom-control custom-checkbox']//input[@id='sales-order']  


        //div[@class='voucher_inner_content']//button[@class='form_button black_button'][normalize-space()='Save']
          try {
            // Wait for the text to be visible and print it
            await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
           const textContent = await TextLocator.innerText();
           console.log(`Found Text: "${textContent}"`);
        
            // Wait for the checkbox to be visible
            await CheckLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(`Found Checkbox for label "${CheckBoxT}"`);
        
            // Ensure checkbox is enabled
            const isEnabled = await CheckLocator.isEnabled();
            if (!isEnabled) {
              throw new Error(`Checkbox "${labelText}" is not enabled`);
            }
        
            // Check current checkbox state and toggle if needed
            const isChecked = await CheckLocator.isChecked();
            if (isChecked) {
              console.log(`Checkbox "${labelText}" is already checked.`);
              await CheckLocator.uncheck();
              console.log(`Checkbox "${labelText}" is  unchecked.`);
            } else {
              console.log(`Checkbox "${labelText}" is unchecked. Checking it now...`);
              await CheckLocator.check();
              console.log(`Checkbox "${labelText}" has been checked.`);
            }
        
            // Click the Save button
            await SaveButton.waitFor({ state: 'visible', timeout: 5000 });
            await SaveButton.click();
            console.log("Save button clicked.");
        
            // Wait for success message
            await SuccessMessage.waitFor({ state: 'visible', timeout: 5000 });
            const successText = await SuccessMessage.innerText();
            console.log(`Success message displayed: "${successText}"`);
        
          } catch (error) {
            console.error(`Failed at step with label "${labelText}": ${error.message}`);
            throw new Error(`Test Failed: ${error.message}`);
          }
        }
     
        //label[contains(text(),'Regular')]/preceding-sibling::input[@type='radio']
        async TextandCheckbox3(labelText, CheckBoxT) {
          const TextLocator = this.page.locator(`//h3[normalize-space()='${labelText}']`);
          const CheckLocator = this.page.locator(`(//label[normalize-space()='${CheckBoxT}'])[1]`);

          const SaveButton = this.page.locator("//div[@class='container-fluid p-0']//button[@class='form_button black_button'][normalize-space()='Save']");
          const SuccessMessage = this.page.locator(".detail_inner_content .success_message");
        
          try {
            // Wait for the text to be visible and print it
            await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
            const textContent = await TextLocator.innerText();
            console.log(`Found Text: "${textContent}"`);
        
            // Wait for the checkbox to be visible
            await CheckLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(`Found Checkbox for label "${CheckBoxT}"`);
        
            // Ensure checkbox is enabled
            const isEnabled = await CheckLocator.isEnabled();
            if (!isEnabled) {
              throw new Error(`Checkbox "${labelText}" is not enabled`);
            }
        
            // Toggle checkbox state
            const isChecked = await CheckLocator.isChecked();
            if (isChecked) {
              console.log(`Checkbox "${labelText}" is currently checked`);
             // await CheckLocator.uncheck();
             // console.log(`Checkbox "${labelText}" has been unchecked.`);
            } else {
              console.log(`Checkbox "${labelText}" is currently unchecked. Checking it...`);
              await CheckLocator.check();
              console.log(`Checkbox "${labelText}" has been checked.`);
            }
        
            // Click the Save button
            await SaveButton.waitFor({ state: 'visible', timeout: 5000 });
            await SaveButton.click();
            console.log("Save button clicked.");
        
            // Wait for success message
            await SuccessMessage.waitFor({ state: 'visible', timeout: 2000 });
            const successText = await SuccessMessage.innerText();
            console.log(`Success message displayed: "${successText}"`);
        
          } catch (error) {
            console.error(`Failed at step with label "${labelText}": ${error.message}`);
            throw new Error(`Test Failed: ${error.message}`);
          }
        }  
        
        
        async TextandCheckbox1(labelText, CheckBoxT, optionIndex,Index) {
          const TextLocator = this.page.locator(`//label[normalize-space()='${labelText}']`);
          const CheckLocator = this.page.locator(`//input[@id='${CheckBoxT}']`);
          const SaveButton = this.page.locator("//div[@class='container-fluid p-0']//button[@class='form_button black_button'][normalize-space()='Save']");
          const SuccessMessage = this.page.locator(".detail_inner_content .success_message");
        //  const Dropdown = this.page.locator("xpath=(.//select[@class='configuration_select invoice_detail_bank'])[1]//option");
        //  this.page.locator("xpath=(.//select[@class='configuration_select invoice_detail_bank'])[1]//option");
        const Dropdown = this.page.locator(`(//select[@class='configuration_select invoice_detail_bank'])[${Index}]`);
        
          try {
            // ✅ Wait for and log the label
            await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
            const textContent = await TextLocator.innerText();
            console.log(`Found Text: "${textContent}"`);
        
            // ✅ Wait for and validate checkbox
            await CheckLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(`Found Checkbox with id "${CheckBoxT}"`);
        
            const isEnabled = await CheckLocator.isEnabled();
            if (!isEnabled) throw new Error(`Checkbox "${labelText}" is not enabled`);
        
            const isChecked = await CheckLocator.isChecked();
            if (!isChecked) {
              console.log(`Checkbox "${labelText}" is unchecked. Checking it...`);
              await CheckLocator.check();
            } else {
              console.log(`Checkbox "${labelText}" is already checked.`);
            }
        
            // ✅ Wait for and click the dropdown to open it
            await Dropdown.waitFor({ state: 'visible', timeout: 5000 });
            const isDropdownEnabled = await Dropdown.isEnabled();
            if (!isDropdownEnabled) throw new Error("Dropdown is disabled.");
            await Dropdown.click();
          
            // ✅ Get and print all options
            const options = await Dropdown.locator('option').allTextContents();
            console.log("Dropdown options:");
            options.forEach((opt, i) => console.log(`${i}: ${opt}`));
        
            // ✅ Validate and select option by index
            if (optionIndex < 0 || optionIndex >= options.length) {
              throw new Error(`Invalid index ${optionIndex}. Only ${options.length} options available.`);
            }
            const selectedOption = options[optionIndex];
            await Dropdown.selectOption({ index: optionIndex });
            console.log(`Selected option [${optionIndex}]: ${selectedOption}`);
        
            // ✅ Click Save
            await SaveButton.waitFor({ state: 'visible', timeout: 5000 });
            await SaveButton.click();
            console.log("Save button clicked.");
        
            // ✅ Wait for success message
            await SuccessMessage.waitFor({ state: 'visible', timeout: 2000 });
            const successText = await SuccessMessage.innerText();
            console.log(`Success message: "${successText}"`);
        
          } catch (error) {
            console.error(`Failed at step with label "${labelText}": ${error.message}`);
            throw new Error(`Test Failed: ${error.message}`);
          }
        }
       //span[normalize-space()='Date']
      async TextandCheckbox24(labelText, checkBoxIndex) {
  const TextLocator = this.page.locator(`//span[normalize-space()='${labelText}']`);
  const InputLocator = this.page.locator(`(//input[@type='checkbox'])[${checkBoxIndex}]`);
  const ToggleSpanLocator = this.page.locator(`(//span[@class='slider round'])[${checkBoxIndex}]`);

  try {
    await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
    const textContent = await TextLocator.innerText();
    console.log(` Found Text: "${textContent}"`);

    await ToggleSpanLocator.scrollIntoViewIfNeeded();

    const isEnabled = await ToggleSpanLocator.isEnabled();
    if (!isEnabled) throw new Error(` Toggle at index ${checkBoxIndex} is not enabled.`);

    await InputLocator.waitFor({ state: 'attached', timeout: 5000 });
    const isChecked = await InputLocator.isChecked();
    if (isChecked) {
      console.log(`☑️ Toggle ${checkBoxIndex} is ON. Turning it OFF...`);
    } else {
      console.log(`☑️ Toggle ${checkBoxIndex} is OFF. Turning it ON...`);
    }
 //const SaveButton = this.page.locator("//div[@class='configurations_tabing_inner_content']//div[@class='block']//div[@class='invoice_template_content']//button[@class='form_button black_button'][normalize-space()='Save']");
 // const SuccessMessage = this.page.locator(".configurations_tabing_inner_content div:nth-child(1) .invoice_template_content .success_message");

    await ToggleSpanLocator.click({ force: true });
    await this.utils.saveAndVerifySuccessOutDetails(
      "//div[@class='configurations_tabing_inner_content']//div[@class='block']//div[@class='invoice_template_content']//button[@class='form_button black_button'][normalize-space()='Save']",
      ".configurations_tabing_inner_content div:nth-child(1) .invoice_template_content .success_message"
    );
  } catch (error) {
    console.error(` Error on label "${labelText}": ${error.message}`);
    throw new Error(`Test Failed: ${error.message}`);
  }
}
 async TextandCheckbox25(labelText, checkBoxIndex) {
  const TextLocator = this.page.locator(`//span[normalize-space()='${labelText}']`);
  const InputLocator = this.page.locator(`(//input[@type='checkbox'])[${checkBoxIndex}]`);
  const ToggleSpanLocator = this.page.locator(`(//span[@class='slider round'])[${checkBoxIndex}]`);

  try {
    await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
    const textContent = await TextLocator.innerText();
    console.log(` Found Text: "${textContent}"`);

    await ToggleSpanLocator.scrollIntoViewIfNeeded();

    const isEnabled = await ToggleSpanLocator.isEnabled();
    if (!isEnabled) throw new Error(` Toggle at index ${checkBoxIndex} is not enabled.`);

    await InputLocator.waitFor({ state: 'attached', timeout: 5000 });
    const isChecked = await InputLocator.isChecked();
    if (isChecked) {
      console.log(`☑️ Toggle ${checkBoxIndex} is ON. Turning it OFF...`);
    } else {
      console.log(`☑️ Toggle ${checkBoxIndex} is OFF. Turning it ON...`);
    }
 //const SaveButton = this.page.locator("//div[@class='configurations_tabing_inner_content']//div[@class='block']//div[@class='invoice_template_content']//button[@class='form_button black_button'][normalize-space()='Save']");
 // const SuccessMessage = this.page.locator(".configurations_tabing_inner_content div:nth-child(1) .invoice_template_content .success_message");

    await ToggleSpanLocator.click({ force: true });
    await this.utils.saveAndVerifySuccessOutDetails(
      "//div[@class='configurations_tabing_inner_content']//div[@class='block']//div[@class='invoice_template_content']//button[@class='form_button black_button'][normalize-space()='Save']",
      ".configurations_tabing_inner_content div:nth-child(2) .invoice_template_content .success_message"
    );
  } catch (error) {
    console.error(` Error on label "${labelText}": ${error.message}`);
    throw new Error(`Test Failed: ${error.message}`);
  }
}
        async TextandCheckbox6(labelText, CheckBoxT ,dynamicId, inputValue,inputValue1,inputValue2) {
          const TextLocator = this.page.locator(`//label[normalize-space()='${labelText}']`);
          const CheckLocator = this.page.locator(`//div[@class='custom-control custom-checkbox']//input[@id='${CheckBoxT}'] `);
          const SaveButton = this.page.locator("//div[@class='voucher_inner_content']//button[@class='form_button black_button'][normalize-space()='Save']");
          const SuccessMessage = this.page.locator(".voucher_inner_content .success_message"); 
          const numberLocator = this.page.locator(`//input[@id='${dynamicId}' and @type='number']`);
          
          
     
          //.detail_inner_content .success_message

          try {
            // Wait for the text to be visible and print it
            await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
           const textContent = await TextLocator.innerText();
           console.log(`Found Text: "${textContent}"`);
        
            // Wait for the checkbox to be visible
            await CheckLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(`Found Checkbox for label "${CheckBoxT}"`);
        
            // Ensure checkbox is enabled
            const isEnabled = await CheckLocator.isEnabled();
            if (!isEnabled) {
              throw new Error(`Checkbox "${labelText}" is not enabled`);
            }
        
            // Check current checkbox state and toggle if needed
            const isChecked = await CheckLocator.isChecked();
            if (isChecked) {
              console.log(`Checkbox "${labelText}" is already checked.`);
              await CheckLocator.uncheck();
               const numberLocator = this.page.locator(`//input[@id='${dynamicId}' and @type='number']`);
              await numberLocator.fill(inputValue);
              console.log(`Checkbox "${labelText}" is  unchecked.`);
            } else {
              console.log(`Checkbox "${labelText}" is unchecked. Checking it now...`);
              await CheckLocator.check();
              console.log(`Checkbox "${labelText}" has been checked.`);
              await numberLocator.fill(inputValue);
            }
        
            // Click the    Save button
            await SaveButton.waitFor({ state: 'visible', timeout: 5000 });
            await SaveButton.click();
            console.log("Save button clicked.");
        
            // Wait for success message
            await SuccessMessage.waitFor({ state: 'visible', timeout: 5000 });
            const successText = await SuccessMessage.innerText();
            console.log(`Success message displayed: "${successText}"`);
        
          } catch (error) {
            console.error(`Failed at step with label "${labelText}": ${error.message}`);
            throw new Error(`Test Failed: ${error.message}`);
          }
        }
async TextandCheckboxj(labelText, CheckBoxT ,dynamicId, inputValue,inputValue1,inputValue2) {
          const TextLocator = this.page.locator(`//label[normalize-space()='${labelText}']`);
          const CheckLocator = this.page.locator(`//div[@class='custom-control custom-checkbox']//input[@id='${CheckBoxT}'] `);
          const SaveButton = this.page.locator("//div[@class='voucher_inner_content']//button[@class='form_button black_button'][normalize-space()='Save']");
          const SuccessMessage = this.page.locator(".voucher_inner_content .success_message"); 
          const numberLocator = this.page.locator(`//input[@id='${dynamicId}' and @type='number']`);
          const prefixLocator = this.page.locator(`//tbody/tr[1]/td[2]/input[1]`);
       const suffixLocator = this.page.locator(`//tbody/tr[1]/td[4]/input[1]`);
          
     
          //.detail_inner_content .success_message

          try {
            // Wait for the text to be visible and print it
            await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
           const textContent = await TextLocator.innerText();
           console.log(`Found Text: "${textContent}"`);
        
            // Wait for the checkbox to be visible
            await CheckLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(`Found Checkbox for label "${CheckBoxT}"`);
        
            // Ensure checkbox is enabled
            const isEnabled = await CheckLocator.isEnabled();
            if (!isEnabled) {
              throw new Error(`Checkbox "${labelText}" is not enabled`);
            }
        
            // Check current checkbox state and toggle if needed
            const isChecked = await CheckLocator.isChecked();
            if (isChecked) {
              console.log(`Checkbox "${labelText}" is already checked.`);
              await CheckLocator.uncheck();
              await numberLocator.fill(inputValue);
              await prefixLocator.fill(inputValue1);
              await suffixLocator.fill(inputValue2);
              console.log(`Checkbox "${labelText}" is  unchecked.`);
            } else {
              console.log(`Checkbox "${labelText}" is unchecked. Checking it now...`);
              await CheckLocator.check();
              console.log(`Checkbox "${labelText}" has been checked.`);
             // await numberLocator.fill(inputValue);
            }
        
            // Click the Save button
            await SaveButton.waitFor({ state: 'visible', timeout: 5000 });
            await SaveButton.click();
            console.log("Save button clicked.");
        
            // Wait for success message
            await SuccessMessage.waitFor({ state: 'visible', timeout: 5000 });
            const successText = await SuccessMessage.innerText();
            console.log(`Success message displayed: "${successText}"`);
        
          } catch (error) {
            console.error(`Failed at step with label "${labelText}": ${error.message}`);
            throw new Error(`Test Failed: ${error.message}`);
          }
        }


        async CheckBoxCount() {


    const checkboxes = this.page.locator("//div[contains(@class,'voucher_inner')]//tr//td[1]//input");
    const count = await checkboxes.count();
    console.log(`Total checkboxes found: ${count}`);
  
    let updated = 0;
  
    for (let i = 0; i < count; i++) {
      const checkbox = checkboxes.nth(i);
      const isChecked = await checkbox.isChecked();
      const isEnabled = await checkbox.isEnabled();
  
      console.log(`Checkbox ${i + 1}: ${isChecked ? 'Checked' : 'Not Checked'}, ${isEnabled ? 'Enabled' : 'Disabled'}`);
  
      if (!isChecked && isEnabled) {
        await checkbox.check();
        console.log(`Checkbox ${i + 1} was unchecked and is now checked.`);
        updated++;
      }
    }
  
    console.log(`Total checkboxes updated (newly checked): ${updated}`);
  
    // Final validation: all must be checked
    for (let i = 0; i < count; i++) {
      const checkbox = checkboxes.nth(i);
      expect(await checkbox.isChecked(), `Checkbox ${i + 1} is not checked`).toBeTruthy();
    }

  }
  


  
 

async TextandCheckboxNew66(labelText) {
  const LabelLocator = this.page.locator(`//label[normalize-space()='${labelText}']`);
  const SaveButton = this.page.locator("//div[@class='block']//div[@class='block']//button[@class='form_button black_button'][normalize-space()='Save']");
  const VisibleSuccessMessages = this.page.locator('.invoice_template_content .success_message:visible');

  try {
    await LabelLocator.waitFor({ state: 'visible', timeout: 5000 });
    console.log(` Label found: "${labelText}"`);

    await LabelLocator.click();
    console.log(` Clicked label: "${labelText}"`);

    await SaveButton.waitFor({ state: 'visible', timeout: 5000 });
    await SaveButton.click();
    console.log(" Clicked Save button");

    // Wait for any post-save loading/network activity to finish
    await this.page.waitForLoadState('networkidle');

    // Wait explicitly for success message to appear
    await VisibleSuccessMessages.first().waitFor({ state: 'visible', timeout: 5000 });

    const messageText = await VisibleSuccessMessages.first().innerText();
    console.log(` Success message: "${messageText}"`);

  } catch (error) {
    console.error(` Failed at label "${labelText}": ${error.message}`);
    throw new Error(`Test Failed at "${labelText}": ${error.message}`);
  }
}

//(//input[@type='file'])[1]   

async verifyAndUploadFileIfEnabled12(index, filePath,index1) {
  try {
    const browseField = this.page.locator(`(//input[@type="file"])[${index}]`);

    // Try checking if browse field is visible and enabled
    try {
      await expect(browseField).toBeVisible({ timeout: 3000 });
      await expect(browseField).toBeEnabled();
      console.log(`Browse field at index ${index} is visible and enabled.`);
    } catch (initialVisibilityError) {
      console.warn(` Browse field at index ${index} not visible. Attempting recovery...`);
      
      // Click close (×) button if visible
      const closeButton = this.page.locator(`(//button[@class='remove_logo deleteImage'])[${index1}]`);
      if (await closeButton.isVisible()) {
        await closeButton.click();
        await closeButton.click();
        console.log(' Clicked close  button to reset the upload modal.');
        await this.page.waitForTimeout(1000); // slight delay before retry
      }

      // Retry visibility check
      await expect(browseField).toBeVisible({ timeout: 5000 });
      await expect(browseField).toBeEnabled();
      console.log(` Browse field at index ${index} is now visible and enabled after retry.`);
    }

    // Upload the file
    await browseField.setInputFiles(filePath);
    console.log(` File uploaded: ${filePath}`);

    // Check for any visible error messages
    //for (const selector of errorLocators) {
      const errorLocator = this.page.locator("//span[@class='error-validation-vch_no']");
      if (await errorLocator.isVisible()) {
        const errorText = await errorLocator.innerText();
        console.log(` Upload Error: ${errorText}`);
        throw new Error(`Test Failed: Upload failed due to error - "${errorText}"`);
      }
   // }

    // Proceed to save and verify success
    await this.utils.saveAndVerifySuccessOutDetails(
      "//div[@class='logo_inner_content']//button[@class='form_button black_button'][normalize-space()='Save']",
      ".logo_inner_content .success_message"
    );

  } catch (error) {
    throw new Error(`Test Failed: Upload process or save failed.\n${error}`);
  }
}

 

  async verifyBrowseFieldVisibleAndEnabled(Index) {
    try {
      const browseField = this.page.locator(`(//input[@type="file"])[${Index}]`);
      await expect(browseField).toBeVisible();
      await expect(browseField).toBeEnabled();
    } catch (error) {
      throw new Error(`Test Failed: Browse File field is not visible or not enabled.\n${error}`);
    }
  }

  async verifyBrowseFieldIsEmpty() {
    try {
      const browseField = this.page.locator('input[type="file"]');
      const value = await browseField.inputValue();
      expect(value).toBe('');
    } catch (error) {
      throw new Error(`Test Failed: Browse File field is not empty for new user.\n${error}`);
    }
  }

  async verifyHoverMessageOnBrowseField(expectedMessage) {
    try {
      const browseField = this.page.locator('input[type="file"]');
      await browseField.hover();
      const tooltip = this.page.locator('[role="tooltip"], .hover-msg, .hint-msg');
      await expect(tooltip).toContainText(expectedMessage);
    } catch (error) {
      throw new Error(`Test Failed: Hover message did not match expected text.\n${error}`);
    }
  }

  async uploadValidFileAndSave(filePath) {
    try {
      await this.page.setInputFiles('input[type="file"]', filePath);
      await this.page.getByRole('button', { name: /save/i }).click();
      await expect(this.page.locator('.success-msg, [role="alert"]')).toContainText(/success/i);
    } catch (error) {
      throw new Error(`Test Failed: Valid file upload or Save failed.\n${error}`);
    }
  }

  async removeUploadedFileAndVerifyReset() {
    try {
      const removeBtn = this.page.locator('[aria-label="Remove"], .remove-icon, .remove-logo');
      await removeBtn.click();
      const browseField = this.page.locator('input[type="file"]');
      await expect(browseField).toBeVisible();
      const value = await browseField.inputValue();
      expect(value).toBe('');
    } catch (error) {
      throw new Error(`Test Failed: Removing uploaded file did not reset the field.\n${error}`);
    }
  }

  async uploadInvalidSizeFile(filePath) {
    try {
      await this.page.setInputFiles('input[type="file"]', filePath);
      await expect(this.page.locator('.error-msg, [role="alert"]')).toContainText(/file size/i);
    } catch (error) {
      throw new Error(`Test Failed: Invalid file size did not trigger expected error.\n${error}`);
    }
  }

  async editAndSaveUploadedFile(filePath) {
    try {
      await this.page.setInputFiles('input[type="file"]', filePath);
      await this.page.getByRole('button', { name: /save/i }).click();
      await expect(this.page.locator('.success-msg, [role="alert"]')).toContainText(/success/i);
    } catch (error) {
      throw new Error(`Test Failed: Editing and saving uploaded file failed.\n${error}`);
    }
  }

  async uploadInvalidFormatFile(filePath) {
    try {
      await this.page.setInputFiles('input[type="file"]', filePath);
      await expect(this.page.locator('.error-msg, [role="alert"]')).toContainText(/file format/i);
    } catch (error) {
      throw new Error(`Test Failed: Invalid file format did not trigger expected error.\n${error}`);
    }
  }




  

  async TextandCheckdeclaration4(labelText, CheckBoxT) {
    const TextLocator = this.page.locator(`//label[normalize-space()='Show Narration']`);
    const CheckLocator = this.page.locator(`//input[@id='ledgernarration']`);
   


  //div[@class='voucher_inner_content']//button[@class='form_button black_button'][normalize-space()='Save']
    try {
      // Wait for the text to be visible and print it
      await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
     const textContent = await TextLocator.innerText();
     console.log(`Found Text: "${textContent}"`);
  
      // Wait for the checkbox to be visible
      await CheckLocator.waitFor({ state: 'visible', timeout: 5000 });
      console.log(`Found Checkbox for label "${CheckBoxT}"`);
  
      // Ensure checkbox is enabled
      const isEnabled = await CheckLocator.isEnabled();
      if (!isEnabled) {
        throw new Error(`Checkbox "${labelText}" is not enabled`);
      }
  
      // Check current checkbox state and toggle if needed
      const isChecked = await CheckLocator.isChecked();
      if (isChecked) {
        console.log(`Checkbox "${labelText}" is already checked.`);
        await CheckLocator.uncheck();
        console.log(`Checkbox "${labelText}" is  unchecked.`);
      } else {
        console.log(`Checkbox "${labelText}" is unchecked. Checking it now...`);
        await CheckLocator.check();
        console.log(`Checkbox "${labelText}" has been checked.`);
      }
      await this.utils.saveAndVerifySuccessOutDetails(
        "//div[@class='ledger_report_content']//button[@class='form_button black_button'][normalize-space()='Save']",
        ".ledger_report_content .success_message"
      );
      
  
    } catch (error) {
      console.error(`Failed at step with label "${labelText}": ${error.message}`);
      throw new Error(`Test Failed: ${error.message}`);
    }
  }   
   
//body//div[@id='app']//div[@class='block']//div[@class='block']//div[@class='row']//div[1]//div[1]//div[1]//div[1]//input[1]
async TextandCheckboxupload(labelText, CheckBoxT) {
          const TextLocator = this.page.locator(`//body//div[@id='app']//div[@class='block']//div[@class='block']//div[@class='row']//div[1]//div[1]//div[1]//div[1]//input[1]`);
        //  const CheckLocator = this.page.locator(`(//label[normalize-space()='${CheckBoxT}'])[1]`);

          
        
          try {
            // Wait for the text to be visible and print it
            await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
            const textContent = await TextLocator.innerText();
            console.log(`Found Text: "${textContent}"`);
        
            // Wait for the checkbox to be visible
            await CheckLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(`Found Checkbox for label "${CheckBoxT}"`);
        
            // Ensure checkbox is enabled
            const isEnabled = await CheckLocator.isEnabled();
            if (!isEnabled) {
              throw new Error(`Checkbox "${labelText}" is not enabled`);
            }
        
            // Toggle checkbox state
            const isChecked = await CheckLocator.isChecked();
            if (isChecked) {
              console.log(`Checkbox "${labelText}" is currently checked`);
            
            } else {
              console.log(`Checkbox "${labelText}" is currently unchecked. Checking it...`);
              await CheckLocator.check();
              console.log(`Checkbox "${labelText}" has been checked.`);
            }
        
            // Click the Save button
          
        
          } catch (error) {
            console.error(`Failed at step with label "${labelText}": ${error.message}`);
            throw new Error(`Test Failed: ${error.message}`);
          }
        }  
























  async TextandCheckdeclaration(labelText, CheckBoxT) {
    const TextLocator = this.page.locator(`//label[normalize-space()='${labelText}']`);
    const CheckLocator = this.page.locator(`//input[@id='${CheckBoxT}']`);
   


  //div[@class='voucher_inner_content']//button[@class='form_button black_button'][normalize-space()='Save']
    try {
      // Wait for the text to be visible and print it
      await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
     const textContent = await TextLocator.innerText();
     console.log(`Found Text: "${textContent}"`);
  
      // Wait for the checkbox to be visible
      await CheckLocator.waitFor({ state: 'visible', timeout: 5000 });
      console.log(`Found Checkbox for label "${CheckBoxT}"`);
  
      // Ensure checkbox is enabled
      const isEnabled = await CheckLocator.isEnabled();
      if (!isEnabled) {
        throw new Error(`Checkbox "${labelText}" is not enabled`);
      }
  
      // Check current checkbox state and toggle if needed
      const isChecked = await CheckLocator.isChecked();
      if (isChecked) {
        console.log(`Checkbox "${labelText}" is already checked.`);
        await CheckLocator.uncheck();
        console.log(`Checkbox "${labelText}" is  unchecked.`);
      } else {
        console.log(`Checkbox "${labelText}" is unchecked. Checking it now...`);
        await CheckLocator.check();
        console.log(`Checkbox "${labelText}" has been checked.`);
      }
  
      // Click the Save button
      await SaveButton.waitFor({ state: 'visible', timeout: 5000 });
      await SaveButton.click();
      console.log("Save button clicked.");
  
      // Wait for success message
      await SuccessMessage.waitFor({ state: 'visible', timeout: 5000 });
      const successText = await SuccessMessage.innerText();
      console.log(`Success message displayed: "${successText}"`);
  
    } catch (error) {
      console.error(`Failed at step with label "${labelText}": ${error.message}`);
      throw new Error(`Test Failed: ${error.message}`);
    }
  }      //label[normalize-space()='Customized Declaration']
//div[@class='block']//div[@class='block']//button[@class='form_button black_button'][normalize-space()='Save']
//input[@placeholder='Sales Header']
//lable[normalize-space()='Sales Header']
 async TextandCheckbox67( Header, placeholder, inputValue) {
        const TextLocator = this.page.locator(`//label[normalize-space()='Customized Invoice Header']`);
          const CheckLocator = this.page.locator(`//input[@id='invoiceheader']`);
          const HeaderLocator = this.page.locator(`//lable[normalize-space()='${Header}']`);
          const SaveButton = this.page.locator("//div[@class='block']//div[@class='block']//button[@class='form_button black_button'][normalize-space()='Save']");
          const SuccessMessage = this.page.locator(".invoice_template_content .success_message:visible"); 
          const placeholderLocator = this.page.locator(`//input[@placeholder='${placeholder}']`);

          try {
            // Wait for the text to be visible and print it
            await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
           const textContent = await TextLocator.innerText();
           console.log(`Found Text: "${textContent}"`);
        
            // Wait for the checkbox to be visible
            await CheckLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(`Found Checkbox for label `);
        
            // Ensure checkbox is enabled
            const isEnabled = await CheckLocator.isEnabled();
            if (!isEnabled) {
              throw new Error(`Checkbox  is not enabled`);
            }
        
            // Check current checkbox state and toggle if needed
            const isChecked = await CheckLocator.isChecked();
            if (isChecked) {
              console.log(`Checkbox  is already checked.`);
              const HeaderText = await HeaderLocator.innerText();
               console.log(`Text Field Enabled: ${HeaderText}`);
             const isEnabled1 = await placeholderLocator.isEnabled();
              console.log(`Text Field Enabled: ${isEnabled1}`);
               console.log(`Checkbox  is  checked.`);
                
                 await placeholderLocator.fill("");
          await this.page.waitForTimeout(2000);
               const placeholderText = await placeholderLocator.innerText();
              //  console.log(`Placeholder Text: "${placeholderText}"`);
              await placeholderLocator.fill(inputValue);
            
            } else {
              console.log(`Checkbox  is not checked.`);
              await CheckLocator.check();
              console.log(`Checkbox  has been checked.`);
                const isEnabled1 = await placeholderLocator.isEnabled();
               console.log(`Text Field Enabled: ${isEnabled1}`);
               await placeholderLocator.fill("");
          await this.page.waitForTimeout(2000);
                  const  placeholderText = await placeholderLocator.innerText();
            // console.log(`Placeholder Text: "${placeholderText}"`);
            await placeholderLocator.fill(inputValue);
         
              
         
            }
        
            // Click the Save button
            await SaveButton.waitFor({ state: 'visible', timeout: 5000 });
            await SaveButton.click();
            console.log("Save button clicked.");
        
   // const messageText = await VisibleSuccessMessages.first().innerText();
            // Wait for success message
         await SuccessMessage.first().waitFor({ state: 'visible', timeout: 5000 });
            const successText = await SuccessMessage.first().innerText();
            console.log(`Success message displayed: "${successText}"`);
        
          } catch (error) {
            console.error(`Failed at step with label: ${error.message}`);
            throw new Error(`Test Failed: ${error.message}`);
          }
        }

        //input[@id='customizexdeclaration']

 async TextandCheckboxd(inputValue) {
  const TextLocator = this.page.locator("//label[normalize-space()='Customized Declaration']");
  const CheckLocator = this.page.locator("//input[@id='customizexdeclaration']");
  const SaveButton = this.page.locator("//div[@class='block']//div[@class='block']//button[@class='form_button black_button'][normalize-space()='Save']");
  const SuccessMessage = this.page.locator(".invoice_template_content .success_message:visible");
  const placeholderLocator = this.page.locator("//textarea[@placeholder='Content Here']");
//div[@class='block']//div[@class='block']//button[@class='form_button black_button'][normalize-space()='Save']
  try {
    // Validate inputValue
    if (typeof inputValue !== 'string') {
      throw new Error(`Invalid inputValue: expected string but got "${inputValue}"`);
    }

    // Wait for the label text
    await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
    const textContent = await TextLocator.innerText();
    console.log(`Found Text: "${textContent}"`);

    // Wait for the checkbox
    await CheckLocator.waitFor({ state: 'visible', timeout: 5000 });
    console.log(`Found Checkbox`);

    // Ensure checkbox is enabled
    if (!(await CheckLocator.isEnabled())) {
      throw new Error(`Checkbox is not enabled`);
    }

    // Check current checkbox state
    const isChecked = await CheckLocator.isChecked();
    if (!isChecked) {
      console.log("Checkbox is not checked. Checking it...");
      await CheckLocator.check();
    } else {
      console.log("Checkbox is already checked.");
    }

    // Ensure text field is enabled
    if (!(await placeholderLocator.isEnabled())) {
      throw new Error(`Text area is not enabled`);
    }

    // Clear and fill textarea
    await placeholderLocator.fill('');
    await this.page.waitForTimeout(1000); // Optional wait
    await placeholderLocator.fill(inputValue);
    console.log(`Filled text area with: "${inputValue}"`);

    // Save
    await SaveButton.waitFor({ state: 'visible', timeout: 5000 });
    await SaveButton.click();
    console.log("Save button clicked.");

    // Wait for success message
    await SuccessMessage.first().waitFor({ state: 'visible', timeout: 5000 });
    const successText = await SuccessMessage.first().innerText();
    console.log(`Success message displayed: "${successText}"`);

  } catch (error) {
    console.error(`Failed at step with label: ${error.message}`);
    throw new Error(`Test Failed: ${error.message}`);
  }
}
//div[@class='from_to_days mb-3']//div[1]//input[1]
//div[@class='from_to_days mb-3']//div[1]//input[1]

//div[@class='from_to_days mb-3']//div//input[@placeholder='45']
async TextandCheckboxv(inputValue) {
  const TextLocator = this.page.locator("//label[normalize-space()='Customized Days']");
  const CheckLocator = this.page.locator("//input[@id='CustomizedDays ']");
  const errormessage = this.page.locator("//span[@class='error-validation-vch_no']");
  const placeholderLocator = this.page.locator("//div[@class='from_to_days mb-3']//div[1]//input[1]");

  try {
    // ✅ Validate input type
    if (typeof inputValue !== 'string') {
      throw new Error(`Invalid inputValue: expected string but got "${inputValue}"`);
    }

    // ✅ Wait for label text
    await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
    const textContent = await TextLocator.innerText();
    console.log(` Found Text: "${textContent}"`);

    // ✅ Wait for checkbox
    await CheckLocator.waitFor({ state: 'visible', timeout: 5000 });
    console.log(` Found Checkbox`);

    // ✅ Check if checkbox is enabled
    if (!(await CheckLocator.isEnabled())) {
      throw new Error(`Checkbox is not enabled`);
    }

    // ✅ Check or leave checkbox
    const isChecked = await CheckLocator.isChecked();
    if (!isChecked) {
      console.log(" Checkbox is not checked. Checking it...");
      await CheckLocator.check();
    } else {
      console.log(" Checkbox is already checked.");
    }

    // ✅ Check if text input is enabled
    if (!(await placeholderLocator.isEnabled())) {
      throw new Error(`Text input is not enabled`);
    }

    // ✅ Clear and fill text input
    await placeholderLocator.fill('');
    await this.page.waitForTimeout(500);
    await placeholderLocator.fill(inputValue);
    console.log(` Filled text area with: "${inputValue}"`);

    // ✅ If input is invalid
    if (inputValue === "0" || inputValue.trim() === "") {
      try {
        await errormessage.waitFor({ state: 'visible', timeout: 3000 });
        const errormessageText = await errormessage.innerText();
        console.error(` Invalid input. Error shown: "${errormessageText}"`);
        throw new Error(`Test Failed: Invalid input "${inputValue}" triggered error: "${errormessageText}"`);
      } catch {
        throw new Error(`Test Failed: Invalid input "${inputValue}" but no error toast appeared`);
      }
    } else {
      // ✅ Valid input - Save and verify success
      await this.utils.saveAndVerifySuccessOutDetails(
        "//div[@class='configurations_tabing_inner_content']//div[@class='block']//div[@class='invoice_template_content']//button[@class='form_button black_button'][normalize-space()='Save']",
        ".tab-content div:nth-child(2) .configurations_tabing_inner_content div:nth-child(3) .invoice_template_content .success_message"
      );
    }

  } catch (error) {
    console.error(` Test failed: ${error.message}`);
    throw new Error(`Test Failed: ${error.message}`);
  }
}

/*
async TextandCheckbox( inputValue) {
          const TextLocator = this.page.locator(`//label[normalize-space()='Show Narration']`);
          const CheckLocator = this.page.locator(`//input[@id='ledgernarration']`);
          

          try {
            // Wait for the text to be visible and print it
            await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
           const textContent = await TextLocator.innerText();
           console.log(`Found Text: "${textContent}"`);
        
            // Wait for the checkbox to be visible
            await CheckLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(`Found Checkbox for label `);
        
            // Ensure checkbox is enabled
            const isEnabled = await CheckLocator.isEnabled();
            if (!isEnabled) {
              throw new Error(`Checkbox  is not enabled`);
            }
        
            // Check current checkbox state and toggle if needed
            const isChecked = await CheckLocator.isChecked();
            if (isChecked) {
              console.log(`Checkbox  is already checked.`);
             
            } 
            else {

              console.log(`Checkbox  is not checked.`);
            
         
            }
        
           
        
          } catch (error) {
            console.error(`Failed at step with label: ${error.message}`);
            throw new Error(`Test Failed: ${error.message}`);
          }
        }

*/


//input[@id='invoiceheader']

 async TextandCheckbox670( inputValue) {
          const TextLocator = this.page.locator(`//span[normalize-space()='Customized Invoice Header']`);
          const CheckLocator = this.page.locator(`//input[@id='invoiceheader'] `);
          const SaveButton = this.page.locator("//div[@class='block']//div[@class='block']//button[@class='form_button black_button'][normalize-space()='Save']");
           
          const placeholderLocator = this.page.locator(`//div[@class='row mt-3']//input`);
          

          try {
            // Wait for the text to be visible and print it
            await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
           const textContent = await TextLocator.innerText();
           console.log(`Found Text: "${textContent}"`);
        
            // Wait for the checkbox to be visible
            await CheckLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(`Found Checkbox for label `);
        
            // Ensure checkbox is enabled
            const isEnabled = await CheckLocator.isEnabled();
            if (!isEnabled) {
              throw new Error(`Checkbox  is not enabled`);
            }
        
            // Check current checkbox state and toggle if needed
            const isChecked = await CheckLocator.isChecked();
            if (isChecked) {
              console.log(`Checkbox  is already checked.`);
              await this.placeholderenabled()
             const  SaveButtonVisible = await SaveButton.isVisible();
              if (SaveButtonVisible) {
                
                console.log("Save button is  visible & Enabled");
              } else {
                console.log("Save button is not visible.");
              }
            } 
            else {

              console.log(`Checkbox  is not checked.`);
             await this.placeholderenabled()
              const SaveButtonVisible = await SaveButton.isVisible();
              if (SaveButtonVisible) {
                
                console.log("Save button is  visible & Enabled");
              } else {
                console.log("Save button is not visible.");
              }
              
         
            }
        
           
        
          } catch (error) {
            console.error(`Failed at step with label: ${error.message}`);
            throw new Error(`Test Failed: ${error.message}`);
          }
        }
async placeholderenabled() {
  const placeholderLocator = this.page.locator("//div[@class='row mt-3']//input");
  const count = await placeholderLocator.count();
  console.log(`Total placeholders found: ${count}`);

  let disabledCount = 0;

  for (let i = 0; i < count; i++) {
    const checkbox = placeholderLocator.nth(i);
    const isEnabled = await checkbox.isEnabled();

    if (!isEnabled) {
      console.log(` Placeholder ${i + 1} is Disabled`);
      disabledCount++;
    }
  }

  console.log(` Total disabled placeholders: ${disabledCount}`);
}


//select[@class='configuration_select invoice_detail_bank'])[2]
//lable[normalize-space()='View Outstanding By']   ,,    //div[@class='mb-3']//select[@class='configuration_select ml-0']
//div[@class='mb-3']//select[@class='configuration_select invoice_detail_bank']
 
async TextandCheckboxK(labelText, CheckBoxT, optionIndex, Index) {
  const TextLocator = this.page.locator(`//label[normalize-space()='${labelText}']`);
  const CheckLocator = this.page.locator(`//input[@id='${CheckBoxT}']`);
  const Dropdown = this.page.locator(`(//select[@class="configuration_select invoice_detail_bank"])[${Index}]`);

  try {
    await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
    const textContent = await TextLocator.innerText();
    console.log(` Found Text: "${textContent}"`);

    await CheckLocator.waitFor({ state: 'visible', timeout: 5000 });
    console.log(` Found Checkbox with id "${CheckBoxT}"`);

    const isEnabled = await CheckLocator.isEnabled();
    if (!isEnabled) throw new Error(`Checkbox "${labelText}" is not enabled`);

    const isChecked = await CheckLocator.isChecked();
    if (!isChecked) {
      console.log(` Checkbox "${labelText}" is unchecked. Checking it...`);
      await CheckLocator.check();
    } else {
      console.log(` Checkbox "${labelText}" is already checked.`);
    }

    await Dropdown.waitFor({ state: 'visible', timeout: 5000 });
    const isDropdownEnabled = await Dropdown.isEnabled();
    if (!isDropdownEnabled) throw new Error("Dropdown is disabled.");
    await Dropdown.click();

    const options = await Dropdown.locator('option').allTextContents();
    console.log(" Dropdown options:");
    options.forEach((opt, i) => console.log(`${i}: ${opt}`));

    if (optionIndex < 0 || optionIndex >= options.length) {
      throw new Error(`Invalid index ${optionIndex}. Only ${options.length} options available.`);
    }

    const selectedOption = options[optionIndex];
    await Dropdown.selectOption({ index: optionIndex });
    console.log(` Selected option [${optionIndex}]: ${selectedOption}`);

    // 🔁 Call the utility method for save + verify
    await this.saveAndVerifySuccessOutDetails();

  } catch (error) {
    console.error(` Failed at step with label "${labelText}": ${error.message}`);
    throw new Error(`Test Failed: ${error.message}`);
  }
}

async TextandCheckboxa(labelText,  optionIndex, Index) {
  const TextLocator = this.page.locator(`//lable[normalize-space()='${labelText}']`);
 // const CheckLocator = this.page.locator(`//input[@id='${CheckBoxT}']`);
  const Dropdown = this.page.locator(`//div[@class='mb-3']//select[@class='configuration_select ml-0']`);

  try {
    await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
    const textContent = await TextLocator.innerText();
    console.log(` Found Text: "${textContent}"`);

  


   
    await Dropdown.waitFor({ state: 'visible', timeout: 5000 });
    const isDropdownEnabled = await Dropdown.isEnabled();
    if (!isDropdownEnabled) throw new Error("Dropdown is disabled.");
    await Dropdown.click();

    const options = await Dropdown.locator('option').allTextContents();
    console.log(" Dropdown options:");
    options.forEach((opt, i) => console.log(`${i}: ${opt}`));

    if (optionIndex < 0 || optionIndex >= options.length) {
      throw new Error(`Invalid index ${optionIndex}. Only ${options.length} options available.`);
    }

    const selectedOption = options[optionIndex];
    await Dropdown.selectOption({ index: optionIndex });
    console.log(` Selected option [${optionIndex}]: ${selectedOption}`);

    // 🔁 Call the utility method for save + verify
    await this.saveAndVerifySuccessOutDetails();

  } catch (error) {
    console.error(` Failed at step with label "${labelText}": ${error.message}`);
    throw new Error(`Test Failed: ${error.message}`);
  }
}


/*async saveAndVerifySuccessOutDetails() {
  const SaveButton = this.page.locator("//div[@class='configurations_tabing_inner_content']//div[@class='block']//div[@class='invoice_template_content']//button[@class='form_button black_button'][normalize-space()='Save']");
  const SuccessMessage = this.page.locator(".configurations_tabing_inner_content div:nth-child(1) .invoice_template_content .success_message");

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
*/
async saveAndVerifySuccessUtilitiesMethod(saveLocatorStr, successLocatorStr) {
  const SaveButton = this.page.locator(saveLocatorStr);
  const SuccessMessage = this.page.locator(successLocatorStr);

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
 async performCheckboxAndSave() {
    // ✅ Call the save utility
    await this.saveAndVerifySuccessOutDetails(
      "//button[normalize-space()='Save']",
      ".configurations_tabing_inner_content div:nth-child(2) .invoice_template_content .success_message"
    );
  }

async saveAndVerifySuccessOutDetails() {
  const SaveButton = this.page.locator("//div[@class='configurations_tabing_inner_content']//div[@class='block']//div[@class='invoice_template_content']//button[@class='form_button black_button'][normalize-space()='Save']");
  const SuccessMessage = this.page.locator(".configurations_tabing_inner_content div:nth-child(1) .invoice_template_content .success_message");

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

      /*  async clickAndVerifyWithLabel({ labelText, elementType, elementIndex = 1, sectionLocator = this.page }) {
          const LabelLocator = sectionLocator.locator(`//h3[normalize-space()='${labelText}']`);
          let ClickLocator, InputLocator;
        
          // 🔁 Determine locators based on element type
          switch (elementType.toLowerCase()) {
            case 'toggle':
              ClickLocator = sectionLocator.locator(`(//span[@class='slider round'])[${elementIndex}]`);
              InputLocator = sectionLocator.locator(`(//span[@class='slider round'])[${elementIndex}]/preceding-sibling::input`);
              break;
        
            case 'checkbox':
              ClickLocator = sectionLocator.locator(`(//input[@type='checkbox'])[${elementIndex}]`);
              InputLocator = ClickLocator;
              break;
        
            case 'radio':
              ClickLocator = sectionLocator.locator(`(//label[contains(@for,'Radio')])[${elementIndex}]`);
              InputLocator = sectionLocator.locator(`(//input[@type='radio'])[${elementIndex}]`);
              break;
        
            default:
              throw new Error(`Unsupported element type: ${elementType}`);
          }
        
          const SaveButton = sectionLocator.locator("//button[@class='form_button black_button'][normalize-space()='Save']");
          const SuccessMessage = sectionLocator
            .locator("//div[contains(@class, 'success_message')]//p[normalize-space(.)='Data Saved Successfully!']")
            .first();
        
          try {
            await LabelLocator.waitFor({ state: 'visible', timeout: 5000 });
            console.log(`✅ Label "${labelText}" is visible.`);
        
            await InputLocator.waitFor({ state: 'attached', timeout: 5000 });
            const isChecked = await InputLocator.isChecked();
            console.log(`🔘 ${elementType} is currently ${isChecked ? 'checked' : 'unchecked'}.`);
        
            await ClickLocator.scrollIntoViewIfNeeded();
            await ClickLocator.click({ force: true });
            console.log(`🖱️ Clicked ${elementType} at index ${elementIndex}`);
        
            await SaveButton.waitFor({ state: 'visible', timeout: 5000 });
            await SaveButton.click();
            console.log("💾 Save button clicked.");
        
            await SuccessMessage.waitFor({ state: 'visible', timeout: 3000 });
            const successText = await SuccessMessage.innerText();
            console.log(`✅ Success message: "${successText}"`);
        
          } catch (error) {
            console.error(`❌ Error on label "${labelText}": ${error.message}`);
            throw new Error(`Test Failed on "${labelText}": ${error.message}`);
          }
        }
        
        */  
async plusicon() {
  const plusiocon = this.page.locator("//button[@class='header_plus_icon']");
const plusiconmodal = this.page.locator("//div[@class= 'header_icon_menu']");
const plusiconcross = this.page.locator("//button[normalize-space()='x']");
 
    await plusiocon.waitFor({ state: 'visible', timeout: 5000 });
    await plusiocon.click();
    console.log(" Back Entry  button clicked.");

    await plusiconmodal.waitFor({ state: 'visible', timeout: 2000 });
    const modalvisible = await plusiconmodal.isVisible();

    console.log(`Modal is visible : ${modalvisible}`);
        await this.page.waitForTimeout(3000);
     await plusiconcross.click();
  } catch (error) {
    console.error(` Modal verification failed: ${error.message}`);
    throw new Error(` Failed: ${error.message}`);
  }

          async TextandCheckbox2(labelText, checkBoxIndex) {
          const TextLocator = this.page.locator(`//h3[normalize-space()='${labelText}']`);
        
          // Associated input (for checking toggle state)
          const InputLocator = this.page.locator(`(//span[@class='slider round'])[${checkBoxIndex}]/preceding-sibling::input`);
        
          // Styled toggle span (for clicking)
          const ToggleSpanLocator = this.page.locator(`(//span[@class='slider round'])[${checkBoxIndex}]`);
        
        
          try {
            await TextLocator.waitFor({ state: 'visible', timeout: 5000 });
            const textContent = await TextLocator.innerText();
            console.log(`Found Text: "${textContent}"`);
        
            await InputLocator.waitFor({ state: 'attached', timeout: 5000 });
            console.log(`Checkbox input at index ${checkBoxIndex} found.`);
        
            await ToggleSpanLocator.scrollIntoViewIfNeeded();
        
            const isEnabled = await ToggleSpanLocator.isEnabled();
            if (!isEnabled) throw new Error(`Toggle at index ${checkBoxIndex} is not enabled.`);
        
            const isChecked = await InputLocator.isChecked();
            if (isChecked) {
              console.log(`Toggle at index ${checkBoxIndex} is ON. Turning it OFF...`);
            } else {
              console.log(`Toggle at index ${checkBoxIndex} is OFF. Turning it ON...`);
            }
        
            await ToggleSpanLocator.click({ force: true });
        
          } catch (error) {
            console.error(`Error on label "${labelText}": ${error.message}`);
            throw new Error(`Test Failed: ${error.message}`);
          }
        }
}

        
   
      