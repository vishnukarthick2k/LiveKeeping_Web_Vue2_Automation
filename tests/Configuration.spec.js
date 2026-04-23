//Configuration Test 

import { test, expect } from '@playwright/test';
import { ConfigurationPage } from '../pages/ConfigurationPage.js'; // Ensure the file extension is correct
import { BasePage } from '../pages/BasePage';
import { loginUser, Dashboard, verifyCompanySelection1, ConfigurationNew } from '../utils/baseTest';

import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';







// Read and parse CSV data
const records = parse(
  fs.readFileSync(path.join(__dirname, "../test-data/qa/additem.csv"), 'utf-8'),
  {
    columns: true,
    skip_empty_lines: true,
    trim: true,
  }
);


// Define variables
let context;
let page;
let Configuration4Page;
let BasePage1;

test.use({ //vishnu
  viewport: {width:1920, height: 1080}
});


test.describe(' TC_Invoice', () => {
  const TEST_ID = "TC_04"; //04

  // Get all occurrences of TEST_ID
  const selectedRecords = records.filter(record => record.TestId === TEST_ID);
  console.log(`Found ${selectedRecords.length} occurrences of ${TEST_ID}.`);
  console.log(`Records:`, selectedRecords);

  // Try to get the third occurrence (index 2), fallback to first occurrence (index 0)
  const selectedRecord = selectedRecords[3] || selectedRecords[0];

  test.beforeEach(async ({ browser }) => {
    context = await browser.newContext();
    page = await context.newPage();

    BasePage1 = new BasePage(page);
    Configuration4Page = new ConfigurationPage(page);

    await loginUser(page, selectedRecord);
    await Dashboard(page);
    await verifyCompanySelection1(page, selectedRecord);
    await ConfigurationNew(page, BasePage1);

  });

  //Tested
  test('Invoices TC_01  Verify  the labels for the invoice labels is visible ', async () => {

    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);

  });


  //Tested
  test('Invoices TC_02  Verify  the labels for the invoice labels - Details is visible  ', async () => {

    await Configuration4Page.clickAnchorByLabel1('Details');
    await page.waitForTimeout(5000);
  });

  //Tested
  test('Invoices TC_03  Verify the (consignee Address text , checkbox ) is visible  &  checkbox able to check unchecked  ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel1('Details');
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox('Consignee Address', 'consignee-detail');
    await page.waitForTimeout(5000);

  });

  //Tested
  test('Invoices TC_04 Verify the ( Godown Name text , checkbox ) is visible  &  checkbox able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel1();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox('Godown Name', 'Godown-Name');
    await page.waitForTimeout(5000);

  });

  //Tested
  test('Invoices TC_05 Verify the ( Narration text , checkbox ) is visible  &  checkbox able to check unchecked  ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel1();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox('Narration', 'Narration');
    await page.waitForTimeout(5000);

  });



  //Tested

  test('Invoices TC_06  Verify the ( Show Stock Expiry text , checkbox ) is visible  &  checkbox able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel1();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox('Show Stock Expiry', 'Show-Stock-Expire');
    await page.waitForTimeout(5000);

  });

  //Tested
  test('Invoices TC_07  Verify the ( Show Stock Discount text , checkbox ) is visible  &  checkbox able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel1();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox('Show Stock Discount', 'discount');
    await page.waitForTimeout(5000);

  });
  //Tested
  test('Invoices TC_08 Verify the ( Item-Description text , checkbox ) is visible  &  checkbox able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel1();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox('Item Description', 'Item-Description');
    await page.waitForTimeout(5000);
    //label[normalize-space()='Item Description']  

    //input[@id='Item-Description']
  });
  //Tested
  test('Invoices TC_09  Verify the ( Batches text , checkbox ) is visible  &  checkbox able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel1();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox('Batches', 'Batches');
    await page.waitForTimeout(5000);
  });
  //Tested
  test('Invoices TC_10  Verify the  ( Invoice Share GST % text , checkbox ) is visible &  checkbox able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel1();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox('Invoice Share GST %', 'GST');
    await page.waitForTimeout(5000);

  });




  //Day 3 - 
  test('Invoices TC_11  Verify the  ( Ledger Description text , checkbox ) is visible &  checkbox able to check unchecked', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel1();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox('Ledger Description', 'Description');
    await page.waitForTimeout(5000);
    //label[normalize-space()='Ledger Description']  //input[@id='Description']
  });
  test('Invoices TC_12  Verify the  ( e-Way Bill text , checkbox ) is visible &  checkbox able to check unchecked', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel1();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox('e-Way Bill', 'e-Way-Bill');
    await page.waitForTimeout(5000);

  });

  test('Invoices TC_13  Verify the ( Bank , checkbox ) is visible  &  checkbox able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel1();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox1('Bank Account', 'Bank Account', 1, 1);
    await page.waitForTimeout(5000);
  });


  //
  //Tested
  test('Invoices TC_14  Verify the ( Eway Bill / E-Invoice , Toggle ) is visible  &  toggle able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel1();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox2('Eway Bill / E-Invoice', 1);
    await page.waitForTimeout(5000);

  });  

  test('Invoices TC_15  Verify the ( Eway Bill / E-Invoice Format , Radio Button ) is visible  &  radio button  able to check ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel1();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox3('Eway Bill / E-Invoice Format', 'Regular');
    await page.waitForTimeout(5000);

  });

  //TextandCheckboxNew




  test('Invoices TC_16   Verify the ( Optional Voucher , Toggle ) is visible  &  toggle able to check unchecked', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel1();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox2('Optional voucher', 2);
    await page.waitForTimeout(5000);

  });



  test('Invoices TC_17  Verify labels for the voucher number is visible ', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await page.waitForTimeout(5000);

  });


  test('Invoices TC_18  Verify labels for the Prefix  is visible ', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await Configuration4Page.clickAnchorByLabel3('Prefix');
    await page.waitForTimeout(5000);

  });


  test('Invoices TC_19  Verify labels for the Suffix is visible ', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await Configuration4Page.clickAnchorByLabel3('Suffix');
    await page.waitForTimeout(5000);

  });




  test('Invoices TC_20  Verify labels for the Number is visible ', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await Configuration4Page.clickAnchorByLabel3('Number');
    await page.waitForTimeout(5000);

  });

  test('Invoices - Voucher Number - TC_21  Verify the ( Sales , checkbox ) is visible  &  checkbox able to check unchecked , add details for the input fields', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await Configuration4Page.CheckBoxCount();
    await Configuration4Page.TextandCheckboxj('Sales', 'sales', 'sales', '5672','Test','Test2');
    await page.waitForTimeout(5000);

  });
  
  test('Invoices - Voucher Number - TC_22  Verify the ( Sales , checkbox ) is visible  &  checkbox able to check unchecked , Update details for the input fields', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await Configuration4Page.CheckBoxCount();
    await Configuration4Page.TextandCheckboxj('Sales', 'sales', 'sales', '572','Prefix','Suffix');
    await page.waitForTimeout(5000);

  });



  test('Invoices -- Voucher Number -  TC_23 Verify the ( Sales Order, checkbox ) is visible  &  checkbox able to check unchecked ', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await Configuration4Page.CheckBoxCount();
    await Configuration4Page.TextandCheckbox6('Sales Order', 'sales-order', 'sales-order', '5672');
    await page.waitForTimeout(5000);

  });
  test('Invoices - Voucher Number - TC_24  Verify the ( Purchase, checkbox ) is visible  &  checkbox able to check unchecked ', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await Configuration4Page.CheckBoxCount();
    await Configuration4Page.TextandCheckbox6('Purchase', 'purchase', 'purchase', '5672');
    await page.waitForTimeout(5000);

  });
  test('Invoices - Voucher Number -  TC_25   Verify the ( Purchase Order , checkbox ) is visible  &  checkbox able to check unchecked ', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await Configuration4Page.CheckBoxCount();
    await Configuration4Page.TextandCheckbox6('Purchase Order', 'purchase-order', 'purchase-order', '5672');
    await page.waitForTimeout(5000);

  });
  test('Invoices - Voucher Number -  TC_26  Verify the ( Receipt , checkbox ) is visible  &  checkbox able to check unchecked   ', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await Configuration4Page.CheckBoxCount();
    await Configuration4Page.TextandCheckbox6('Receipt', 'receipt', 'receipt', '5672');
    await page.waitForTimeout(5000);

  });


  test('Invoices - Voucher Number - TC_27 Verify the ( Payment , checkbox ) is visible0  &  checkbox able to check unchecked   ', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await Configuration4Page.CheckBoxCount();
    await Configuration4Page.TextandCheckbox6('Payment', 'peyment', 'peyment', '5672');
    await page.waitForTimeout(5000);

  });

  test(' Invoices -- Voucher Number -  TC_28 Verify the ( Credit Note , checkbox ) is visible5  &  checkbox able to check unchecked   ', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await Configuration4Page.CheckBoxCount();
    await Configuration4Page.TextandCheckbox6('Credit Note', 'credit-note', 'credit-note', '5672');
    await page.waitForTimeout(5000);
    //credit-note
  });


  //Newly added

  test(' Invoices - Voucher Number - TC_29 Verify the ( Debit Note , checkbox ) is visible10  &  checkbox able to check unchecked   ', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await Configuration4Page.CheckBoxCount();
    await Configuration4Page.TextandCheckbox6('Debit Note', 'debit-note', 'debit-note', '5672');
    await page.waitForTimeout(5000);
    //debit-note
  });


  test(' Invoices - Voucher Number - TC_30 Verify the ( Journal , checkbox ) is visible10  &  checkbox able to check unchecked   ', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await Configuration4Page.CheckBoxCount();
    await Configuration4Page.TextandCheckbox6('Journal', 'journal', 'journal', '5672');
    await page.waitForTimeout(5000);
    //debit-note
  });

  test(' Invoices  - Voucher Number - TC_31 Verify the ( Contra , checkbox ) is visible10  &  checkbox able to check unchecked   ', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await Configuration4Page.CheckBoxCount();
    await Configuration4Page.TextandCheckbox6('Contra', 'contra', 'contra', '5672');
    await page.waitForTimeout(5000);
    //debit-note
  });

  test(' Invoices TC_32 Verify the ( Quotation , checkbox ) is visible10  &  checkbox able to check unchecked   ', async () => {

    await Configuration4Page.clickAnchorByLabel('Voucher Number');
    await Configuration4Page.CheckBoxCount();
    await Configuration4Page.TextandCheckbox6('Quotation', 'quotation', 'quotation', '5672');
    await page.waitForTimeout(5000);
    //debit-note
  });


  test('Invoices TC_33  Verify labels for the Invoice Template  is visible and print ', async () => {

    await Configuration4Page.clickAnchorByLabel('Invoice Template');
    await page.waitForTimeout(5000);

  });

  test('Invoices TC_34  Verify the ( Default , Radio Button ) is visible  &  radio button  able to check ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel('Invoice Template');
    await page.waitForTimeout(5000);
    await Configuration4Page.TextandCheckboxNew66('Default');
    await page.waitForTimeout(5000);


  });

  test('Invoices TC_35  Verify the ( Three Inch Thermal Printer , Radio Button ) is visible  &  radio button  able to check ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel('Invoice Template');
    await page.waitForTimeout(5000);
    await Configuration4Page.TextandCheckboxNew66('Three Inch Thermal Printer');
    await page.waitForTimeout(5000);

  });

  test('Invoices TC_36  Verify the ( Two Inch Thermal Printer , Radio Button ) is visible  &  radio button  able to check ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Invoice');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel('Invoice Template');
    await page.waitForTimeout(5000);
    await Configuration4Page.TextandCheckboxNew66('Two Inch Thermal Printer');
    await page.waitForTimeout(5000);

  });


  test('Invoices TC_37 Verify labels for the Invoice Declaration  is visible and print ', async () => {

    await Configuration4Page.clickAnchorByLabel('Invoice Declaration');
    await page.waitForTimeout(5000);

  });




  test('Invoice - Declaration -  TC_38 Verify the ( Placeholder , checkbox ) is visible  &  checkbox  - checked or unchecked , placeholders - disbled or enabled  ', async () => {

    await Configuration4Page.clickAnchorByLabel('Invoice Declaration');
    await Configuration4Page.TextandCheckboxd('Testing799 for Demo');
    await page.waitForTimeout(5000);
    //debit-note
  });



  test('Invoices TC_39  Verify labels for the Invoice Header  is visible and print ', async () => {

    await Configuration4Page.clickAnchorByLabel('Invoice Header');
    await page.waitForTimeout(5000);

  });



  test(' Invoices TC_40 Verify the ( Placeholder , checkbox ) is visible  &  checkbox  - checked or unchecked , placeholders - disbled or enabled   ', async () => {
    await Configuration4Page.clickAnchorByLabel('Invoice Header');
    await Configuration4Page.TextandCheckbox670();
    await page.waitForTimeout(5000);
    //debit-note
  });

  test(' Invoices TC_41 Verify the  Sales Header  is visible , placeholder got enabled and editable on checkboxes unchecked  ', async () => {
    await Configuration4Page.clickAnchorByLabel('Invoice Header');
    await Configuration4Page.TextandCheckbox67('Sales Header', 'Sales Header', 'inputValue');
    await page.waitForTimeout(5000);
    //debit-note
  });

  test(' Invoices TC_42  Verify the  Sales  Order Header  is visible , placeholder got enabled and editable on checkboxes unchecked  ', async () => {
    await Configuration4Page.clickAnchorByLabel('Invoice Header');
    await Configuration4Page.TextandCheckbox67('Sales Order Header', 'Sales Order Header', 'inputValue');
    await page.waitForTimeout(5000);
    //debit-note
  });

  test(' Invoices TC_43  Verify the  Purchase  Header  is visible , placeholder got enabled and editable on checkboxes unchecked  ', async () => {
    await Configuration4Page.clickAnchorByLabel('Invoice Header');
    await Configuration4Page.TextandCheckbox67('Purchase Header', 'Purchase Header', 'inputValue');
    await page.waitForTimeout(5000);
    //debit-note
  });

 test(' Invoices TC_44  Verify the  Credit Note Header  is visible , placeholder got enabled and editable on checkboxes unchecked  ', async () => {
    await Configuration4Page.clickAnchorByLabel('Invoice Header');
    await Configuration4Page.TextandCheckbox67('Credit Note Header', 'Credit Note Header', 'inputValue');
    await page.waitForTimeout(5000);
    //debit-note
  });


  test(' Invoices TC_45  Verify the  Receipt Header  is visible , placeholder got enabled and editable on checkboxes unchecked  ', async () => {
    await Configuration4Page.clickAnchorByLabel('Invoice Header');
    await Configuration4Page.TextandCheckbox67('Receipt Header', 'Receipt Header', 'inputValue');
    await page.waitForTimeout(5000);
    //debit-note  
    //input[@placeholder='Receipt Header']
  });

  test(' Invoices TC_46  Verify the Purchase  Order Header  is visible , placeholder got enabled and editable on checkboxes unchecked  ', async () => {
    await Configuration4Page.clickAnchorByLabel('Invoice Header');
    await Configuration4Page.TextandCheckbox67('Purchase Order Header', 'Purchase Order Header', 'inputValue');
    await page.waitForTimeout(5000);

  });

  test(' Invoices TC_47   Verify the Payment Header  is visible , placeholder got enabled and editable on checkboxes unchecked  ', async () => {
    await Configuration4Page.clickAnchorByLabel('Invoice Header');
    await Configuration4Page.TextandCheckbox67('Payment Header', 'Payment Header', 'inputValue');
    await page.waitForTimeout(5000);
    //debit-note
  });


  
