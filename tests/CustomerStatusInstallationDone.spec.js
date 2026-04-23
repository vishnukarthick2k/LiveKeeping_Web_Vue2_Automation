import { test, expect } from '@playwright/test';

import { ConvertedCommonBannerMethodPage } from '../pages/ConvertedCommonBannerMethodPage';
import { CommonConvertedMethodPage } from '../pages/CommonConvertedMethodPage';
import { BasePage } from '../pages/BasePage';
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
const TEST_ID = "TC_03"; //02

// Get all occurrences of TEST_ID
const selectedRecords = records.filter(record => record.TestId === TEST_ID);
console.log(`Found ${selectedRecords.length} occurrences of ${TEST_ID}.`);
console.log(`Records:`, selectedRecords);

// Try to get the second occurrence (index 1), fallback to first occurrence (index 0)
const selectedRecord = selectedRecords[1] || selectedRecords[0];

test.describe('Customer State: Installation Done', () => { 
    // ✅ Run once before all tests: Login & Store Auth Session
    test.beforeEach(async ({ browser }) => {
        context = await browser.newContext();                  
        page = await context.newPage();
        BasePage1 = new BasePage(page);

        await loginUser(page, selectedRecord);
        await Dashboard(page);

        CustomerBannerMethodPage = new CommonConvertedMethodPage(page);
        customerStatusPage = new ConvertedCommonBannerMethodPage(page);

        // ✅ Ensure the page is fully loaded before running tests
        await page.waitForSelector("//span[normalize-space()='Dashboard']", { timeout: 5000 });
        console.log("✅ User logged in successfully");
        await verifyCompanySelection1(page,selectedRecord);  //
    });  

    // ✅ Test to confirm NO banner is visible
   test('Verify Banner Is Not Visible', async () => {
    try {
        await page.waitForTimeout(5000);
        const { visible } = await customerStatusPage.bannercheckT1();

        if (visible) {
            console.log(" Banner is unexpectedly visible!");
            expect(visible).toBeFalsy(); // force fail
        } else {
            console.log("Banner is NOT visible as expected.");
            expect(visible).toBeFalsy();
        }
    } catch (error) {
        console.error(" Exception in 'Verify Banner Is Not Visible':", error);
        expect(false).toBeTruthy(); // force fail
    }
});

test('Verify Tally Theme Button Is Not Visible', async () => {
    try {
        await page.waitForTimeout(5000);
        const { visible } = await CustomerBannerMethodPage.tallythemeButtoncheck();

        if (visible) {
            console.log(" Tally Theme Button is unexpectedly visible!");
            expect(visible).toBeFalsy(); // force fail
        } else {
            console.log(" Tally Theme Button is NOT visible as expected.");
            expect(visible).toBeFalsy();
        }
    } catch (error) {
        console.error(" Exception in 'Verify Tally Theme Button Is Not Visible':", error);
        expect(false).toBeTruthy(); // force fail
    }
});

test('Verify Upgrade Button Is Not Visible', async () => {
    try {
        await page.waitForTimeout(5000);
        const { visible } = await CustomerBannerMethodPage.upgradebuttoncheck();

        if (visible) {
            console.log(" Upgrade Button is unexpectedly visible!");
            expect(visible).toBeFalsy(); // force fail
        } else {
            console.log(" Upgrade Button is NOT visible as expected.");
            expect(visible).toBeFalsy();
        }
    } catch (error) {
        console.error(" Exception in 'Verify Upgrade Button Is Not Visible':", error);
        expect(false).toBeTruthy(); // force fail
    }
});

test('Verify Crown Is Not Visible On Tally Backup', async () => {
    try {
        const { visible } = await CustomerBannerMethodPage.tallybackupcheck();

        if (visible) {
            console.log("Tally Backup Label Found as expected."); // and crown is also not visible
            expect(visible).toBeTruthy();
        } else {
            console.log(" Tally Backup Label NOT found.");
            expect(visible).toBeTruthy(); // force fail
        }
    } catch (error) {
        console.error(" Exception in 'Verify Crown Is Not Visible On Tally Backup':", error);
        expect(false).toBeTruthy(); // force fail
    }
});

test('Verify Crown Is Not Visible On Configuration', async () => {
    try {
        const { visible } = await CustomerBannerMethodPage.configurationcheck();

        if (visible) {
            console.log(" Configuration Label Found."); // and also crown is not visible
            expect(visible).toBeTruthy();
        } else {
            console.log(" Configuration Label NOT found.");
            expect(visible).toBeTruthy(); // force fail
        }
    } catch (error) {
        console.error(" Exception in 'Verify Crown Is Not Visible On Configuration':", error);
        expect(false).toBeTruthy(); // force fail
    }
});

test('Verify PDF Is Accessible on Clicking View PDF', async () => {
    try {
        await page.waitForTimeout(5000);
        const { visible } = await CustomerBannerMethodPage.checkviewpdf();

        if (visible) {
            console.log(" View PDF is NOT accessible!");
            expect(visible).toBeFalsy(); // force fail
        } else {
            console.log(" View PDF is accessible.");
            expect(visible).toBeFalsy();
        }
    } catch (error) {
        console.error(" Exception in 'Verify PDF Is Accessible on Clicking View PDF':", error);
        expect(false).toBeTruthy(); // force fail
    }
});

    // ✅ Run once after all tests: Logout & Cleanup
    test.afterEach(async () => {
        if (page) {
            login = new BasePage(page);
            try {
                await login.logoutM();
                console.log("User logged out successfully");
            } catch (error) {
                console.error("Error during logout:", error.toString());
            }
        }
        await page?.close();
        await context?.close();
    });
});
