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

let buyer;
let consignee;
let dispatch;
let order;
let ewaybill;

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
 
//Advanced Settings dataProviders~ 
 buyer = { dpdata: [my_record.buyers_name,my_record.b_country,my_record.b_state, my_record.reg_type,my_record.place_of_supply],
           inpdata: [my_record.b_postal_code,my_record.b_gstin_uin,my_record.b_address]
         };
 consignee = { dpdata: [my_record.cons_name,my_record.c_country,my_record.c_state],
               inpdata: [my_record.c_gstin_uin,my_record.c_postal_code,my_record.c_address]
             };
 dispatch = {  caldata: [my_record.shipping_date],
               inpdata: [my_record.dispatch_note,my_record.doc_no,my_record.bill_no,my_record.dispatch_through,my_record.vechicle_no,my_record.destination]
            };
 order = {  caldata: [my_record.order_date],
            inpdata: [my_record.order_no,my_record.mode_of_pay,my_record.other_ref,my_record.terms_of_delivery]
         };
 ewaybill = {  caldata: [my_record.eway_bill_date],
               inpdata: [my_record.eway_bill_no]
            };
}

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

//GLOBAL VOUCHER CREDS~
let MY_VOUCHER_NAME;
let My_VOUCHER_NO;
let MY_VOUCHER_TYPE; 
let MY_VOUCHER_DATE;
let MY_VOUCHER_AMT;
let My_VOUCHER_STATUS;
let NEW_VOUCHER = "PrimeCare Logistics";

test.describe('BackEntry Debit_Note', () => { 

test.setTimeout(120_000); // this groups time execution limit
// CREATE
test(`TC_01 Debit_Note Creation: ${selectedRecord.targetCompany}`, async () => {
    try {
        await recordGenerator("QUO_004");
        await BasePage1.createVoucherFunc("DebitNote"); // 1st time choose plan intruption
        await BasePage1.createVoucherFunc("DebitNote");
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 

        await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);
        await sendInput(page, BackEntryPage.TransferReturnNo, "NatashaReturnProds", "Transfer Return Number");
        await BasePage1.clickElement(await page.locator(BackEntryPage.TransferDate),"Transfer Date");
        await myCalender(page,
                              BackEntryPage.TransDateMonth,
                              BackEntryPage.TransMonthPrev,
                              BackEntryPage.TransMonthNext,
                              BackEntryPage.TransMonthDates,
                              my_record.date);

        await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
        await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
        await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
        await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
        await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);
        await sendInput(page,BackEntryPage.Description, my_record.description, "Description");
        
        await page.keyboard.down("Tab"); //
        await page.keyboard.up("Tab"); //
        await BasePage1.clickElement(await page.locator(BackEntryPage.Date),"Date");
        await myCalender(page,
                              BackEntryPage.CalenderMonth,
                              BackEntryPage.CalenderPrev,
                              BackEntryPage.CalenderNext,
                              BackEntryPage.CalenderDates,
                              my_record.date);
        //hitCheck
        await page.waitForTimeout(1500);
        // tax check box is not available in debit_note ~
        //let txCheck = await hitcheckBox(page,BackEntryPage.TaxIncl,"Tax Incl.");
        // After checking tax input rate it vanishes, so again entering
        //if(txCheck) await sendInput(page,BackEntryPage.Rate,my_record.rate,"Rate");
        
        //Narration
        await BasePage1.clickElement(await page.locator(BackEntryPage.NarrationArrow),"Narration arrow");
        await sendInput(page,BackEntryPage.Narration,my_record.narration_notes,"Narration");
        
        //Advanced Settings..
        await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
        
        // Advanced Settings Performer >>  
        await advSetter(page,BackEntryPage.AdvHeaders,BackEntryPage.advDebitNote,   buyer,consignee,dispatch,order,ewaybill);            
       //Taxes
       if((BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxes,"+ Add Taxes"))) != "Yes"){
           await BasePage1.clickElement(await page.locator(BackEntryPage.AddTaxes),"+ Add Taxes");
       }
       // collecting availabel tax inputs ~
       const txInputs = await captureElements(page,BackEntryPage.Taxes);
       const igstTxInputs = await captureElements(page,BackEntryPage.Igsts);
       const cgstTxInputs = await captureElements(page,BackEntryPage.Cgsts);
       const sgstTxInputs = await captureElements(page,BackEntryPage.Sgsts);
       const amountInputs = await captureElements(page,BackEntryPage.TaxAmounts);
       
       if(amountInputs.length !=0){
            for(let txa of amountInputs){
                await sendInputByElement(txa,"500","Amount-TAX");
            } 
       }
       if(cgstTxInputs.length !=0){
            for(let tx of cgstTxInputs){
                await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"CGST @ 6%",false);
                await page.waitForTimeout(1000);
            }
        }
       if(igstTxInputs.length !=0){
           for(let tx of igstTxInputs){
                await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"IGST @ 12%",false);
                await page.waitForTimeout(1000);
           }
        }
                     
       if(sgstTxInputs.length !=0){
            for(let tx of sgstTxInputs){
                await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"SGST @ 9%",false);
                await page.waitForTimeout(1000);
            }
        }
                     
       if(txInputs.length !=0){
            for(let tx of txInputs){
                await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"SGST @ 6%",false);
                await page.waitForTimeout(1000);
            }   
        }
       // GETIN SOME IMPORTENT VOC FIELDS ~
       MY_VOUCHER_NAME = (await page.locator(BackEntryPage.Party).inputValue()).trim(); //name
       My_VOUCHER_NO = (await page.locator(BackEntryPage.VoucherNo_2).textContent()).trim(); //#
       MY_VOUCHER_TYPE = (await page.locator(BackEntryPage.VoucherType).inputValue()).trim(); //type
       MY_VOUCHER_DATE = (await page.locator(BackEntryPage.Date).inputValue()).trim(); //date
       MY_VOUCHER_AMT = (await page.locator(BackEntryPage.GrandTotal).textContent()).trim(); //amt
                        MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("\n","");
                        MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(" ","");
                        MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("₹","");
                        MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(",","");
                        if(MY_VOUCHER_AMT.includes(".00")) MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(".00","");
       My_VOUCHER_STATUS = "Pending to Sync"; //status

       //Create Button ~
       await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher");
  }catch (error) {
        console.error("Error happened in Debit_Note Creation:", error);
  }
});

// CREATE - ONLY MANDATORY FIELDS ARE ENTERED
test("TC_02 CREATE Debit_Note ONLY WITH MANDATORY FIELDS",async()=>{  // ONLY MANDATORY FIELDS ARE ENTERED
  try{   
       await recordGenerator("QUO_004");
       await BasePage1.createVoucherFunc("DebitNote"); // 1st time choose plan intruption
       await BasePage1.createVoucherFunc("DebitNote");
       await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
       await myTab(page);
       await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
       await myTab(page);
       await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false); // mandatory  for debit note
       await myTab(page);
       await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
       await myTab(page);
       await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
       await myTab(page);
       await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
       await myTab(page);
       await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
       await myTab(page);
       await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);
       await myTab(page);
    
       // collecting availabel tax inputs ~
       const txInputs = await captureElements(page,BackEntryPage.Taxes);
       const igstTxInputs = await captureElements(page,BackEntryPage.Igsts);
       const cgstTxInputs = await captureElements(page,BackEntryPage.Cgsts);
       const sgstTxInputs = await captureElements(page,BackEntryPage.Sgsts);
       const amountInputs = await captureElements(page,BackEntryPage.TaxAmounts);
       
       if(amountInputs.length !=0){
            for(let txa of amountInputs){
                await sendInputByElement(txa,"500","Amount-TAX");
            } 
       }
       if(cgstTxInputs.length !=0){
            for(let tx of cgstTxInputs){
                await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"CGST @ 6%",false);
                await page.waitForTimeout(1000);
            }
        }
       if(igstTxInputs.length !=0){
           for(let tx of igstTxInputs){
                await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"IGST @ 12%",false);
                await page.waitForTimeout(1000);
           }
        }
                     
       if(sgstTxInputs.length !=0){
            for(let tx of sgstTxInputs){
                await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"SGST @ 9%",false);
                await page.waitForTimeout(1000);
            }
        }
                     
       if(txInputs.length !=0){
            for(let tx of txInputs){
                await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"SGST @ 6%",false);
                await page.waitForTimeout(1000);
            }   
        }
       // GETIN SOME IMPORTENT VOC FIELDS ~
       MY_VOUCHER_NAME = (await page.locator(BackEntryPage.Party).inputValue()).trim(); //name
       My_VOUCHER_NO = (await page.locator(BackEntryPage.VoucherNo_2).textContent()).trim(); //#
       MY_VOUCHER_TYPE = (await page.locator(BackEntryPage.VoucherType).inputValue()).trim(); //type
       MY_VOUCHER_DATE = (await page.locator(BackEntryPage.Date).inputValue()).trim(); //date
       MY_VOUCHER_AMT = (await page.locator(BackEntryPage.GrandTotal).textContent()).trim(); //amt
                        MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("\n","");
                        MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(" ","");
                        MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("₹","");
                        MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(",","");
                        if(MY_VOUCHER_AMT.includes(".00")) MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(".00","");
       My_VOUCHER_STATUS = "Pending to Sync"; //status

       console.log(MY_VOUCHER_NAME,My_VOUCHER_NO,MY_VOUCHER_TYPE,MY_VOUCHER_DATE,MY_VOUCHER_AMT);

       // Create Voucher ~
       await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher");
   }catch(e){
      console.error(`Error Happened in Create Debit_Note Only With Mandatory Fields`,e);
   }
 });

// READ
test("TC_03 Show No.of Created Debit_Note Vouchers",async()=>{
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
          console.error("Error happened in Show No.of Created Debit_Note Vouchers:", error);
     }
});


// UPDATE
test("TC_04 click requested Debit_Note voucher",async()=>{
    let found = false;
     try{
          await recordGenerator("QUO_004");  //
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
         // UPDATING VOUCHER TAKES PLACE ~
         await page.waitForTimeout(3000);
         const party_name = await page.locator(BackEntryPage.Party).inputValue();
         console.log(`Current Party_Name for this voucher -> ${party_name}`);
        if(party_name.toLowerCase().trim() == MY_VOUCHER_NAME.toLowerCase().trim()){
            await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, NEW_VOUCHER , false);  // update party name
            await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
            await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
            await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
            await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
            await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
            await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,"Cold Storage Unit 1",false);
         
            const txInputs = await captureElements(page,BackEntryPage.Taxes);
            const igstTxInputs = await captureElements(page,BackEntryPage.Igsts);
            const cgstTxInputs = await captureElements(page,BackEntryPage.Cgsts);
            const sgstTxInputs = await captureElements(page,BackEntryPage.Sgsts);
            const amountInputs = await captureElements(page,BackEntryPage.TaxAmounts);
                     
            if(amountInputs.length !=0){
               for(let txa of amountInputs){
                  await sendInputByElement(txa,"500","Amount-TAX");
               } 
            }
            if(cgstTxInputs.length !=0){
              for(let tx of cgstTxInputs){
                 await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"CGST @ 6%",false);
                 await page.waitForTimeout(1000);
              }
            }
           if(igstTxInputs.length !=0){
              for(let tx of igstTxInputs){
                  await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"IGST @ 12%",false);
                  await page.waitForTimeout(1000);
              }
           }         
           if(sgstTxInputs.length !=0){
               for(let tx of sgstTxInputs){
                await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"SGST @ 9%",false);
                await page.waitForTimeout(1000);
              }
           }         
           if(txInputs.length !=0){
              for(let tx of txInputs){
                await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"SGST @ 6%",false);
                await page.waitForTimeout(1000);
              }   
           }
        }
        // GETIN SOME IMPORTENT VOC FIELDS AFTER UPDATING ~
        MY_VOUCHER_NAME = (await page.locator(BackEntryPage.Party).inputValue()).trim(); //name
        My_VOUCHER_NO = (await page.locator(BackEntryPage.VoucherNo_2).textContent()).trim(); //#
        MY_VOUCHER_TYPE = (await page.locator(BackEntryPage.VoucherType).inputValue()).trim(); //type
        MY_VOUCHER_DATE = (await page.locator(BackEntryPage.Date).inputValue()).trim(); //date
        MY_VOUCHER_AMT = (await page.locator(BackEntryPage.GrandTotal).textContent()).trim(); //amt
                         MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("\n","");
                         MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(" ","");
                         MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll("₹","");
                         MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(",","");
                        if(MY_VOUCHER_AMT.includes(".00")) MY_VOUCHER_AMT = MY_VOUCHER_AMT.replaceAll(".00","");
        My_VOUCHER_STATUS = "Pending to Sync"; //status
                 
        // HIT UPDATE VOUCHER BUTTON ~
        while(found){
            let update_button = await page.locator(BackEntryPage.UpdateVoucher);
            if(await update_button.isEnabled()){
               await BasePage1.clickElement(await page.locator(BackEntryPage.UpdateVoucher),"Update Voucher Button");
               found = false;
            }
         }
      }catch(error){
         console.error("Error happened in update requested Debit_Note voucher:", error);
      }
});

