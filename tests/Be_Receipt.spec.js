import { test, expect } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
import { BackEntry } from '../pages/BackEntry';
import { ReportPage } from '../pages/ReportPage';
import { 
    loginUser, 
    Dashboard, 
    handleExtraPage,     
    verifyCompanySelection1, 
    inputDropDownSelector, 
    sendInput, 
    hitcheckBox, 
    captureElements, 
    myCalender,
    dropDownSelectorByElement,
    sendInputByElement,
    simpleDropDownSelector,
    advancedSettings_Setter,
    advSetter,
    tableReader,
    myTab,
    printTable,
    hitRadioButton,
    captureElementObjects,
    multiItemBuilder,
    dropDownReader,
    addParticularBuilder,
    addBillsManipulator,
    readBills,
    listSelector,

} from '../utils/baseTest';

import { FormUtils } from '../Helpers/FormUtils';

import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { clear } from 'console';


// ✅ Read CSV Data
const records = parse(
    fs.readFileSync(path.join(__dirname, "../test-data/qa/additem.csv"), 'utf-8'),
    {
        columns: true,
        skip_empty_lines: true,
        trim: true,
    }
);
//global
let context;
let page;
let customerStatusPage;
let BasePage1;


const TEST_ID = "TC_10";

// Get all occurrences of TEST_ID
const selectedRecords = records.filter(record => record.TestId === TEST_ID);
console.log(`Found ${selectedRecords.length} occurrences of ${TEST_ID}.`);
console.log(`Records:`, selectedRecords);

// Try to get the third occurrence (index 2), fallback to first occurrence (index 0)
const selectedRecord = selectedRecords[3] || selectedRecords[0];
// -----------------------------------------------------------------------------------------------
// global
let entryRecord;
let my_record;
let BackEntryPage;
let ReportPgObj;

// record gen
export function recordGenerator(RECORD_NO){
  // ✅ Read CSV Data from backentry.csv
    let backEntries = parse(
                         fs.readFileSync(path.join(__dirname, "../test-data/qa/backentry.csv"), 'utf-8'),
                         {
                          columns: true,
                          skip_empty_lines: true,
                          trim: true,
                          bom: true,
                         }
                       );

 entryRecord = backEntries.filter(rec => rec.BN_ID === RECORD_NO);
 console.log(`Found ${entryRecord.length} occurrences of ${RECORD_NO}.`);
 my_record = entryRecord[0];
 console.log(`Records:`, my_record);
 
};

// To Run The Tests in Slow_motion
test.use({
    launchOptions : {
        slowMo: process.env.SLOMO ? 0 : 0,
    },
  // viewport: {width:1920, height: 1080},
});

test.beforeEach(async ({ browser }) => {
      context = await browser.newContext();                  
      page = await context.newPage();
        
      BasePage1 = new BasePage(page);
      BackEntryPage = new BackEntry();
      ReportPgObj = new ReportPage(page);
      // await handleExtraPage(page);
      await loginUser(page, selectedRecord);
      await Dashboard(page);
      console.log(selectedRecord.targetCompany);   // NATASHA Distributors Pvt. Ltd.
      await verifyCompanySelection1(page,selectedRecord);   
            //
 }); 

 test.afterEach(async () => {
         if(page){
             try {
                 await  BasePage1.logoutM();
                 console.log(' User logged out successfully');
             }catch(error){
                 console.error(' Error during logout:', error.toString());
             }
         }
         await page?.close();
         await context?.close();
});
  
// Global Voucher info ~
let MY_VOUCHER_NAME;
let My_VOUCHER_NO;
let MY_VOUCHER_TYPE; 
let MY_VOUCHER_DATE;
let MY_VOUCHER_AMT;
let My_VOUCHER_STATUS;
let NEW_VOUCHER = "PrimeCare Logistics";

