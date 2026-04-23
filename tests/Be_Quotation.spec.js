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
        hitRadioButton, 
        captureElements,
        captureElementObjects, 
        myCalender,
        dropDownSelectorByElement,
        sendInputByElement,
        simpleDropDownSelector,
        advancedSettings_Setter, 
        advSetter,
        multiItemBuilder,
        dropDownReader,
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

let context;
let page;
let customerStatusPage;
let BasePage1;


const TEST_ID = "TC_10";  // Record ID mention as per backentry.csv

// Get all occurrences of TEST_ID
const selectedRecords = records.filter(record => record.TestId === TEST_ID);
console.log(`Found ${selectedRecords.length} occurrences of ${TEST_ID}.`);
console.log(`Records:`, selectedRecords);

// Try to get the third occurrence (index 2), fallback to first occurrence (index 0)
const selectedRecord = selectedRecords[3] || selectedRecords[0];
// -----------------------------------------------------------------------------------------------
let advancedSettings;
let entryRecord;
let my_record;
let BackEntryPage;
let ReportPgObj;

let buyer;
let consignee;
let dispatch;
let order;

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
 
//Advanced Settings dataProviders   
advancedSettings = {

    buyersdetails: { 
        dropdowns: {
              buyersname: ['//input[@placeholder="Buyer\'s Name"]',".TabContentDivMainTabSpace li",my_record.buyers_name], // const [inputSelector, listSelector, paymentType] = buyersConfig;
              country: ['//input[@placeholder="Buyer\'s Country"]',".TabContentDivMainTabSpace li", my_record.b_country],
              state: ['//input[@placeholder="Buyer\'s State"]', ".TabContentDivMainTabSpace li", my_record.b_state],
              registrationtype: ['//input[@placeholder="Registration Type"]', ".TabContentDivMainTabSpace li", my_record.reg_type],
              placeofsupply: ['//input[@placeholder="Place of Supply"]', ".TabContentDivMainTabSpace li", my_record.place_of_supply],
        },
        inputfields:{
             postalcode: ["(//input[@placeholder='Postal Code'])[1]",my_record.b_postal_code,"Postal Code"], //
             gstinuin: ["(//input[@placeholder='GSTIN'])[1]",my_record.b_gstin_uin,"GSTIN/UIN"],  //
             address: ["(//textarea[@placeholder='Address'])[1]",my_record.b_address,"Address"] //
         },
    },
    consigneedetails:{
        dropdowns:{
           consigneename: ['//input[@placeholder="Consignee Name"]', ".TabContentDivMainTabSpace li", my_record.cons_name],
           country: ['//input[@placeholder="Consignee Country"]', ".TabContentDivMainTabSpace li", my_record.c_country],
           state: ['//input[@placeholder="Consignee State"]', ".TabContentDivMainTabSpace li", my_record.c_state]
        },
        inputfields:{
           gstinuin: ["(//input[@placeholder='GSTIN'])[2]",my_record.c_gstin_uin,"GSTIN/UIN"],
           postalcode: ["(//input[@placeholder='Postal Code'])[2]",my_record.c_postal_code,"Postal Code"],
           address: ["(//textarea[@placeholder='Address'])[2]",my_record.c_address,"Address"]
        } 
    },
    dispatchdetails:{    
        calender:["Shipping Date","(//input[@placeholder='Date'])[1]","(//div[@class='vdp-datepicker'])[2]//span[@class='day__month_btn up']","((//div[@class='vdp-datepicker'])[2]//span[@class='prev'])[1]","((//div[@class='vdp-datepicker'])[2]//span[@class='next'])[1]","(//div[@class='vdp-datepicker__calendar'])[4]//span[contains(@class,'cell day') and not(contains(@class,'-header'))]",my_record.shipping_date],
        inputfields:{
            dispatchnote: ["//input[@placeholder='Dispatch Note']",my_record.dispatch_note,"Dispatch Note"],
            documentno: ["//input[@placeholder='Document No.']",my_record.doc_no,"Document No."],
            billnumber: ["//input[@placeholder='Bill Number']",my_record.bill_no,"Bill Number"],
            dispatchthrough: ["//input[@placeholder='Dispatch Through']",my_record.dispatch_through,"Dispatch Through"],
            vehiclenumber: ["//input[@placeholder='Vehicle Number']",my_record.vechicle_no,"Vehicle Number"],
            destination : ["//input[@placeholder='Destination']",my_record.destination,"Destination"]
        }
    },
    orderdetails:{
         calender:["Order Date","(//input[@placeholder='Date'])[2]","(//div[@class='vdp-datepicker'])[3]//span[@class='day__month_btn up']","((//div[@class='vdp-datepicker'])[3]//span[@class='prev'])[1]","((//div[@class='vdp-datepicker'])[3]//span[@class='next'])[1]","(//div[@class='vdp-datepicker__calendar'])[7]//span[contains(@class,'cell day') and not(contains(@class,'-header'))]",my_record.order_date],
         inputfields:{
            ordernumber: ["//input[@placeholder='Order Number']",my_record.order_no,"Order Number"],
            modeofpayment: ["//span[contains(text(),'Mode of Payment')]//following-sibling :: input",my_record.mode_of_pay,"Mode of Payment"],
            otherreference: ["//span[contains(text(),'Other Reference')]//following-sibling :: input",my_record.other_ref,"Other Reference"],
            termsofdelivery: ["//span[contains(text(),'Terms of Delivery')]//following-sibling :: textarea",my_record.terms_of_delivery, "Terms of Delivery"]
        }
     }
   };
}

//To Run The Tests in Slow_motion
test.use({
   // viewport: {width:1920, height: 1080},
    launchOptions : {
        slowMo: process.env.SLOMO ? 0 : 0,
    },
  fullyParallel: false,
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

test.describe('QUOTATION ~ CRUD', () => { 
    let MY_VOUCHER;
    let NEW_VOUCHER = "C A R'S - V E N D O R"; 
    const expectedWarns_1 = "Quotation already created for this Voucher Number.";
    test.setTimeout(120_000); // this groups time execution limit
// CREATE
test(`TC_01 Quotation Creation: ${selectedRecord.ledgername}`, async () => {
    try {
        await recordGenerator("QUO_001");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("Quotation");
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        ///await BasePage1.clickElement(page.locator(BackEntryPage.PencilIcon),"Pencil_Icon");
        ///await inputDropDownSelector(page,BackEntryPage.ReferenceType,BackEntryPage.ReferenceTypeList, "ON ACCOUNT",false);
        ///await BasePage1.clickElement(page.locator(BackEntryPage.CancelButton),"Cancel"); 
        await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false); //Returns Section
        await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
        await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
        await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
        await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);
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
        let txCheck = await hitcheckBox(page,BackEntryPage.TaxIncl,"Tax Incl.");
        // After checking tax input rate it vanishes, so again entering
        if(txCheck) await sendInput(page,BackEntryPage.Rate,my_record.rate,"Rate");
        
        //Checkin Amount is Not Enabled
        /// const amx = await sendInput(page,"(//div[@class='InnerTableBackEntrytdDivRechanges']/input)[4]","100","Amount-ITEM").catch(()=> {return false;});
        /// await expect.soft(amx).toBeFalsy();
        
        //Narration
        await BasePage1.clickElement(await page.locator(BackEntryPage.NarrationArrow),"Narration arrow");
        await sendInput(page,BackEntryPage.Narration,my_record.narration_notes,"Narration");
        
        //Advanced Settings..
        await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
        const AdvHeaders = await captureElements(page, BackEntryPage.AdvHeaders);
           
       // Advanced Settings Performer >>   
        await advancedSettings_Setter(page,BasePage1,advancedSettings,AdvHeaders);              
       //Taxes
       if((BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxes,"+ Add Taxes"))) != "Yes"){
           await BasePage1.clickElement(await page.locator(BackEntryPage.AddTaxes),"+ Add Taxes");
       }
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
       //Create Button
       await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
  }catch (error) {
        console.error("Error happened in Quotation Creation:", error);
  }
});

