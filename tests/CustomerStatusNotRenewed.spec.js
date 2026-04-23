import { test, expect } from '@playwright/test';

 import { ConvertedCommonBannerMethodPage } from '../pages/ConvertedCommonBannerMethodPage';
import { CommonConvertedMethodPage } from '../pages/CommonConvertedMethodPage';
import { BasePage } from '../pages/BasePage';
//import { CompanyChangePage } from '../pages/CompanyChangePage';
import { loginUser, Dashboard, handleExtraPage, verifyCompanySelection, verifyCompanySelection1 } from '../utils/baseTest';

import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { text } from 'stream/consumers';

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
let customerStatusPage;
let login;
let BasePage1;
let CustomerBannerMethodPage;

const TEST_ID = "TC_02"; //TC_02

// Get all occurrences of TEST_ID
const selectedRecords = records.filter(record => record.TestId === TEST_ID);
console.log(`Found ${selectedRecords.length} occurrences of ${TEST_ID}.`);
console.log(`Records:`, selectedRecords);

// Try to get the third occurrence (index 2), fallback to first occurrence (index 0)
const selectedRecord = selectedRecords[3] || selectedRecords[0];

test.describe('Customer State : Installation Expired ', () => { 
    
    test.beforeEach(async ({ browser }) => {
        context = await browser.newContext(); 
        // await page.waitForTimeout(5000);                 
        page = await context.newPage();
      // CommonPage = new CommonIERPage(page);        //   CustomerBannerMethodPage

       customerStatusPage = new CommonConvertedMethodPage(page);
       CustomerBannerMethodPage = new ConvertedCommonBannerMethodPage(page);
       
     //  customerStatusPage = new CommonIERPage(page);
        BasePage1 = new BasePage(page);

       // await handleExtraPage(page);
        await loginUser(page, selectedRecord);
        await Dashboard(page);
      //  await verifyCompanySelection(page,BasePage.js );
        await verifyCompanySelection1(page,selectedRecord);  //

    });

   test('Verify Banner is Visible', async () => {
    await page.waitForTimeout(5000);
    try {
        const banner = await CustomerBannerMethodPage.BannerCheckR();
        if (banner) {
            console.log(" Banner is visible");
            expect(banner).toBeTruthy();
        } else {
            throw new Error(" Banner is not visible");
        }
    } catch (error) {
        console.error("Banner Visibility Test Failed:", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify Upgrade Button is Visible', async () => {
    await page.waitForTimeout(5000);
    try {
        const { visible, text } = await customerStatusPage.upgradebuttoncheck();
        if (visible) {
            console.log(" Upgrade Button is expectedly visible!", text);
            expect(visible).toBeTruthy();
        } else {
            throw new Error(" Upgrade Button is NOT visible as expected.");
        }
    } catch (error) {
        console.error("Upgrade Button Test Failed:", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify Tally Theme Button Is Not Visible', async () => {
    await page.waitForTimeout(5000);
    try {
        const { visible, text } = await customerStatusPage.tallythemeButtoncheck();
        if (visible) {
            throw new Error(` Tally Theme Button is unexpectedly visible! Text: ${text}`);
        } else {
            console.log("Tally Theme Button is NOT visible as expected.");
            expect(visible).toBeFalsy();
        }
    } catch (error) {
        console.error("Tally Theme Button Visibility Test Failed:", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify Crown Is Visible On Tally BackUp', async () => {
    try {
        const { visible, text } = await customerStatusPage.tallybackupcheck();
        if (visible) {
            throw new Error(" Crown is visible on Tally Backup when it should not be.");
        } else {
            console.log(" Crown is not visible on Tally Backup");
            expect(visible).toBeFalsy();
        }
    } catch (error) {
        console.error("Tally Backup Crown Visibility Test Failed:", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify Crown Is Visible On Configuration', async () => {
    try {
        const { visible, text } = await customerStatusPage.configurationcheck();
        if (visible) {
            throw new Error(" Crown is visible on Configuration when it should not be.");
        } else {
            console.log(" Crown is not visible. Choose A Plan Popup Found.");
            expect(visible).toBeFalsy();
        }
    } catch (error) {
        console.error("Configuration Crown Visibility Test Failed:", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify Crown is Visible On View PDF - Whole Application', async () => {
    await page.waitForTimeout(5000);
    try {
        const { visible, text } = await customerStatusPage.checkviewpdf();
        if (visible) {
            console.log(" Crown is visible on View PDF");
            expect(visible).toBeTruthy();
        } else {
            throw new Error(" Crown is NOT visible on View PDF");
        }
    } catch (error) {
        console.error("View PDF Crown Test Failed:", error.message);
        expect(false).toBeTruthy();
    }
});


    test.afterEach(async () => {
        if (page) {
            try {
                if (BasePage1) {
                    await BasePage1.logoutM();
                    console.log(" User logged out successfully.");
                }
            } catch (error) {
                console.error(" Error during logout:", error.toString());
            }
        }
        await page?.close();
        await context?.close();
    });
});
 