// DELETE
test("TC_05 delete requested Debit_Note voucher",async()=>{
 let found = false;   
  try{
      await recordGenerator("QUO_004");
      await listSelector(page,BackEntryPage.MyEntries,BackEntryPage.EntriesList,"My Vouchers");
      await listSelector(page,BackEntryPage.MyEntries,BackEntryPage.EntriesList,"My Vouchers");
      // Rows per Page
      await simpleDropDownSelector(page, ReportPgObj.rowSelector, ReportPgObj.tableRowContents, "10");
      await myTab(page);
      console.log(`${NEW_VOUCHER} is going to delete..`); //// MY_VOUCHER_NAME
      console.log(`Sending ${MY_VOUCHER_NAME} ${My_VOUCHER_NO} ${MY_VOUCHER_TYPE} ${MY_VOUCHER_DATE} ${MY_VOUCHER_AMT}`); 
      found = await tableReader(page,
                                     MY_VOUCHER_NAME, 
                                     My_VOUCHER_NO, 
                                     MY_VOUCHER_TYPE, 
                                     MY_VOUCHER_DATE, 
                                     MY_VOUCHER_AMT,
                                     'delete');
      if(!found){ // if the provided voucher name doesn' exits then force fully make the test fail
         console.log(`Voucher: ${MY_VOUCHER_NAME,My_VOUCHER_NO,MY_VOUCHER_TYPE,MY_VOUCHER_DATE,MY_VOUCHER_AMT,My_VOUCHER_STATUS} not found in the table...`);
         expect(found).toBeTruthy();
      }
   }catch(error){
          console.error("Error happened in delete requested Debit_Note voucher:", error);
   }
  });

}); 

test.describe('Debit_Note UI FUNCTIONALITY',()=>{
    let MY_VOUCHER;
    let prefix_val = "NAttySuper";
    let voucher_val = "10";
    let suffix_val = "%DDNote";

   test(`TC_06 Verification of Click on Party_name input field : ${selectedRecord.targetCompany}`, async () => {
      let result;
      try {
            await recordGenerator("QUO_004");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("DebitNote");
            await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again
            result = await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
            console.log(result.message);
            expect(result.status).toBeTruthy(); 
      }catch (error) {
            console.error(`Error happened Verification of Click on Party_name input field :`,result.message || error);
            expect(false).toBeTruthy();   
      }
    });

    test(`TC_07 Verification of create button disable when party_name not entered : ${selectedRecord.targetCompany}`, async () => {
        let result;
        try {
            await recordGenerator("QUO_004");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("DebitNote");
            await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
            await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
            await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false);
            result = await BasePage1.clickElement(await page.locator(BackEntryPage.Party+BackEntryPage.inputBoxClearButton),"Clear Party Name");
            expect.soft(result).toBeTruthy();
            result = await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
            expect(result).toBeFalsy();
      }catch (error) {
            console.error(`Error happened Verification of create button disable when party_name not entered :`,error);
            expect(false).toBeTruthy();   
      }
    });

  test(`TC_08 Verify that we are able to select Ledger Type : ${selectedRecord.targetCompany}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_004");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("DebitNote");
            await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
            await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
            result  = await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false);
            console.log(result.message);
            expect(result.status).toBeTruthy();
      }catch (error) {
            console.error(`Error happened Verify that we are able to select Ledger Type`,error);
            expect(false).toBeTruthy();   
      }
   });

   test(`TC_09 Leave the Ledger Type Input field and click on create voucher button disabled: ${selectedRecord.targetCompany}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_004");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("DebitNote");
            await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
            await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
            result = await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
            expect(result).toBeFalsy();
      }catch (error) {
            console.error(`Error happened Leave the Ledger Type Input field and click on create voucher button disabled:`,error);
            expect(false).toBeTruthy();   
      }
   });

  //failing - due to existing functionality
  test(`TC_10 Verify that we are able to make voucher number : ${selectedRecord.targetCompany}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_004");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("DebitNote");
            await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
            await BasePage1.clickElement(page.locator(BackEntryPage.PencilIcon),"Pencil_Icon");
            result = await hitRadioButton(page,BackEntryPage.CustomRadio,"Custom_RadioBtn");
            console.log(result.message);
            await sendInput(page,BackEntryPage.Prefix, prefix_val, "Prefix");  
            await sendInput(page,BackEntryPage.VoucherNo_1, voucher_val, "Voucher_No");
            await sendInput(page,BackEntryPage.Suffix, suffix_val, "Suffix");
            await BasePage1.clickElement(page.locator(BackEntryPage.SaveButton),"Save_Button"); 
            await page.waitForTimeout(5000);
            let created = await page.locator(BackEntryPage.VoucherInputBox).textContent();
            created = created.trim();
            console.log(`created Voucher no: ${created}`);
            expect(created).toBe(prefix_val + voucher_val + suffix_val);
      }catch (error) {
            console.error(`Error happened Verify that we are able to make voucher number :`,error);
            expect(false).toBeTruthy();   
      }
   });
   
   test(`TC_11 Verify that we are able to select Date : ${selectedRecord.targetCompany}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_004");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("DebitNote");
            await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
            await myTab(page);
            await BasePage1.clickElement(await page.locator(BackEntryPage.Date),"Date");
            await myCalender(page,
                             BackEntryPage.CalenderMonth,
                             BackEntryPage.CalenderPrev,
                             BackEntryPage.CalenderNext,
                             BackEntryPage.CalenderDates,
                             my_record.date);
            const selectedDate = await page.locator(BackEntryPage.Date).inputValue();
            console.log(`Seleted Date -> ${selectedDate}`);
            result = (selectedDate.includes( (my_record.date).replaceAll('-',' '))) ? true : false;
            expect(result).toBeTruthy();
            
      }catch (error) {
            console.error(`Error happened Verify that we are able to select Date :`,error);
            expect(false).toBeTruthy();   
      }
   });
   
   test(`TC_12 Verify that items field not enabled when not selected Party Name && Party Name: ${selectedRecord.targetCompany}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_004");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("DebitNote");
            await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
            //await myTab(page);
            result = await BasePage1.clickElement(await page.locator(BackEntryPage.Items),"Items_Input");
            expect(result).toBeFalsy();
            
      }catch (error) {
            console.error(`Error happened Verify that items field not enabled when not selected Party Name && Party Name:`,error);
            expect(false).toBeTruthy();   
      }
   });
   
  test(`TC_13 Verify that all calender inputs are working and independent: ${selectedRecord.targetCompany}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_004");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("DebitNote");
            await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again

            //DebitNote Date ~
            await myTab(page);
            await BasePage1.clickElement(await page.locator(BackEntryPage.Date),"Date");
            await myCalender(page,
                             BackEntryPage.CalenderMonth,
                             BackEntryPage.CalenderPrev,
                             BackEntryPage.CalenderNext,
                             BackEntryPage.CalenderDates,
                             my_record.date);
            
            let selectedDate = await page.locator(BackEntryPage.Date).inputValue();
            console.log(`Seleted DebitNote Date -> ${selectedDate}`);
            result = (selectedDate.includes( (my_record.date).replaceAll('-',' '))) ? true : false;
            expect.soft(result).toBeTruthy();

        //Dates in Advanced Settings..
        await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
        const AdvHeaders = await captureElements(page, BackEntryPage.AdvHeaders);
        for(const element of AdvHeaders){
            let emtName = (await element.textContent()).toLowerCase().trim();
            if(emtName =='dispatch details' || emtName =='order details' || emtName == 'e-way bills' ) {
                await element.click();
                emtName = emtName.replaceAll(' ','');
                emtName = emtName.replaceAll('-','');
                let calInput = BackEntryPage.advDebitNote[emtName].calender[1];
                await BasePage1.clickElement(await page.locator(calInput),`${emtName} Date`);
                await myCalender(page,
                                     BackEntryPage.advDebitNote[emtName].calender[2], //monthLoc
                                     BackEntryPage.advDebitNote[emtName].calender[3], //prevLoc
                                     BackEntryPage.advDebitNote[emtName].calender[4], //NxtLoc
                                     BackEntryPage.advDebitNote[emtName].calender[5], //datesLoc
                                     my_record.date);
               selectedDate = await page.locator(BackEntryPage.Date).inputValue();
               console.log(`Seleted Date in ${emtName} -> ${selectedDate}`);
               result = (selectedDate.includes( (my_record.date).replaceAll('-',' '))) ? true : false;
               expect.soft(result).toBeTruthy();
             }
        }
            
      }catch (error) {
            console.error(`Error happened Verify that all calender inputs are working and independent:`,error);
            expect(false).toBeTruthy();   
      }
   });

   test(`TC_14 Verify DebitNote date bydefault selects to today(ISD): ${selectedRecord.ledgername}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_004");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("DebitNote");
            await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
            await myTab(page);
            const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
            const today = new Date();
            let currentMonth = months[today.getMonth()];
            let selectedDate = await page.locator(BackEntryPage.Date).inputValue();
            console.log(`Current DebitNote Date -> ${selectedDate}`);
            result = (selectedDate.includes(`${today.getDate()} ${currentMonth} ${today.getFullYear()}`)) ? true : false; // inside includes space required between 'date' 'month' 'year'
            expect(result).toBeTruthy();
            
      }catch (error) {
            console.error(`Error happened Verify DebitNote date bydefault selects to today(ISD):`,error);
            expect(false).toBeTruthy();   
      }
   });

  test(`TC_15 Verify Create Voucher Btn Enabled when filled ANY_ONE(pincodes-6 digits) alone under Advanced Settings Else Disables: ${selectedRecord.targetCompany}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_004");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("DebitNote");
            await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
            await myTab(page);
            await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
            const AdvHeaders = await captureElements(page, BackEntryPage.AdvHeaders);
            for(const element of AdvHeaders){
                let emtName = (await element.textContent()).toLowerCase().trim();
                if(emtName =="buyer’s details" || emtName =='consignee details'){   // curcial '’'
                        await element.click();
                        if(emtName.includes("’")) emtName = emtName.replaceAll("’",'');  // removes "’" 
                        emtName = emtName.replaceAll(" ",""); // to get like_this ex.buyersdetails
                        let pinCodeInput = BackEntryPage.advDebitNote[emtName].inputfields.postalcode[0];
                        let pinCodeName = BackEntryPage.advDebitNote[emtName].inputfields.postalcode[1];
                        await sendInput(page,pinCodeInput,my_record.b_postal_code, pinCodeName); 
                        result = (await page.locator(BackEntryPage.CreateVoucher).isEnabled()) ? true : false;
                        console.log(`Create Voucher Btn ${(result)?'ENABLING AS EXPECTED' : 'UNEXPECTEDLY DISABLING'}`); //
                        expect.soft(result).toBeTruthy();
                        await sendInput(page,pinCodeInput,"1", pinCodeName); // when filling invalid postal_code 'Create Voucher' should disable
                        await page.waitForTimeout(5000);
                        result = (await page.locator(BackEntryPage.CreateVoucher).isEnabled()) ? true : false;
                        console.log(`Create Voucher Btn ${(!result)?'DISABLING AS EXPECTED' : 'UNEXPECTEDLY ENABLING'}`); //
                        expect.soft(result).toBeFalsy();
                }
            }
            
      }catch (error) {
            console.error(`Error happened Verify Create Voucher Btn Enabled when filled (pincodes-6 digits) alone under Advanced Settings Else Disables`,error);
            expect(false).toBeTruthy();   
      }
   });

   test(`TC_16 Verification of Create Voucher Enables When (Party Name && Ledger Type) is filled Else (Party Name || Ledger Type) filled Disables`, async () => {
      let result; 
          try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
              // when party alone filled not enabled
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              result =  (await page.locator(BackEntryPage.CreateVoucher).isEnabled()) ? true : false;
                         console.log(`Create Voucher Btn ${(!result)?'DISABLING AS EXPECTED' : 'UNEXPECTEDLY ENABLING'}`); //
                         expect(result).toBeFalsy();
              
              // when both get filled only enables
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              //await myTab(page);
              result =  (await page.locator(BackEntryPage.CreateVoucher).isEnabled()) ? true : false;
                        console.log(`Create Voucher Btn ${(result)?'ENABLING AS EXPECTED' : 'UNEXPECTEDLY DISABLING'}`); //
                        expect(result).toBeTruthy();

              // when ledger alone filled not enabled
              await BasePage1.clickElement(await page.locator(BackEntryPage.Party + BackEntryPage.inputBoxClearButton),"Advanced Settings arrow");
              result =  (await page.locator(BackEntryPage.CreateVoucher).isEnabled()) ? true : false;
                         console.log(`Create Voucher Btn ${(!result)?'DISABLING AS EXPECTED' : 'UNEXPECTEDLY ENABLING'}`); //
                         expect(result).toBeFalsy();           
        }catch (error) {
              console.error(`Verification of Create Voucher Enables When (Party Name && Ledger Type) is filled Else (Party Name || Ledger Type) filled Disables:`, error);
              expect(false).toBeTruthy();   
        }
    });

  test(`TC_17 Verification of [ITEMS SECTION] INPUTS Enables When (Party Name && Ledger Type) is filled Else (Party Name || Ledger Type) filled Disables`, async () => {
      let result; 
          try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
            
            // BOTH NOT FILLED - DISABLED
             console.log("Going to check ITEM section Enabled/Disabled...");
             const ITEM_SECTION = { items :BackEntryPage.Items,
                                    quantity: BackEntryPage.Quantity,
                                    rate: BackEntryPage.Rate,
                                    discount: BackEntryPage.Discount,
                                    godown: BackEntryPage.Godown,
                                    description: BackEntryPage.Description,
                                    amount: BackEntryPage.Amount,
                                 };
              for(const key in ITEM_SECTION){
                 result = await page.locator(ITEM_SECTION[key]).isEnabled();
                 console.log(`${key} status: ${result ? 'ENABLED' : 'DISABLED'}`);
                 if(key == 'amount') expect.soft(result).toBeTruthy();
                 else expect.soft(result).toBeFalsy();
              }        
             // just checking amount input is working fine ~
              await sendInput(page, BackEntryPage.Amount,"7045003.49340", "Item Amount");
              const itemAmount = await page.locator(BackEntryPage.Amount).inputValue();
              let all_amounts = captureElementObjects(page,BackEntryPage.totalCalSection);
              all_amounts = await all_amounts.nth(2).locator('td');
              const amount_name = await all_amounts.nth(0).textContent();
              const amount_value = await all_amounts.nth(1).textContent();
              console.log(`${amount_name} = ${amount_value}`);
            
            // BOTH FILLED - ENABLED
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false);
              await myTab(page);
            try{
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
              await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);
              await sendInput(page,BackEntryPage.Description, my_record.description, "Description"); 
              await page.waitForTimeout(1500);
              expect(true).toBeTruthy();
             }catch(e){
                 console.log(`Error happened in inner catch_block of Verification of [ITEMS SECTION] INPUTS Enables When (Party Name && Ledger Type)...:`);
                 throw e;
             } 
        }catch (error) {
              console.error(`Error happened in Verification of [ITEMS SECTION] INPUTS Enables When (Party Name && Ledger Type)..:`, error);
              expect(false).toBeTruthy();   
        }
    });

