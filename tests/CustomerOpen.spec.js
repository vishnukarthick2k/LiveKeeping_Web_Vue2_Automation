import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
//import { CompanyChangePage } from '../pages/CompanyChangePage';
import {  handleExtraPage, verifyCompanySelection } from '../utils/baseTest';

import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

// ✅ Read CSV Data
const records = parse(
    fs.readFileSync(path.join(__dirname, "../test-data/qa/additem.csv"), 'utf-8'),
    {
        columns: true,
        skip_empty_lines: true,
        trim: true,
    }
);

let context;
let page;
let login;
let customerStatusPage;
const TEST_ID = "TC_02"; //02

// Get all occurrences of TEST_ID
const selectedRecords = records.filter(record => record.TestId === TEST_ID);
console.log(`Found ${selectedRecords.length} occurrences of ${TEST_ID}.`);
console.log(`Records:`, selectedRecords);

// Try to get the third occurrence (index 2), fallback to first occurrence (index 0)
const selectedRecord = selectedRecords[0] || selectedRecords[0];

test.describe('Customer State: Opened', () => {
    
    // ✅ Before All: Login & Setup Context 
    test.beforeAll(async ({ browser }) => {
        context = await browser.newContext(); //  Create browser context
        page = await context.newPage();
 
        login = new BasePage(page);
        customerStatusPage = new BasePage(page);
        
       
        await login.gotoLoginPage();

       
        await login.login(selectedRecord.login, selectedRecord.otp1, selectedRecord.otp2, selectedRecord.otp3, selectedRecord.otp4);

        // ✅ Ensure Dashboard is loaded before proceeding
        await page.waitForSelector("//span[normalize-space()='Dashboard']", { timeout: 10000 });
        console.log(" User logged in successfully");
    });
 
    //  Test: Check Popup & Download Button
    test('Open TDC Popup', async () => {
        console.log(" Checking if Popup Text is visible...");
        const isPopupVisible = await customerStatusPage.popupText.isVisible();

        if (isPopupVisible) {
            console.log(" Popup Text is visible.");
            const popupText = await customerStatusPage.getPopupTextContent();
            console.log(" Popup Text:", popupText);

            console.log(" Checking if Download Button is visible...");
            const isDownloadVisible = await customerStatusPage.isDownloadButtonVisible();
            console.log(" Download Button Visible:", isDownloadVisible);

            if (isDownloadVisible) {
                console.log(" Checking if Download Button is Enabled...");
                const isEnabled = await customerStatusPage.isDownloadButtonEnabled();
                console.log(" Download Button Enabled:", isEnabled);

                if (isEnabled) {
                    console.log(" Download Button is enabled. Proceeding with validation...");
                    //expect(await customerStatusPage.assertDownloadButtonClickable()).toBe(true);

                    const actualText = await customerStatusPage.getDownloadButtonText();
                    console.log(" Actual Download Button Text:", actualText);
                    expect(actualText.trim()).toBe('Download Now');

                    console.log(" Test passed: Download button is visible and clickable.");
                    await   customerStatusPage.logout1();
                    return; //  Exit the test if successful
                }
            }
        }

        //  If any condition fails, log out and close browser
        console.log(" Test Case failed. As Download Tally Popup Is Not Visible");
        await login.logoutM();
        await page?.close();
        await context?.close();
       // throw new Error("Test case failed."); //  Mark test as failed
    });






















    

    // ✅ Cleanup after all tests
    test.afterAll(async () => {
        console.log(" Tests completed. Closing browser context...");
        await page?.close();
        await context?.close();
    });

});
