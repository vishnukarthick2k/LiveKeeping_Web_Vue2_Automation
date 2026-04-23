import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';

import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';

// Read CSV file
const records = parse(
  fs.readFileSync(path.join(__dirname, "../test-data/qa/additem.csv"), 'utf-8'),
  {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }
);

const TEST_ID = "TC_01"; 

// Get all occurrences of TEST_ID
const selectedRecords = records.filter(record => record.TestId === TEST_ID);
console.log(`Found ${selectedRecords.length} occurrences of ${TEST_ID}.`);
console.log(`Records:`, selectedRecords);

// Try to get the third occurrence (index 2), fallback to first occurrence (index 0)
const selectedRecord = selectedRecords[1] || selectedRecords[0];

let context;
let page;
let login1;

test.describe("Login Test Suite", () => {      
  
  test.beforeEach(async ({ browser }) => {
    context = await browser.newContext();                  
    page = await context.newPage();
    login1 = new BasePage(page);  // ✅ Initialize `login1` with correct `page`
  });

 test(`Login Test for ${TEST_ID} - Using Available Data`, async () => {
  try {
    if (!selectedRecord) {
      throw new Error(`No records found for TestId: ${TEST_ID}`);
    }

    await login1.gotoLoginPage();
    await login1.login(
      selectedRecord.login,
      selectedRecord.otp1,
      selectedRecord.otp2,
      selectedRecord.otp3,
      selectedRecord.otp4
    );
  } catch (error) {
    console.error(` Login Test failed for TestId: ${TEST_ID} -`, error.message);
    expect(false).toBeTruthy();
  }
});


  test.afterEach(async () => {
    if (page) {
      try {
       // console.log("Attempting to log out...");
        await login1.logoutM();  
        console.log("User logged out successfully");
      } catch (error) {
        console.error("Error during logout:", error.toString());
      }
    }

    await page?.close();
    await context?.close();
  });
});