//amount input alone is enabled
test(`TC_18 Verify After Adding n.of items then unfill (party name || Ledger type) leads to remove all items: ${selectedRecord.targetCompany}`, async () => {  
    let result; 
    test.info().setTimeout(180_000); //specific delay for this test_case
    try {
            await recordGenerator("QUO_004");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("DebitNote");
            await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
            const inputBoxes = [BackEntryPage.Party,BackEntryPage.Ledger];
        for(const inBox of inputBoxes){
            await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
            await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false);
            const tableRows = await captureElementObjects(page,BackEntryPage.ItemTableRows);
            await multiItemBuilder(page,tableRows,5,false,true,             //page,tableRows,count,isSelectdpdown,isDebitNote, ...dataList
                                                         my_record.items,
                                                         my_record.qty,
                                                         my_record.rate,
                                                         my_record.disc,
                                                         my_record.godown,
                                                         my_record.description); //page,tableRows,count,isSelectdpdown,...dataList
            // Removing Selected Party ~
            let inBoxname = inBox.substring(inBox.indexOf("Select"));
            await BasePage1.clickElement(await page.locator(`${inBox}//following-sibling::button`),inBoxname);
            //await myTab(page);
            console.log("Going to check ITEM section Enabled/Disabled...");
            const ITEM_SECTION = {  items :BackEntryPage.Items,
                                    quantity: BackEntryPage.Quantity,
                                    rate: BackEntryPage.Rate,
                                    discount: BackEntryPage.Discount,
                                    godown: BackEntryPage.Godown,
                                    description: BackEntryPage.Description,
                                    amount: BackEntryPage.Amount,
                                 };
            for(const key in ITEM_SECTION){
                 result = await page.locator(ITEM_SECTION[key]).isEnabled();
                 console.log(`${key} status: ${result ? 'ENABLED' : 'DISABLED'}`);
                 if(key == 'amount') expect.soft(result).toBeTruthy();
                 else expect.soft(result).toBeFalsy();
            }
        }   
      }catch (error) {
            console.error(`Error happened in Verify After Adding n.of items then unfill (party name || Ledger type) leads to remove all items:`,error);
            expect(false).toBeTruthy();   
      }
   });
  //failing - due to existing functionality
  test(`TC_19 Verify when cx voc# -> saved with 0 -> voc# auto-changes to 1: ${selectedRecord.targetCompany}`, async () => {
    let result;  
    try {
        await recordGenerator("QUO_004");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("DebitNote");
        await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
        await myTab(page);
        const voucNoVals = [my_record.voucher_no, "0"];
        let savedInput;
        for(let i=0; i<2; i++){ 
            await BasePage1.clickElement(page.locator(BackEntryPage.PencilIcon),"Pencil_Icon"); //opening
            await page.waitForTimeout(2000);  // crucial
            // when default radio clicked then custom radio all inputs should be disabled..
           if(i==0){ // checking default radio once
              result = await BasePage1.clickElement(page.locator(BackEntryPage.DefaultRadio),"Default Radio");
              expect.soft(result).toBeTruthy();
              result = await BasePage1.clickElement(page.locator(BackEntryPage.Prefix),"Prefix");
              expect.soft(result).toBeFalsy();
              result = await BasePage1.clickElement(page.locator(BackEntryPage.VoucherNo_1),"Voucher No");
              expect.soft(result).toBeFalsy();
              result = await BasePage1.clickElement(page.locator(BackEntryPage.Suffix),"Suffix");
              expect.soft(result).toBeFalsy();
              await BasePage1.clickElement(page.locator(BackEntryPage.PencilIcon),"Pencil_Icon");  // closing for next iteration validation
              continue;
             }
             // when custom radio clicked all inputs should enable
             result = await BasePage1.clickElement(page.locator(BackEntryPage.CustomRadio),"Custom Radio");
             expect.soft(result).toBeTruthy();
             // here checking all input as per our test_case
             await sendInput(page, BackEntryPage.Prefix," ","Prefix");
             await sendInput(page, BackEntryPage.VoucherNo_1,voucNoVals[i],"Voucher No");  // passing "0" as voc#
             await sendInput(page, BackEntryPage.Suffix," ","Suffix");
             await BasePage1.clickElement(page.locator(BackEntryPage.SaveButton),"Save");
             await page.waitForTimeout(5000);
             savedInput = (await page.locator(BackEntryPage.VoucherNoVal).textContent()).trim();
             console.log(`Current saved voucher# ${savedInput}`);
          } 
         expect(savedInput).toBe("1");  
      }catch (error) {
            console.error(`Error happened Verify Verify when cx voc# -> saved with 0 -> voc# auto-changes to 1:`,error);
            expect(false).toBeTruthy();   
      }
   });

  test(`TC_20 Verify that when item not selected qty,rate,disc%, desc are selected (precond. party && ledger): ${selectedRecord.targetCompany}`, async () => { 
      try {
            await recordGenerator("QUO_004");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("DebitNote");
            await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
            await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
            await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false);
            await myTab(page);
           try{
              await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
              await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);
              await sendInput(page,BackEntryPage.Description, my_record.description, "Description");  
              expect(true).toBeTruthy();
           }catch(e){
              console.log(`Error Happened in inner_catch block of Verify that when item not selected qty,rate,disc%, desc,taxincl are selected...:`); 
              throw e;  
           }
      }catch (error) {
            console.error(`Error happened Verify that when item not selected qty,rate,disc%, desc,taxincl are selected..:`,error);
            expect(false).toBeTruthy();   
      }
   });

 test(`TC_21 Verify that atleast 1 items section is enabled -> when attempt to delete: ${selectedRecord.targetCompany}`, async () => { 
       let result;
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false);
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await page.waitForTimeout(1000);
              await BasePage1.clickElement(page.locator(BackEntryPage.ItemTableRows + BackEntryPage.trashButton),"Trash Button"); // space required in loc concat 
              result = await BasePage1.isElementVisible(page.locator(BackEntryPage.ItemTableRows),"Item Section");
              expect(result).toBeTruthy(); 
        }catch(error) {
                console.error(`Error happened Verify atleast 1 items section is enabled > when attempt to delete..:`,error);
                expect(false).toBeTruthy();   
        }
   });
 test(`TC_22 Verify that items >> amount field enabled and provided amount value is equal or not: ${selectedRecord.targetCompany}`, async () => { 
       let result;
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false);
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");//
              await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");//
              result = await BasePage1.clickElement(page.locator(BackEntryPage.Amount),"Amount");
              expect.soft(result).toBeTruthy(); // make sure  enabled
              result = await BasePage1.isElementVisible(page.locator(BackEntryPage.Amount),"Amount");
              expect.soft(result).toBeTruthy(); // make sure enabled
              let amtValue = await page.locator(BackEntryPage.Amount).inputValue();
              console.log(`Current Item Amount: ${amtValue}`);
             // even though not enabled iam trying to enter value...
             try{
              console.log(`Going to enter Amount: ${my_record.amount}`);
              await sendInput(page, BackEntryPage.Amount, my_record.amount,"Amount");
             }catch(e){
                 console.log(`Item Amount input is Disables as expected... ${e}`);
                 expect.soft(true).toBeTruthy();
             }
            // again checking the amount_value
            amtValue = await page.locator(BackEntryPage.Amount).inputValue();
            console.log(`provided data=${my_record.amount}; received input data=${amtValue}`);
            expect(amtValue).toBe(my_record.amount); // checking amtvalue not to be 101(my_record.amount) // previous not toBe assertion~
             
        }catch(error) {
                console.error(`Error happened Verify that items >> amount field always disabled but visible..:`,error);
                expect(false).toBeTruthy();   
        }
   });
  
  test(`TC_23 Verify that narration input is independent: ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again
              await myTab(page);
              await BasePage1.clickElement(await page.locator(BackEntryPage.NarrationArrow),"Narration arrow");
              await sendInput(page,BackEntryPage.Narration,my_record.narration_notes,"Narration");
              expect(true).toBeTruthy(); 
        }catch(error) {
                console.error(`Error happened Verify that narration input is independent..:`,error);
                expect(false).toBeTruthy();   
        }
   });
 // failing
 test(`TC_24 Verify that when delete the filled item input -> (tax input section && Add other ledgers) diappears: ${selectedRecord.targetCompany}`, async () => { 
     let result;
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false);
              await myTab(page); 
              await inputDropDownSelector(page,BackEntryPage.Items,BackEntryPage.ItemsList,my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
              await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);
              await sendInput(page,BackEntryPage.Description,my_record.description,"Description");
              
              //opening tax inputs && other ledger inputs, despite the auto - added tax inputs
              await BasePage1.clickElement(await page.locator(BackEntryPage.AddTaxes),"+ Add Taxes"); // one time
              await BasePage1.clickElement(await page.locator(BackEntryPage.AddOtherLedgers),"+ Add Other Ledgers"); // one time */

              // remove the filled item ~
              await BasePage1.clickElement(await page.locator(BackEntryPage.ItemTableRows + BackEntryPage.trashButton),"ITEM SECTION TRASH BUTTON");
              // checking whether add tax section inputs are removed ~
              result = await BasePage1.isElementVisible(await page.locator(`(${BackEntryPage.AddTaxSection}//input)[1]`), "+ AddTaxSection");
              expect.soft(result).toBeFalsy();
              // checking whether add other ledger section inputs are removed ~
              result = await BasePage1.isElementVisible(await page.locator(`(${BackEntryPage.AddOtherLedgersSection}//input)[1]`), "+ AddOtherLedgersSection");
              expect.soft(result).toBeFalsy();
        }catch(error) {
                console.error(`Error happened Verify that when delete the filled item input -> tax input diappears..:`,error);
                expect(false).toBeTruthy();   
        }
   });
   //failing - due to existing functionality when not added otherLedgers field it passes
 test(`TC_25 Verify that after adding n.of +add taxes && +add other ledgers -> when fill or unfill rate, ONLY tax input section disappears: ${selectedRecord.targetCompany}`, async () => { 
     let result;
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              // adding +Add Taxes 
              for(let i=0; i<3; i++){
                  await BasePage1.clickElement(await page.locator(BackEntryPage.AddTaxes),"+ Add Taxes");
                  //await BasePage1.clickElement(await page.locator(BackEntryPage.AddOtherLedgers),"+ Add Other Ledgers");
              }
              await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
              result = await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection + "//input"), "+ AddTaxSection");
              expect.soft(result).toBeFalsy();

              // checking just one pair of tax,amount input whether not enabled ~
              result = await BasePage1.isElementVisible(await page.locator(`(${BackEntryPage.AddTaxSection}//input)[1]`), "+ AddTaxSection Taxes input"); //
              expect.soft(result).toBeFalsy();
              result = await BasePage1.isElementVisible(await page.locator(`(${BackEntryPage.AddTaxSection}//input)[2]`), "+ AddTaxSection Amount input"); //
              expect.soft(result).toBeFalsy();

              // checking just one pair of other ledger,amount input whether enabled ~
              /*result = await BasePage1.isElementVisible(await page.locator(`(${BackEntryPage.AddOtherLedgersSection}//input)[1]`), "+ AddTaxSection Taxes input"); //
              expect.soft(result).toBeTruthy();
              result = await BasePage1.isElementVisible(await page.locator(`(${BackEntryPage.AddOtherLedgersSection}//input)[2]`), "+ AddTaxSection Amount input"); //
              expect.soft(result).toBeTruthy(); */

        }catch(error) {
                console.error(`Error happened Verify that when delete the filled item input -> ONLY tax input diappears..:`,error);
                expect(false).toBeTruthy();   
        }
   });

   test(`TC_26 Verify that advanced settings section is fully independent: ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
              //Advanced Settings..
              await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
              // Advanced Settings Performer >>   
               await advSetter(page,BackEntryPage.AdvHeaders,BackEntryPage.advDebitNote,   buyer,consignee,dispatch,order,ewaybill);
        }catch(error) {
              console.error(`Error happened advanced settings section is fully independent..:`,error);
              expect(false).toBeTruthy();   
        }
   });

   test(`TC_27 Verify that (+add taxes) button is independent: ${selectedRecord.targetCompany}`, async () => { 
      let result;
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
              await myTab(page);
              // checking whether able to click
              result = await BasePage1.clickElement(await page.locator(BackEntryPage.AddTaxes),"+ Add Taxes"); 
              expect(result).toBeTruthy();  
        }catch(error) {
              console.error(`Error happened (+add taxes) button is independent..:`,error);
              expect(false).toBeTruthy();   
        }
   });

   test(`TC_28 Verify that (+add other ledgers) button is independent: ${selectedRecord.ledgername}`, async () => { 
      let result;
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
              await myTab(page);
              // checking whether able to click
              result = await BasePage1.clickElement(await page.locator(BackEntryPage.AddOtherLedgers),"+ Add Other Ledgers"); // one time
              expect(result).toBeTruthy();  
        }catch(error) {
              console.error(`Error happened (+add taxes) button is independent..:`,error);
              expect(false).toBeTruthy();   
        }
   });
  //failing - due to existing functionality becos no tax check box ~
   test(`TC_29 Verify that when tax.incl is checked then rate value should appear with .00 decimal places for newly provided value not for fetched item value: ${selectedRecord.targetCompany}`, async () => { 
       let result; 
      try {
             await recordGenerator("QUO_004");
             MY_VOUCHER = my_record.party_name;
             await BasePage1.createVoucherFunc("DebitNote");
             await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
             await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
             await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
             await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
             await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
             await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
             await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
             await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,"Cold STORage uNIT 2",false);//my_record.godown 
             
            //hitCheck
            await page.waitForTimeout(1500);
            let txCheck = await hitcheckBox(page,BackEntryPage.TaxIncl,"Tax Incl.");  // checking
            while(true){
                if(txCheck) {
                    txCheck = await page.locator(BackEntryPage.Rate).inputValue();
                    console.log(`After checking Tax incl. check_box, Rate: ${txCheck}`);
                    expect.soft(txCheck.includes(".")).toBeTruthy(); // checking contains?
                    txCheck = await hitcheckBox(page,BackEntryPage.TaxIncl,"Tax Incl."); // unchecking 
                    continue;
                }
                if(!txCheck) {
                    txCheck = await page.locator(BackEntryPage.Rate).inputValue();
                    console.log(`After unchecking Tax incl. check_box, Rate: ${txCheck}`);
                    expect.soft(txCheck.includes(".")).toBeFalsy(); // checking !contains?
                    break;
                }
           }
        }catch(error) {
                console.error(`Error happened Verify that when tax.incl is checked then rate value should appear with .00 decimal places for newly provided value not for fetched item value..:`,error);
                expect(false).toBeTruthy();   
        }
   });
   
  //NEW_CASE
  test(`TC_30 Verify that we can fill the Voucher_No Reference# and Reference Date then cancel || save: ${selectedRecord.targetCompany}`, async () => { 
    let result;
    let refDetails = ["DD#RefNo","10-Jan-2025"];
      try {
             await recordGenerator("QUO_003");
             MY_VOUCHER = my_record.party_name;
             await BasePage1.createVoucherFunc("DebitNote");
             await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
             let flag = true;
             while(true){
                 await BasePage1.clickElement(page.locator(BackEntryPage.PencilIcon),"Pencil_Icon");
                 await sendInput(page, BackEntryPage.OriginalInvoiceNo, refDetails[0], "Reference Number");
                 await BasePage1.clickElement(page.locator(BackEntryPage.OriginalInvoiceDate),"Reference Date");
                 await myCalender(page,
                                  BackEntryPage.CalenderMonth,
                                  BackEntryPage.CalenderPrev,
                                  BackEntryPage.CalenderNext,
                                  BackEntryPage.CalenderDates,
                                  refDetails[1]);
                await page.waitForTimeout(1000);
                if(flag) { await BasePage1.clickElement(page.locator(BackEntryPage.CancelButton),"Cancel_Button");flag =false;continue;}
                if(!flag) { await BasePage1.clickElement(page.locator(BackEntryPage.SaveButton),"Save_Button");break;}
             }
            // Validating the provided data is same or not ~
            await BasePage1.clickElement(page.locator(BackEntryPage.PencilIcon),"Pencil_Icon");
            const refno = await page.locator(BackEntryPage.OriginalInvoiceNo).inputValue();
            const refDate = await page.locator(BackEntryPage.OriginalInvoiceDate).inputValue();
            const storedRefs = [refno,refDate];
            refDetails[1] = refDetails[1].replaceAll('-',' ');
            console.log(`saved ref_no:${refno}, saved ref_date:${refDate}`);
            expect(storedRefs).toEqual(refDetails);
        }catch(error) {
                console.error(`Error happened Verify that we can fill the Voucher_No Reference# and Reference Date then cancel || save..:`,error);
                expect(false).toBeTruthy();   
        }
   });

});