test(' Invoices TC_48   Verify the Journal Header  is visible , placeholder got enabled and editable on checkboxes unchecked  ', async () => {
    await Configuration4Page.clickAnchorByLabel('Invoice Header');
    await Configuration4Page.TextandCheckbox67('Journal Header', 'Journal Header', 'inputValue');
    await page.waitForTimeout(5000);
    //debit-note
  });


  test(' Invoices TC_49   Verify the Debit Note Header  is visible , placeholder got enabled and editable on checkboxes unchecked  ', async () => {
    await Configuration4Page.clickAnchorByLabel('Invoice Header');
    await Configuration4Page.TextandCheckbox67('Debit Note Header', 'Debit Note Header', 'inputValue');
    await page.waitForTimeout(5000);
    //debit-note
  });

  test(' Invoices TC_50   Verify the Delivery Note Header  is visible , placeholder got enabled and editable on checkboxes unchecked  ', async () => {
    await Configuration4Page.clickAnchorByLabel('Invoice Header');
    await Configuration4Page.TextandCheckbox67('Delivery Note Header', 'Delivery Note Header', 'inputValue');
    await page.waitForTimeout(5000);
    //debit-note
  });  //(//input[@placeholder='Quotation Header'])[1]
//input[@placeholder='Quotation Header']
  test(' Invoices TC_51   Verify the Quotation  Header  is visible , placeholder got enabled and editable on checkboxes unchecked  ', async () => {
    await Configuration4Page.clickAnchorByLabel('Invoice Header');
    await Configuration4Page.TextandCheckbox67('Quotation Header', 'Quotation Header', 'inputValue');
    await page.waitForTimeout(5000);

  });
  
  test(' Invoices TC_52   Verify the Contra  Header  is visible , placeholder got enabled and editable on checkboxes unchecked  ', async () => {
    await Configuration4Page.clickAnchorByLabel('Invoice Header');
    await Configuration4Page.TextandCheckbox67('Contra Header', 'Contra Header', 'inputValue');
    await page.waitForTimeout(5000);

  });


   test('Invoices TC_53  Verify the Outstanding ( Bank Details Text , checkbox ) is visible  &  checkbox able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Outstanding');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel0();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckboxK('Bank Details', 'Bank-Detail', 1, 2);
    await page.waitForTimeout(5000);
  });
  //lable[normalize-space()='View Outstanding By']
  test('Invoices TC_54  Verify the ( View Outstanding By Text) is visible  &  able to select from the list  ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Outstanding');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel0();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckboxa('View Outstanding By', 1, 2);
    await page.waitForTimeout(5000);

  });

  test('Invoices TC_55  Verify the ( Bill Wise Outstanding , toggle ) is visible  &  toggle able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Outstanding');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel0();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox24('Bill Wise Outstanding', 3);
    await page.waitForTimeout(5000);

  });

  

  //Column To Share
  test('OutStanding_TC_56  Verify labels for the Column To Share  is visible  ', async () => {

    await Configuration4Page.clickAnchorByLabel('Outstanding');
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Columns To Share');
    await page.waitForTimeout(5000);


  });
  test('Invoices TC_57  Verify the ( Date , toggle ) is visible  &  toggle able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Outstanding');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel('Columns To Share');
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox25('Date', 5);
    await page.waitForTimeout(5000);

  });
   