//CREATE DUPLICATE
test(`TC_02 Duplicate Quotation Creation: ${selectedRecord.ledgername} Warning Message: ${expectedWarns_1} shown`, async () => {
    try {
        await recordGenerator("QUO_001");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("Quotation");
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await inputDropDownSelector(page,BackEntryPage.Items,BackEntryPage.ItemsList,my_record.items,false);
        await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
        await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
        await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
        await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);
        await sendInput(page,BackEntryPage.Description,my_record.description,"Description");
        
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
        let txCheck = await hitcheckBox(page,BackEntryPage.TaxIncl,"Tax Incl.");
        // After checking tax input if rate vanishes, then again entering...
        if(txCheck) await sendInput(page,BackEntryPage.Rate,my_record.rate,"Rate");
        
        //Narration
        await BasePage1.clickElement(await page.locator(BackEntryPage.NarrationArrow),"Narration arrow");
        await sendInput(page,BackEntryPage.Narration,my_record.narration_notes,"Narration");
        
        //Advanced Settings..
        await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
        const AdvHeaders = await captureElements(page, BackEntryPage.AdvHeaders);
           
        // Advanced Settings Performer >>   
        await advancedSettings_Setter(page,BasePage1,advancedSettings,AdvHeaders);              
        //Taxes
        if((BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxes,"+ Add Taxes"))) == true){
           await BasePage1.clickElement(await page.locator(BackEntryPage.AddTaxes),"+ Add Taxes");
        }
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
             await page.waitForTimeout(3000);
         }
     }
     //await page.keyboard.down("Tab"); //
     //await page.keyboard.up("Tab"); //
     if(igstTxInputs.length !=0){
         for(let tx of igstTxInputs){
            await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"IGST @ 12%",false);
            await page.waitForTimeout(3000);
         }
      }
              
      if(sgstTxInputs.length !=0){
          for(let tx of sgstTxInputs){
             await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"SGST @ 9%",false);
             await page.waitForTimeout(3000);
          }
      }
              
      if(txInputs.length !=0){
          for(let tx of txInputs){
             await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"SGST @ 6%",false);
              await page.waitForTimeout(3000);
          }   
       }
       //Create Button
       await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");

       //Warn_Message Validation
       await page.waitForTimeout(1000);
       const warnStatus = await BasePage1.isElementVisible(await page.locator(BackEntryPage.Warns),"Warning_Message_Popup");
       let message_content;
       if(warnStatus){ 
          console.log(`Warning Message visible: ${warnStatus}`); 
          let warn_Messages = await captureElements(page,BackEntryPage.WarnMessages); 
           for(let warn of warn_Messages){
                message_content = await warn.textContent();
                console.log(`NAME OF THE WARN MESSAGE: ${message_content.trim()}`);
           }
       }else console.log(`Warning Message visible: ${warnStatus}`);
       expect.soft(warnStatus).toBeTruthy();
       expect(message_content).toBe(expectedWarns_1);
  }catch (error) {
        console.error("Error happened in Dupicate Quotation Creation:", error);
  }
});

// READ
test("TC_03 Show No.of Created Quotation Vouchers",async()=>{
 try{
     await BasePage1.clickOnMenu("Reports");
     await BasePage1.clickElement(await page.locator(ReportPgObj.myQuotations),"My Quotations");
     // Rows per Page
     await simpleDropDownSelector(page,ReportPgObj.rowSelector,ReportPgObj.rowsPerPage,"10");
    
    let check = true;
    while(check){
        let pagination = await page.locator(ReportPgObj.footerPage).textContent();
        if(!pagination.includes("of")){ 
            let noDataMessage = await page.locator(ReportPgObj.tableRowContents).textContent(); console.log(`${noDataMessage} on this table...`);
            break;
        }
        var currentVoc = pagination.substring(pagination.indexOf('-')+1,pagination.indexOf('of')-1);
        var maxVoc = pagination.substring(pagination.indexOf(' ',pagination.indexOf('of'))+1);
        let vocRows = await page.$$(ReportPgObj.tableRows);
        for(let i=0; i < await vocRows.length; i++){
            let voc_colms = await vocRows[i].$$('td');
            const array = [];
            for(let j=0; j < await voc_colms.length-1; j++){
                array[j] = (await voc_colms[j].textContent()).trim();
            }
          console.log(array);
        }
        console.log(`${currentVoc} of ${maxVoc}`);
      if(currentVoc < maxVoc) await BasePage1.clickElement(await page.locator(ReportPgObj.nextPage),"Web_Table Next Button");
      else check = false;
    }
  }catch(error){
     console.error("Error happened in Show No.of Created Quotation Vouchers:", error);
  }
});


// UPDATE
test("TC_04 update requested Quotation voucher",async()=>{
     
  try{
     await recordGenerator("QUO_001");  //
     MY_VOUCHER = my_record.party_name; //
     await BasePage1.clickOnMenu("Reports");
     await BasePage1.clickElement(await page.locator(ReportPgObj.myQuotations),"My Quotations");
     // Rows per Page
     await simpleDropDownSelector(page,ReportPgObj.rowSelector,ReportPgObj.tableRowContents,"10");
    console.log(`${MY_VOUCHER} is going to selected..`);  // Coconut Oil Supplier
    let check = true;
    let found = false;
    while(check){
        let pagination = await page.locator(ReportPgObj.footerPage).textContent();
        if(!pagination.includes("of")){ 
            let noDataMessage = await page.locator(ReportPgObj.tableRowContents).textContent(); console.log(`${noDataMessage} on this table...`);
            break;
        }
        var currentVoc = pagination.substring(pagination.indexOf('-')+1,pagination.indexOf('of')-1);
        var maxVoc = pagination.substring(pagination.indexOf(' ',pagination.indexOf('of'))+1);
        let vocRows = await page.locator(ReportPgObj.tableRows);
        const rowCount = await vocRows.count();
        for(let i=0; i < rowCount; i++){
            let voc_colmgrp_1 = await vocRows.nth(i).locator("td a"); // vou name,delete(Action) 
            //let voc_colmgrp_2 = await vocRows.nth(i).locator("td p")  // vocdate,voc#,vocamt  // future useage...
            await voc_colmgrp_1.nth(0).waitFor({ state: 'visible', timeout: 5000 }); //returns void
                  let vocNamefield = await voc_colmgrp_1.nth(0);// from collected voc_colmgrp_1 list 'voc_name' is 0
                  let vocName = (await vocNamefield.textContent()).toLowerCase().trim();
          if(vocName == MY_VOUCHER.toLowerCase().trim()){
                await BasePage1.clickElement(vocNamefield,MY_VOUCHER);
                console.log(`${MY_VOUCHER} has been clicked successfully...`);found=true;check = false; break; 
            } 
        }
        console.log(`${currentVoc} of ${maxVoc} vouchers`); //
        if(check){
            if(currentVoc < maxVoc) await BasePage1.clickElement(await page.locator(ReportPgObj.nextPage),"Web_Table Next Button");
            else check = false;
       }
    }
    if(!found){ // if the provided voucher name doesn't exits then force fully make the test fail
        console.log(`Voucher: ${MY_VOUCHER} not found in the table...`);
        expect(found).toBeTruthy();
    }
   
   // UPDATE VOUCHER ~
    /**Flavors of wait ~ use it as per scenario**/
      //await page.locator(BackEntryPage.Party).waitFor({ state: 'attached' }); - soft wait
      //await page.locator(BackEntryPage.Party).waitFor({ state: 'visible' });  - soft wait
      await expect(page.locator(BackEntryPage.Party)).toHaveValue(/.+/);  // Waits until value is not empty - soft wait
      //await page.waitForTimeout(2000);  // hard wait

    const selected = await page.locator(BackEntryPage.Party).inputValue(); // // // // // // ****
    console.log(`Here -> Previous Party_Name is ${selected} for this Quotation`);
    if(selected.toLowerCase().trim() == MY_VOUCHER.toLowerCase().trim()) await sendInput(page,BackEntryPage.Party,NEW_VOUCHER,"Party Input"); // update party name
    await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
    await inputDropDownSelector(page,BackEntryPage.Items,BackEntryPage.ItemsList,my_record.items,false);
    await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
    await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
    await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);
    //await hitcheckBox(page,BackEntryPage.TaxIncl,"Tax Incl.");
    
    //Manipulating tax inputs ~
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
            await page.waitForTimeout(3000);
            await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"CGST @ 6%",false);
             
         }
     }
     if(igstTxInputs.length !=0){
         for(let tx of igstTxInputs){
            await page.waitForTimeout(3000);
            await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"IGST @ 12%",false);
            
         }
      }
              
      if(sgstTxInputs.length !=0){
          for(let tx of sgstTxInputs){
             await page.waitForTimeout(3000);
             await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"SGST @ 9%",false);
             
          }
      }
              
     if(txInputs.length !=0){
          for(let tx of txInputs){
             await page.waitForTimeout(3000);
             await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"SGST @ 6%",false);    
       }
     }
    // UPDATE VOUCHER
    await BasePage1.clickElement(await page.locator(BackEntryPage.UpdateVoucher),"Update Voucher Button");
    await page.waitForTimeout(3_000);
 }catch(error){
    console.error("Error happened in update requested Quotation voucher:", error);
 }
});

