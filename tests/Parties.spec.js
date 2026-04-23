import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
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

test.describe('Parties  ', () => { 
    
    test.beforeEach(async ({ browser }) => {
        context = await browser.newContext();                  
        page = await context.newPage();
       
        BasePage1 = new BasePage(page);

       // await handleExtraPage(page);
        await loginUser(page, selectedRecord);
        await Dashboard(page);
        await verifyCompanySelection(page, BasePage.js,selectedRecord );

    });








    test(`Create Party: ${selectedRecord.ledgername}`, async () => {
    try {
        await BasePage1.clickparty();
        await page.waitForTimeout(3000);
        await BasePage1.partycreate(selectedRecord.ledgername, selectedRecord.address);
        await page.waitForTimeout(2000);
        await BasePage1.searchparty1(selectedRecord.ledgername);
    } catch (error) {
        throw new Error(` Create Party Failed: ${error.message}`);
    }
});

test(`Delete Party: ${selectedRecord.ledgername2}`, async () => {
    try {
        await BasePage1.clickparty();
        await BasePage1.partycreate(selectedRecord.ledgername2, selectedRecord.address);
        await page.waitForTimeout(2000);
        await BasePage1.deleteparty(selectedRecord.ledgername2);
        await page.waitForTimeout(1000);
    } catch (error) {
        throw new Error(` Delete Party Failed: ${error.message}`);
    }
});

test(`Duplicate Party: ${selectedRecord.ledgername}`, async () => {
    try {
        await BasePage1.clickparty();
        await BasePage1.partycreate(selectedRecord.ledgername, selectedRecord.address);
        await page.waitForTimeout(5000);
    } catch (error) {
        throw new Error(` Duplicate Party Test Failed: ${error.message}`);
    }
});

test(`Update Party: ${selectedRecord.ledgername3}`, async () => {
    try {
        await BasePage1.clickparty();
        await BasePage1.partycreate(selectedRecord.ledgername3, selectedRecord.address);
        await page.waitForTimeout(3000);
        await BasePage1.searchparty1(selectedRecord.ledgername3);
        await BasePage1.update1party(selectedRecord.ledgername4);
        await page.waitForTimeout(3000);
    } catch (error) {
        throw new Error(` Update Party Failed: ${error.message}`);
    }
});

test(`Search Party: ${selectedRecord.ledgername}`, async () => {
    try {
        await BasePage1.clickparty();
        await page.waitForTimeout(4000);
        await BasePage1.searchparty1(selectedRecord.ledgername);
        await page.waitForTimeout(4000);
    } catch (error) {
        throw new Error(` Search Party Failed: ${error.message}`);
    }
});


























    test.afterEach(async () => {
        if (page) {
            try {
                await  BasePage1.logoutM();
                console.log(' User logged out successfully');
            } catch (error) {
                console.error(' Error during logout:', error.toString());
            }
        }
        await page?.close();
        await context?.close();
    });
});