test.describe('BackEntry_Receipt_CRUD ', () => { 
    
   test.setTimeout(120_000); // this groups time execution limit
  //CREATE
  test(`TC_01 Create Receipt in ${selectedRecord.targetCompany}`, async ()=>{
    try{
      await recordGenerator("QUO_006");
      await BasePage1.createVoucherFunc("Receipt"); 
      await BasePage1.createVoucherFunc("Receipt"); // 1st time choose plan intruption
      await inputDropDownSelector(page,BackEntryPage.rp_VoucherType, BackEntryPage.rp_VoucherList, "rECEIPT",false);
      await inputDropDownSelector(page,BackEntryPage.rp_PartyName, BackEntryPage.rp_PartyList, "Apollo Pharmacy",false);
      await BasePage1.clickElement(await page.locator(BackEntryPage.rp_Date),"Date");
      await myCalender(page,
                            BackEntryPage.rp_CalenderMonth,
                            BackEntryPage.rp_CalenderPrev,
                            BackEntryPage.rp_CalenderNext,
                            BackEntryPage.rp_CalenderDates,
                            my_record.date); 
      await inputDropDownSelector(page,BackEntryPage.rp_TransactionType,"", "Others",true);
      await inputDropDownSelector(page,BackEntryPage.rp_SelectLedger, BackEntryPage.rp_LedgerList, "SBI Bank A/c",false);
      await sendInput(page, BackEntryPage.rp_Amount, "300", "Amount");
      await sendInput(page, BackEntryPage.rp_Narration,my_record.description, "Narration");

      //getIN all the voucher info from there inputs ~
        MY_VOUCHER_NAME = (await page.locator(`(${BackEntryPage.rp_PartyName})[1]`).inputValue()).trim();
        My_VOUCHER_NO = (await page.locator(`(${BackEntryPage.rp_VoucherNo})[1]`).inputValue()).trim();
        MY_VOUCHER_TYPE = (await page.locator(`(${BackEntryPage.rp_VoucherType})[1]`).inputValue()).trim();
        MY_VOUCHER_DATE = (await page.locator(`(${BackEntryPage.rp_Date})[1]`).inputValue()).trim();
        MY_VOUCHER_AMT = (await page.locator(`(${BackEntryPage.rp_Amount})[1]`).inputValue()).trim();
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("\n","");
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(" ","");
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("₹","");
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(",","");
                               if(MY_VOUCHER_AMT.includes(".00")) MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(".00","");
        My_VOUCHER_STATUS = "Pending to Sync";

      await BasePage1.clickElement(await page.locator(BackEntryPage.CreateReceipt),"Create Receipt");


   }catch(error){
      console.log("Error happened in Create Receipt...",error);
   }
 })
 // CREATE RECEIPT ONLY WITH MANDATORY FIELD ~
 test(`TC_02 Create Receipt Only with mandatory fields in ${selectedRecord.targetCompany}`, async ()=>{
    try{
      await recordGenerator("QUO_006");
      await BasePage1.createVoucherFunc("Receipt"); 
      await BasePage1.createVoucherFunc("Receipt"); // 1st time choose plan intruption
      await inputDropDownSelector(page,BackEntryPage.rp_VoucherType, BackEntryPage.rp_VoucherList, "rECEIPT",false);
      await inputDropDownSelector(page,BackEntryPage.rp_PartyName, BackEntryPage.rp_PartyList, "Apollo Pharmacy",false);
      await inputDropDownSelector(page,BackEntryPage.rp_TransactionType,"", "Others",true);
      await inputDropDownSelector(page,BackEntryPage.rp_SelectLedger, BackEntryPage.rp_LedgerList, "SBI Bank A/c",false);
      await sendInput(page, BackEntryPage.rp_Amount, "300", "Amount");  
    
      //getIN all the voucher info from there inputs ~
        MY_VOUCHER_NAME = (await page.locator(`(${BackEntryPage.rp_PartyName})[1]`).inputValue()).trim();
        My_VOUCHER_NO = (await page.locator(`(${BackEntryPage.rp_VoucherNo})[1]`).inputValue()).trim();
        MY_VOUCHER_TYPE = (await page.locator(`(${BackEntryPage.rp_VoucherType})[1]`).inputValue()).trim();
        MY_VOUCHER_DATE = (await page.locator(`(${BackEntryPage.rp_Date})[1]`).inputValue()).trim();
        MY_VOUCHER_AMT = (await page.locator(`(${BackEntryPage.rp_Amount})[1]`).inputValue()).trim();
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("\n","");
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(" ","");
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("₹","");
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(",","");
                               if(MY_VOUCHER_AMT.includes(".00")) MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(".00","");
        My_VOUCHER_STATUS = "Pending to Sync";

       await BasePage1.clickElement(await page.locator(BackEntryPage.CreateReceipt),"Create Receipt");

   }catch(error){
      console.log("Error happened in Create Receipt only with mandatory field...",error);
   }
 })

 // READ
 test(`TC_03 Read Vouchers in ${selectedRecord.targetCompany}`,async()=>{
     let TOTAL_VOUCHERS;
          try{
              await listSelector(page,BackEntryPage.MyEntries,BackEntryPage.EntriesList,"My Vouchers");
              await listSelector(page,BackEntryPage.MyEntries,BackEntryPage.EntriesList,"My Vouchers");
              // Rows per Page
              await simpleDropDownSelector(page,ReportPgObj.rowSelector,ReportPgObj.rowsPerPage,"10");
              // use 'myTab' if required here.
              // print and extract total.n.of vouchers ~
              TOTAL_VOUCHERS = await printTable(page);
              console.log(`T O T A L #OF V O U C H E R'S CREATED UNDER COMPANY ${selectedRecord.targetCompany} = ${TOTAL_VOUCHERS}`);
          }catch(error){
               console.error("Error happened in Show No.of Created Vouchers:", error);
          }
   })

  //UPDATE
  test(`TC_04 Update requested Receipt in ${selectedRecord.targetCompany}`,async()=>{
         let found = false;
        /* MY_VOUCHER_NAME = "Axis Bank A/c";
         My_VOUCHER_NO = "36";
         MY_VOUCHER_TYPE = "Journal";
         MY_VOUCHER_DATE = "11 Aug 2025";
         MY_VOUCHER_AMT  = "200";*/
          try{
               await recordGenerator("QUO_006");
               await listSelector(page,BackEntryPage.MyEntries,BackEntryPage.EntriesList,"My Vouchers");
               await listSelector(page,BackEntryPage.MyEntries,BackEntryPage.EntriesList,"My Vouchers");
               // Rows per Page
               await simpleDropDownSelector(page,ReportPgObj.rowSelector,ReportPgObj.tableRowContents,"10");
               await myTab(page);
               console.log(`Going to pass ${MY_VOUCHER_NAME},${My_VOUCHER_NO},${MY_VOUCHER_TYPE},${MY_VOUCHER_DATE},${MY_VOUCHER_AMT},${My_VOUCHER_STATUS}`);
               //page,name, no, type, date, amount, status, MYACTION
               found = await tableReader(page,
                                             MY_VOUCHER_NAME, 
                                             My_VOUCHER_NO, 
                                             MY_VOUCHER_TYPE, 
                                             MY_VOUCHER_DATE, 
                                             MY_VOUCHER_AMT,
                                             'edit');
              if(!found){ // if the provided voucher name doesn' exits then force fully make the test fail
                   console.log(`Voucher: ${MY_VOUCHER_NAME} not found in the table...`);
                   expect(found).toBeTruthy();
              }

              //Updating Voucher Takes place ~
              await inputDropDownSelector(page,BackEntryPage.rp_VoucherType, BackEntryPage.rp_VoucherList, "rECEIPT",false);
              await inputDropDownSelector(page,BackEntryPage.rp_PartyName, BackEntryPage.rp_PartyList, "Bob Bank A/c",false);
              await inputDropDownSelector(page,BackEntryPage.rp_TransactionType,"", "Cash",true);
              await inputDropDownSelector(page,BackEntryPage.rp_SelectLedger, BackEntryPage.rp_LedgerList,"Cash",false);
              await sendInput(page, BackEntryPage.rp_Amount, "100", "Amount");
          
              //getIN all the voucher info from there inputs ~
              MY_VOUCHER_NAME = (await page.locator(`(${BackEntryPage.rp_PartyName})[1]`).inputValue()).trim();
              My_VOUCHER_NO = (await page.locator(`(${BackEntryPage.rp_VoucherNo})[1]`).inputValue()).trim();
              MY_VOUCHER_TYPE = (await page.locator(`(${BackEntryPage.rp_VoucherType})[1]`).inputValue()).trim();
              MY_VOUCHER_DATE = (await page.locator(`(${BackEntryPage.rp_Date})[1]`).inputValue()).trim();
              MY_VOUCHER_AMT = (await page.locator(`(${BackEntryPage.rp_Amount})[1]`).inputValue()).trim();
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("\n","");
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(" ","");
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("₹","");
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(",","");
                               if(MY_VOUCHER_AMT.includes(".00")) MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(".00","");
              My_VOUCHER_STATUS = "Pending to Sync";
              // Create Voucher ~
              await BasePage1.clickElement(page.locator(BackEntryPage.UpdateReceipt), "Update_Receipt_Button");
           }catch(error){
              console.error("Error happened in update requested Receipt voucher:", error);
           }
     });

  // Delete 
  test(`TC_05 Delete Requested Receipt in ${selectedRecord.targetCompany}`,async()=>{
        let found = false;
        /*MY_VOUCHER_NAME = "Axis Bank A/c";
        My_VOUCHER_NO = "37";
        MY_VOUCHER_TYPE = "Journal";
        MY_VOUCHER_DATE = "11 Aug 2025";
        MY_VOUCHER_AMT  = "200";*/
         try{
              await recordGenerator("QUO_006");
              await listSelector(page,BackEntryPage.MyEntries,BackEntryPage.EntriesList,"My Vouchers");
              await listSelector(page,BackEntryPage.MyEntries,BackEntryPage.EntriesList,"My Vouchers");
              // Rows per Page
              await simpleDropDownSelector(page,ReportPgObj.rowSelector,ReportPgObj.tableRowContents,"10");
              await myTab(page);
              console.log(`Going to pass ${MY_VOUCHER_NAME},${My_VOUCHER_NO},${MY_VOUCHER_TYPE},${MY_VOUCHER_DATE},${MY_VOUCHER_AMT},${My_VOUCHER_STATUS}`);
              //page,name, no, type, date, amount, status, MYACTION
              found = await tableReader(page,
                                            MY_VOUCHER_NAME, 
                                            My_VOUCHER_NO, 
                                            MY_VOUCHER_TYPE, 
                                            MY_VOUCHER_DATE, 
                                            MY_VOUCHER_AMT,
                                            'delete');
             if(!found){ // if the provided voucher name doesn' exits then force fully make the test fail
                  console.log(`Voucher: ${MY_VOUCHER_NAME} not found in the table...`);
                  expect(found).toBeTruthy();
             }
             await page.waitForTimeout(1000);
          }catch(error){
             console.error("Error happened in Delete requested Receipt voucher:", error);
          }
    });
});