// DELETE
test("TC_05 delete requested Quotation voucher",async()=>{
 try{
        await recordGenerator("QUO_001");  //  IF 
        MY_VOUCHER = my_record.party_name; //  NOT UPDATED THE VOUCHER NAME THEN CONTINUE WITH MY_VOUCHER
        await BasePage1.clickOnMenu("Reports");
        await BasePage1.clickElement(await page.locator(ReportPgObj.myQuotations),"My Quotations");
        // Rows per Page
        await simpleDropDownSelector(page, ReportPgObj.rowSelector, ReportPgObj.tableRowContents, "10");
        console.log(`${NEW_VOUCHER} is going to delete..`); //// MY_VOUCHER
        let check = true;
        while(check){
            let pagination = await page.locator(ReportPgObj.footerPage).textContent();
            if(!pagination.includes("of")){ 
                let noDataMessage = await page.locator(ReportPgObj.tableRowContents).textContent(); console.log(`${noDataMessage} on this table...`);
                break;
            }
            var currentVoc = pagination.substring(pagination.indexOf('-')+1,pagination.indexOf('of')-1);
            var maxVoc = pagination.substring(pagination.indexOf(' ',pagination.indexOf('of'))+1);
            let vocRows = await page.locator(ReportPgObj.tableRows);
            for(let i=0; i < await vocRows.count(); i++){
                let voc_colms = await vocRows.nth(i).locator("td a");
                await voc_colms.nth(0).waitFor({ state: 'visible', timeout: 5000 }); //returns void
                let vocNamefield = await voc_colms.nth(0);//
                let vocName = (await vocNamefield.textContent()).toLowerCase().trim(); 
              if(vocName == NEW_VOUCHER.toLowerCase().trim()){  // // MY_VOUCHER
                    let deleteIcon = await vocRows.nth(i).locator("td i"); // delete icon
                    await BasePage1.clickElement(deleteIcon,`${NEW_VOUCHER} delete_icon..`);  // MY_VOUCHER
                    console.log(`${NEW_VOUCHER} deleted successfully...`);check = false; break; 
                } 
            }
          console.log(`${currentVoc} of ${maxVoc} vouchers`); //
          if(check){
            if(currentVoc < maxVoc) await BasePage1.clickElement(await page.locator(ReportPgObj.nextPage),"Web_Table Next Button");
            else check = false;
          }
        }
      }catch(error){
          console.error("Error happened in delete requested Quotation voucher:", error);
      } 
  });
});

// proto - is for development,debugging,optimization//
 test.skip("proto",async()=>{
      await recordGenerator("QUO_002");
      console.log(" H I T_E_S_T_E_R "+ my_record.use_case);
      console.log(selectedRecord.targetCompany);
      await verifyCompanySelection1(page,selectedRecord);
      await BasePage1.createVoucherFunc("Quotation");
      await page.keyboard.down("Tab"); //
      await page.keyboard.up("Tab");
      await BasePage1.clickElement(await page.locator(".AdvanceSettingsFirstCaptionRechanges i"),"Advanced Settings arrow"); 
      await advSetter(page,BackEntryPage.quoteAdvHeaders,BackEntryPage.advQuote,   buyer,consignee,dispatch,order);

 });

