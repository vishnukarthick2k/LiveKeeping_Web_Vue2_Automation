import { test, expect } from '@playwright/test';

import { ConvertedCommonBannerMethodPage } from '../pages/ConvertedCommonBannerMethodPage';
import { CommonConvertedMethodPage } from '../pages/CommonConvertedMethodPage';
import { BasePage } from '../pages/BasePage';
//import { CompanyChangePage } from '../pages/CompanyChangePage';
import { loginUser, Dashboard, handleExtraPage, verifyCompanySelection, verifyCompanySelection1 } from '../utils/baseTest';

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
let BasePage1;
let customerStatusPage;
let CustomerBannerMethodPage;
const TEST_ID = "TC_02"; //02

// Get all occurrences of TEST_ID
const selectedRecords = records.filter(record => record.TestId === TEST_ID);
console.log(`Found ${selectedRecords.length} occurrences of ${TEST_ID}.`);
console.log(`Records:`, selectedRecords);

// Try to get the third occurrence (index 2), fallback to first occurrence (index 0)
const selectedRecord = selectedRecords[7] || selectedRecords[0];
test.describe('Customer State : ConvertedT5 ', () => { //  Ensures tests run in a single session
    
    //  Run once before all tests: Login & Store Auth Session
      
        test.beforeEach(async ({ browser }) => {
            context = await browser.newContext();                  
            page = await context.newPage();
            customerStatusPage  = new CommonConvertedMethodPage(page);
            CustomerBannerMethodPage = new ConvertedCommonBannerMethodPage(page);
            BasePage1 = new BasePage(page);
          //  await handleExtraPage(page);
            await loginUser(page, selectedRecord);
            await Dashboard(page);
         //   await verifyCompanySelection(page, BasePage.js );
            await verifyCompanySelection1(page,selectedRecord);  //
    
        });  

    //  Test to confirm NO banner is visible
   test('Verify Banner Is Visible', async () => {
    await page.waitForTimeout(5000);
    const { visible, text, text1 } = await CustomerBannerMethodPage.bannercheck();
    const expectedText = "Plan ends in a day";

    try {
        if (visible && text1.trim() === expectedText) {
            console.log(` Banner is visible with expected text: "${text1.trim()}"`);
            expect(visible).toBeTruthy();
            expect(text1.trim()).toBe(expectedText);
        } else {
            throw new Error(`  Expected: "${expectedText}", but got: "${text1?.trim() || 'No Banner'}"`);
        }
    } catch (error) {
        console.error("Banner Visibility Test Failed:", error.message);
        expect(false).toBeTruthy(); // force fail
    }
});

test('Verify Tally Theme Button Is Visible', async () => {
    await page.waitForTimeout(5000);
    const { visible, text } = await customerStatusPage.tallythemeButtoncheck();

    try {
        if (visible) {
            console.log(" Tally Theme Button is visible");
            expect(visible).toBeTruthy();
        } else {
            throw new Error("  Tally Theme Button not visible");
        }
    } catch (error) {
        console.error("Tally Theme Button Test Failed:", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify Upgrade Button Is Not Visible', async () => {
    await page.waitForTimeout(5000);
    const { visible, text } = await customerStatusPage.upgradebuttoncheck();

    try {
        if (visible) {
            throw new Error("  Upgrade Button should not be visible");
        } else {
            console.log(" Upgrade Button is not visible");
            expect(visible).toBeFalsy();
        }
    } catch (error) {
        console.error("Upgrade Button Test Failed:", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify Crown Is Not Visible On Tally BackUp', async () => {
    await page.waitForTimeout(5000);
    const { visible, text } = await customerStatusPage.tallybackupcheck();

    try {
        if (visible) {
            console.log(" Crown is not visible on Tally Backup");
            expect(visible).toBeTruthy();
        } else {
            throw new Error(" Crown is visible on Tally Backup");
        }
    } catch (error) {
        console.error("Tally Backup Crown Visibility Test Failed:", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify Crown Is Not Visible On Configuration', async () => {
    await page.waitForTimeout(5000);
    const { visible, text } = await customerStatusPage.configurationcheck();

    try {
        if (visible) {
            console.log(" Configuration Label Found - ",text," Crown Is Not Visible");
            expect(visible).toBeTruthy();
        } else {
            throw new Error("  Configuration label not found");
        }
    } catch (error) {
        console.error("Configuration Crown Visibility Test Failed:", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify PDF Is Accessible on Clicking View PDF Whole Application', async () => {
    await page.waitForTimeout(5000);
    const { visible, text } = await customerStatusPage.checkviewpdf();

    try {
        if (visible) {
            throw new Error(" View PDF is Not Accessible");
        } else {
            console.log("  View PDF is Accessible");
            expect(visible).toBeFalsy();
        }
    } catch (error) {
        console.error("PDF Accessibility Test Failed:", error.message);
        expect(false).toBeTruthy();
    }
});


    // ✅ Run once after all tests: Logout & Cleanup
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
