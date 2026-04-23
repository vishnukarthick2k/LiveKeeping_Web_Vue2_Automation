import { test, expect } from '@playwright/test';

import { ConvertedCommonBannerMethodPage } from '../pages/ConvertedCommonBannerMethodPage';
import { CommonConvertedMethodPage } from '../pages/CommonConvertedMethodPage';
import { BasePage } from '../pages/BasePage';
//import { CompanyChangePage } from '../pages/CompanyChangePage';
import { loginUser, Dashboard, handleExtraPage, verifyCompanySelection,verifyCompanySelection1 } from '../utils/baseTest';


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
const selectedRecord = selectedRecords[5] || selectedRecords[0];


test.describe('Customer State : ConvertedT3 ', () => { // Ensures tests run in a single session
    
    //  Run once before all tests: Login & Store Auth Session
    test.beforeEach(async ({ browser }) => {
               context = await browser.newContext();                     
                page = await context.newPage();
                customerStatusPage = new CommonConvertedMethodPage(page);
                CustomerBannerMethodPage = new ConvertedCommonBannerMethodPage(page);
                BasePage1 = new BasePage(page);
              //  await handleExtraPage(page);
                await loginUser(page, selectedRecord);
                await Dashboard(page);
              //  await verifyCompanySelection(page, BasePage.js );
              await verifyCompanySelection1(page,selectedRecord);  //
                
            });
            
    // Test to confirm NO banner is visible
   test('Verify Banner Is Visible', async () => {
    await page.waitForTimeout(5000);
    const { visible, text, text1 } = await CustomerBannerMethodPage.bannercheck();

    const expectedTexts = [];
    for (let i = 10; i >= 1; i--) {
        expectedTexts.push(`Plan ends in ${i} day${i > 1 ? "s" : ""}`);
    }

    try {
        const actualBanner = text1?.trim() || '';
        const matchFound = expectedTexts.includes(actualBanner);

        if (visible && matchFound) {
            console.log(`  Banner is visible with valid text: "${actualBanner}"`);
            expect(visible).toBeTruthy();
            expect(matchFound).toBeTruthy();
        } else {
            throw new Error(`  Expected: [${expectedTexts.join(", ")}], but got: "${actualBanner || 'No Banner'}"`);
        }
    } catch (error) {
        console.error(error.message);
        expect(false).toBeTruthy(); // Mark test as failed
    }
});

test('Verify Tally Theme Button Is Visible', async () => {
    await page.waitForTimeout(5000);
    const { visible, text } = await customerStatusPage.tallythemeButtoncheck();

    try {
        if (visible) {
            console.log("  Tally Theme Button is visible.");
            expect(visible).toBeTruthy();
        } else {
            throw new Error("  Tally Theme Button is NOT visible.");
        }
    } catch (error) {
        console.error(error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify Upgrade Button Is Not Visible', async () => {
    await page.waitForTimeout(5000);
    const { visible, text } = await customerStatusPage.upgradebuttoncheck();

    try {
        if (visible) {
            throw new Error("  Upgrade Button is visible but should NOT be.");
        } else {
            console.log(" Upgrade Button is NOT visible.");
            expect(visible).toBeFalsy();
        }
    } catch (error) {
        console.error(error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify Crown Is Not Visible On Tally BackUp', async () => {
    await page.waitForTimeout(5000);
    const { visible, text } = await customerStatusPage.tallybackupcheck();

    try {
        if (visible) {
            console.log("  Crown is NOT visible on Tally Backup."); 
        } else {
            throw new Error("  Crown is visible on Tally Backup.");
        }
    } catch (error) {
        console.error(error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify Crown Is Not Visible On Configuration', async () => {
    await page.waitForTimeout(5000);
    const { visible, text } = await customerStatusPage.configurationcheck();

    try {
        if (visible) {
            console.log("  Crown is NOT visible on Configuration.");
        } else {
            throw new Error(" Crown is visible on Configuration.");
        }
    } catch (error) {
        console.error(error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify PDF Is Accessible on Clicking View PDF Whole Application', async () => {
    await page.waitForTimeout(5000);
    const { visible, text } = await customerStatusPage.checkviewpdf();

    try {
        if (visible) {
            throw new Error("  PDF is NOT accessible (button still visible).");
        } else {
            console.log(" PDF is accessible (button not visible).");
            expect(visible).toBeFalsy();
        }
    } catch (error) {
        console.error(error.message);
        expect(false).toBeTruthy();
    }
});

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