test('Invoices TC_58  Verify the ( Outstanding Adjustment , toggle ) is visible  &  toggle able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Outstanding');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel0();
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox24('Outstanding Adjustment', 4);
    await page.waitForTimeout(5000);

  });

  //Column To Share
  test('OutStanding_TC_59  Verify labels for the Column To Share  is visible  ', async () => {

    await Configuration4Page.clickAnchorByLabel('Outstanding');
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Columns To Share');
    await page.waitForTimeout(5000);


  });
  
  test('Invoices TC_60  Verify the ( Date , toggle ) is visible  &  toggle able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Outstanding');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel('Columns To Share');
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox25('Date', 5);
    await page.waitForTimeout(5000);

  });
  test('Invoices TC_61  Verify the ( Pending Amount , toggle ) is visible  &  toggle able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Outstanding');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel('Columns To Share');
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox25('Pending Amount', 7);
    await page.waitForTimeout(5000);

  });
  test('Invoices TC_62  Verify the ( Due On , toggle ) is visible  &  toggle able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Outstanding');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel('Columns To Share');
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox25('Due On', 9);
    await page.waitForTimeout(5000);

  });

  test('Invoices TC_63  Verify the ( Ref No , toggle ) is visible  &  toggle able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Outstanding');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel('Columns To Share');
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox25('Ref No', 9);
    await page.waitForTimeout(5000);

  });
  test('Invoices TC_64  Verify the ( Overdue By Days , toggle ) is visible  &  toggle able to check unchecked ', async () => {
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Outstanding');
    await page.waitForTimeout(5000);
    await Configuration4Page.clickAnchorByLabel('Columns To Share');
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckbox25('Overdue By Days', 8);
    await page.waitForTimeout(5000);

  });


  test('OutStanding_TC_65  Verify labels for the Ageing Configuation  is visible ', async () => {

    await Configuration4Page.clickAnchorByLabel('Outstanding');
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Ageing Configuration');
    await page.waitForTimeout(5000);
  });


  test('OutStanding_TC_66  Verify labels for the From(Days) & To(Days) are visible ', async () => {

    await Configuration4Page.clickAnchorByLabel('Outstanding');
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Ageing Configuration');
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabelk('From (Days)');
    await Configuration4Page.clickAnchorByLabelk('To (Days)');
    await page.waitForTimeout(5000);

  });

   test('OutStanding_TC_67 Verify on checking the checkbox for the Customized Days(To)  input field  for the Days are  enabled  and able to edit ', async () => {

    await Configuration4Page.clickAnchorByLabel('Outstanding');
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Ageing Configuration');
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckboxv('10');
  });

 test('OutStanding_TC_68  Verify on checking the checkbox for the Customized Days(To)  input field  for the Days are  enabled  and able to edit ', async () => {

    await Configuration4Page.clickAnchorByLabel('Outstanding'); 
    await page.waitForTimeout(3000);
    await Configuration4Page.clickAnchorByLabel('Ageing Configuration');
    await page.waitForTimeout(3000);
    await Configuration4Page.TextandCheckboxv('0');
  });


 test('Ledger Report_TC_69  Verify labels for the Ledger Report  is visible', async () => {

    await Configuration4Page.clickAnchorByLabel('Ledger Report');
    await page.waitForTimeout(5000);
  
  });