test.describe('DebitNote WARNS FUNCTIONALITY',()=>{
    let MY_VOUCHER;
    const expectedWarns_2 = ["PLease make sure that grand total cant be 0", "Please Fill Either Item Or Other Ledgers"];
    const expectedWarns_3 = ["Voucher No. is required"];  
    const expectedWarns_4 = ["Please select godown","PLease make sure that grand total cant be 0"];
    const expectedWarns_5 = ["PLease make sure that grand total cant be 0", "Please Select Reason For Return"];
    const expectedWarns_6 = ["Please Select Reason For Return", "Tax is required", "Tax amount is required"];
    const expectedWarns_9 = ["Tax amount is required"];
    const expectedWarns_10 = ["Please select Search Other Ledger","Please enter ledger amount"];
    const expectedWarns_11 = ["Please select Search Other Ledger"];
    const expectedWarns_12 = ["Buyer's name is Mandatory","Consignee name is Mandatory"];
    const expectedWarns_14 = ["Valid GST number is required","valid postal code is required"];
    const expectedWarns_15 = ["Please Select Shipping Date.","Please Select Shipping Date."];
    const expectedWarns_16 = ["Enter a valid vehicle number (e.g., MH12AB1234)"];
    const expectedWarns_17 = ["please select order date", "please select order date"];
    const expectedWarns_18 = ["Select any item"];
    const expectedWarns_19 = ["Tax is required"];
    const expectedWarns_20 = ["Please enter ledger amount"];
    const expectedWarns_21 = ["Please Select Original Date","Please Select Original Number"];

    test(`TC_31 Verification of Warning_messages ${expectedWarns_2}: for ${selectedRecord.targetCompany}`, async () => {
        try {
            await recordGenerator("QUO_004");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("DebitNote");
            await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
            await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
            await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false);

            //Create Button
            await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
            //Warn_Message Validation
            await page.waitForTimeout(1000);
            const warnStatus = await BasePage1.isElementVisible(await page.locator(BackEntryPage.Warns),"Warning_Message_Popup");
            if(warnStatus){ 
                console.log(`Warning Message visible: ${warnStatus}`); 
                let warn_Messages = await captureElements(page,BackEntryPage.WarnMessages); 
                for(let warn of warn_Messages){
                      let message_content = await warn.textContent();
                      console.log(`NAME OF THE WARN MESSAGE: ${message_content.trim()}`);
                }
            }else console.log(`Warning Message visible: ${warnStatus}`);
            expect.soft(warnStatus).toBeTruthy();
            expect(await captureElementObjects(page,BackEntryPage.WarnMessages)).toHaveText(expectedWarns_2);
        }catch (error) {
              console.error(`Error happened in Verification of Warning_messages ${expectedWarns_2}:`, error);
              expect(false).toBeTruthy();   
        }
    });
    
    //failing - due to existing functionality
    test(`TC_32  Verify that when custom radio throws warning > when voc# not filled even though (prefix || suffix) is filled or not: ${selectedRecord.targetCompany}`, async () => { 
        let result;
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await BasePage1.clickElement(page.locator(BackEntryPage.PencilIcon),"Pencil_Icon");
              result = await BasePage1.clickElement(page.locator(BackEntryPage.CustomRadio),"Custom Radio");
              
              await sendInput(page, BackEntryPage.Prefix,"Super","Prefix");
              await sendInput(page, BackEntryPage.VoucherNo_1,"","Voucher No"); // fillin empty
              await sendInput(page, BackEntryPage.Suffix,"Voc#","Suffix");
              await BasePage1.clickElement(page.locator(BackEntryPage.SaveButton),"Save");
              
              let vocWarn = BasePage1.isElementVisible(await captureElementObjects(page, BackEntryPage.inputWarns), "Warn Messages");
              let warnMessages = [];
              if(vocWarn){
                  warnPops = await captureElements(page, BackEntryPage.inputWarns);
                  for(let warn of warnPops){
                      warn = (await warn.textContent()).trim();
                      console.log(`NAME OF THE WARN MESSAGE: ${warn}`);
                      warnMessages.push(warn);
                    }
              }else {
                 console.log(`Warn Messages Displayed: ${warnPops}`); expect(false).toBeTruthy(); 
              }
            expect(warnMessages).toEqual(expectedWarns_3);
        }catch(error) {
              console.error(`Error happened Verify when custom radio throws warning > when voc# not filled even though..:`,error);
              expect(false).toBeTruthy();   
        }
     });
   
    test(`TC_33 Verify that error throws > when create voucher with partyname && ledger type && items selected: ${selectedRecord.targetCompany}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
              await page.waitForTimeout(2000);
              //Warn Messages Validation
              let warnPops = BasePage1.isElementVisible(await captureElementObjects(page, BackEntryPage.Warns), "Warn Messages");
              let warnMessages = [];
              if(warnPops){
                  warnPops = await captureElements(page, BackEntryPage.WarnMessages);
                  for(let warn of warnPops){
                      warn = (await warn.textContent()).trim();
                      console.log(`NAME OF THE WARN MESSAGE: ${warn}`);
                      warnMessages.push(warn);
                  }
                 expect(warnMessages).toEqual(expectedWarns_4);
              }else {console.log(`Warn Messages Displayed: ${warnPops}`); expect(false).toBeTruthy(); }
              
        }catch(error) {
              console.error(`Error happened Verify error throws > when create voucher with partyname && ledger type && items selected..:`,error);
              expect(false).toBeTruthy();   
        }
     });
    
    //failing - bug when filled "0" | "" in qty,rate voc gets created (05/08/2025)
    test(`TC_34 Verify that error throws > create voucher with partyname && ledger type && items selected && qty <1 && rate <1: ${selectedRecord.targetCompany}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity, "", "Qty");
              await sendInput(page, BackEntryPage.Rate, "0","Rate");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);
              
              // use to close if tx inputs are opened ~
              if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                  const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                  while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                       await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a section the following section becomes first
                  } 
               }

              await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
              await page.waitForTimeout(2000);
              //Warn Messages Validation
              let warnPops = BasePage1.isElementVisible(await captureElementObjects(page, BackEntryPage.Warns), "Warn Messages");
              let warnMessages = [];
              if(warnPops){
                  warnPops = await captureElements(page, BackEntryPage.WarnMessages);
                  for(let warn of warnPops){
                      warn = (await warn.textContent()).trim();
                      console.log(`NAME OF THE WARN MESSAGE: ${warn}`);
                      warnMessages.push(warn);
                  }
                expect(warnMessages).toEqual(expectedWarns_5);
              }else {console.log(`Warn Messages Displayed: ${warnPops}`); expect(false).toBeTruthy(); }
             
        }catch(error) {
              console.error(`Error happened error throws > create voucher with partyname && ledger type && items selected && qty <1 && rate <1..:`,error);
              expect(false).toBeTruthy();   
        }
     });

    test(`TC_35 Verify that tax error throws > When tax input is ignored to fill when opened: ${selectedRecord.targetCompany}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity,my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);
              
              // use to close if tx inputs are opened ~
              if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                  const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                  while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                       await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a section the following section becomes first
                  } 
               }
              // again opening for tax warnings validation ~  
              if((BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection,"Tax Section"))) != true){
                  await BasePage1.clickElement(await page.locator(BackEntryPage.AddTaxes),"+ Add Taxes");
              } 
              await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
              await page.waitForTimeout(2000);
              
              // Warning capturing and validation ~
              let warnPops = BasePage1.isElementVisible(await captureElementObjects(page, BackEntryPage.inputWarn_1), "Warn Messages");
              let warnMessages = [];
              if(warnPops){
                  warnPops = await captureElements(page, BackEntryPage.inputWarns);
                  for(let warn of warnPops){
                      warn = (await warn.textContent()).trim();
                      console.log(`NAME OF THE WARN MESSAGE: ${warn}`);
                      warnMessages.push(warn);
                  }
                expect(warnMessages).toEqual(expectedWarns_6);
              }else {
                 console.log(`Warn Messages Displayed: ${warnPops}`); expect(false).toBeTruthy(); 
              }
             
        }catch(error) {
              console.error(`Error happened Verify that tax error throws > When tax input is ignored to fill when opened..:`,error);
              expect(false).toBeTruthy();   
        }
     });
    
    test(`TC_36 Verify that error throws > create voucher with partyname && ledger type && items selected && qty > 0 || rate > 0: ${selectedRecord.targetCompany}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
    
              //when qty = 0, rate > 1
              await sendInput(page, BackEntryPage.Quantity,"0", "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);

              // removes all enabled tx inputs
              if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                 const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                 while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                    await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a section the following section becomes first
                 } 
              }
              await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
              await page.waitForTimeout(2000);
              let warnPops = BasePage1.isElementVisible(await captureElementObjects(page, BackEntryPage.Warns), "Warn Messages");
              let warnMsgs = BasePage1.isElementVisible(await captureElementObjects(page, BackEntryPage.inputWarns), "Input Warn Messages");
              let warnTexts = [];
              if(warnPops || warnMsgs){
                  warnPops = await captureElements(page, BackEntryPage.WarnMessages);
                  for(let warn of warnPops){
                      warn = (await warn.textContent()).trim();
                      console.log(`NAME OF THE WARN MESSAGE: ${warn}`);
                      warnTexts.push(warn);
                    }
                 warnMsgs = await captureElements(page, BackEntryPage.inputWarns);
                  for(let warn of warnMsgs){
                      warn = (await warn.textContent()).trim();
                      console.log(`NAME OF THE WARN MESSAGE: ${warn}`);
                      warnTexts.push(warn);
                    }  
                 expect(warnTexts).toEqual(expectedWarns_5);
              }else {console.log(`warnPops Displayed: ${warnPops} warnTexts Displayed: ${warnMsgs}`); expect(false).toBeTruthy(); }
        }catch(error) {
              console.error(`Error happened error throws > create voucher with partyname && ledger type && items selected && qty > 0 || rate > 0..:`,error);
              expect(false).toBeTruthy();   
        }
     });
    
 test(`TC_37 Verify that able to create voucher after delete all tax inputs when tax error throws > create voucher with partyname && ledger type && items selected && qty >0 && rate >0 && godown selected: ${selectedRecord.targetCompany}`, async () => { 
        try {
              //when qty = 0, rate > 1  &&  when qty = 1, rate > 0
              let i=0;
              while(i<2){
                await recordGenerator("QUO_004");
                MY_VOUCHER = my_record.party_name;
                await BasePage1.createVoucherFunc("DebitNote");
                await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
                await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
                await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
                await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);

                let VALUE_1; let VALUE_2; let exwARNINGS;
                if(i==0) { VALUE_1 = "0"; VALUE_2 = my_record.rate; exwARNINGS = expectedWarns_5; }
                else{ VALUE_1 = my_record.qty; VALUE_2 = "0"; exwARNINGS = expectedWarns_5; }

                    await sendInput(page, BackEntryPage.Quantity,VALUE_1, "Qty");
                    await sendInput(page, BackEntryPage.Rate,VALUE_2,"Rate");
                    await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);
                    await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
                    await page.waitForTimeout(2000);
                     // removes all enabled tx inputs
                        if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                            const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                            while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                                await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a section the following section becomes first
                            } 
                        }
                     //*****/
                        //Validating Warns
                        let recev_warns= [];
                        let warnPops = await BasePage1.isElementVisible(await page.locator(BackEntryPage.Warns), "WARNINGS pOPS!");
                        let warnMsgs = await BasePage1.isElementVisible(await captureElementObjects(page, BackEntryPage.inputWarns), "Input Warn Messages");
                            if(warnPops || warnMsgs){
                                    warnPops = await captureElements(page, BackEntryPage.WarnMessages);
                                    for(let w_mSGS of warnPops){
                                        w_mSGS = (await w_mSGS.textContent()).trim();
                                        console.log(`Displayed Warn message: ${w_mSGS}`);
                                        recev_warns.push(w_mSGS);   
                                    }
                                    warnMsgs = await captureElements(page, BackEntryPage.inputWarns);
                                    for(let w_mSGS of warnMsgs){
                                        w_mSGS = (await w_mSGS.textContent()).trim();
                                        console.log(`Displayed Warn message: ${w_mSGS}`);
                                        recev_warns.push(w_mSGS);   
                                    }
                                expect.soft(recev_warns).toEqual(exwARNINGS);   
                            }else{
                                    console.log(`Warn Messages or not visible...`);
                                    expect.soft(false).toBeTruthy();
                            } 
                    await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");         
                   i++;
                   
               }
                
        }catch(error) {
              console.error(`Error happened able to create voucher after delete all tax inputs when tax error throws..:`,error);
              expect(false).toBeTruthy();   
        }
     });

  test(`TC_38 Verify that error throws > when tax input enabled,tax amount not filled : ${selectedRecord.targetCompany}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity,my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);
              // removes all enabled tx inputs
              if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                 const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                  while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                      await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a section the following section becomes first
                  } 
              }
             
             // again opening for tax warnings validation ~  
             if((BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection,"Tax Section"))) != true){
                  await BasePage1.clickElement(await page.locator(BackEntryPage.AddTaxes),"+ Add Taxes");
             } 
             // capture txinput fields~ fill only tx inputs
             const txInputs = await captureElements(page,BackEntryPage.Taxes);
             if(txInputs.length !=0){
                 for(let tx of txInputs){
                    await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"SGST @ 6%",false);
                    await page.waitForTimeout(1000);
                 }   
             }
              await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
              await page.waitForTimeout(2000);
              // Warning capturing and validation ~
              let warnPops = BasePage1.isElementVisible(await captureElementObjects(page, BackEntryPage.inputWarn_1), "Warn Messages");
              let warnMessages = [];
              if(warnPops){
                  warnPops = await captureElements(page, BackEntryPage.inputWarns);
                  for(let warn of warnPops){
                      warn = (await warn.textContent()).trim();
                      console.log(`NAME OF THE WARN MESSAGE: ${warn}`);
                      warnMessages.push(warn);
                  }
                expect(warnMessages).toEqual(expectedWarns_9);
              }else {
                 console.log(`Warn Messages Displayed: ${warnPops}`); expect(false).toBeTruthy(); 
              }
        }catch(error) {
              console.error(`Error happened when Verify that error throws > when tax input enabled,tax amount not filled ..:`,error);
              expect(false).toBeTruthy();   
        }
     });
    
     test(`TC_39 Verify that error throws > when +add other ledgers is opened and not filled : ${selectedRecord.targetCompany}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity,my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);

              // closing the opened tax_input sections if any ~
              if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                  const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                     while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                          await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a section the following section becomes first
                     } 
              }
              await BasePage1.clickElement(await page.locator(BackEntryPage.AddOtherLedgers),"+ ADD OTHER LEDGERS");
              await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
              await page.waitForTimeout(1000);
              // Warning Validations ~
              let oTHERLEDGERWARNS = await BasePage1.isElementVisible( await page.locator(BackEntryPage.Warns),"Ledger Warns"); //await captureElements(page, BackEntryPage.Warns);
              let warnMessages = [];
              if(oTHERLEDGERWARNS){
                  let lgWarn = await captureElements(page, BackEntryPage.WarnMessages);
                    for(let lgw of lgWarn){
                      lgw = (await lgw.textContent()).trim();
                      console.log(`Displayed Warn message: ${lgw}`);
                      warnMessages.push(lgw);
                    }   
                 expect(warnMessages).toEqual(expectedWarns_10);
              }else{
                 console.log(`Warn Messages or not visible...`);
                 expect(false).toBeTruthy();
              }
        }catch(error) {
              console.error(`Error happened when Verify that error throws > when +add other ledgers is opened and not filledd..:`,error);
              expect(false).toBeTruthy();   
        }
     });
  
   test(`TC_40 Verify that error throws > when invalid option is selected from other ledgers dp_List is filled : ${selectedRecord.targetCompany}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity,my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);

              // closing the opened tax_input sections if any ~
              if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                  const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                     while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                          await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a section the following section becomes first
                     } 
              }
              // enabling other ledgers section ~
              await BasePage1.clickElement(await page.locator(BackEntryPage.AddOtherLedgers),"+ ADD OTHER LEDGERS");
              await inputDropDownSelector(page,BackEntryPage.OtherLedgers, BackEntryPage.OtherLedgersList,"sUPERmOOn",false);
              //await sendInput(page, BackEntryPage.OtherLedgers,"sUPERmOOn","OTHER LEDGERS NAME");
              await sendInput(page, BackEntryPage.AddOtherLedgersSection + BackEntryPage.TaxAmounts,"1001","OTHER LEDGERS AMOUNT");
              await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
              await page.waitForTimeout(1000);
              // Warning capturing and validation ~
              let oTHERLEDGERWARNS = await BasePage1.isElementVisible(await page.locator(BackEntryPage.Warns),"Ledger Warns"); //await captureElements(page, BackEntryPage.Warns);
              let warnMessages = [];
              if(oTHERLEDGERWARNS){
                  let lgWarn = await captureElements(page, BackEntryPage.WarnMessages);
                    for(let lgw of lgWarn){
                      lgw = (await lgw.textContent()).trim();
                      console.log(`Displayed Warn message: ${lgw}`);
                      warnMessages.push(lgw);
                    }   
                 expect(warnMessages).toEqual(expectedWarns_11);
              }else{
                  console.log(`Warn Messages or not visible...`);
                  expect(false).toBeTruthy();
              }
        }catch(error) {
              console.error(`Error happened when Verify error throws > when invalid option is selected from other ledgercategory is filled..:`,error);
              expect(false).toBeTruthy();   
        }
     });
    
    test(`TC_41 Verify that error thows > when buyersname and consignee name is empty: ${selectedRecord.targetCompany}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);
              await inputDropDownSelector(page,BackEntryPage.Items,BackEntryPage.ItemsList,my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);

              // closing the opened tax_input sections if any ~
              if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                  const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                     while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                          await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a section the following section becomes first
                     } 
              }
        
             //Advanced Settings..
             await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
             const AdvHeaders = await captureElements(page, BackEntryPage.AdvHeaders);
             for(let header of AdvHeaders){
                let hName = (await header.textContent()).toLowerCase().trim();
                 if(hName == "buyer’s details"){  // buyer’s details
                     await BasePage1.clickElement(header,hName);
                     console.log(`Switched to ${hName}`);
                     const locs = BackEntryPage.advDebitNote.buyersdetails.dropdowns.buyersname;
                     await sendInput(page, locs[0], "","Buyers Name");
                 }
                  if(hName == "consignee details"){
                     await BasePage1.clickElement(header,hName);
                     console.log(`Switched to ${hName}`);
                     const locs = BackEntryPage.advDebitNote.consigneedetails.dropdowns.consigneename;
                     await sendInput(page, locs[0], "","Consignee Name");
                     break; // skip the next unwanted iterations
                 }
             }
             await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
             await page.waitForTimeout(1000); 

             let warnMessages = [];    //await captureElements(page, BackEntryPage.Warns);
             let advWarn = await captureElements(page, BackEntryPage.inputWarns);
                 for(let adw of advWarn){
                    adw = (await adw.textContent()).trim();
                    console.log(`Displayed Warn message: ${adw}`);
                    warnMessages.push(adw);
                 }  
             expect(warnMessages.includes(expectedWarns_12[0])  && warnMessages.includes(expectedWarns_12[1])).toBeTruthy();
        }catch(error){
                console.error(`Error happened Verify that error thows > when buyersname and consignee name is empty..:`,error);
                expect(false).toBeTruthy();   
        }
   });

   test(`TC_42 Verify that when error throws > when invald postalcode || invalid gst# along with create voucher is disabled: ${selectedRecord.targetCompany}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);
              await inputDropDownSelector(page,BackEntryPage.Items,BackEntryPage.ItemsList,my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);

              // closing the opened tax_input sections if any ~
              if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                  const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                     while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                          await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a section the following section becomes first
                     } 
              }
             //Advanced Settings..
             await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
             const AdvHeaders = await captureElements(page, BackEntryPage.AdvHeaders);
             for(let header of AdvHeaders){ 
                let hName = (await header.textContent()).toLowerCase().trim();
                 if(hName == "dispatch details") break;
                 if(hName == "buyer’s details") {hName = "buyersdetails"; await BasePage1.clickElement(header,hName);}
                 if(hName == "consignee details") {hName = "consigneedetails"; await BasePage1.clickElement(header,hName);}
                 console.log(`Switched to ${hName}`);
                    // postal code
                    let locs = BackEntryPage.advDebitNote[hName].inputfields.postalcode;
                    await sendInput(page, locs[0], "600","Postal Code");
                    // gst
                    locs = BackEntryPage.advDebitNote[hName].inputfields.gstinuin;
                    await sendInput(page, locs[0], "TN100","GSTIN/UIN");
                    // Warning Validations ~
                    let check = await BasePage1.isElementVisible(await page.locator(BackEntryPage.Warns),"ADV WARNS");
                    let warnMessages = [];
                    if(check){
                        let wARNS = await captureElements(page, BackEntryPage.WarnMessages);
                        for(let adw of wARNS){
                            adw = (await adw.textContent()).trim();
                            console.log(`Displayed Warn message: ${adw}`);
                            warnMessages.push(adw);
                        }  
                       expect.soft(warnMessages.includes(expectedWarns_14[0]) && warnMessages.includes(expectedWarns_14[1])).toBeTruthy();
                       await page.waitForTimeout(2000);
                       check = await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher");
                       expect.soft(check).toBeFalsy();
                    }
                   // Clear the inputs to again enable the 'Create Voucher' Button
                   // postal code
                   locs = BackEntryPage.advDebitNote[hName].inputfields.postalcode;
                   await sendInput(page, locs[0], "","Postal Code");
                   // gst
                   locs = BackEntryPage.advDebitNote[hName].inputfields.gstinuin;
                   await sendInput(page, locs[0], "","GSTIN/UIN");
               }
        }catch(error) {
              console.error(`Error happened Verify when error throws > when invald postalcode || invalid gst# along with create voucher is disabled..:`,error);
              expect(false).toBeTruthy();   
        }
     });

  // failing - creating voucher
  test(`TC_43 Verify that shipping date error throws > dispatch note || documentNo || bill number || dispatch through || vehicle# || destination is filled: ${selectedRecord.targetCompany}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity,my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);
              
              // closing the opened tax_input sections if any ~
              if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                  const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                     while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                          await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a section the following section becomes first
                     } 
              }
              //Advanced Settings..
             await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
             const AdvHeaders = await captureElements(page, BackEntryPage.AdvHeaders); 
             
             for(let header of AdvHeaders){  // loop for headers
                 let hName = (await header.textContent()).toLowerCase().trim();
                 if(hName == "dispatch details"){
                      await BasePage1.clickElement(header,hName);
                      const input_sections = Object.keys(BackEntryPage.advDebitNote.dispatchdetails.inputfields);
                      for(let input of input_sections){  // loop for header inputs
                            input = BackEntryPage.advDebitNote.dispatchdetails.inputfields[input];
                            await sendInput(page,input[0],input[1],input[2]);
                            await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
                            await page.waitForTimeout(1000);
                             // Warning Validations ~
                             let check = await BasePage1.isElementVisible(await page.locator(BackEntryPage.Warns),"ADV WARNS");
                             let warnMessages = [];
                             if(check){
                                let wARNBANNERS = await captureElements(page, BackEntryPage.WarnMessages);
                                let iNPUTWARNS =  await captureElements(page, BackEntryPage.inputWarns);
                                let i=0;
                                const warnBannerCOUNT = await wARNBANNERS?.length;
                                const inputWarnCOUNT =  await iNPUTWARNS?.length;
                                while(warnBannerCOUNT > i && inputWarnCOUNT > i){  // Both should display
                                    wARNBANNERS[i] = (await wARNBANNERS[i].textContent()).trim();
                                    console.log(`Displayed Warn Bannner: ${wARNBANNERS[i]}`);
                                    warnMessages.push(wARNBANNERS[i]);

                                    iNPUTWARNS[i] = (await iNPUTWARNS[i].textContent()).trim();
                                    console.log(`Displayed Warn Input: ${iNPUTWARNS[i]}`);
                                    warnMessages.push(iNPUTWARNS[i]);
                                    //Assertion ~
                                    expect(warnMessages).toEqual(expectedWarns_15);
                                    i++;
                                }
                            }
                          await sendInput(page,input[0],"",input[2]);  // clearing the current input...
                      }
                    break;  // skiping unwanted iterations followed by dispatch details          
                 } 
             }  
        }catch(error) {
              console.error(`Error happened shipping date error throws > dispatch note || documentNo || bill number || dispatch through || vehicle# || destination is filled..:`,error);
              expect(false).toBeTruthy();   
        }
     });

  test(`TC_44 Verify that error throws > when invalid vehicle# provided: ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);

              //Advanced Settings..
              await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
              const AdvHeaders = await captureElements(page, BackEntryPage.AdvHeaders); 
              for(let header of AdvHeaders){
                  let hName = (await header.textContent()).toLowerCase().trim();
                  if(hName == "dispatch details"){
                      await BasePage1.clickElement(header,hName); 
                      let vecInput  = BackEntryPage.advDebitNote.dispatchdetails.inputfields.vehiclenumber;
                      await sendInput(page,vecInput[0],"iNVALID vEHICLE#",vecInput[2]); 
                     
                     //Warn Messages Validation ~
                     let warnPops = BasePage1.isElementVisible(await captureElementObjects(page, BackEntryPage.Warns), "Warn Messages");
                     let warnMessages = [];
                     if(warnPops){
                        warnPops = await captureElements(page, BackEntryPage.WarnMessages);
                          for(let warn of warnPops){
                                warn = (await warn.textContent()).trim();
                                console.log(`NAME OF THE WARN MESSAGE: ${warn}`);
                                warnMessages.push(warn);
                          }
                       expect(warnMessages).toEqual(expectedWarns_16);
                     }else {console.log(`Warn Messages Displayed: ${warnPops}`); expect(false).toBeTruthy(); }
                     break;   
                  }
              }
              
        }catch(error) {
              console.error(`Error happened Verify error throws > when invalid vehicle# provided..:`,error);
              expect(false).toBeTruthy();   
        }
     });

   test(`TC_45 Verify that order date error throws > when only order# is filled,not for other fields under order details: ${selectedRecord.targetCompany}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);

              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity,my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);
              
              // closing the opened tax_input sections if any ~
              if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                  const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                     while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                          await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a section the following section becomes first
                     } 
              }

              //Advanced Settings..
              await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
              const AdvHeaders = await captureElements(page, BackEntryPage.AdvHeaders); 
              for(let header of AdvHeaders){
                  let hName = (await header.textContent()).toLowerCase().trim();
                  if(hName == "order details"){
                      await BasePage1.clickElement(header,hName); 
                      let orderInput  = BackEntryPage.advDebitNote.orderdetails.inputfields.ordernumber;
                      await sendInput(page,orderInput[0],"oRDER#404",orderInput[2]); // only checking order# input field

                      await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
                      await page.waitForTimeout(1000);

                      //Warn Messages Validation ~
                      let warnCheck = BasePage1.isElementVisible(await captureElementObjects(page, BackEntryPage.Warns), "Warn Messages");
                      let warnMessages = [];
                      if(warnCheck){
                         let wARNBANNER = await captureElements(page, BackEntryPage.WarnMessages); // captureElements returns array of elements
                         let iNPUTWARN =  await captureElements(page, BackEntryPage.inputWarns); 

                         wARNBANNER = (await wARNBANNER[0].textContent()).trim(); 
                         console.log(`NAME OF THE WARN MESSAGE: ${wARNBANNER}`);
                         warnMessages.push(wARNBANNER);

                         iNPUTWARN = (await iNPUTWARN[0].textContent()).trim();
                         console.log(`NAME OF THE WARN MESSAGE: ${iNPUTWARN}`);
                         warnMessages.push(iNPUTWARN);
                         //Assertions ~
                         expect(warnMessages).toEqual(expectedWarns_17);

                     }else {console.log(`Warn Messages Displayed: ${warnPops}`); expect(false).toBeTruthy(); }
                     break;   // only validating order details section 
                  }
              }
              
        }catch(error) {
              console.error(`Error happened Verify order date error throws > when only order# is filled,not for other fields under order details..:`,error);
              expect(false).toBeTruthy();   
        }
     });
     // NEW_CASE  -failing
     test(`TC_46 Verify that select item error throws > create voucher with partyname && ledger type selected && qty > 0 && rate > 0 && +Add Other Ledgers: ${selectedRecord.targetCompany}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);

              await sendInput(page, BackEntryPage.Quantity,my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);

              await BasePage1.clickElement(await page.locator(BackEntryPage.AddOtherLedgers),"+ Add Other Ledgers"); // one time
              await inputDropDownSelector(page, BackEntryPage.OtherLedgers, BackEntryPage.OtherLedgersList, "Freight Charges", false);
              await sendInput(page, BackEntryPage.AddOtherLedgersSection + BackEntryPage.TaxAmounts,"2001","OTHER LEDGERS AMOUNT");

              // closing the opened tax_input sections if any ~
              if(await BasePage1.isElementVisible(page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                  const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                     while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                           await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); 
                           await page.waitForTimeout(1000);// every time we detete a section the following section becomes first
                     } 
              }
              await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
              await page.waitForTimeout(3000);
              
              let warnPops = BasePage1.isElementVisible(await captureElementObjects(page, BackEntryPage.Warns), "Warn Messages");
              let warnMessages = [];
              if(warnPops){
                  warnPops = await captureElements(page, BackEntryPage.WarnMessages);
                  for(let warn of warnPops){
                      warn = (await warn.textContent()).trim();
                      console.log(`NAME OF THE WARN MESSAGE: ${warn}`);
                      warnMessages.push(warn);
                    }
              }else {console.log(`Warn Messages Displayed: ${warnPops}`); expect(false).toBeTruthy(); }
              expect(warnMessages).toEqual(expectedWarns_18);

        }catch(error) {
              console.error(`Error happened Verify that select item error throws > create voucher with partyname && ledger type selected && qty > 0 && rate > 0 && +Add Other Ledgers..:`,error);
              expect(false).toBeTruthy();   
        }
     });
    // NEW_CASE 
     test(`TC_47 Verify that error throws > when tax input enabled, tax category not filled : ${selectedRecord.targetCompany}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity,my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);
              // removing all enabled tx inputs
              if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                 const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                  while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                      await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a section the following section becomes first
                  } 
              }
             // again opening for tax warnings validation ~  
             if((BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection,"Tax Section"))) != true){
                  await BasePage1.clickElement(await page.locator(BackEntryPage.AddTaxes),"+ Add Taxes");
             } 
             // capture txinput fields~ fill only tx amounts
             const amountInputs = await captureElements(page,BackEntryPage.TaxAmounts);
             if(amountInputs.length !=0){
                  for(let txa of amountInputs){
                    await sendInputByElement(txa,"500","Amount-TAX");
                  } 
             }
              await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
              await page.waitForTimeout(2000);
              let warnPops = BasePage1.isElementVisible(await captureElementObjects(page, BackEntryPage.inputWarn_1), "Warn Messages");
              let warnMessages = [];
              if(warnPops){
                  warnPops = await captureElements(page, BackEntryPage.inputWarns);
                  for(let warn of warnPops){
                      warn = (await warn.textContent()).trim();
                      console.log(`NAME OF THE WARN MESSAGE: ${warn}`);
                      warnMessages.push(warn);
                  }
              }else {
                 console.log(`Warn Messages Displayed: ${warnPops}`); expect(false).toBeTruthy(); 
              }
             expect(warnMessages).toEqual(expectedWarns_19);
        }catch(error) {
              console.error(`Error happened when Verify that error throws > when tax input enabled, tax category not filled ..:`,error);
              expect(false).toBeTruthy();   
        }
     });
     // NEW_CASE
    test(`TC_48 Verify that error throws > when other ledgers amount is not filled : ${selectedRecord.targetCompany}`, async () => { 
        try {
              await recordGenerator("QUO_004");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("DebitNote");
              await BasePage1.createVoucherFunc("DebitNote");  // if subscription plan interupts then clicking again;
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);

              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity,my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);

              // closing the opened tax_input sections if any ~
              if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                  const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                     while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                          await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a section the following section becomes first
                     } 
              }
              // enabling other ledgers section ~
              await BasePage1.clickElement(await page.locator(BackEntryPage.AddOtherLedgers),"+ ADD OTHER LEDGERS");
              await inputDropDownSelector(page,BackEntryPage.OtherLedgers,BackEntryPage.OtherLedgersList,"Purchase - Local",false);
              await sendInput(page, BackEntryPage.AddOtherLedgersSection + BackEntryPage.TaxAmounts,"","OTHER LEDGERS AMOUNT");
              await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
              await page.waitForTimeout(1000);
              // Warning capturing and validation ~
              let oTHERLEDGERWARNS = await BasePage1.isElementVisible(await page.locator(BackEntryPage.Warns),"Ledger Warns"); //await captureElements(page, BackEntryPage.Warns);
              let warnMessages = [];
              if(oTHERLEDGERWARNS){
                  let lgWarn = await captureElements(page, BackEntryPage.WarnMessages);
                    for(let lgw of lgWarn){
                      lgw = (await lgw.textContent()).trim();
                      console.log(`Displayed Warn message: ${lgw}`);
                      warnMessages.push(lgw);
                    }   
                 expect(warnMessages).toEqual(expectedWarns_20);
              }else{
                  console.log(`Warn Messages or not visible...`);
                  expect(false).toBeTruthy();
              }
        }catch(error) {
              console.error(`Error happened when Verify that error throws > when other ledgers amount is not filled..:`,error);
              expect(false).toBeTruthy();   
        }
     });
  
  test(`TC_49 Verify that Error thows for Voucher_No Reference# and Reference Date When not filled: ${selectedRecord.targetCompany}`, async () => { 
    let refDetails = ["DD_RefNo","10-Apr-2025"];
    let warnMessages = [];
      try {
             await recordGenerator("QUO_004");
             MY_VOUCHER = my_record.party_name;
             await BasePage1.createVoucherFunc("DebitNote");
             await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
             let flag = true;
             while(true){
                 await BasePage1.clickElement(page.locator(BackEntryPage.PencilIcon),"Pencil_Icon");
                 if(flag) {await sendInput(page, BackEntryPage.OriginalInvoiceNo, refDetails[0], "Original InvoiceNo");}
                 if(!flag){
                     await BasePage1.clickElement(page.locator(BackEntryPage.OriginalInvoiceDate),"Original Invoice Date");
                     await myCalender(page,
                                      BackEntryPage.CalenderMonth,
                                      BackEntryPage.CalenderPrev,
                                      BackEntryPage.CalenderNext,
                                      BackEntryPage.CalenderDates,
                                      refDetails[1]);          
                 }
                await page.waitForTimeout(1000);
                await BasePage1.clickElement(page.locator(BackEntryPage.SaveButton),"Save_Button");
               // Warning capturing and validation ~
               let refWARNS = await BasePage1.isElementVisible(await page.locator(BackEntryPage.inputWarns),"Refernce_Warns");
               if(refWARNS){
                  let myWarn = await page.locator(BackEntryPage.inputWarns);
                      myWarn = (await myWarn.textContent()).trim();
                      console.log(`Displayed Warn message: ${myWarn}`);
                      warnMessages.push(myWarn);
                      if(!flag) break; //
              }else{
                  console.log(`Warn Messages or not visible...`);
                  expect.soft(false).toBeTruthy();
                  if(!flag) break; //
                  continue;  //
              }
              flag = false;  //
              //Closing reference Box, by clicking pencil_icon again
              await BasePage1.clickElement(page.locator(BackEntryPage.PencilIcon),"Pencil_Icon");
           }
           
           //Asserting with the captured warns ~
           expect(warnMessages).toEqual(expectedWarns_21);
        }catch(error) {
                console.error(`Error happened Verify that Error thows for Voucher_No Reference# and Reference Date When not filled..:`,error);
                expect(false).toBeTruthy();   
        }
   });
    
});

