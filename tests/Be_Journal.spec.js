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
 

test.describe('BackEntry_Journal_CRUD ', () => { 
  let MY_VOUCHER_NAME;
  let My_VOUCHER_NO;
  let MY_VOUCHER_TYPE; 
  let MY_VOUCHER_DATE;
  let MY_VOUCHER_AMT;
  let My_VOUCHER_STATUS;
  let NEW_VOUCHER = "PrimeCare Logistics";

  test.setTimeout(120_000); // this groups time execution limit

  //CREATE
  test(`TC_01 Create Journal in ${selectedRecord.targetCompany}`, async ()=>{
    try{
      await recordGenerator("QUO_005");
      await BasePage1.createVoucherFunc("Journal"); 
      await BasePage1.createVoucherFunc("Journal"); // 1st time choose plan intruption
      await inputDropDownSelector(page,BackEntryPage.jrnl_VoucherType, BackEntryPage.jrnl_VoucherList, "jOURNAL",false);
      await BasePage1.clickElement(await page.locator(BackEntryPage.jc_Date),"Date");
      await myCalender(page,
                          BackEntryPage.jc_CalenderMonth,
                          BackEntryPage.jc_prev,
                          BackEntryPage.jc_next,
                          BackEntryPage.jc_dates,
                          my_record.date);

      await addParticularBuilder(page,["Axis Bank A/c","BioGenix Labs","Apex Pharma Traders"],
                                      ["Capital A/c","Cash","CGST @ 2.5%"],
                                      ["200","100","50"],
                                      ["200","100","50"]
                                );  //page, byParties, toParties, byAmounts, toAmounts
     
     await BasePage1.clickElement(page.locator(BackEntryPage.jrnl_createJournal), "Create_Journal_Button");
   }catch(error){
      console.log("Error happened in Create Journal...",error);
   }
  })
  //CREATE WITH MANDATORY
  test(`TC_02 Create Journal With Mandatory field in ${selectedRecord.targetCompany}`, async ()=>{
    try{
      await recordGenerator("QUO_005");
      await BasePage1.createVoucherFunc("Journal"); 
      await BasePage1.createVoucherFunc("Journal"); // 1st time choose plan intruption
      await inputDropDownSelector(page,BackEntryPage.jrnl_VoucherType, BackEntryPage.jrnl_VoucherList, "jOURNAL",false);
      await addParticularBuilder(page,["BioGenix Labs"],
                                      ["Capital A/c"],
                                      ["500"],
                                      ["500"]
                                );  //page, byParties, toParties, byAmounts, toAmounts
    await page.waitForTimeout(3000);
    //getIN all the voucher info from there inputs ~
    MY_VOUCHER_NAME = (await page.locator(`(${BackEntryPage.jc_PartyName})[1]`).inputValue()).trim();
    My_VOUCHER_NO = (await page.locator(`(${BackEntryPage.jc_VoucherNo})[1]`).inputValue()).trim();
    MY_VOUCHER_TYPE = (await page.locator(`(${BackEntryPage.jrnl_VoucherType})[1]`).inputValue()).trim();
    MY_VOUCHER_DATE = (await page.locator(`(${BackEntryPage.jc_Date})[1]`).inputValue()).trim();
    MY_VOUCHER_AMT = (await page.locator(`(${BackEntryPage.jc_Amount})[1]`).inputValue()).trim();
                      MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("\n","");
                      MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(" ","");
                      MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("₹","");
                      MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(",","");
                      if(MY_VOUCHER_AMT.includes(".00")) MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(".00","");
    My_VOUCHER_STATUS = "Pending to Sync";
    
    // going to create with these details~
    console.log(`Voucher is going to create with these details ~`);
    console.log(`${MY_VOUCHER_NAME},${My_VOUCHER_NO},${MY_VOUCHER_TYPE},${MY_VOUCHER_DATE},${MY_VOUCHER_AMT},${My_VOUCHER_STATUS}`);
    // Create Voucher ~
    await BasePage1.clickElement(page.locator(BackEntryPage.jrnl_createJournal), "Create_Journal_Button");
   }catch(error){
       console.log("Error happened in Create Journal With Mandatory field...",error);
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
  test(`TC_04 Update requested Journal in ${selectedRecord.targetCompany}`,async()=>{
      let found = false;
     /* MY_VOUCHER_NAME = "Axis Bank A/c";
      My_VOUCHER_NO = "36";
      MY_VOUCHER_TYPE = "Journal";
      MY_VOUCHER_DATE = "11 Aug 2025";
      MY_VOUCHER_AMT  = "200";*/
       try{
            await recordGenerator("QUO_005");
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
           //To remove the filled sections ~
           await page.waitForTimeout(3000); // needed to capture all_Trashes...
           const TRASHES = await captureElementObjects(page,BackEntryPage.jc_TrashButton);
           const TrashesSize = await TRASHES.count();
           console.log(`Trash count ${TrashesSize}`)
           for(let i=0;i<TrashesSize;i++){
              let trash_bin = await TRASHES.nth(0);
              await BasePage1.clickElement(trash_bin,"Trash_icon");
              await page.waitForTimeout(1000);
           } 

           //Updating Voucher Takes place ~
           await inputDropDownSelector(page,BackEntryPage.jrnl_VoucherType, BackEntryPage.jrnl_VoucherList, "jOURNAL",false);
           await addParticularBuilder(page,["Axis Bank A/c","BioGenix Labs","Apex Pharma Traders"],     //
                                           ["Capital A/c","Cash","CGST @ 2.5%"], 
                                           ["200","200","100"],
                                           ["200","100","200"]
                                     );  //page, byParties, toParties, byAmounts, toAmounts 

           //getIN all the voucher info from there inputs ~
           MY_VOUCHER_NAME = (await page.locator(`(${BackEntryPage.jc_PartyName})[1]`).inputValue()).trim();
           My_VOUCHER_NO = (await page.locator(`(${BackEntryPage.jc_VoucherNo})[1]`).inputValue()).trim();
           MY_VOUCHER_TYPE = (await page.locator(`(${BackEntryPage.jrnl_VoucherType})[1]`).inputValue()).trim();
           MY_VOUCHER_DATE = (await page.locator(`(${BackEntryPage.jc_Date})[1]`).inputValue()).trim();
           MY_VOUCHER_AMT = (await page.locator(`(${BackEntryPage.jc_Amount})[1]`).inputValue()).trim();
                            MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("\n","");
                            MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(" ","");
                            MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("₹","");
                            MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(",","");
                            if(MY_VOUCHER_AMT.includes(".00")) MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(".00","");
           My_VOUCHER_STATUS = "Pending to Sync";
           // Create Voucher ~
           await BasePage1.clickElement(page.locator(BackEntryPage.jrnl_UpdateButton), "Create_Journal_Button");
        }catch(error){
           console.error("Error happened in update requested Journal voucher:", error);
        }
  });

// Delete 
test(`TC_05 Delete Requested Journal in ${selectedRecord.targetCompany}`,async()=>{
      let found = false;
      /*MY_VOUCHER_NAME = "Axis Bank A/c";
      My_VOUCHER_NO = "37";
      MY_VOUCHER_TYPE = "Journal";
      MY_VOUCHER_DATE = "11 Aug 2025";
      MY_VOUCHER_AMT  = "200";*/
       try{
            await recordGenerator("QUO_005");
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
           console.error("Error happened in Delete requested Journal voucher:", error);
        }
  });

});

test.describe('JOURNAL UI FUNCTIONALITY', ()=>{


   test(`TC_06 Verify that Calender is independent and working fine ${selectedRecord.targetCompany}`,async()=>{
      let found = false;
      try{
          await recordGenerator("QUO_005");
          await BasePage1.createVoucherFunc("Journal"); 
          await BasePage1.createVoucherFunc("Journal"); // 1st time choose plan intruption
          await inputDropDownSelector(page,BackEntryPage.jrnl_VoucherType, BackEntryPage.jrnl_VoucherList, "jOURNAL",false);
          await BasePage1.clickElement(await page.locator(BackEntryPage.jc_Date),"Date");
          await myCalender(page,
                          BackEntryPage.jc_CalenderMonth,
                          BackEntryPage.jc_prev,
                          BackEntryPage.jc_next,
                          BackEntryPage.jc_dates,
                          my_record.date);
      }catch(error){
           console.log("Error happened in Verify that Calender is independent and working fine...",error);
      }
  });

  test(`TC_06 Verify that Narration textBox is independent and working fine ${selectedRecord.targetCompany}`,async()=>{
      let found = false;
      try{
          await recordGenerator("QUO_005");
          await BasePage1.createVoucherFunc("Journal"); 
          await BasePage1.createVoucherFunc("Journal"); // 1st time choose plan intruption
          await inputDropDownSelector(page,BackEntryPage.jrnl_VoucherType, BackEntryPage.jrnl_VoucherList, "jOURNAL",false);
          await sendInput(page, BackEntryPage.jc_Narration,my_record.description, "Narration_Field");
      }catch(error){
           console.log("Error happened in Verify that Narration textBox is independent and working fine...", error);
      }
  });


   test(`TC_07 Verify that Add Particular (+) and Trash Icon is independent and  working fine and one field section is enabled by default ${selectedRecord.targetCompany}`,async()=>{
      let found = false;
      const section = 5;
      try{
          await recordGenerator("QUO_005");
          await BasePage1.createVoucherFunc("Journal"); 
          await BasePage1.createVoucherFunc("Journal"); // 1st time choose plan intruption
          await inputDropDownSelector(page,BackEntryPage.jrnl_VoucherType, BackEntryPage.jrnl_VoucherList, "jOURNAL",false);
          // BEFORE 
          let TRASHES = await captureElementObjects(page,BackEntryPage.jc_TrashButton);
          let TrashesSize = await TRASHES.count();
          console.log(`Trash count when entering into voucher ${TrashesSize}`);
          expect.soft(TrashesSize).toBe(1); // initially byDefault ~
          // Adding Empty Sections ~
          let count = section;
          while(count-- > 0){
             await BasePage1.clickElement(await page.locator(BackEntryPage.jc_AddParticularPlusIcon),"+ Button");
          }
          //To remove sections ~
          await page.waitForTimeout(3000); // needed to capture all_Trashes...
          TrashesSize = await TRASHES.count();
          console.log(`Trash count after adding sections ${TrashesSize}`);
          expect.soft(TrashesSize).toBe(section+1);
          while(TrashesSize-- > 0){
              let trash_bin = await TRASHES.nth(0);
              await BasePage1.clickElement(trash_bin,"Trash_icon");
              await page.waitForTimeout(1000);
           } 
          // FINALLY
          TrashesSize =  await TRASHES.count();
          console.log(`Trash count After removing all sections: ${TrashesSize}`);
          expect.soft(TrashesSize).toBe(1); // finally byDefault ~
      }catch(error){
           console.log("Error happened in Verify that Add Particular (+) and Trash Icon is independent and  working fine...", error);
      }
  });

});

test.describe(`BACKENTRY JOURNAL WARNS FUNCTIONALITY`,()=>{
    const EXPECTEDWARN_1 = "Please select type";
    const EXPECTEDWARN_2 = "Please select party";
    const EXPECTEDWARN_3 = "Please enter amount";
    const EXPECTEDWARN_4 = "Unable to create journal voucher because total does not match";

  test(`TC_08 Verify that Warn throws when attempt to create when no add particulars are added ${selectedRecord.targetCompany}`,async()=>{
      let found = false;
      try{
          await recordGenerator("QUO_005");
          await BasePage1.createVoucherFunc("Journal"); 
          await BasePage1.createVoucherFunc("Journal"); // 1st time choose plan intruption
          // Create Voucher ~
          await BasePage1.clickElement(page.locator(BackEntryPage.jrnl_createJournal), "Create_Journal_Button");
          let inputwarn_Messages = await captureElements(page,BackEntryPage.inputWarns); 
          let warns = await inputwarn_Messages.length;
          let warnMessages = [];
          if(warns > 0){
             for(let w_mSGS of inputwarn_Messages){
                 w_mSGS = (await w_mSGS.textContent()).trim();
                 warnMessages.push(w_mSGS);
                 console.log(`DISPLAYED WARN MESSAGE: ${w_mSGS}`);
             }
             expect(warnMessages).toEqual([EXPECTEDWARN_1,EXPECTEDWARN_2,EXPECTEDWARN_3]);
          }else{
             console.log(`No.of warn messages shown: ${warns}`);
             expect(false).toBeTruthy();
          }
      }catch(error){
           console.log("Error happened in Verify that Warn throws when attempt to create when no add particulars are added...",error);
      }
  });

  test(`TC_09 Verify that Warn throws when fields filled in combinations ${selectedRecord.targetCompany}`,async()=>{
      let found = false;
      try{
          await recordGenerator("QUO_005");
          await BasePage1.createVoucherFunc("Journal"); 
          await BasePage1.createVoucherFunc("Journal"); // 1st time choose plan intruption
          let tableRows = await captureElementObjects(page, BackEntryPage.jc_AddParticularList);
          let total_rows = await tableRows.count();
          let row,TYPE,PARTY,AMOUNT;
          let count=0;
          // filling one field and expecting other two fields warns...
          while(total_rows-- > 0){
                row = await tableRows.nth(count++);
                TYPE = await row.locator(BackEntryPage.jc_Type); //select //BackEntryPage.jc_Type
                PARTY = await row.locator(BackEntryPage.jc_PartyName);
                AMOUNT = await row.locator(BackEntryPage.jc_Amount);
                let myFields = [TYPE,PARTY,AMOUNT];   
                let showableWarns = [EXPECTEDWARN_1,EXPECTEDWARN_2,EXPECTEDWARN_3];

                for(let i=0; i<myFields.length;i++){
                    let listFiller,optionFiller,isSelect;
                    if(i==0){listFiller=""; optionFiller="By"; isSelect=true;showableWarns = [showableWarns[1], showableWarns[2]];}
                    if(i==1){listFiller=BackEntryPage.jc_PartyNameList; optionFiller="Apollo$pharmacy";isSelect=false;showableWarns = [showableWarns[0], showableWarns[2]];}
                    if(i==0 || i==1) await dropDownSelectorByElement(page, myFields[i],listFiller,optionFiller, isSelect);
                    if(i==2) {await sendInputByElement(AMOUNT,"200", "By_Amount");showableWarns = [showableWarns[0], showableWarns[1]];}
          
                    // Create Voucher ~
                    await BasePage1.clickElement(page.locator(BackEntryPage.jrnl_createJournal), "Create_Journal_Button");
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
                        expect.soft(warnMessages).toEqual(showableWarns);
                    }else{
                        console.log(`No.of warn messages shown: ${warns}`);
                        expect(false).toBeTruthy();
                    }

                    // clear current inputs for next_validation ~
                    await BasePage1.clickElement(await page.locator(`(${BackEntryPage.jc_TrashButton})[1]`),"Trash_Button"); 
                    showableWarns = [EXPECTEDWARN_1,EXPECTEDWARN_2,EXPECTEDWARN_3]; //again storing default warns for further iterations
              }
          }
          
          // filling two fields and expectin one unfilled field warn ~
          console.log(`+++ PROCEEDING TO CHECK EACH FIELD WARN THROW +++ ...`);
          total_rows = await tableRows.count();
          count = 0;
          while(total_rows-- > 0){
                row = await tableRows.nth(count++);
                TYPE = await row.locator(BackEntryPage.jc_Type); //select //BackEntryPage.jc_Type
                PARTY = await row.locator(BackEntryPage.jc_PartyName);
                AMOUNT = await row.locator(BackEntryPage.jc_Amount);
                let myFields = [TYPE,PARTY,AMOUNT];   
                let showableWarns = [EXPECTEDWARN_1,EXPECTEDWARN_2,EXPECTEDWARN_3];

                for(let i=0; i<myFields.length;i++){
                    let fieldFiller, listFiller,optionFiller,isSelect;
                    if(i==0){ fieldFiller=PARTY; listFiller=BackEntryPage.jc_PartyNameList; optionFiller="Apollo$pharmacy";isSelect=false;}
                    if(i==1){ fieldFiller=TYPE; listFiller=""; optionFiller="By"; isSelect=true;}
                    // to get type, party_name warn
                    if(i==0 || i==1) { 
                          await dropDownSelectorByElement(page,fieldFiller,listFiller,optionFiller, isSelect);
                          await sendInputByElement(AMOUNT,"200", "By_Amount");
                    }
                    // to get amount warn
                    if(i==2) {
                        await dropDownSelectorByElement(page, TYPE, "", "By", true);
                        await dropDownSelectorByElement(page, PARTY, BackEntryPage.jc_PartyNameList,"Apollo$pharmacy", false);
                    }
                    // Create Voucher ~
                    await BasePage1.clickElement(page.locator(BackEntryPage.jrnl_createJournal), "Create_Journal_Button");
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
                        console.log(`Expected Warn: ${showableWarns[i]}`);
                        expect.soft(warnMessages).toEqual([showableWarns[i]]);
                    }else{
                        console.log(`No.of warn messages shown: ${warns}`);
                        expect(false).toBeTruthy();
                    }

                    // clear current inputs for next_validation ~
                    await BasePage1.clickElement(await page.locator(`(${BackEntryPage.jc_TrashButton})[1]`),"Trash_Button"); 
                    showableWarns = [EXPECTEDWARN_1,EXPECTEDWARN_2,EXPECTEDWARN_3]; //again storing default warns for further iterations
              }
         }
          
      }catch(error){
           console.log("Error happened in Verify that Warn throws when fields filled in combinations...",error);
      }
  });

  test(`TC_10 Verify that Warn throws when attempt to create without Type:To ${selectedRecord.targetCompany}`,async()=>{
      let found = false;
      try{
          await recordGenerator("QUO_005");
          await BasePage1.createVoucherFunc("Journal"); 
          await BasePage1.createVoucherFunc("Journal"); // 1st time choose plan intruption
          await page.waitForTimeout(2000);
          await addParticularBuilder(page,["Axis Bank A/c","BioGenix Labs","Apex Pharma Traders"],     // ["Axis Bank A/c","BioGenix Labs","Apex Pharma Traders"]
                                          [],
                                          ["200","200","100"],
                                          []
                                     );  //page, byParties, toParties, byAmounts, toAmounts 
          // Create Voucher ~
          await BasePage1.clickElement(page.locator(BackEntryPage.jrnl_createJournal), "Create_Journal_Button");

          await page.waitForTimeout(1000);
          let warn_Banners = await captureElements(page,BackEntryPage.WarnMessages); 
          let warns = await warn_Banners.length;
          let warnMessages = [];
          if(warns > 0){
             for(let w_mSGS of warn_Banners){
                 w_mSGS = (await w_mSGS.textContent()).trim();
                 warnMessages.push(w_mSGS);
                 console.log(`DISPLAYED WARN MESSAGE: ${w_mSGS}`);
             }
             expect(warnMessages).toEqual([EXPECTEDWARN_4]);
          }else{
             console.log(`No.of warn messages shown: ${warns}`);
             expect(false).toBeTruthy();
          }
      }catch(error){
           console.log("Error happened in Verify that Warn throws when attempt to create when no add particulars are added...",error);
      }
  });


  test(`TC_11 Verify that Warn throws when attempt to create without Type:By ${selectedRecord.targetCompany}`,async()=>{
      let found = false;
      try{
          await recordGenerator("QUO_005");
          await BasePage1.createVoucherFunc("Journal"); 
          await BasePage1.createVoucherFunc("Journal"); // 1st time choose plan intruption
          await page.waitForTimeout(2000);
          await addParticularBuilder(page,[],
                                          ["Capital A/c","Cash","CGST @ 2.5%"],  //["Capital A/c","Cash","CGST @ 2.5%"] even single also must lenghtof to/byparties == to/byamounts
                                          [],
                                          ["500","400","100"]
                                     );  //page, byParties, toParties, byAmounts, toAmounts 
          // Create Voucher ~
          await BasePage1.clickElement(page.locator(BackEntryPage.jrnl_createJournal), "Create_Journal_Button");

          await page.waitForTimeout(1000);
          let warn_Banners = await captureElements(page,BackEntryPage.WarnMessages); 
          let warns = await warn_Banners.length;
          let warnMessages = [];
          if(warns > 0){
             for(let w_mSGS of warn_Banners){
                 w_mSGS = (await w_mSGS.textContent()).trim();
                 warnMessages.push(w_mSGS);
                 console.log(`DISPLAYED WARN MESSAGE: ${w_mSGS}`);
             }
             expect(warnMessages).toEqual([EXPECTEDWARN_4]);
          }else{
             console.log(`No.of warn messages shown: ${warns}`);
             expect(false).toBeTruthy();
          }
      }catch(error){
           console.log("Error happened in Verify that Warn throws when attempt to create when no add particulars are added...",error);
      }
  })

  test(`TC_12 Verify Error throws Amount not field or mismatch total byAmount!= total toAmount ${selectedRecord.targetCompany}`, async ()=>{
     const testinData = [ 
                         [["BioGenix Labs"],["Capital A/c"],[""],[""]], 
                         [["Axis Bank A/c","BioGenix Labs","Apex Pharma Traders"], ["Capital A/c","Cash","CGST @ 2.5%"],["100","10","5"],["15","10","100"]]  
                        ];
    try{
        await recordGenerator("QUO_005");
        await BasePage1.createVoucherFunc("Journal"); 
        await BasePage1.createVoucherFunc("Journal"); // 1st time choose plan intruption
        await inputDropDownSelector(page,BackEntryPage.jrnl_VoucherType, BackEntryPage.jrnl_VoucherList, "jOURNAL",false);
        let i = 0;
        while(i < testinData.length){
             // when amount not filled ~
             let currentData = testinData[i];
             await addParticularBuilder(page, currentData[0],
                                              currentData[1],
                                              currentData[2],
                                              currentData[3]
                                        );  //page, byParties, toParties, byAmounts, toAmounts
             // Create Voucher ~
             await BasePage1.clickElement(page.locator(BackEntryPage.jrnl_createJournal), "Create_Journal_Button");
             // Validation Warns ~ 
             await page.waitForTimeout(3000);
             let warn_Banners = await captureElements(page,BackEntryPage.WarnMessages); 
             let warns = await warn_Banners.length;
             let warnMessages = [];
             if(warns > 0){
                 for(let w_mSGS of warn_Banners){
                      w_mSGS = (await w_mSGS.textContent()).trim();
                      warnMessages.push(w_mSGS);
                      console.log(`DISPLAYED WARN MESSAGE: ${w_mSGS}`);
                  }
                  expect(warnMessages).toEqual([EXPECTEDWARN_4]);
              }else{
                  console.log(`No.of warn messages shown: ${warns}`);
                  expect(false).toBeTruthy();
              }
             //To remove sections ~
             const TRASHES = await captureElementObjects(page,BackEntryPage.jc_TrashButton);
             const TrashesSize = await TRASHES.count();
             console.log(`Trash count ${TrashesSize}`)
             for(let i=0;i<TrashesSize;i++){
                let trash_bin = await TRASHES.nth(0);
                await BasePage1.clickElement(trash_bin,"Trash_icon");
                await page.waitForTimeout(1000);
             } 
            i++;
        }         
    }catch(error){
        console.log("Error happened in Verify Error throws Amount not field or mismatch total byAmount!= total toAmount...",error);
    }
 })

});