test.describe('QUOTATION UI FUNCTIONALITY',()=>{
    let MY_VOUCHER;
    let prefix_val = "NAttySuper";
    let voucher_val = "10";
    let suffix_val = "%qUote";

    test(`TC_06 Verification of Click on Party_name input field : ${selectedRecord.ledgername}`, async () => {
        let result;
        try {
            await recordGenerator("QUO_001");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("Quotation");
            result = await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
            console.log(result.message);
            expect(result.status).toBeTruthy(); 
      }catch (error) {
            console.error(`Error happened Verification of Click on Party_name input field :`,result.message || error);
            expect(false).toBeTruthy();   
      }
    });

    test(`TC_07 Verification of create button disable when party_name not entered : ${selectedRecord.ledgername}`, async () => {
        let result;
        try {
            await recordGenerator("QUO_001");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("Quotation");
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

  test(`TC_08 Verify that we are able to select Ledger Type : ${selectedRecord.ledgername}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_001");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("Quotation");
            await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
            result  = await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false);
            console.log(result.message);
            expect(result.status).toBeTruthy();
      }catch (error) {
            console.error(`Error happened Verify that we are able to select Ledger Type`,error);
            expect(false).toBeTruthy();   
      }
   });

   test(`TC_09 Leave the Ledger Type Input field and click on create voucher button disabled: ${selectedRecord.ledgername}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_001");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("Quotation");
            await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
            result = await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
            expect(result).toBeFalsy();
      }catch (error) {
            console.error(`Error happened Leave the Ledger Type Input field and click on create voucher button disabled:`,error);
            expect(false).toBeTruthy();   
      }
   });
 
  //failing
  test(`TC_10 Verify that we are able to make voucher number : ${selectedRecord.ledgername}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_001");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("Quotation");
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

    test(`TC_11 Verify that we are able to select Date : ${selectedRecord.ledgername}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_001");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("Quotation");
            await page.keyboard.down("Tab"); //
            await page.keyboard.up("Tab"); //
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

   test(`TC_12 Verify that items field not enabled when not selected Party Name && Party Name: ${selectedRecord.ledgername}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_001");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("Quotation");
            await page.keyboard.down("Tab"); //
            await page.keyboard.up("Tab"); //
            result = await BasePage1.clickElement(await page.locator(BackEntryPage.Items),"Items_Input");
            expect(result).toBeFalsy();
            
      }catch (error) {
            console.error(`Error happened Verify that items field not enabled when not selected Party Name && Party Name:`,error);
            expect(false).toBeTruthy();   
      }
   });
   
  test(`TC_13 Verify that all calender inputs are working and independent: ${selectedRecord.ledgername}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_001");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("Quotation");

            //Quotation Date ~
            await page.keyboard.down("Tab"); //
            await page.keyboard.up("Tab"); //
            await BasePage1.clickElement(await page.locator(BackEntryPage.Date),"Date");
            await myCalender(page,
                             BackEntryPage.CalenderMonth,
                             BackEntryPage.CalenderPrev,
                             BackEntryPage.CalenderNext,
                             BackEntryPage.CalenderDates,
                             my_record.date);
            
            let selectedDate = await page.locator(BackEntryPage.Date).inputValue();
            console.log(`Seleted Quotation Date -> ${selectedDate}`);
            result = (selectedDate.includes( (my_record.date).replaceAll('-',' '))) ? true : false;
            expect.soft(result).toBeTruthy();

        //Dates in Advanced Settings..
        await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
        const AdvHeaders = await captureElements(page, BackEntryPage.AdvHeaders);
        for(const element of AdvHeaders){
            let emtName = (await element.textContent()).toLowerCase().trim();
            if(emtName =='dispatch details' || emtName =='order details') {
                await element.click();
                emtName = emtName.replaceAll(' ','');
                let calInput = BackEntryPage.advQuote[emtName].calender[1];
                await BasePage1.clickElement(await page.locator(calInput),`${emtName} Date`);
                await myCalender(page,
                                     BackEntryPage.advQuote[emtName].calender[2], //monthLoc
                                     BackEntryPage.advQuote[emtName].calender[3], //prevLoc
                                     BackEntryPage.advQuote[emtName].calender[4], //NxtLoc
                                     BackEntryPage.advQuote[emtName].calender[5], //datesLoc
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

   test(`TC_14 Verify Quotation date bydefault selects to today(ISD): ${selectedRecord.ledgername}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_001");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("Quotation");
            await page.keyboard.down("Tab"); //
            await page.keyboard.up("Tab"); //
            const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
            const today = new Date();
            let currentMonth = months[today.getMonth()];
            let selectedDate = await page.locator(BackEntryPage.Date).inputValue();
            console.log(`Current Quotation Date -> ${selectedDate}`);
            result = (selectedDate.includes(`${today.getDate()} ${currentMonth} ${today.getFullYear()}`)) ? true : false; // inside includes space required between 'date' 'month' 'year'
            expect(result).toBeTruthy();
            
      }catch (error) {
            console.error(`Error happened Verify Quotation date bydefault selects to today(ISD):`,error);
            expect(false).toBeTruthy();   
      }
   });

  test(`TC_15 Verify Create Voucher Btn Enabled when filled ANY_ONE(pincodes-6 digits) alone under Advanced Settings Else Disables: ${selectedRecord.ledgername}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_001");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("Quotation");
            await page.keyboard.down("Tab"); //
            await page.keyboard.up("Tab"); //
            await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
            const AdvHeaders = await captureElements(page, BackEntryPage.AdvHeaders);
            for(const element of AdvHeaders){
                let emtName = (await element.textContent()).toLowerCase().trim();
                if(emtName =="buyer’s details" || emtName =='consignee details'){   // curcial '’'
                        await element.click();
                        if(emtName.includes("’")) emtName = emtName.replaceAll("’",'');  // removes "’" 
                        emtName = emtName.replaceAll(" ",""); // to get like_this ex.buyersdetails
                        let pinCodeInput = BackEntryPage.advQuote[emtName].inputfields.postalcode[0];
                        let pinCodeName = BackEntryPage.advQuote[emtName].inputfields.postalcode[1];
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
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              // when party alone filled not enabled
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              result =  (await page.locator(BackEntryPage.CreateVoucher).isEnabled()) ? true : false;
                         console.log(`Create Voucher Btn ${(!result)?'DISABLING AS EXPECTED' : 'UNEXPECTEDLY ENABLING'}`); //
                         expect(result).toBeFalsy();
              
              // when both get filled only enables
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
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
   
    test(`TC_17 Verification of [ITEMS SECTION] INPUTS Enables When (Party Name && Ledger Type) is filled Else (Party Name || Ledger Type) filled Disables except item amount field`, async () => {
      let result; 
         try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");

            //BOTH NOT FILLED - DISABLED
              console.log("Going to check ITEM section Enabled/Disabled...");
              const ITEM_SECTION = { items :BackEntryPage.Items,
                                     quantity: BackEntryPage.Quantity,
                                     rate: BackEntryPage.Rate,
                                     discount: BackEntryPage.Discount,
                                     godown: BackEntryPage.SelectGodown,
                                     description: BackEntryPage.Description,
                                     amount: BackEntryPage.Amount,
                                     taxin: BackEntryPage.TaxIncl,
                                  };
              for(const key in ITEM_SECTION){
                result = await page.locator(ITEM_SECTION[key]).isEnabled();
                console.log(`${key} status: ${result ? 'ENABLED' : 'DISABLED'}`);
                if(key == "amount") expect.soft(result).toBeTruthy();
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
            try{
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
              await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
              await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);
              await sendInput(page,BackEntryPage.Description, my_record.description, "Description"); 
              await page.waitForTimeout(1500);
              await hitcheckBox(page,BackEntryPage.TaxIncl,"Tax Incl.");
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
  
 test(`TC_18 Verify After Adding n.of items then unfill (party name || Ledger type) leads to remove all items: ${selectedRecord.ledgername}`, async () => {  
     let result; 
     test.info().setTimeout(180_000); //specific delay for this test_case
    try {
            await recordGenerator("QUO_001");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("Quotation");
            const inputBoxes = [BackEntryPage.Party,BackEntryPage.Ledger];
        for(const inBox of inputBoxes){
            await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
            await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false);
            const tableRows = await captureElementObjects(page,BackEntryPage.ItemTableRows);
            await multiItemBuilder(page,tableRows,5,true,false,                 //page,tableRows,count,isSelectdpdown,isDebitNote, ...dataList
                                                         my_record.items,
                                                         my_record.qty,
                                                         my_record.rate,
                                                         my_record.disc,
                                                         my_record.godown,
                                                         my_record.description); //page,tableRows,count,isSelectdpdown,...dataList
            // Removing Selected Party ~
            let inBoxname = inBox.substring(inBox.indexOf("Select"));
            await BasePage1.clickElement(await page.locator(`${inBox}//following-sibling::button`),inBoxname);
            await page.keyboard.down("Tab"); //
            await page.keyboard.up("Tab"); //
            console.log("Going to check ITEM section Enabled/Disabled...");
            const ITEM_SECTION = { items :BackEntryPage.Items,
                                   quantity: BackEntryPage.Quantity,
                                   rate: BackEntryPage.Rate,
                                   discount: BackEntryPage.Discount,
                                   godown: BackEntryPage.SelectGodown,
                                   description: BackEntryPage.Description,
                                   amount: BackEntryPage.Amount,
                                   taxin: BackEntryPage.TaxIncl,
                                 };
            for(const key in ITEM_SECTION){
                result = await page.locator(ITEM_SECTION[key]).isEnabled();
                console.log(`${key} status: ${result ? 'ENABLED' : 'DISABLED'}`);
                if(key == "amount") expect.soft(result).toBeTruthy();
                else expect.soft(result).toBeFalsy();
            }              
        }   
      }catch (error) {
            console.error(`Error happened in Verify After Adding n.of items then unfill (party name || Ledger type) leads to remove all items:`,error);
            expect(false).toBeTruthy();   
      }
   });
  //failing
  test(`TC_19 Verify when cx voc# -> saved with 0 -> voc# auto-changes to 1: ${selectedRecord.ledgername}`, async () => {
      let result;  
      try {
            await recordGenerator("QUO_001");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("Quotation");
            await page.keyboard.down("Tab"); //
            await page.keyboard.up("Tab"); //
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

  test(`TC_20 Verify that when item not selected qty,rate,disc%, desc,taxincl are selected (precond. party && ledger): ${selectedRecord.ledgername}`, async () => { 
      try {
            await recordGenerator("QUO_001");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("Quotation");
            await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
            await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false);
           try{
              await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
              await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
              await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);
              await sendInput(page,BackEntryPage.Description, my_record.description, "Description");  
              await hitcheckBox(page,BackEntryPage.TaxIncl,"Tax Incl.");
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

 test(`TC_21 Verify that atleast 1 items section is enabled > when attempt to delete: ${selectedRecord.ledgername}`, async () => { 
       let result;
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false);
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await hitcheckBox(page,BackEntryPage.TaxIncl,"Tax Incl.");
              await BasePage1.clickElement(page.locator(BackEntryPage.ItemTableRows+" .fa-trash"),"Trash Button"); // space required in loc concat 
              result = await BasePage1.isElementVisible(page.locator(BackEntryPage.ItemTableRows),"Item Section");
              expect(result).toBeTruthy(); 
        }catch(error) {
                console.error(`Error happened Verify atleast 1 items section is enabled > when attempt to delete..:`,error);
                expect(false).toBeTruthy();   
        }
   });
 //failing
 test(`TC_22 Verify that items >> amount field always disabled but visible > cannot provide inputvalue but see value: ${selectedRecord.ledgername}`, async () => { 
       let result;
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false);
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");//
              await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");//
              result = await BasePage1.clickElement(page.locator(BackEntryPage.Amount),"Amount");
              expect.soft(result).toBeFalsy(); // make sure not be enable
              result = await BasePage1.isElementVisible(page.locator(BackEntryPage.Amount),"Amount");
              expect.soft(result).toBeTruthy(); // make sure not be enabled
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
            expect(amtValue).not.toBe(my_record.amount); // checking amtvalue not to be 101(my_record.amount)
             
        }catch(error) {
                console.error(`Error happened Verify that items >> amount field always disabled but visible..:`,error);
                expect(false).toBeTruthy();   
        }
   });

  test(`TC_23 Verify that narration input is independent: ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await BasePage1.clickElement(await page.locator(BackEntryPage.NarrationArrow),"Narration arrow");
              await sendInput(page,BackEntryPage.Narration,my_record.narration_notes,"Narration");
              expect(true).toBeTruthy(); 
        }catch(error) {
                console.error(`Error happened Verify that narration input is independent..:`,error);
                expect(false).toBeTruthy();   
        }
   });

   test(`TC_24 Verify that when delete the filled item input -> (tax input section && Add other ledgers) diappears: ${selectedRecord.ledgername}`, async () => { 
     let result;
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.Items,BackEntryPage.ItemsList,my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
              await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
              await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);
              await sendInput(page,BackEntryPage.Description,my_record.description,"Description");
              await hitcheckBox(page,BackEntryPage.TaxIncl,"Tax Incl.");
              
              // opening tax inputs && other ledger inputs, despite the auto - added tax inputs
              await BasePage1.clickElement(await page.locator(BackEntryPage.AddTaxes),"+ Add Taxes"); // one time
              await BasePage1.clickElement(await page.locator(BackEntryPage.AddOtherLedgers),"+ Add Other Ledgers"); // one time

              // remove the filled item ~
              await BasePage1.clickElement(await page.locator(BackEntryPage.ItemTableRows + BackEntryPage.trashButton),"ITEM SECTION TRASH BUTTON");
              // checking whether add tax section inputs are removed ~
              result = await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection + "//input"), "+ AddTaxSection");
              expect.soft(result).toBeFalsy();
              // checking whether add other ledger section inputs are removed ~
              result = await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddOtherLedgersSection + "//input"), "+ AddOtherLedgersSection");
              expect.soft(result).toBeFalsy();
        }catch(error) {
                console.error(`Error happened Verify that when delete the filled item input -> tax input diappears..:`,error);
                expect(false).toBeTruthy();   
        }
   });
   //failing
   test(`TC_25 Verify that after adding n.of +add taxes && +add other ledgers -> when fill or unfill rate, ONLY tax input section disappears: ${selectedRecord.ledgername}`, async () => { 
     let result;
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              // adding +Add Taxes 
              for(let i=0; i<3; i++){
                  await BasePage1.clickElement(await page.locator(BackEntryPage.AddTaxes),"+ Add Taxes");
                  await BasePage1.clickElement(await page.locator(BackEntryPage.AddOtherLedgers),"+ Add Other Ledgers");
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
              result = await BasePage1.isElementVisible(await page.locator(`(${BackEntryPage.AddOtherLedgersSection}//input)[1]`), "+ AddTaxSection Taxes input"); //
              expect.soft(result).toBeTruthy();
              result = await BasePage1.isElementVisible(await page.locator(`(${BackEntryPage.AddOtherLedgersSection}//input)[2]`), "+ AddTaxSection Amount input"); //
              expect.soft(result).toBeTruthy();

        }catch(error) {
                console.error(`Error happened Verify that when delete the filled item input -> ONLY tax input diappears..:`,error);
                expect(false).toBeTruthy();   
        }
   });

   test(`TC_26 Verify that advanced settings section is fully independent: ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              //Advanced Settings..
              await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
              const AdvHeaders = await captureElements(page, BackEntryPage.AdvHeaders);
              // Advanced Settings Performer >>   
              await advancedSettings_Setter(page,BasePage1,advancedSettings,AdvHeaders); 
        }catch(error) {
              console.error(`Error happened advanced settings section is fully independent..:`,error);
              expect(false).toBeTruthy();   
        }
   });

   test(`TC_27 Verify that (+add taxes) button is independent: ${selectedRecord.ledgername}`, async () => { 
      let result;
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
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
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              // checking whether able to click
              result = await BasePage1.clickElement(await page.locator(BackEntryPage.AddOtherLedgers),"+ Add Other Ledgers"); // one time
              expect(result).toBeTruthy();  
        }catch(error) {
              console.error(`Error happened (+add taxes) button is independent..:`,error);
              expect(false).toBeTruthy();   
        }
   });
  //failing
   test(`TC_29 Verify that when tax.incl is checked then rate value should appear with .00 decimal places for newly provided value not for fetched item value: ${selectedRecord.ledgername}`, async () => { 
       let result; 
      try {
             await recordGenerator("QUO_001");
             MY_VOUCHER = my_record.party_name;
             await BasePage1.createVoucherFunc("Quotation");
             await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
             await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
             await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
             await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
             await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
             await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
             await inputDropDownSelector(page,BackEntryPage.Select,"","Cold STORage uNIT 2",true); //my_record.godown
             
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

});


test.describe('QUOTATION WARNS FUNCTIONALITY',()=>{
    let MY_VOUCHER;
    const expectedWarns_2 = ["PLease make sure that grand total cant be 0", "Please Fill Either Item Or Other Ledgers"];
    const expectedWarns_3 = "Voucher No. is required";  
    const expectedWarns_4 = ["Please enter item quantity","Please select godown","PLease make sure that grand total cant be 0"];
    const expectedWarns_5 = ["Please enter item quantity","Please enter item rate","PLease make sure that grand total cant be 0"];
    const expectedWarns_6 = "Tax is required";
    const expectedWarns_7 = ["Please enter item quantity","PLease make sure that grand total cant be 0"];
    const expectedWarns_8 = ["Please enter item rate","PLease make sure that grand total cant be 0"];
    const expectedWarns_9 = "Tax amount is required";
    const expectedWarns_10 = ["Please select Search Other Ledger","Please enter ledger amount"];
    const expectedWarns_11 = "Please select Search Other Ledger";
    const expectedWarns_12 = ["Buyer's name is Mandatory","Consignee name is Mandatory"];
    const expectedWarns_14 = ["Valid GST number is required","valid postal code is required"];
    const expectedWarns_15 = "Please Select Shipping Date.";
    const expectedWarns_16 = "Enter a valid vehicle number (e.g., MH-12-AB-1234)";
    const expectedWarns_17 = "please select order date";

    test(`TC_30 Verification of Warning_messages ${expectedWarns_2}: for ${selectedRecord.ledgername}`, async () => {
        try {
            await recordGenerator("QUO_001");
            MY_VOUCHER = my_record.party_name;
            await BasePage1.createVoucherFunc("Quotation");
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
    
    //failing
    test(`TC_31 Verify that when custom radio throws warning > when voc# not filled even though (prefix || suffix) is filled or not: ${selectedRecord.ledgername}`, async () => { 
        let result;
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await BasePage1.clickElement(page.locator(BackEntryPage.PencilIcon),"Pencil_Icon");
              result = await BasePage1.clickElement(page.locator(BackEntryPage.CustomRadio),"Custom Radio");
              
              await sendInput(page, BackEntryPage.Prefix,"Super","Prefix");
              await sendInput(page, BackEntryPage.VoucherNo_1,"","Voucher No"); // fillin empty
              await sendInput(page, BackEntryPage.Suffix,"Voc#","Suffix");
              await BasePage1.clickElement(page.locator(BackEntryPage.SaveButton),"Save");
              let vocWarn = await captureElementObjects(page, BackEntryPage.inputWarns);
              if(await BasePage1.isElementVisible(vocWarn, "Voucher# Warn")){
                 vocWarn = (await vocWarn.textContent()).trim();
                 console.log(`Displayed Warn message: ${vocWarn}`);
                 expect(vocWarn).toContain(expectedWarns_3);
              }else{
                 console.log(`Warn Messages or not visible...`);
                 expect(false).toBeTruthy();
              }
        }catch(error) {
              console.error(`Error happened Verify when custom radio throws warning > when voc# not filled even though..:`,error);
              expect(false).toBeTruthy();   
        }
     });
   //failing
   test(`TC_32 Verify that error throws > when create voucher with partyname && ledger type && items selected: ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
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
              }else {console.log(`Warn Messages Displayed: ${warnPops}`); expect(false).toBeTruthy(); }
              expect(warnMessages).toEqual(expectedWarns_4);
        }catch(error) {
              console.error(`Error happened Verify error throws > when create voucher with partyname && ledger type && items selected..:`,error);
              expect(false).toBeTruthy();   
        }
     });
    ///failing
    test(`TC_33 Verify that error throws > create voucher with partyname && ledger type && items selected && qty <1 && rate <1: ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity, "", "Qty");
              await sendInput(page, BackEntryPage.Rate, "","Rate");
              await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);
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
              }else {console.log(`Warn Messages Displayed: ${warnPops}`); expect(false).toBeTruthy(); }
              expect(warnMessages).toEqual(expectedWarns_5);
        }catch(error) {
              console.error(`Error happened error throws > create voucher with partyname && ledger type && items selected && qty <1 && rate <1..:`,error);
              expect(false).toBeTruthy();   
        }
     });

    test(`TC_34 Verify that tax error throws > create voucher with partyname && ledger type && items selected && qty > 0 && rate > 0: ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity,my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);
              await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
              await page.waitForTimeout(2000);

              let taxWarn = await captureElements(page, BackEntryPage.inputWarns);
              if(await BasePage1.isElementVisible(taxWarn[0], "Tax Warn")){
                 for(let txw of taxWarn){
                      txw = (await txw.textContent()).trim();
                      console.log(`Displayed Warn message: ${txw}`);
                      expect.soft(txw).toEqual(expectedWarns_6);
                  }   
              }else{
                 console.log(`Warn Messages or not visible...`);
                 expect(false).toBeTruthy();
              }
        }catch(error) {
              console.error(`Error happened Verify when custom radio throws warning > when voc# not filled even though..:`,error);
              expect(false).toBeTruthy();   
        }
     });
    // failing
    test(`TC_35 Verify that error throws > create voucher with partyname && ledger type && items selected && qty > 0 || rate > 0: ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);

              //when qty = 0, rate > 1
              await sendInput(page, BackEntryPage.Quantity,"0", "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);
              await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
              await page.waitForTimeout(2000);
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
              expect(warnMessages).toEqual(expectedWarns_7);
        }catch(error) {
              console.error(`Error happened error throws > create voucher with partyname && ledger type && items selected && qty > 0 || rate > 0..:`,error);
              expect(false).toBeTruthy();   
        }
     });
    //failing
    test(`TC_36 Verify that able to create voucher after delete all tax inputs when tax error throws > create voucher with partyname && ledger type && items selected && qty >0 && rate >0 && godown selected: ${selectedRecord.ledgername}`, async () => { 
        try {
              //when qty = 0, rate > 1  &&  when qty = 1, rate > 0
              let i=0;
              while(i<2){
                await recordGenerator("QUO_001");
                MY_VOUCHER = my_record.party_name;
                await BasePage1.createVoucherFunc("Quotation");
                await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
                await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
                await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);

                let VALUE_1; let VALUE_2; let exwARNINGS;
                if(i==0) { VALUE_1 = "0"; VALUE_2 = my_record.rate; exwARNINGS = expectedWarns_7; }else{ VALUE_1 = my_record.qty; VALUE_2 = "0"; exwARNINGS = expectedWarns_8; }
                    await sendInput(page, BackEntryPage.Quantity,VALUE_1, "Qty");
                    await sendInput(page, BackEntryPage.Rate,VALUE_2,"Rate");
                    await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);
                    await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
                    await page.waitForTimeout(2000);
                     // removes all enabled tx inputs - important use_case
                        if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                            const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                            while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                                await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a section the following section becomes first
                            } 
                        }
                     //*****/
                        //Validating Warns
                        let recev_warns= [];
                            if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.Warns), "WARNINGS mESSAGES!")){
                                 let Warnings_MESSAGES = await captureElements(page, BackEntryPage.WarnMessages);
                                    for(let w_mSGS of Warnings_MESSAGES){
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

     test(`TC_37 Verify that error throws > when tax input enabled tax category and tax amount not filled : ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity,my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);

              let taxSECTION = await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section");
              if(taxSECTION){
                    const tx_amtInputs = await captureElements(page,BackEntryPage.TaxAmounts);
                    console.log(tx_amtInputs.length);
                        for(let txm of tx_amtInputs){
                            if(await BasePage1.isElementVisible(txm, "TAX AMOUNT")) await sendInputByElement(txm,"","TAX AMOUNT"); // FILLING EMPTY STRING 
                        }
                  await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
                  await page.waitForTimeout(1000);
                  let warnMessages = [];
                  let warnPops = await captureElements(page, BackEntryPage.inputWarns);
                    for(let warn of warnPops){
                        warn = (await warn.textContent()).trim();
                        console.log(`NAME OF THE WARN MESSAGE: ${warn}`);
                        warnMessages.push(warn);
                     }
                  expect(warnMessages.includes(expectedWarns_6) && warnMessages.includes(expectedWarns_9)).toBeTruthy();
              }else { console.log(`TAX SECTION IS NOT ENABLED REASON ${taxSECTION}`); expect(false).toBeTruthy();}
        }catch(error) {
              console.error(`Error happened when Verify error throws > when tax input enabled tax category and tax amount not filled ..:`,error);
              expect(false).toBeTruthy();   
        }
     });

     test(`TC_38 Verify that error throws > when +add other ledgers is opened : ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity,my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);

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
              console.error(`Error happened when Verify error throws > when +add other ledgers is opened..:`,error);
              expect(false).toBeTruthy();   
        }
     });

     test(`TC_39 Verify that error throws > when invalid option is selected from other ledgers dp_List is filled : ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity,my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);

              // closing the opened tax_input sections if any ~
              if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
                  const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                     while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                          await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a section the following section becomes first
                     } 
              }
              await BasePage1.clickElement(await page.locator(BackEntryPage.AddOtherLedgers),"+ ADD OTHER LEDGERS");
              await sendInput(page, BackEntryPage.OtherLedgers,"sUPERmOOn","OTHER LEDGERS");
              await sendInput(page, BackEntryPage.AddOtherLedgersSection + BackEntryPage.TaxAmounts,"1001","OTHER LEDGERS AMOUNT");
              await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
              await page.waitForTimeout(1000);

              let oTHERLEDGERWARNS = await BasePage1.isElementVisible(await page.locator(BackEntryPage.Warns),"Ledger Warns"); //await captureElements(page, BackEntryPage.Warns);
              let warnMessages = [];
              if(oTHERLEDGERWARNS){
                  let lgWarn = await captureElements(page, BackEntryPage.WarnMessages);
                    for(let lgw of lgWarn){
                      lgw = (await lgw.textContent()).trim();
                      console.log(`Displayed Warn message: ${lgw}`);
                      warnMessages.push(lgw);
                    }   
                 expect(warnMessages.includes(expectedWarns_11)).toBeTruthy();
              }else{
                  console.log(`Warn Messages or not visible...`);
                  expect(false).toBeTruthy();
              }
        }catch(error) {
              console.error(`Error happened when Verify error throws > when invalid option is selected from other ledgercategory is filled..:`,error);
              expect(false).toBeTruthy();   
        }
     });

    test(`TC_40 Verify that error thows > when buyersname and consignee name is empty: ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.Items,BackEntryPage.ItemsList,my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);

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
                 if(hName == "buyer’s details"){
                     await BasePage1.clickElement(header,hName);
                     console.log(`Switched to ${hName}`);
                     const locs = advancedSettings.buyersdetails.dropdowns.buyersname;
                     await sendInput(page, locs[0], "","Buyers Name");
                 }
                  if(hName == "consignee details"){
                     await BasePage1.clickElement(header,hName);
                     console.log(`Switched to ${hName}`);
                     const locs = advancedSettings.consigneedetails.dropdowns.consigneename;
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

   test(`TC_41 Verify that when error throws > when invald postalcode || invalid gst# along with create voucher is disabled: ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.Items,BackEntryPage.ItemsList,my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);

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
                    let locs = advancedSettings[hName].inputfields.postalcode;
                    await sendInput(page, locs[0], "600","Postal Code");
                    // gst
                    locs = advancedSettings[hName].inputfields.gstinuin;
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
                   locs = advancedSettings[hName].inputfields.postalcode;
                   await sendInput(page, locs[0], "","Postal Code");
                   // gst
                   locs = advancedSettings[hName].inputfields.gstinuin;
                   await sendInput(page, locs[0], "","GSTIN/UIN");
               }
        }catch(error) {
              console.error(`Error happened Verify when error throws > when invald postalcode || invalid gst# along with create voucher is disabled..:`,error);
              expect(false).toBeTruthy();   
        }
     });

  //failing 
  test(`TC_42 Verify that shipping date error throws > dispatch note || documentNo || bill number || dispatch through || vehicle# || destination is filled: ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity,my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);
              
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
                      const input_sections = Object.keys(advancedSettings.dispatchdetails.inputfields);
                      for(let input of input_sections){  // loop for header inputs
                            input = advancedSettings.dispatchdetails.inputfields[input];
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
                                while(await wARNBANNERS?.length > i && await iNPUTWARNS?.length > i){  // Both should display
                                    wARNBANNERS[i] = (await wARNBANNERS[i].textContent()).trim();
                                    console.log(`Displayed Warn Bannner: ${wARNBANNERS[i]}`);
                                    warnMessages.push(wARNBANNERS[i]);

                                    iNPUTWARNS[i] = (await iNPUTWARNS[i].textContent()).trim();
                                    console.log(`Displayed Warn Input: ${iNPUTWARNS[i]}`);
                                    warnMessages.push(iNPUTWARNS[i]);
                                    //Assertion ~
                                    expect.soft(warnMessages.includes(expectedWarns_15)).toBeTruthy();   // expected string should match exact as case/puntuation sensitove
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
    //failing
    test(`TC_43 Verify that error throws > when invalid vehicle# provided: ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              
              //Advanced Settings..
              await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
              const AdvHeaders = await captureElements(page, BackEntryPage.AdvHeaders); 
              for(let header of AdvHeaders){
                  let hName = (await header.textContent()).toLowerCase().trim();
                  if(hName == "dispatch details"){
                      await BasePage1.clickElement(header,hName); 
                      let vecInput  = advancedSettings.dispatchdetails.inputfields.vehiclenumber;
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
                         expect(warnMessages.includes(expectedWarns_16)).toBeTruthy();
                     }else {console.log(`Warn Messages Displayed: ${warnPops}`); expect(false).toBeTruthy(); }
                     break;   
                  }
              }
              
        }catch(error) {
              console.error(`Error happened Verify error throws > when invalid vehicle# provided..:`,error);
              expect(false).toBeTruthy();   
        }
     });

   test(`TC_44 Verify that order date error throws > when only order# is filled,not for other fields under order details: ${selectedRecord.ledgername}`, async () => { 
        try {
              await recordGenerator("QUO_001");
              MY_VOUCHER = my_record.party_name;
              await BasePage1.createVoucherFunc("Quotation");
              await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
              await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
              await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
              await sendInput(page, BackEntryPage.Quantity,my_record.qty, "Qty");
              await sendInput(page, BackEntryPage.Rate,my_record.rate,"Rate");
              await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);
              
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
                      let orderInput  = advancedSettings.orderdetails.inputfields.ordernumber;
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
                         expect(warnMessages.includes(expectedWarns_17)).toBeTruthy();

                     }else {console.log(`Warn Messages Displayed: ${warnPops}`); expect(false).toBeTruthy(); }
                     break;   // only validating order details section 
                  }
              }
              
        }catch(error) {
              console.error(`Error happened Verify order date error throws > when only order# is filled,not for other fields under order details..:`,error);
              expect(false).toBeTruthy();   
        }
     });
});

