     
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
const TEST_ID = "TC_01";

// Get all occurrences of TEST_ID
const selectedRecords = records.filter(record => record.TestId === TEST_ID);
console.log(`Found ${selectedRecords.length} occurrences of ${TEST_ID}.`);
console.log(`Records:`, selectedRecords);

// Try to get the third occurrence (index 2), fallback to first occurrence (index 0)
const selectedRecord = selectedRecords[3] || selectedRecords[0];

test.describe('Lateral Menu', () => { 
    
    test.beforeEach(async ({ browser }) => {
        context = await browser.newContext();                  
        page = await context.newPage();

        BasePage1 = new BasePage(page);
      //  await handleExtraPage(page);
        await loginUser(page, selectedRecord);
        await Dashboard(page);
        await verifyCompanySelection(page, BasePage.js );

    });


test('Verify All Elements Printed From Dashboard', async () => {
    try {
        await page.waitForTimeout(3000);
        await BasePage1.printDashboardElements();
        await page.waitForTimeout(3000);
    } catch (error) {
        console.error(" Error in printing dashboard elements:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Create Quotation Voucher Header Is Visible', async () => {
    try {
        await page.waitForTimeout(3000);
        await BasePage1.createVoucherFunc('Quotation');
        await page.waitForTimeout(3000);
    } catch (error) {
        console.error(" Error creating Quotation voucher:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Create Sales Voucher Header Is Visible', async () => {
    try {
        await page.waitForTimeout(3000);
        await BasePage1.createVoucherFunc('Sales');
        await page.waitForTimeout(3000);
    } catch (error) {
        console.error(" Error creating Sales voucher:", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify Create Receipt Voucher Header Is Visible ', async () => {
    try {
        await page.waitForTimeout(3000);
        await BasePage1.createVoucherFunc('Receipt');
        await page.waitForTimeout(3000);
    } catch (error) {
        console.error(" Error creating Receipt voucher:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Create Payment Voucher Header Is Visible', async () => {
    try {
        await page.waitForTimeout(3000);
        await BasePage1.createVoucherFunc('Payment');
        await page.waitForTimeout(3000);
    } catch (error) {
        console.error(" Error creating Payment voucher:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Create Sales Order Voucher Header is Visible', async () => {
    try {
        await page.waitForTimeout(3000);
        await BasePage1.createVoucherFunc('SalesOrder');
        await page.waitForTimeout(3000);
    } catch (error) {
        console.error(" Error creating SalesOrder voucher:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Create Purchase Voucher Header is Visible', async () => {
    try {
        await page.waitForTimeout(3000);
        await BasePage1.createVoucherFunc('Purchase');
        await page.waitForTimeout(3000);
    } catch (error) {
        console.error(" Error creating Purchase voucher:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Create Journal Voucher Header Is Visible', async () => {
    try {
        await page.waitForTimeout(3000);
        await BasePage1.createVoucherFunc('Journal');
        await page.waitForTimeout(3000);
    } catch (error) {
        console.error(" Error creating Journal voucher:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Create Contra Voucher Header Is Visible', async () => {
    try {
        await page.waitForTimeout(3000);
        await BasePage1.createVoucherFunc('Contra');
        await page.waitForTimeout(3000);
    } catch (error) {
        console.error(" Error creating Contra voucher:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Create Purchase Order Voucher Is Visible ', async () => {
    try {
        await page.waitForTimeout(4000);
        await BasePage1.createVoucherFunc('PurchaseOrder');
        await page.waitForTimeout(3000);
    } catch (error) {
        console.error(" Error creating PurchaseOrder voucher:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Create Credit Note Voucher Header Is Visible', async () => {
    try {
        await page.waitForTimeout(3000);
        await BasePage1.createVoucherFunc('CreditNote');
        await page.waitForTimeout(3000);
    } catch (error) {
        console.error(" Error creating CreditNote voucher:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Create Debit Note Voucher Header Is Visible', async () => {
    try {
        await page.waitForTimeout(3000);
        await BasePage1.createVoucherFunc('DebitNote');
        await page.waitForTimeout(3000);
    } catch (error) {
        console.error(" Error creating DebitNote voucher:", error.message);
        expect(false).toBeTruthy();
    }
});

// Lateral Menu Tests
test(' Verify Lateral Menu - Sales is Able to Clicked', async () => {
    try {
        await BasePage1.clickOnMenu('Sales');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking Sales menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - S_Sales Is Able to Clicked ', async () => {
    try {
        await BasePage1.clickOnMenu('Sales');
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('S_Sales');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking S_Sales menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - S_CreditNote Is Able to clicked ', async () => {
    try {
        await BasePage1.clickOnMenu('Sales');
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('S_CreditNote');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking S_CreditNote menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - S_Receipt  Is Able To Clicked ', async () => {
    try {
        await BasePage1.clickOnMenu('Sales');
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('S_Receipt');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking S_Receipt menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - S_Receivables  Is Able To Clicked ', async () => {
    try {
        await BasePage1.clickOnMenu('Sales');
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('S_Receivables');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking S_Receivables menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu -S_SalesOrder  Is Able To Clicked ', async () => {
    try {
        await BasePage1.clickOnMenu('Sales');
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('S_SalesOrder');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking S_SalesOrder menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - Purchase  Is Able To Clicked ', async () => {
    try {
        await BasePage1.clickOnMenu('Purchase');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking Purchase menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - P_Purchase  Is Able To Clicked ', async () => {
    try {
        await BasePage1.clickOnMenu('Purchase');
        await page.waitForTimeout(2000);
        await BasePage1.clickOnMenu('P_Purchase'); 
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking P_Purchase menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - P_DebitNote  Is Able To Clicked ', async () => {
    try {
        await BasePage1.clickOnMenu('Purchase');
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('P_DebitNote');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking P_DebitNote menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - P_payment  Is Able To Clicked ', async () => {
    try {
        await BasePage1.clickOnMenu('Purchase');
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('P_payment');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking P_payment menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - P_Payables  Is Able To Clicked ', async () => {
    try {
        await BasePage1.clickOnMenu('Purchase');
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('P_Payables');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking P_Payables menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - P_PurchaseOrder  Is Able To Clicked ', async () => {
    try {
        await BasePage1.clickOnMenu('Purchase');
        await page.waitForTimeout(2000);
        await BasePage1.clickOnMenu('P_PurchaseOrder');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking P_PurchaseOrder menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test( ' Verify Lateral Menu - Cash_Bank  Is Able To Clicked ', async () => {
    try {
        await BasePage1.clickOnMenu('Cash_Bank');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking Cash_Bank menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test('Verify Lateral Menu - C_Cash  Is Able To Clicked ', async () => {
    try {
        await BasePage1.clickOnMenu('Cash_Bank');
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('C_Cash');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking C_Cash menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - C_Bank  Is Able To Clicked ', async () => {
    try {
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('Cash_Bank');
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('C_Bank');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking C_Bank menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - Parties  Is Able To Clicked ', async () => {
    try {
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('Parties');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking Parties menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - Items  Is Able To Clicked ', async () => {
    try {
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('Items');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking Items menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - Reports  Is Able To Clicked ', async () => {
    try {
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('Reports');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking Reports menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - Configurations  Is Able To Clicked ', async () => {
    try {
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('Configurations');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking Configurations menu:", error.message);
        expect(false).toBeTruthy();
    }
});

test(' Verify Lateral Menu - Tally_Data_Backup Is Able To Clicked ', async () => {
    try {
        await page.waitForTimeout(4000);
        await BasePage1.clickOnMenu('Tally_Data_Backup');
        await page.waitForTimeout(2000);
    } catch (error) {
        console.error(" Error clicking Tally_Data_Backup menu:", error.message);
        expect(false).toBeTruthy();
    }
});
























    
      // ✅ Run once after all tests: Logout & Cleanup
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