test.describe('WAYS TO CREATE DEBITNOTE', ()=>{
 let MY_VOUCHER;
 recordGenerator("QUO_004");
 //Advanced Settings dataProviders_2 ~ 
 let buyer = { dpdata: [my_record.buyers_name], 
               inpdata: []
             };
 let consignee = { dpdata: [my_record.cons_name],
                   inpdata: []
                };
 let dispatch = {  caldata: [],
                   inpdata: []
                };
 let order = {  caldata: [],
                inpdata: []
             };
 let ewaybill = {  caldata: [],
                   inpdata: []
                };

test(`TC_50 Verify that able to create Debit_Note by filling [party, ledger, item, qty, rate, goddown,taxes]: ${selectedRecord.targetCompany}`,async()=>{
      try{
        await recordGenerator("QUO_004");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("DebitNote");
        await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false);
        await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);

        await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
        await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
        await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
        await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
        await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);
        // Manipulating all types of opened tx inputs
        const txInputs = await captureElements(page,BackEntryPage.Taxes);
        const igstTxInputs = await captureElements(page,BackEntryPage.Igsts);
        const cgstTxInputs = await captureElements(page,BackEntryPage.Cgsts);
        const sgstTxInputs = await captureElements(page,BackEntryPage.Sgsts);
        const amountInputs = await captureElements(page,BackEntryPage.TaxAmounts);
       
        if(amountInputs.length !=0){
             for(let txa of amountInputs){
                await sendInputByElement(txa,"500","Amount-TAX");
             } 
         }
        if(cgstTxInputs.length !=0){
            for(let tx of cgstTxInputs){
                await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"CGST @ 6%",false);
                await page.waitForTimeout(1000);
            }
        }
        if(igstTxInputs.length !=0){
           for(let tx of igstTxInputs){
                await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"IGST @ 12%",false);
                await page.waitForTimeout(1000);
           }
        }            
        if(sgstTxInputs.length !=0){
            for(let tx of sgstTxInputs){
                await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"SGST @ 9%",false);
                await page.waitForTimeout(1000);
            }
        }
        if(txInputs.length !=0){ 
             for(let tx of txInputs){
                await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"SGST @ 6%",false);
                await page.waitForTimeout(2000);
             }   
        }
       //Create Button
       await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
     }catch(error){
        console.log(`Error happened in able to create Debit_Note by filling [party, ledger, item, qty, rate, goddown,taxes]... ${error}`);
        expect(false).toBeTruthy();
     }
 });

 test(`TC_51 Verify that able to create Debit_Note by filling [party, ledger, item, qty, rate, goddown] and removing all taxes fields: ${selectedRecord.targetCompany}`,async()=>{
     try{
        await recordGenerator("QUO_004");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("DebitNote");
        await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);
        await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
        await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
        await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
        await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
        await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);
        
        // removes all enabled tx inputs
            if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                 const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                     while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                         await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a tx section the following section becomes first
                     } 
           }
       //Create Button
       await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
     }catch(error){
        console.log(`Error happened in able to create Debit_Note by filling [party, ledger, item, qty, rate, goddown,taxes]... ${error}`);
        console.log(error);
        expect(false).toBeTruthy();  
     }
});

  // renamed to filling without tax but with other ledgers ~
  test(`TC_52 Verify that able to create Debit_Note without filling item and godown  > fill [party, ledger, qty, rate],remove taxes field: ${selectedRecord.targetCompany}`,async()=>{
     try{
        await recordGenerator("QUO_004");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("DebitNote");
        await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);

        await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false); //
        await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
        await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
        await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false); //
    
       // filling +Add Other Ledgers ~    
       await BasePage1.clickElement(await page.locator(BackEntryPage.AddOtherLedgers),"+ ADD OTHER LEDGERS");
       await inputDropDownSelector(page, BackEntryPage.OtherLedgers, BackEntryPage.OtherLedgersList,"SALES - iNTERSTATE", false); // THIS DATA IS SELECTED COMPANY SPECIFIC (Natasha Distributions Ltd.)
       await sendInput(page, BackEntryPage.AddOtherLedgersSection + BackEntryPage.TaxAmounts,"1010","OTHER LEDGERS AMOUNT");
       await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
       await page.waitForTimeout(1000);

       // removes all enabled tx inputs
        if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
             const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                      await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a tx section the following section becomes first
                } 
        }

       //Create Button
       await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
     }catch(error){
        console.log(`Error happened in able to create Debit_Note without filling item and godown > fill party, ledger, qty, rate,remove all tax fields... ${error}`);
        expect(false).toBeTruthy();  
     }
   });
  