test.describe('WAYS TO CREATE QUOTATION', ()=>{
 let MY_VOUCHER;
 recordGenerator("QUO_001");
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

test(`TC_45 Verify that able to create quotation by filling [party, ledger, item, qty, rate, goddown,taxes]: ${selectedRecord.ledgername}`,async()=>{
      try{
        await recordGenerator("QUO_001");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("Quotation");
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
        await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
        await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
        await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
        await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);
        
        const txInputs = await captureElements(page,BackEntryPage.Taxes);
        const amountInputs = await captureElements(page,BackEntryPage.TaxAmounts);
       
        if(amountInputs.length !=0){
             for(let txa of amountInputs){
                await sendInputByElement(txa,"500","Amount-TAX");
             } 
         }

        if(txInputs.length !=0){      // Here, iam manipulating simple taxInputs alone.. not {sgst,igst,cgst specific tax inputs}
             for(let tx of txInputs){
                await dropDownSelectorByElement(page,tx,BackEntryPage.allTaxesList,"SGST @ 6%",false);
                await page.waitForTimeout(2000);
             }   
        }
       //Create Button
       await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
     }catch(error){
        console.log(`Error happened in able to create quotation by filling [party, ledger, item, qty, rate, goddown,taxes]... ${error}`);
        expect(false).toBeTruthy();
     }
 });

 test(`TC_46 Verify that able to create quotation by filling [party, ledger, item, qty, rate, goddown] and removing all taxes fields: ${selectedRecord.ledgername}`,async()=>{
     try{
        await recordGenerator("QUO_001");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("Quotation");
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
        await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
        await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
        await sendInput(page, BackEntryPage.Discount, my_record.disc,"Disc %");
        await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);
        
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
        console.log(`Error happened in able to create quotation by filling [party, ledger, item, qty, rate, goddown,taxes]... ${error}`);
        console.log(error);
        expect(false).toBeTruthy();  
     }
   });


  test(`TC_47 Verify that able to create quotation without filling item and godown  > fill [party, ledger, qty, rate],remove taxes field: ${selectedRecord.ledgername}`,async()=>{
     try{
        await recordGenerator("QUO_001");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("Quotation");
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
        await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
        
        // removes all enabled tx inputs
        if(await BasePage1.isElementVisible(await page.locator(BackEntryPage.AddTaxSection),"Tax Section")){
             const tx_trashes = await captureElements(page, BackEntryPage.AddTaxSection+"//td[3]//i");
                 while(await BasePage1.isElementVisible(tx_trashes[0],"Tax Trash")){
                      await BasePage1.clickElement(tx_trashes[0],"Tax Trash"); await page.waitForTimeout(1000); // every time we detete a tx section the following section becomes first
                 } 
           }
       // filling +Add Other Ledgers ~    
       await BasePage1.clickElement(await page.locator(BackEntryPage.AddOtherLedgers),"+ ADD OTHER LEDGERS");
       await inputDropDownSelector(page, BackEntryPage.OtherLedgers, BackEntryPage.OtherLedgersList,"SALES - iNTERSTATE", false); // THIS DATA IS SELECTED COMPANY SPECIFIC (Natasha Distributions Ltd.)
       await sendInput(page, BackEntryPage.AddOtherLedgersSection + BackEntryPage.TaxAmounts,"1001","OTHER LEDGERS AMOUNT");
       await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
       await page.waitForTimeout(1000);

       //Create Button
       await BasePage1.clickElement(await page.locator(BackEntryPage.CreateVoucher),"Create Voucher Button");
     }catch(error){
        console.log(`Error happened in able to create quotation without filling item and godown > fill party, ledger, qty, rate,remove all tax fields... ${error}`);
        expect(false).toBeTruthy();  
     }
   });
  
  test(`TC_48 Verify that able to create quotation by fill [party, ledger, qty, rate,remove or add taxes field] and fill only buyers name and consignee name in advsetting: ${selectedRecord.ledgername}`,async()=>{
     try{
        await recordGenerator("QUO_001");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("Quotation");
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
        await sendInput(page, BackEntryPage.Quantity, my_record.qty, "Qty");
        await sendInput(page, BackEntryPage.Rate, my_record.rate,"Rate");
        await inputDropDownSelector(page,BackEntryPage.Select,"",my_record.godown,true);
        
        //Advanced Settings..
        await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
        await advSetter(page,BackEntryPage.AdvHeaders,BackEntryPage.advQuote,  buyer,consignee,dispatch,order,ewaybill); //page,advHeaderLoc,advObject, ...dataList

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
        console.log(`Error happened in able to create quotation by fill [party, ledger, qty, rate,remove or add taxes field] and fill only buyers name and consignee name in advsetting...${error}`);
        expect(false).toBeTruthy();  
     }
   });
});
  
