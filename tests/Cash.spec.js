

import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
//import { CompanyChangePage } from '../pages/CompanyChangePage';
import { loginUser, Dashboard, handleExtraPage, verifyCompanySelection } from '../utils/baseTest';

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
let BasePage1;
const TEST_ID = "TC_01";

// Get all occurrences of TEST_ID
const selectedRecords = records.filter(record => record.TestId === TEST_ID);
console.log(`Found ${selectedRecords.length} occurrences of ${TEST_ID}.`);
console.log(`Records:`, selectedRecords);

// Try to get the third occurrence (index 2), fallback to first occurrence (index 0)
const selectedRecord = selectedRecords[3] || selectedRecords[0];

test.describe(' Cash Details ', () => { 
    
    test.beforeEach(async ({ browser }) => {
        context = await browser.newContext();                  
        page = await context.newPage();
        BasePage1 = new BasePage(page);

        await loginUser(page, selectedRecord);
        await Dashboard(page);
        await verifyCompanySelection(page, BasePage.js );
    
    

        });

    
        test('Verify selected Date', async () => {
    try {
        await page.waitForTimeout(4000);
        await BasePage1.CashClick();
        await page.waitForTimeout(2000);
        await BasePage1.printSelectedCashDate();
    } catch (error) {
        console.error(" Test Case Failed: Error while printing selected date -", error.message);
        expect(false).toBeTruthy(); // Fail the test
    }
});

test('Verify Cash Name', async () => {
    try {
        await page.waitForTimeout(4000);
        await BasePage1.CashClick();
        await page.waitForTimeout(2000);
        await BasePage1.printCashName();
    } catch (error) {
        console.error(" Test Case Failed: Error while printing Cash Name -", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify Cash Balance', async () => {
    try {
        await page.waitForTimeout(2000);
        await BasePage1.CashClick();
        await page.waitForTimeout(2000);
        await BasePage1.printCashBalance();
    } catch (error) {
        console.error(" Test Case Failed: Error while printing Cash Balance -", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify PDF Is Accessible on Clicking View PDF', async () => {
    try {
        await page.waitForTimeout(4000);
        await page.waitForTimeout(2000);
        await BasePage1.CashClick();
        await page.waitForTimeout(2000);
        await BasePage1.clickOnViewCashPdf(); 
    } catch (error) {
        console.error(" Test Case Failed: Error while accessing PDF -", error.message);
        expect(false).toBeTruthy();
    }
});





      test.afterEach(async () => {
                 
                 if (page) {
                     const login = new BasePage(page); // Declare login here
                    // login = new LoginPage(page);
                     try {
                         await login.logoutM();
                         console.log(" User logged out successfully");
                     } catch (error) {
                         console.error(" Error during logout:", error.toString());
                     }
                 }
                 await page?.close();
                 await context?.close();
             });
            });