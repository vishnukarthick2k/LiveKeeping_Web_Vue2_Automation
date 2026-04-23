import { test, expect } from '@playwright/test';


import { BasePage } from '../pages/BasePage';

import { loginUser, Dashboard } from '../utils/baseTest';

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
let login


const TEST_ID = "TC_01";

// Get all occurrences of TEST_ID
const selectedRecords = records.filter(record => record.TestId === TEST_ID);
console.log(`Found ${selectedRecords.length} occurrences of ${TEST_ID}.`);
console.log(`Records:`, selectedRecords);

// Try to get the third occurrence (index 2), fallback to first occurrence (index 0)
const selectedRecord = selectedRecords[3] || selectedRecords[0];

test.describe('Company Change', () => { 
    
    test.beforeEach(async ({ browser }) => {
        context = await browser.newContext();                  
        page = await context.newPage();
     
        customerStatusPage = new BasePage(page); 
        await loginUser(page, selectedRecord);
        await Dashboard(page);
      //await verifyCompanySelection(page, CompanyChangePage.js );
        
         

    });

test('Verify Company Is Displayed On The Dropdown Label And Matches Expected Name', async () => {
    const expectedCompany = 'Livekeeping Testing';

    try {
        await test.step("Check If A Company Is Displayed On The Dropdown Label", async () => {
            const selectedCompanyRaw = await customerStatusPage.getSelectedCompany();
            const selectedCompany = selectedCompanyRaw ? selectedCompanyRaw.trim() : '';
            console.log(`🔹 Currently Selected Company: '${selectedCompany}'`);

            expect(selectedCompany).not.toBe('');

            if (selectedCompany) {
                console.log(` Company '${selectedCompany}' is displayed on the dropdown label.`);
            } else {
                console.log(` No company found on the dropdown label.`);
            }
        });

        await test.step(`Verify If Displayed Company Matches Expected Name: '${expectedCompany}'`, async () => {
            const selectedCompanyRaw = await customerStatusPage.getSelectedCompany();
            const selectedCompany = selectedCompanyRaw ? selectedCompanyRaw.trim() : '';

            if (selectedCompany.toLowerCase() === expectedCompany.toLowerCase()) {
                console.log(` Dropdown label correctly shows '${expectedCompany}'.`);
            } else {
                console.log(` Expected '${expectedCompany}', but found '${selectedCompany}'.`);
            }

            expect(selectedCompany.toLowerCase()).toBe(expectedCompany.toLowerCase());
        });
    } catch (error) {
        console.error(" TEST FAILED: Error in verifying company dropdown label -", error.message);
        expect(false).toBeTruthy();
    }
});
test('Verify Target Company Found In The Dropdown', async () => {
    try {
        const targetCompany = 'Livekeeping Testing';
        const companyNames = await customerStatusPage.getAvailableCompanies();
        console.log('🔹 Available Companies:', companyNames);

        if (companyNames.includes(targetCompany)) {
            console.log(` Target Company '${targetCompany}' Found In The Dropdown.`);
        } else {
            console.log(` Company '${targetCompany}' Not Found In The Dropdown.`);
        }

        expect(companyNames).toContain(targetCompany);
    } catch (error) {
        console.error(` TEST FAILED: Could not fetch or validate company list -`, error.message);
        expect(false).toBeTruthy();
    }
});
test('Verify If Target Company Found In The Dropdown And Select', async () => {
    try {
        const targetCompany = 'Livekeeping Testing';
        console.log(`🔹 Target Company: '${targetCompany}'`);

        const availableCompanies = await customerStatusPage.getAvailableCompanies();
        console.log(`🔹 Available Companies: ${availableCompanies.join(', ')}`);

        if (availableCompanies.length === 0) {
            console.log(` No companies found in the dropdown.`);
            expect(false).toBeTruthy();
            return;
        }

        if (availableCompanies.includes(targetCompany)) {
            await customerStatusPage.selectCompany(targetCompany);

            const selectedCompanyRaw = await customerStatusPage.getSelectedCompany();
            const selectedCompany = selectedCompanyRaw ? selectedCompanyRaw.trim() : '';

            if (selectedCompany.toLowerCase() === targetCompany.toLowerCase()) {
                console.log(` Company '${targetCompany}' selected successfully.`);
            } else {
                console.log(` Expected '${targetCompany}', but got '${selectedCompany}'.`);
                expect(selectedCompany.toLowerCase()).toBe(targetCompany.toLowerCase());
            }
        } else {
            console.log(` TEST FAILED: Target company '${targetCompany}' not found.`);
            expect(false).toBeTruthy();
        }
    } catch (error) {
        console.error(` TEST FAILED: Error during company selection -`, error.message);
        expect(false).toBeTruthy();
    }
});






    
    test.afterEach(async () => {
        if (page && !page.isClosed()) {
            login = new BasePage(page);
            try {
                await login.logoutM();
                console.log(" User logged out successfully");
            } catch (error) {
                console.error(" Error during logout:", error.toString());
            }
        }
        if (page) await page.close();
        if (context) await context.close();
    });

    

   



















    
    
    
    test.afterEach(async () => {
        if (page) {
                    const login = new BasePage(page); // Declare login here
                 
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