test('Ledger Report_TC_70  Verify labels for the Ledger Report  is visible', async () => {

    await Configuration4Page.clickAnchorByLabel('Ledger Report');
    await page.waitForTimeout(5000);
  await Configuration4Page.TextandCheckdeclaration4('Narration' ,'Narration') ;
  });  

   
test('Invoice Logo _TC_71  Verfy labels for the Logo is visible', async () => {

    await Configuration4Page.clickAnchorByLabel('Logo');
    await page.waitForTimeout(5000);
 
   });


test('Invoice Logo _TC_72  Verfy labels for the Company Logo is visible', async () => {

    await Configuration4Page.clickAnchorByLabel('Logo');
    await page.waitForTimeout(3000);
     await Configuration4Page.clickAnchorByLabelT('Company Logo');
    await page.waitForTimeout(3000);
 
   });

test('Invoice Logo _TC_73  Verfy labels for the Company Signature is visible', async () => {

    await Configuration4Page.clickAnchorByLabel('Logo');
    await page.waitForTimeout(3000);
     await Configuration4Page.clickAnchorByLabelT('Signature');
    await page.waitForTimeout(3000);
 
   });


test(' Invoice Logo _TC_74 -  Verify Upload valid logo image with perfect size', async () => {


  await Configuration4Page.clickAnchorByLabel('Logo');
  await page.waitForTimeout(3000);
  await Configuration4Page.clickAnchorByLabelT('Company Logo');
  await page.waitForTimeout(3000);

  await Configuration4Page.verifyAndUploadFileIfEnabled12(
    1,
    path.resolve('test-data/images/logo.png'),1
    
  );   
   });

 

  test('Invoice Logo _TC_75 -  Verify Upload logo image with larger image', async () => {


  await Configuration4Page.clickAnchorByLabel('Logo');
  await page.waitForTimeout(3000);
  await Configuration4Page.clickAnchorByLabelT('Company Logo');
  await page.waitForTimeout(3000);

  await Configuration4Page.verifyAndUploadFileIfEnabled12(
    1,
    path.resolve('test-data/images/larger.png'),
    1
  );
});