test.describe('RECEIPT UI FUNCTIONALITY', ()=>{
   
    test(`TC_06 Verify all input fields are working fine`,async()=>{
      try{
          await recordGenerator("QUO_006");
          await BasePage1.createVoucherFunc("Receipt"); 
          await BasePage1.createVoucherFunc("Receipt"); // 1st time choose plan intruption
          await inputDropDownSelector(page,BackEntryPage.rp_VoucherType, BackEntryPage.rp_VoucherList, "rECEIPT",false);
          await inputDropDownSelector(page,BackEntryPage.rp_PartyName, BackEntryPage.rp_PartyList, "Apollo Pharmacy",false);
          await inputDropDownSelector(page,BackEntryPage.rp_TransactionType,"", "Others",true);
          await inputDropDownSelector(page,BackEntryPage.rp_SelectLedger, BackEntryPage.rp_LedgerList, "SBI Bank A/c",false);
          await sendInput(page, BackEntryPage.rp_Amount, "500", "Amount"); 
          await BasePage1.clickElement(await page.locator(BackEntryPage.rp_Date),"Date");
          await myCalender(page,
                                BackEntryPage.rp_CalenderMonth,
                                BackEntryPage.rp_CalenderPrev,
                                BackEntryPage.rp_CalenderNext,
                                BackEntryPage.rp_CalenderDates,
                                my_record.date); 
          await inputDropDownSelector(page,BackEntryPage.rp_TransactionType,"", "Others",true);
          await inputDropDownSelector(page,BackEntryPage.rp_SelectLedger, BackEntryPage.rp_LedgerList, "SBI Bank A/c",false);
          await sendInput(page, BackEntryPage.rp_Amount, "300", "Amount");
          await sendInput(page, BackEntryPage.rp_Narration,my_record.description, "Narration");

      }catch(error){
           console.error("Error happened in Verify all input fields are working fine..:", error);  
      } 
    })
    
  test(`TC_07 Verify that closing balance input is disabled but visible`,async()=>{
      let result;
      try{
          await recordGenerator("QUO_006");
          await BasePage1.createVoucherFunc("Receipt"); 
          await BasePage1.createVoucherFunc("Receipt"); // 1st time choose plan intruption
          await page.waitForTimeout(2000);
          await inputDropDownSelector(page,BackEntryPage.rp_PartyName, BackEntryPage.rp_PartyList, "Axis Bank A/c",false);
          let selectedParty = await page.locator(BackEntryPage.rp_PartyName).inputValue();
          // enable ?
          result = await BasePage1.clickElement(await page.locator(BackEntryPage.rp_ClosingBalance),"Closing_Balance");
          expect.soft(result).toBeTruthy();
          //visible ?
          result = await BasePage1.isElementVisible(await page.locator(BackEntryPage.rp_ClosingBalance),"Closing_Balance");
          expect.soft(result).toBeTruthy();
          result = await page.locator(BackEntryPage.rp_ClosingBalance).inputValue();
          console.log(`Closing balance for party ${selectedParty} = ${result}`);

      }catch(error){
           console.error("Error happened in Verify that closing balance input is disabled but visible..:", error);  
      } 
  })

  test(`TC_08 Verify that add Bill functionality and create Receipt Voucher without hitting create Button`,async()=>{
    let result;
    const radioActions = ["agstRef","newRef", "agstRef", "newRef", "agstRef"];
    const Amounts = ["10","100","1000","100","10"];
    const BILL_ACTION = "ADD";
      try{
          await recordGenerator("QUO_006");
          await BasePage1.createVoucherFunc("Receipt"); 
          await BasePage1.createVoucherFunc("Receipt"); // 1st time choose plan intruption
          await inputDropDownSelector(page,BackEntryPage.rp_PartyName, BackEntryPage.rp_PartyList, "BioGenix Labs",false); // Apollo Pharmacy
          await inputDropDownSelector(page,BackEntryPage.rp_TransactionType,"", "e-Fund Transfer",true);
          await inputDropDownSelector(page,BackEntryPage.rp_SelectLedger, BackEntryPage.rp_LedgerList, "HDFC Bank A/c",false);
          await sendInput(page, BackEntryPage.rp_Amount, "1500", "Amount"); 
          await BasePage1.clickElement(await page.locator(BackEntryPage.rp_AddBill),"AddBill");
          await page.waitForTimeout(2000);
          result = await page.locator(BackEntryPage.rp_FixedAmount).inputValue();
          console.log(`Displayed Add Bills Amount = ${result}`);
          result = await page.locator(BackEntryPage.rp_CurrentOutstanding).textContent();
          result = result.trim();
          console.log(result);
          await addBillsManipulator(page,radioActions,Amounts,BILL_ACTION);  //page,radioBools,Amounts,Action  - false --> agst ref, true --> new ref
          if(BILL_ACTION != "ADD" || BILL_ACTION != "CLOSE") await page.keyboard.press('Escape'); // clears the Add Bill popup for logout
          await readBills(page,"14 Jun 2025","cancel"); //ok | cancel
          
          //getIN all the voucher info from there inputs ~
           MY_VOUCHER_NAME = (await page.locator(`(${BackEntryPage.rp_PartyName})[1]`).inputValue()).trim();
           My_VOUCHER_NO = (await page.locator(`(${BackEntryPage.rp_VoucherNo})[1]`).inputValue()).trim();
           MY_VOUCHER_TYPE = (await page.locator(`(${BackEntryPage.rp_VoucherType})[1]`).inputValue()).trim();
           MY_VOUCHER_DATE = (await page.locator(`(${BackEntryPage.rp_Date})[1]`).inputValue()).trim();
           MY_VOUCHER_AMT = (await page.locator(`(${BackEntryPage.rp_Amount})[1]`).inputValue()).trim();
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("\n","");
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(" ","");
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("₹","");
                               MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(",","");
                               if(MY_VOUCHER_AMT.includes(".00")) MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(".00","");
           My_VOUCHER_STATUS = "Pending to Sync";

           await BasePage1.clickElement(await page.locator(BackEntryPage.CreateReceipt),"Create Receipt");
           await page.waitForTimeout(2000);
           await BasePage1.clickElement(await page.locator(BackEntryPage.rp_OnAccountClose),"On Account Close Button");
           await BasePage1.clickElement(await page.locator(BackEntryPage.CreateReceipt),"Create Receipt");
           await page.waitForTimeout(2000);
           await BasePage1.clickElement(await page.locator(BackEntryPage.rp_OnAccountCancel),"On Account Cancel");
           await BasePage1.clickElement(await page.locator(BackEntryPage.CreateReceipt),"Create Receipt");
           await page.waitForTimeout(2000);
           result = (await page.locator(BackEntryPage.rp_OnAccountMsg).textContent()).trim();
           console.log(result);
           await BasePage1.clickElement(await page.locator(BackEntryPage.rp_OnAccountCreate),"On Account Ok");

      }catch(error){
           console.error("Error happened in Verify that add Bill functionality..:", error);  
      } 
   })

test(`TC_09 Verify that Update the Voucher Created with Add Bill`,async()=>{
    let result;
    let found = false;
      try{
          await recordGenerator("QUO_006");
          await listSelector(page,BackEntryPage.MyEntries,BackEntryPage.EntriesList,"My Vouchers");
          await listSelector(page,BackEntryPage.MyEntries,BackEntryPage.EntriesList,"My Vouchers");
          // Rows per Page
          await simpleDropDownSelector(page,ReportPgObj.rowSelector,ReportPgObj.tableRowContents,"10");
          await myTab(page);
          console.log(`Going to pass ${MY_VOUCHER_NAME},${My_VOUCHER_NO},${MY_VOUCHER_TYPE},${MY_VOUCHER_DATE},${MY_VOUCHER_AMT},${My_VOUCHER_STATUS}`);
          //page,name, no, type, date, amount, status, MYACTION
          found = await tableReader(page,
                                         MY_VOUCHER_NAME, 
                                         My_VOUCHER_NO, 
                                         MY_VOUCHER_TYPE, 
                                         MY_VOUCHER_DATE, 
                                         MY_VOUCHER_AMT,
                                         'edit');
          if(!found){ // if the provided voucher name doesn' exits then force fully make the test fail
              console.log(`Voucher: ${MY_VOUCHER_NAME} not found in the table...`);
              expect(found).toBeTruthy();
          }
          await page.waitForTimeout(3000);
          await readBills(page,"27 Jun 2025","ok"); //ok | cancel
          await BasePage1.clickElement(await page.locator(BackEntryPage.UpdateReceipt),"Update Receipt");
          await page.waitForTimeout(2000);
          result = (await page.locator(BackEntryPage.rp_OnAccountMsg).textContent()).trim();
          console.log(result);
          await BasePage1.clickElement(await page.locator(BackEntryPage.rp_OnAccountCreate),"On Account Ok");

      }catch(error){
           console.error("Error happened in Verify that Update the Voucher Created with Add Bill..:", error);  
      } 
   })

   test(`TC_10 Verify that Delete Voucher Created with Updated Added Bill`,async()=>{
        let found = false;
         try{
              await recordGenerator("QUO_006");
              await listSelector(page,BackEntryPage.MyEntries,BackEntryPage.EntriesList,"My Vouchers");
              await listSelector(page,BackEntryPage.MyEntries,BackEntryPage.EntriesList,"My Vouchers");
              // Rows per Page
              await simpleDropDownSelector(page,ReportPgObj.rowSelector,ReportPgObj.tableRowContents,"10");
              await myTab(page);
              console.log(`Going to pass ${MY_VOUCHER_NAME},${My_VOUCHER_NO},${MY_VOUCHER_TYPE},${MY_VOUCHER_DATE},${MY_VOUCHER_AMT},${My_VOUCHER_STATUS}`);
              //page,name, no, type, date, amount, status, MYACTION
              found = await tableReader(page,
                                            MY_VOUCHER_NAME, 
                                            My_VOUCHER_NO, 
                                            MY_VOUCHER_TYPE, 
                                            MY_VOUCHER_DATE, 
                                            MY_VOUCHER_AMT,
                                            'delete');
             if(!found){ // if the provided voucher name doesn' exits then force fully make the test fail
                  console.log(`Voucher: ${MY_VOUCHER_NAME} not found in the table...`);
                  expect(found).toBeTruthy();
             }
             await page.waitForTimeout(1000);
          }catch(error){
             console.error("Error happened in Verify that Delete Voucher Created with Updated Added Bill..:", error);
          }
    });

    test(`TC_11 Verify that Able to Create Receipt Voucher with Bank Details`,async()=>{
        let found = false;
         try{
              await recordGenerator("QUO_006");
              await BasePage1.createVoucherFunc("Receipt"); 
              await BasePage1.createVoucherFunc("Receipt"); // 1st time choose plan intruption
              await inputDropDownSelector(page,BackEntryPage.rp_VoucherType, BackEntryPage.rp_VoucherList, "rECEIPT",false);
              await inputDropDownSelector(page,BackEntryPage.rp_PartyName, BackEntryPage.rp_PartyList, "Apex Pharma Traders",false);
              await inputDropDownSelector(page,BackEntryPage.rp_TransactionType,"", "Cheque/DD",true);
              await inputDropDownSelector(page,BackEntryPage.rp_SelectLedger, BackEntryPage.rp_LedgerList, "Yes Bank A/c",false);
              await sendInput(page, BackEntryPage.rp_Amount, "100", "Amount");  

              // Filling Bank Details ~
               await sendInput(page, BackEntryPage.rp_ChequeNo, "2531249877", "Cheque_Number");
               await page.waitForTimeout(1000); 
               await BasePage1.clickElement(await page.locator(BackEntryPage.rp_BankDate),"Bank_Date");
               await myCalender(page,
                                    BackEntryPage.rp_BankCalenderMonth,
                                    BackEntryPage.rp_BankCalenderPrev,
                                    BackEntryPage.rp_BankCalenderNext,
                                    BackEntryPage.rp_BankCalenderDates,
                                    my_record.date); 
              await inputDropDownSelector(page,BackEntryPage.rp_SelectBank, BackEntryPage.rp_BankList, "Standard Chartered Bank (India)",false);
              await sendInput(page, BackEntryPage.rp_ChequeNo, "10101010101010101", "Bank_Account_Number"); 
              await sendInput(page, BackEntryPage.rp_ChequeNo, "012345678912", "Instrument No"); 
              // Create Receipt ~
              await BasePage1.clickElement(await page.locator(BackEntryPage.CreateReceipt),"Create Receipt");  
          }catch(error){
             console.error("Error happened in Verify that Able to Create Receipt Voucher with Bank Details..:", error);
          }
    });
});

