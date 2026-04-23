import { test, expect } from '@playwright/test';

import { ConvertedCommonBannerMethodPage } from '../pages/ConvertedCommonBannerMethodPage';
import { CommonConvertedMethodPage } from '../pages/CommonConvertedMethodPage';
import { BasePage } from '../pages/BasePage';
//import { CompanyChangePage } from '../pages/CompanyChangePage';
import { loginUser, Dashboard, handleExtraPage, verifyCompanySelection, verifyCompanySelection1 } from '../utils/baseTest';

import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

//  Read CSV Data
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
let BasePage1;
let customerStatusPage;
let CustomerBannerMethodPage;
const TEST_ID = "TC_02"; //02

// Get all occurrences of TEST_ID
const selectedRecords = records.filter(record => record.TestId === TEST_ID);
console.log(`Found ${selectedRecords.length} occurrences of ${TEST_ID}.`);
console.log(`Records:`, selectedRecords);

// Try to get the third occurrence (index 2), fallback to first occurrence (index 0)
const selectedRecord = selectedRecords[6] || selectedRecords[0];



test.describe('Customer State : ConvertedT4 ', () => { //  Ensures tests run in a single session
    
    //  Run once before all tests: Login & Store Auth Session
      
        test.beforeEach(async ({ browser }) => {    // CustomerBannerMethodPage
            context = await browser.newContext();                  
            page = await context.newPage();
            customerStatusPage= new CommonConvertedMethodPage(page);
            CustomerBannerMethodPage = new ConvertedCommonBannerMethodPage(page);
            BasePage1 = new BasePage(page);
           // await handleExtraPage(page);
            await loginUser(page, selectedRecord);
            await Dashboard(page);
          //  await verifyCompanySelection(page, BasePage.js );
            await verifyCompanySelection1(page,selectedRecord);  //
    
        });
        test('Verify Banner Is Visible', async () => {
    await page.waitForTimeout(5000);
    const { visible, text, text1 } = await CustomerBannerMethodPage.bannercheck();
    const expectedText = "Plan ends in 1 day";

    try {
        if (visible && text1.trim() === expectedText) {
            console.log(` Test Case Passed: Banner is visible with expected text: "${text1.trim()}"`);
            expect(visible).toBeTruthy();
            expect(text1.trim()).toBe(expectedText);
        } else {
            throw new Error(` Expected: "${expectedText}", but got: "${text1?.trim() || 'No Banner'}"`);
        }
    } catch (error) {
        console.error(` Banner Visibility Test Failed: ${error.message}`);
        throw error;
    }
});

test('Verify Tally Theme Button Is Visible', async () => {
    await page.waitForTimeout(5000);
    const { visible, text } = await customerStatusPage.tallythemeButtoncheck();

    try {
        if (visible) {
            console.log(" Test Case Passed: Tally Theme Button is visible");
            expect(visible).toBeTruthy();
        } else {
            throw new Error(" Tally Theme Button is not visible");
        }
    } catch (error) {
        console.error(` Tally Theme Button Test Failed: ${error.message}`);
        throw error;
    }
});

test('Verify Upgrade Button Is Not Visible', async () => {
    await page.waitForTimeout(5000);
    const { visible, text } = await customerStatusPage.upgradebuttoncheck();

    try {
        if (!visible) {
            console.log(" Test Case Passed: Upgrade Button is not visible");
            expect(visible).toBeFalsy();
        } else {
            throw new Error(" Upgrade Button is visible");
        }
    } catch (error) {
        console.error(` Upgrade Button Visibility Test Failed: ${error.message}`);
        throw error;
    }
});

test('Verify Crown Is Not Visible On Tally BackUp', async () => {
    await page.waitForTimeout(5000);
    const { visible, text } = await customerStatusPage.tallybackupcheck();

    try {
        if (visible) {
            console.log("✅ Test Case Passed: Crown is not visible on Tally Backup");
            expect(visible).toBeTruthy();
        } else {
            throw new Error(" Crown is visible on Tally Backup");
        }
    } catch (error) {
        console.error(` Tally Backup Crown Test Failed: ${error.message}`);
        throw error;
    }
});

test('Verify Crown Is Not Visible On Configuration', async () => {
    await page.waitForTimeout(5000);
    const { visible, text } = await customerStatusPage.configurationcheck();

    try {
        if (visible) {
            console.log(" Test Case Passed: Crown is not visible on Configuration");
            expect(visible).toBeTruthy();
        } else {
            throw new Error(" Crown is visible on Configuration");
        }
    } catch (error) {
        console.error(` Configuration Crown Test Failed: ${error.message}`);
        throw error;
    }
});

test('Verify PDF Is Accessible on Clicking View PDF Whole Application', async () => {
    await page.waitForTimeout(5000);
    const { visible, text } = await customerStatusPage.checkviewpdf();

    try {
        if (!visible) {
            console.log("  View PDF is accessible");
            expect(visible).toBeFalsy();
        } else {
            throw new Error(" View PDF is not accessible");
        }
    } catch (error) {
        console.error(` View PDF Accessibility Test Failed: ${error.message}`);
        throw error;
    }
});

    //  Test to confirm NO banner is visible
  
          
    //  Run once after all tests: Logout & Cleanup
   test.afterEach(async () => {
           
           if (page) {
               const login = new BasePage(page); // Declare login here
              // login = new LoginPage(page);
               try {
                   await BasePage1.logoutM();
                   console.log(" User logged out successfully");
               } catch (error) {
                   console.error(" Error during logout:", error.toString());
               }
           }
           await page?.close();
           await context?.close();
    
    });
});