test('Invoice Logo _TC_76 -  Verify Upload invalid logo image with invalid format ', async () => {


  await Configuration4Page.clickAnchorByLabel('Logo');
  await page.waitForTimeout(3000);
  await Configuration4Page.clickAnchorByLabelT('Company Logo');
  await page.waitForTimeout(3000);

  await Configuration4Page.verifyAndUploadFileIfEnabled12(
    1,
    path.resolve('test-data/images/invalid-file.txt'),
    1
  );
});


      


test(' Invoice Logo _TC_77 -  Verify Upload valid Signature image with perfect size', async () => {


  await Configuration4Page.clickAnchorByLabel('Logo');
  await page.waitForTimeout(3000);
  await Configuration4Page.clickAnchorByLabelT('Signature');
  await page.waitForTimeout(3000);

  await Configuration4Page.verifyAndUploadFileIfEnabled12(
    2,
    path.resolve('test-data/images/signature.jpg'),
    2
  );
});  

test('Invoice Logo _TC_78 -  Verify Upload logo image with larger image', async () => {


  await Configuration4Page.clickAnchorByLabel('Logo');
  await page.waitForTimeout(3000);
  await Configuration4Page.clickAnchorByLabelT('Signature'); 
  await page.waitForTimeout(3000);

  await Configuration4Page.verifyAndUploadFileIfEnabled12(
    2,
    path.resolve('test-data/images/larger.png'),
    2
  );
    
});
test('Invoice Logo _TC_79 -  Verify Upload invalid logo image with invalid format ', async () => {


  await Configuration4Page.clickAnchorByLabel('Logo');
  await page.waitForTimeout(3000);
  await Configuration4Page.clickAnchorByLabelT('Signature');
  await page.waitForTimeout(3000);

  await Configuration4Page.verifyAndUploadFileIfEnabled12(
    2,
    path.resolve('test-data/images/invalid-file.txt'),
    2
  );
});  