test.describe(`RECEIPT WARNS FUNCTIONALITY`,async()=>{
     const EXPECTEDWARN_1 = "Please select party name";        
     const EXPECTEDWARN_2 = "Please select transaction type";
     const EXPECTEDWARN_3 = "Please select ledger type";
     const EXPECTEDWARN_4 = "Please enter amount";
     const EXPECTEDWARN_5 = "Please enter the amount";
     const EXPECTEDWARN_6 = "Please enter the amount more than zero";
     const EXPECTEDWARN_7 = "Please enter valid cheque number"
     const EXPECTEDWARN_8 = "Please select Bank name"

    test(`TC_12 Verification of Warn Error Throws when attempt to create Receipt with no fields filled`, async()=>{
      try{
          await recordGenerator("QUO_006");
          await BasePage1.createVoucherFunc("Receipt"); 
          await BasePage1.createVoucherFunc("Receipt"); // 1st time choose plan intruption
          await BasePage1.clickElement(await page.locator(BackEntryPage.CreateReceipt),"Create Receipt");  
          await page.waitForTimeout(3000);
          // Warning validation ~
          let inputwarn_Messages = await captureElements(page,BackEntryPage.inputWarns); // configured this method will wait for 3 sec default
          let warns = await inputwarn_Messages.length;
          let warnMessages = [];
          if(warns > 0){
                for(let w_mSGS of inputwarn_Messages){
                    w_mSGS = (await w_mSGS.textContent()).trim();
                    warnMessages.push(w_mSGS);
                    console.log(`DISPLAYED WARN MESSAGE: ${w_mSGS}`);
                }
            expect.soft(warnMessages).toEqual([EXPECTEDWARN_1,EXPECTEDWARN_2,EXPECTEDWARN_3,EXPECTEDWARN_4]);
          }else{
              console.log(`No.of warn messages shown: ${warns}`);
              expect(false).toBeTruthy();
          }
       }catch(error){
           console.log("Error happened in Verification of Warn Error Throws when attempt to create Receipt with no fields filled..:",error);
       }
    })

   test(`TC_13 Verification of Warn Error Throws when attempt to click Add Bill Link without filling Amount Field`, async()=>{
      try{
          await recordGenerator("QUO_006");
          await BasePage1.createVoucherFunc("Receipt"); 
          await BasePage1.createVoucherFunc("Receipt"); // 1st time choose plan intruption
      
          await inputDropDownSelector(page,BackEntryPage.rp_PartyName, BackEntryPage.rp_PartyList, "Apollo Pharmacy",false);
          await inputDropDownSelector(page,BackEntryPage.rp_TransactionType,"", "Cash",true);
          await inputDropDownSelector(page,BackEntryPage.rp_SelectLedger, BackEntryPage.rp_LedgerList, "Cash",false);
          await BasePage1.clickElement(await page.locator(BackEntryPage.rp_AddBill),"Add Bill");
          await page.waitForTimeout(3000);
          // Warning validation ~
          let warn_Banners = await captureElements(page,BackEntryPage.WarnMessages); 
          let warns = await warn_Banners.length;
          let warnMessages = [];
          if(warns > 0){
              for(let w_mSGS of warn_Banners){
                  w_mSGS = (await w_mSGS.textContent()).trim();
                  warnMessages.push(w_mSGS);
                  console.log(`DISPLAYED WARN MESSAGE: ${w_mSGS}`);
              }
              expect.soft(warnMessages).toEqual([EXPECTEDWARN_4]);
          }else{
                console.log(`No.of warn messages shown: ${warns}`);
                expect(false).toBeTruthy();
          }
          // when filled amount, application will show Add Bills Pop up window ~
          await sendInput(page, BackEntryPage.rp_Amount, "1", "Amount"); 
          await BasePage1.clickElement(await page.locator(BackEntryPage.rp_AddBill),"Add Bill");
          await page.waitForTimeout(3000);  
          await BasePage1.clickElement(await page.locator(BackEntryPage.AddBillsClose),"Add_Bill_Close");
       }catch(error){
           console.log("Error happened in Verification of Warn Error Throws when attempt to click Add Bill Link without filling Amount Field..:",error);
       }
    })

  test(`TC_14 Verification of Warn Error Throws after when clicked any radio button and Bill amount is not filled`, async()=>{
      const radioDataSet = [  ["","","newRef"], ["","",""]];
      const amountDataSet = [ ["","",""], ["","","0"]];
      const expWarns = [EXPECTEDWARN_5,EXPECTEDWARN_6];
      const BILL_ACTION = "";
      try{
          await recordGenerator("QUO_006");
          await BasePage1.createVoucherFunc("Receipt"); 
          await BasePage1.createVoucherFunc("Receipt"); // 1st time choose plan intruption
      
          await inputDropDownSelector(page,BackEntryPage.rp_PartyName, BackEntryPage.rp_PartyList, "BioGenix Labs",false); // Apollo Pharmacy
          await inputDropDownSelector(page,BackEntryPage.rp_TransactionType,"", "Cash",true);
          await inputDropDownSelector(page,BackEntryPage.rp_SelectLedger, BackEntryPage.rp_LedgerList, "Cash",false);
          await sendInput(page, BackEntryPage.rp_Amount, "100", "Amount"); 

          let setIndex = 0;
          while(setIndex < 2){ // checkin 2 times ~
               await BasePage1.clickElement(await page.locator(BackEntryPage.rp_AddBill),"Add Bill");
               await page.waitForTimeout(3000); 
               await addBillsManipulator(page,radioDataSet[setIndex], amountDataSet[setIndex], BILL_ACTION);
               await BasePage1.clickElement(await page.locator(BackEntryPage.BillAddButton),"Add Bill");
               await page.waitForTimeout(3000); 
               // Warning validation ~
               let warn_Banners = await captureElements(page,BackEntryPage.rp_Warn); 
               let warns = await warn_Banners.length;
               let warnMessages = [];
               if(warns > 0){
                    for(let w_mSGS of warn_Banners){
                        w_mSGS = (await w_mSGS.textContent()).trim();
                        warnMessages.push(w_mSGS);
                        console.log(`DISPLAYED WARN MESSAGE: ${w_mSGS}`);
                    }
                    expect.soft(warnMessages).toEqual( [ expWarns[setIndex] ] );
                }else{
                     console.log(`No.of warn messages shown: ${warns}`);
                     expect(false).toBeTruthy();
                } 
             setIndex++;
             await BasePage1.clickElement(await page.locator(BackEntryPage.AddBillsClose),"Add_Bill_Close");
          }
          
       }catch(error){
           console.log("Error happened in Verification of Warn Error Throws after when clicked any radio button and Bill amount is not filled..:",error);
       }
    })
    
    test(`TC_15 Verification of Warn Error Throws when Bank Details Mandatory fields are not filled`, async ()=>{
        try{
            await recordGenerator("QUO_006");
            await BasePage1.createVoucherFunc("Receipt"); 
            await BasePage1.createVoucherFunc("Receipt"); // 1st time choose plan intruption
            await inputDropDownSelector(page,BackEntryPage.rp_VoucherType, BackEntryPage.rp_VoucherList, "rECEIPT",false);
            await inputDropDownSelector(page,BackEntryPage.rp_PartyName, BackEntryPage.rp_PartyList, "Apollo Pharmacy",false);
            await inputDropDownSelector(page,BackEntryPage.rp_TransactionType,"", "Cheque/DD",true);
            await inputDropDownSelector(page,BackEntryPage.rp_SelectLedger, BackEntryPage.rp_LedgerList, "SBI Bank A/c",false);
            await sendInput(page, BackEntryPage.rp_Amount, "700", "Amount");  
            await BasePage1.clickElement(await page.locator(BackEntryPage.CreateReceipt),"Create Receipt");
            await page.waitForTimeout(3000);

            // Bank Details Warning validation ~
            let inputwarn_Messages = await captureElements(page,BackEntryPage.inputWarns); // configured this method will wait for 3 sec default
            let warns = await inputwarn_Messages.length;
            let warnMessages = [];
            if(warns > 0){
                for(let w_mSGS of inputwarn_Messages){
                    w_mSGS = (await w_mSGS.textContent()).trim();
                    warnMessages.push(w_mSGS);
                    console.log(`DISPLAYED WARN MESSAGE: ${w_mSGS}`);
                }
               expect.soft(warnMessages).toEqual([EXPECTEDWARN_7,EXPECTEDWARN_8]);
            }else{
              console.log(`No.of warn messages shown: ${warns}`);
              expect(false).toBeTruthy();
            }
            
    }catch(error){
        console.log("Error happened in Verification of Warn Error Throws when Bank Details Mandatory fields are not filled...",error);
    }
 })

})