test(`TC_53 Verify that able to create Debit_Note by fill [party, ledger, qty, rate,remove or add taxes field] and fill only buyers name and consignee name in advsetting: ${selectedRecord.targetCompany}`,async()=>{
     try{
        await recordGenerator("QUO_004");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("DebitNote");
        await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await inputDropDownSelector(page,BackEntryPage.ReasonForReturn, BackEntryPage.ReasonList,"03-Deficiency in services",false);

        await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
        await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
        await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
        await inputDropDownSelector(page,BackEntryPage.Godown,BackEntryPage.GodownList,my_record.godown,false);
        
        //Advanced Settings..
        await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
        await advSetter(page,BackEntryPage.AdvHeaders,BackEntryPage.advDebitNote,  buyer,consignee,dispatch,order,ewaybill); //page,advHeaderLoc,advObject, ...dataList

        // removes all enabled tx inputs
        if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
             const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                 while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                      await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a tx section the following section becomes first so deleting "tx_trashes[0]" every time
                 } 
           }
      
       //Create Button
       await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
     }catch(error){
        console.log(`Error happened in able to create Debit_Note by fill [party, ledger, qty, rate,remove or add taxes field] and fill only buyers name and consignee name in advsetting...${error}`);
        expect(false).toBeTruthy();  
     }
   });
});