test('Invoice Logo _TC_80 - Verify + icon is visible and will open a popup menu  ', async () => {


  
  await page.waitForTimeout(3000);
  await Configuration4Page.plusicon();
  await page.waitForTimeout(3000);

        
});   

test('Ledger Report_TC_81 - Verify different actions to be performed from different tabs', async () => {
  await page.waitForTimeout(5000);

  // -------- Invoice Section --------
  await Configuration4Page.clickAnchorByLabel('Invoice');
  await Configuration4Page.clickAnchorByLabel1('Details');
  await Configuration4Page.TextandCheckbox('Consignee Address', 'consignee-detail');
   await page.waitForTimeout(3000);

  // -------- Voucher Number --------
  await Configuration4Page.clickAnchorByLabel('Voucher Number');
  await Configuration4Page.CheckBoxCount();
  await Configuration4Page.TextandCheckboxj('Sales', 'sales', 'sales', '5672', 'Test', 'Test2');

  // -------- Invoice Template --------
  await Configuration4Page.clickAnchorByLabel('Invoice Template');
  await Configuration4Page.TextandCheckboxNew66('Default');

  // -------- Invoice Declaration --------
  await Configuration4Page.clickAnchorByLabel('Invoice Declaration');
  await Configuration4Page.TextandCheckboxd('Testing799 for Demo');

  // -------- Invoice Header --------
  await Configuration4Page.clickAnchorByLabel('Invoice Header');
  await Configuration4Page.TextandCheckbox67('Sales Header', 'Sales Header', 'inputValue');

  // -------- Logo Upload --------
  await Configuration4Page.clickAnchorByLabel('Logo');
  await Configuration4Page.verifyAndUploadFileIfEnabled12(
    1,
    path.resolve('test-data/images/logo.png'),
    1
  );

  // -------- Outstanding Section --------
  await Configuration4Page.clickAnchorByLabel('Outstanding');
  await Configuration4Page.clickAnchorByLabel0();
  await Configuration4Page.TextandCheckboxa('View Outstanding By', 1, 2);

  // -------- Columns To Share, Ageing, Ledger --------
  await Configuration4Page.clickAnchorByLabel('Columns To Share');
  await page.waitForTimeout(5000); // typo fixed here
  await Configuration4Page.clickAnchorByLabel('Ageing Configuration');
  await Configuration4Page.clickAnchorByLabel('Ledger Report');

  await Configuration4Page.TextandCheckdeclaration4('Narration', 'Narration');
   });

  


  test.afterEach(async () => {
    if (page) {
      try {
        await BasePage1.logoutM();
        console.log("User logged out successfully");
      } catch (error) {
        console.error("Error during logout:", error.toString());
      }
      await page.close();
    }
    await context?.close();
    
  }); // Close test.afterEach

}); // Close test.describe
