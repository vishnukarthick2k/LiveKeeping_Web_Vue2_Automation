import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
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

test.describe(' Bank Details  ', () => { 
    
    test.beforeEach(async ({ browser }) => {
        context = await browser.newContext();                  
        page = await context.newPage();
        BasePage1 = new BasePage(page);
        await loginUser(page, selectedRecord);
        await Dashboard(page);
        await verifyCompanySelection(page, BasePage.js );
        });
    

   test('Verify Bank Name & Print', async () => {
    await page.waitForTimeout(4000);
    try {
        await BasePage1.BankClick();
        await page.waitForTimeout(2000);
        await BasePage1.printBankName();
    } catch (error) {
        console.error("Test Case Failed: Error while printing Bank Name -", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify Bank Balance & Print ', async () => {
    await page.waitForTimeout(4000);
    try {
        await BasePage1.BankClick();
        await page.waitForTimeout(2000);
        await BasePage1.printBankBalance();
    } catch (error) {
        console.error("Test Case Failed: Error while printing Bank Balance -", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify selected Date  & Print', async () => {
    await page.waitForTimeout(4000);
    try {
        await BasePage1.BankClick();
        await page.waitForTimeout(2000);
        await page.waitForTimeout(2000);
        await BasePage1.printSelectedCashDate();
    } catch (error) {
        console.error("Test Case Failed: Error while printing selected date -", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verfiy PDF Is Accessible on Clicking View PDF', async () => {
    await page.waitForTimeout(4000);
    try {
        await BasePage1.BankClick();
        await page.waitForTimeout(2000);
        await BasePage1.ClickOnViewPdf(); 
    } catch (error) {
        console.error("Test Case Failed: PDF is not accessible -", error.message);
        expect(false).toBeTruthy();
    }
});


















    

      test.afterEach(async () => {
            if (page) {
                const login = new BasePage(page); 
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


