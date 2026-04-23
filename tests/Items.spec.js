import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
//import { CompanyChangePage } from '../pages/CompanyChangePage';
import { loginUser, Dashboard, handleExtraPage, verifyCompanySelection } from '../utils/baseTest';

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
let customerStatusPage;
let BasePage1;


const TEST_ID = "TC_02";

// Get all occurrences of TEST_ID
const selectedRecords = records.filter(record => record.TestId === TEST_ID);
console.log(`Found ${selectedRecords.length} occurrences of ${TEST_ID}.`);
console.log(`Records:`, selectedRecords);

// Try to get the third occurrence (index 2), fallback to first occurrence (index 0)
const selectedRecord = selectedRecords[3] || selectedRecords[0];

test.describe('Items Action  ', () => { 
    
    test.beforeEach(async ({ browser }) => {
        context = await browser.newContext();                  
        page = await context.newPage();
        BasePage1 = new BasePage(page);

      //  await handleExtraPage(page);
        await loginUser(page, selectedRecord);
        await Dashboard(page);
        await verifyCompanySelection(page, BasePage.js );

    });

   test(`Create item: ${selectedRecord.itemname}`, async () => {
    try {
        await BasePage1.clickitem();
        await page.waitForTimeout(5000);
        await BasePage1.createitemN(selectedRecord.itemname, selectedRecord.Hsncodevalue, selectedRecord.HsnUnit);
        await page.waitForTimeout(5000);
    } catch (error) {
        throw new Error(` Create Item Failed: ${error.message}`);
    }
});

test(`Delete item: ${selectedRecord.itemname2}`, async () => {
    try {
        await BasePage1.clickitem();
        await BasePage1.createitemN(selectedRecord.itemname2, selectedRecord.Hsncodevalue, selectedRecord.HsnUnit);
        await page.waitForTimeout(4000);
        await BasePage1.deleleitems(selectedRecord.itemname2);
        await page.waitForTimeout(5000);
    } catch (error) {
        throw new Error(` Delete Item Failed: ${error.message}`);
    }
});

test(`Duplicate item: ${selectedRecord.itemname}`, async () => {
    try {
        await BasePage1.clickitem();
        await BasePage1.createitemN(selectedRecord.itemname, selectedRecord.Hsncodevalue, selectedRecord.HsnUnit);
        await page.waitForTimeout(5000);
    } catch (error) {
        throw new Error(` Duplicate Item Test Failed: ${error.message}`);
    }
});

test(`Update item: ${selectedRecord.itemname3}`, async () => {
    try {
        await BasePage1.clickitem();
        await BasePage1.createitemN(selectedRecord.itemname3, selectedRecord.Hsncodevalue, selectedRecord.HsnUnit);
        await page.waitForTimeout(3000);
        await BasePage1.searchitem1(selectedRecord.itemname3);
        await BasePage1.update1item(selectedRecord.itemname4, selectedRecord.Hsncodevalue, selectedRecord.HsnUnit);
        await BasePage1.searchitem1(selectedRecord.itemname4);
        await page.waitForTimeout(5000);
    } catch (error) {
        throw new Error(` Update Item Failed: ${error.message}`);
    } 
});

test(`Search item: ${selectedRecord.itemname}`, async () => {
    try {
        await BasePage1.clickitem();
        await page.waitForTimeout(5000);
        await BasePage1.searchitem(selectedRecord.itemname);
        await page.waitForTimeout(4000);
    } catch (error) {
        throw new Error(` Search Item Failed: ${error.message}`);
    }
});


























   //  Run once after all tests: Logout & Cleanup
        test.afterEach(async () => {
            //await page.waitForTimeout(5000);
            if (page) {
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
