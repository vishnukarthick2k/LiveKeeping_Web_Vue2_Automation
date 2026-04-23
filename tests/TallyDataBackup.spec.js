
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

test.describe('Tally Backup Data ', () => { 
    
    test.beforeEach(async ({ browser }) => {
        context = await browser.newContext();                  
        page = await context.newPage();
        BasePage1 = new BasePage(page);
       // await handleExtraPage(page);
        await loginUser(page, selectedRecord);
        await Dashboard(page);
        await verifyCompanySelection(page, BasePage.js );
        });
  

test('Verify Lateral Menu - Tally_Data_Backup Is Able To Clicked', async () => {
    try {
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('Tally_Data_Backup');
        await page.waitForTimeout(2000);
    } catch (error) {
        throw new Error(` Tally_Data_Backup Menu Click Failed: ${error.message}`);
    }
});

test('Verify Tally Backup Data Available', async () => {
    try {
        await page.waitForTimeout(4000);
        await BasePage1.tallybackupclick();
        await page.waitForTimeout(4000);
        await BasePage1.TallyDataBackupAvailable();
    } catch (error) {
        throw new Error(` Tally Backup Data Availability Check Failed: ${error.message}`);
    }
});

test('Verify Tally Backup Data', async () => {
    try {
        await page.waitForTimeout(4000);
        await BasePage1.tallybackupclick();
        await page.waitForTimeout(4000);
        await BasePage1.TallyDataBackupData();
    } catch (error) {
        throw new Error(` Tally Backup Data Verification Failed: ${error.message}`);
    }
});

test('Verify Tally Backup Sent POP up Message', async () => {
    try {
        await page.waitForTimeout(4000);
        await BasePage1.tallybackupclick();
        await page.waitForTimeout(4000);
        await BasePage1.TallyDataBackupPopup();
    } catch (error) {
        throw new Error(` Tally Backup Popup Message Verification Failed: ${error.message}`);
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