test.describe('QUOTATION DATA VALIDATION',()=>{ 
   let MY_VOUCHER;  
   test(`TC_49 Verify that show list of available party names in the dropdown: ${selectedRecord.ledgername}`,async()=>{
     try{
        await recordGenerator("QUO_001");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("Quotation");
        await dropDownReader(page,BackEntryPage.Party,BackEntryPage.PartyList,false); //page,inputLoc,dpListLoc,selectOption
     }catch(error){
        console.log(`Error happened Verify that show list of available party names in the dropdown...${error}`);
        expect(false).toBeTruthy();  
     }
   });

   test(`TC_50 Verify that show list of available ledger names in the dropdown: ${selectedRecord.ledgername}`,async()=>{
     try{
        await recordGenerator("QUO_001");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("Quotation");
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false); 
        await dropDownReader(page,BackEntryPage.Ledger,BackEntryPage.LedgerList,false); //page,inputLoc,dpListLoc,selectOption
     }catch(error){
        console.log(`Error happened Verify that show list of available ledger names in the dropdown...${error}`);
        expect(false).toBeTruthy();  
     }
   });

   test(`TC_51 Verify that show list of avaiable items in the dropdown: ${selectedRecord.ledgername}`,async()=>{
     try{
        await recordGenerator("QUO_001");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("Quotation");
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await dropDownReader(page,BackEntryPage.Items,BackEntryPage.ItemsList,false); //page,inputLoc,dpListLoc,selectOption
     }catch(error){
        console.log(`Error happened Verify that show list of avaiable items in the dropdown...${error}`);
        expect(false).toBeTruthy();  
     }
   });

   test(`TC_52 Verify that show list of godown in the dropdown: ${selectedRecord.ledgername}`,async()=>{
     try{
        await recordGenerator("QUO_001");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("Quotation");
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        await inputDropDownSelector(page,BackEntryPage.Items, BackEntryPage.ItemsList, my_record.items,false);
        await dropDownReader(page,BackEntryPage.Select,"",true); //page,inputLoc,dpListLoc,selectOption
     }catch(error){
        console.log(`Error happened Verify that show list of godown in the dropdown...${error}`);
        expect(false).toBeTruthy();  
     }
   });

test(`TC_53 Verify that for selected partyname the selected party, check the list of auto-filled inputs in every section of advanced settings: ${selectedRecord.ledgername}`,async()=>{
     try{
        await recordGenerator("QUO_001");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("Quotation");
        await inputDropDownSelector(page, BackEntryPage.Party, BackEntryPage.PartyList, my_record.party_name, false);
        await inputDropDownSelector(page, BackEntryPage.Ledger, BackEntryPage.LedgerList, my_record.ledger_type, false); 
        //Advanced Settings..
        await BasePage1.clickElement(await page.locator(BackEntryPage.AdvSetting),"Advanced Settings arrow");
        const AdvHeaders = await captureElements(page, BackEntryPage.AdvHeaders);
         for(let header of AdvHeaders){
             let hName = (await header.textContent()).toLowerCase().trim();
             await BasePage1.clickElement(header,hName);
             console.log(`Switched to ${hName} Section..`);
             const sections = Object.keys(BackEntryPage.advQuote);
             for(let each of sections){
                let hasDropdown = false; let pLACEHOLDER; let iNPUTVALUE;
                let fields = Object.keys(BackEntryPage.advQuote[each]);
                if(fields.includes("dropdowns")) hasDropdown = true;
                if(hasDropdown){  
                    fields = Object.keys(BackEntryPage.advQuote[each].dropdowns);   // DROPDOWNS
                    for(let field of fields){
                            field = BackEntryPage.advQuote[each].dropdowns[field];
                            field = await page.locator(field[0]);
                            pLACEHOLDER = await field.getAttribute("placeholder").catch(() => `NO P L A C E H O L D E R..`);
                            iNPUTVALUE = await field.inputValue();
                            console.log(`Auto filled value of ${pLACEHOLDER} = ${iNPUTVALUE}`);
                     }
                   fields = Object.keys(BackEntryPage.advQuote[each].inputfields);  // INPUTFIELDS
                   for(let field of fields){
                            field = BackEntryPage.advQuote[each].inputfields[field];
                            field = await page.locator(field[0]);
                            pLACEHOLDER = await field.getAttribute("placeholder").catch(() => `NO P L A C E H O L D E R..`);
                            iNPUTVALUE = await field.inputValue();
                            console.log(`Auto filled value of ${pLACEHOLDER} = ${iNPUTVALUE}`);
                   }  
               }else{
                    fields = BackEntryPage.advQuote[each].calender;   // CALENDERS
                            fields = await page.locator(fields[1]);
                            pLACEHOLDER = await fields.getAttribute("placeholder").catch(() => `NO P L A C E H O L D E R..`);
                            iNPUTVALUE = await fields.inputValue();
                            console.log(`Auto filled value of ${pLACEHOLDER} = ${iNPUTVALUE}`);

                   fields = Object.keys(BackEntryPage.advQuote[each].inputfields);  // INPUTFIELDS
                   for(let field of fields){
                            field = BackEntryPage.advQuote[each].inputfields[field];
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
   
test(`TC_54 Verify that qty=0, rate=0 then amount=0, subtotal=0  (q*r): ${selectedRecord.ledgername}`,async()=>{
     try{
        await recordGenerator("QUO_001");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("Quotation");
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

 test(`TC_55 Verify that qty>0, rate=0 then amount=0, subtotal=0  (q*r): ${selectedRecord.ledgername}`,async()=>{
     try{
        await recordGenerator("QUO_001");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("Quotation");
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

 test(`TC_56 Verify that qty=0, rate > 0 then amount=0, subtotal=0  (q*r): ${selectedRecord.ledgername}`,async()=>{
     try{
        await recordGenerator("QUO_001");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("Quotation");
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

 test(`TC_57 Verify that qty > 0, rate > 0 then amount=0, subtotal=0  (q*r): ${selectedRecord.ledgername}`,async()=>{
     try{
        await recordGenerator("QUO_001");
        MY_VOUCHER = my_record.party_name;
        await BasePage1.createVoucherFunc("Quotation");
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
        console.log(`Error happened Verify that qty > 0, rate > 0 then amount=0, subtotal=0  (q*r)...${error}`);
        expect(false).toBeTruthy();  
     }
   });

});