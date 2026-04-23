import { test, expect } from '@playwright/test';
import { serverURLs } from '../playwright.config';
import { ConvertedCommonBannerMethodPage } from '../pages/ConvertedCommonBannerMethodPage';
import { CommonConvertedMethodPage } from '../pages/CommonConvertedMethodPage';

import { BasePage } from '../pages/BasePage';
//import { CompanyChangePage } from '../pages/CompanyChangePage';
import { loginUser, Dashboard, handleExtraPage, verifyCompanySelection,verifyCompanySelection1 } from '../utils/baseTest'; //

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
let customerStatusPage;
let CustomerBannerMethodPage;
let BasePage1;
const TEST_ID = "TC_02"; //02

// Get all occurrences of TEST_ID
const selectedRecords = records.filter(record => record.TestId === TEST_ID);
console.log(`Found ${selectedRecords.length} occurrences of ${TEST_ID}.`);
console.log(`Records:`, selectedRecords);

// Try to get the third occurrence (index 2), fallback to first occurrence (index 0)
const selectedRecord = selectedRecords[3] || selectedRecords[0];

test.describe('Customer State : ConvertedT1', () => { 
    
    test.beforeEach(async ({ browser }) => {
        context = await browser.newContext();                  
        page = await context.newPage();
        CustomerBannerMethodPage = new CommonConvertedMethodPage(page);
        customerStatusPage = new ConvertedCommonBannerMethodPage(page);
        BasePage1 = new BasePage(page);
      //  await handleExtraPage(page);
        await loginUser(page, selectedRecord);
        await Dashboard(page);
      //  await verifyCompanySelection(page, BasePage.js );
        await verifyCompanySelection1(page,selectedRecord);  //

    });


test('Verify Banner Is Not Visible', async () => {    // Trail has expired! Purchase now
    try {
        await page.waitForTimeout(5000);
        const { visible } = await customerStatusPage.bannercheckT1();
        if (visible) {
            console.log(' Banner was visible');
            throw new Error('Banner should not be visible');
        }
        console.log(' Banner is not visible as expected');
    } catch (error) {
       // console.log(' Banner Visibility Test Failed');
        throw new Error(`Banner Visibility Test Failed: ${error.message}`);
    }
});

test('Verify Tally Theme Button Is Visible', async () => {
    try {
        await page.waitForTimeout(5000);
        const { visible } = await CustomerBannerMethodPage.tallythemeButtoncheck();
        if (!visible) {
            console.log(' Tally Theme Button not visible');
            throw new Error('Tally Theme Button should be visible');
        }
        console.log(' Tally Theme Button is visible');
    } catch (error) {
       // console.log(' Tally Theme Button Visibility Test Failed');
        throw new Error(`Tally Theme Button Visibility Test Failed: ${error.message}`);
    }
});

test('Verify Upgrade Button Is Not Visible', async () => {     // upgrade button on the top left to profile logout from our view
    try {
        await page.waitForTimeout(5000);
        const { visible } = await CustomerBannerMethodPage.upgradebuttoncheck();
        if (visible) {
            console.log(' Upgrade Button is visible');
            throw new Error('Upgrade Button should not be visible');
        }
        console.log(' Upgrade Button is not visible as expected');
    } catch (error) {
     //   console.log(' Upgrade Button Visibility Test Failed');
        throw new Error(`Upgrade Button Visibility Test Failed: ${error.message}`);
    }
});

test('Verify Crown Is Not Visible On Tally BackUp', async () => {   // inside tally data backup > Tally Company Backup is visible
    try {
        await page.waitForTimeout(5000);
        const { visible } = await CustomerBannerMethodPage.tallybackupcheck();
        if (visible) {
            console.log(' Crown is not visible on Tally Backup'); 
        }else{
            console.log(' Crown is visible on Tally Backup');
            throw new Error('Crown should not be visible on Tally Backup');
        }
        
    } catch (error) {
    //    console.log(' Tally Backup Crown Visibility Test Failed');
        throw new Error(`Tally Backup Crown Visibility Test Failed: ${error.message}`);
    }
});

test('Verify Crown Is Not Visible On Configuration', async () => {   // inside configuration >  Configurations label visible check
    try {
        await page.waitForTimeout(5000);
        const { visible } = await CustomerBannerMethodPage.configurationcheck();
        if (visible) {
            console.log(' Crown is not visible on Configuration');   
        }else{
            console.log(' Crown is visible on Configuration');
            throw new Error('Crown should not be visible on Configuration');
        }
        
    } catch (error) {
       // console.log(' Configuration Crown Visibility Test Failed');
        throw new Error(`Configuration Crown Visibility Test Failed: ${error.message}`);
    }
});

test('Verify PDF Is Accessible on Clicking View PDF Whole Application', async () => {
    try {
        await page.waitForTimeout(5000);
        const { visible } = await CustomerBannerMethodPage.checkviewpdf();
        if (visible) {
            console.log(' View PDF is not accessible');
            throw new Error('View PDF should not be visible before click');
        }
        console.log(' View PDF is accessible');
    } catch (error) {
      //  console.log(' View PDF Accessibility Test Failed');
        throw new Error(`View PDF Accessibility Test Failed: ${error.message}`);
    }
});


  
  

 
             

    //  Run once after all tests: Logout & Cleanup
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