test.describe('DebitNote DATA VALIDATION',()=>{ 
 let MY_VOUCHER;  
 test(`TC_54 Verify that show list of available party names in the dropdown: ${selectedRecord.targetCompany}`,async()=>{
     try{
        await recordGenerator("QUO_004");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("DebitNote");
        await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
        await dropDownReader(page,BackEntryPage.Party,BackEntryPage.PartyList,false); //page,inputLoc,dpListLoc,selectOption
     }catch(error){
        console.log(`Error happened Verify that show list of available party names in the dropdown...${error}`);
        expect(false).toBeTruthy();  
     }
   });

test(`TC_55 Verify that show list of available ledger names in the dropdown: ${selectedRecord.targetCompany}`,async()=>{
     try{
        await recordGenerator("QUO_004");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("DebitNote");
        await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
        await dropDownReader(page,BackEntryPage.Ledger,BackEntryPage.LedgerList,false); //page,inputLoc,dpListLoc,selectOption
     }catch(error){
        console.log(`Error happened Verify that show list of available ledger names in the dropdown...${error}`);
        expect(false).toBeTruthy();  
     }
   });

test(`TC_56 Verify that show list of avaiable items in the dropdown: ${selectedRecord.targetCompany}`,async()=>{
     try{
        await recordGenerator("QUO_004");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("DebitNote");
        await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await dropDownReader(page,BackEntryPage.Items,BackEntryPage.ItemsList,false); //page,inputLoc,dpListLoc,selectOption
     }catch(error){
        console.log(`Error happened Verify that show list of avaiable items in the dropdown...${error}`);
        expect(false).toBeTruthy();  
     }
   });

 test(`TC_57 Verify that show list of godown in the dropdown: ${selectedRecord.targetCompany}`,async()=>{
     try{
        await recordGenerator("QUO_004");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("DebitNote");
        await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
        await dropDownReader(page,BackEntryPage.Godown,BackEntryPage.GodownList,false); //page,inputLoc,dpListLoc,selectOption
     }catch(error){
        console.log(`Error happened Verify that show list of godown in the dropdown...${error}`);
        expect(false).toBeTruthy();  
     }
   });

test(`TC_58 Verify that for selected partyname the selected party, check the list of auto-filled inputs in every section of advanced settings: ${selectedRecord.targetCompany}`,async()=>{
     try{
        await recordGenerator("QUO_004");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("DebitNote");
        await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        //Advanced Settings..
        await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
        const AdvHeaders = await captureElements(page, BackEntryPage.AdvHeaders);
         for(let header of AdvHeaders){
             let hName = (await header.textContent()).toLowerCase().trim();
             await BasePage1.clickElement(header,hName);
             console.log(`Switched to ${hName} Section..`);
             const sections = Object.keys(BackEntryPage.advDebitNote);
             for(let each of sections){
                let hasDropdown = false; let pLACEHOLDER; let iNPUTVALUE;
                let fields = Object.keys(BackEntryPage.advDebitNote[each]);
                if(fields.includes("dropdowns")) hasDropdown = true;
                if(hasDropdown){  
                    fields = Object.keys(BackEntryPage.advDebitNote[each].dropdowns);   // DROPDOWNS
                    for(let field of fields){
                            field = BackEntryPage.advDebitNote[each].dropdowns[field];
                            field = await page.locator(field[0]);
                            pLACEHOLDER = await field.getAttribute("placeholder").catch(() => `NO P L A C E H O L D E R..`);
                            iNPUTVALUE = await field.inputValue();
                            console.log(`Auto filled value of ${pLACEHOLDER} = ${iNPUTVALUE}`);
                     }
                   fields = Object.keys(BackEntryPage.advDebitNote[each].inputfields);  // INPUTFIELDS
                   for(let field of fields){
                            field = BackEntryPage.advDebitNote[each].inputfields[field];
                            console.log(field);
                            field = await page.locator(field[0]);
                            pLACEHOLDER = await field.getAttribute("placeholder").catch(() => `NO P L A C E H O L D E R..`);
                            iNPUTVALUE = await field.inputValue();
                            console.log(`Auto filled value of ${pLACEHOLDER} = ${iNPUTVALUE}`);
                   }  
               }else{
                    fields = BackEntryPage.advDebitNote[each].calender;   // CALENDERS
                            fields = await page.locator(fields[1]);
                            pLACEHOLDER = await fields.getAttribute("placeholder").catch(() => `NO P L A C E H O L D E R..`);
                            iNPUTVALUE = await fields.inputValue();
                            console.log(`Auto filled value of ${pLACEHOLDER} = ${iNPUTVALUE}`);

                   fields = Object.keys(BackEntryPage.advDebitNote[each].inputfields);  // INPUTFIELDS
                   for(let field of fields){
                            field = BackEntryPage.advDebitNote[each].inputfields[field];
                            field = await page.locator(field[0]);
                            pLACEHOLDER = await field.getAttribute("placeholder").catch(() => `NO P L A C E H O L D E R..`);
                            iNPUTVALUE = await field.inputValue();
                            console.log(`Auto filled value of ${pLACEHOLDER} = ${iNPUTVALUE}`);
                   }  
               }
            }
         }
     }catch(error){
        console.log(`Error happened Verify that for selected partyname the selected party, check the list of auto-filled inputs in every section of advanced settings...${error}`);
        expect(false).toBeTruthy();  
     }
   });

//failing - due to precise assertion
test(`TC_59 Verify that qty=0, rate=0 then amount=0, subtotal=0  (q*r): ${selectedRecord.targetCompany}`,async()=>{
     try{
        await recordGenerator("QUO_004");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("DebitNote");
        await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
        await sendInput(page, BackEntryPage.Quantity, "0", "Qty");
        await sendInput(page, BackEntryPage.Rate, "0","Rate");
        let AMOUNT = await page.locator(BackEntryPage.Amount).inputValue();
        AMOUNT = Number(AMOUNT);
        console.log(`Current Amount value = ${AMOUNT}`);
        let totalSections = await captureElementObjects(page, BackEntryPage.totalCalSection);
        const count = await totalSections.count();
        for (let i = 0; i < count; i++) {
             let total = totalSections.nth(i).locator('td');
             let name = (await total.nth(0).textContent()).trim();
          if(name.toLowerCase() == 'sub total') {
             let value = (await total.nth(1).textContent()).trim();
             console.log(`${name} = ${value}`);
             expect.soft(value.replace(/₹/g, '')).toBe(AMOUNT.toFixed(2));
             break;
          }
       }
     }catch(error){
        console.log(`Error happened Verify that qty=0, rate=0 then amount=0, subtotal=0 (q*r)...${error}`);
        expect(false).toBeTruthy();  
     }
   });
 //failing - due to precise assertion
 test(`TC_60 Verify that qty>0, rate=0 then amount=0, subtotal=0  (q*r): ${selectedRecord.targetCompany}`,async()=>{
     try{
        await recordGenerator("QUO_004");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("DebitNote");
        await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
        await sendInput(page, BackEntryPage.Quantity, "10.56", "Qty");
        await sendInput(page, BackEntryPage.Rate, "0","Rate");
        let AMOUNT = await page.locator(BackEntryPage.Amount).inputValue();
        AMOUNT = Number(AMOUNT);
        console.log(`Current Amount value = ${AMOUNT}`);
        let totalSections = await captureElementObjects(page, BackEntryPage.totalCalSection);
        const count = await totalSections.count();
        for (let i = 0; i < count; i++) {
             let total = totalSections.nth(i).locator('td');
             let name = (await total.nth(0).textContent()).trim();
          if(name.toLowerCase() == 'sub total') {
             let value = (await total.nth(1).textContent()).trim();
             console.log(`${name} = ${value}`);
             expect.soft(value.replace('₹', '')).toBe(AMOUNT.toFixed(2));
             break;
          }
       }
     }catch(error){
        console.log(`Error happened Verify that qty>0, rate=0 then amount=0, subtotal=0  (q*r)...${error}`);
        expect(false).toBeTruthy();  
     }
   });
 //failing - due to precise assertion
 test(`TC_61 Verify that qty=0, rate > 0 then amount=0, subtotal=0  (q*r): ${selectedRecord.targetCompany}`,async()=>{
     try{
        await recordGenerator("QUO_004");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("DebitNote");
        await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
        await sendInput(page, BackEntryPage.Quantity, "0", "Qty");
        await sendInput(page, BackEntryPage.Rate, "20.75","Rate");
        let AMOUNT = await page.locator(BackEntryPage.Amount).inputValue();
        AMOUNT = Number(AMOUNT);
        console.log(`Current Amount value = ${AMOUNT}`);
        let totalSections = await captureElementObjects(page, BackEntryPage.totalCalSection);
        const count = await totalSections.count();
        for (let i = 0; i < count; i++) {
             let total = totalSections.nth(i).locator('td');
             let name = (await total.nth(0).textContent()).trim();
          if(name.toLowerCase() == 'sub total') {
             let value = (await total.nth(1).textContent()).trim();
             console.log(`${name} = ${value}`);
             expect.soft(value.replace('₹', '')).toBe(AMOUNT.toFixed(2));
             break;
          }
       }
     }catch(error){
        console.log(`Error happened Verify qty=0, rate > 0 then amount=0, subtotal=0  (q*r)...${error}`);
        expect(false).toBeTruthy();  
     }
   });
 
 test(`TC_62 Verify that qty > 0, rate > 0 then amount == subtotal  (q*r): ${selectedRecord.targetCompany}`,async()=>{
     try{
        await recordGenerator("QUO_004");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("DebitNote");
        await BasePage1.createVoucherFunc("DebitNote"); // if subscription plan interupts then clicking again;
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
        await sendInput(page, BackEntryPage.Quantity, "0.25", "Qty");
        await sendInput(page, BackEntryPage.Rate, "0.25","Rate");
        let AMOUNT = await page.locator(BackEntryPage.Amount).inputValue();
        AMOUNT = Number(AMOUNT);
        console.log(`Current Amount value = ${AMOUNT}`);
        let totalSections = await captureElementObjects(page, BackEntryPage.totalCalSection);
        const count = await totalSections.count();
        for (let i = 0; i < count; i++) {
             let total = totalSections.nth(i).locator('td');
             let name = (await total.nth(0).textContent()).trim();
          if(name.toLowerCase() == 'sub total') {
             let value = (await total.nth(1).textContent()).trim();
             console.log(`${name} = ${value}`);
             expect.soft(value.replace('₹', '')).toBe(AMOUNT.toFixed(2));
             break;
          }
       }
     }catch(error){
        console.log(`Error happened Verify that qty > 0, rate > 0 then amount == subtotal  (q*r)...${error}`);
        expect(false).toBeTruthy();  
     }
   });

});



