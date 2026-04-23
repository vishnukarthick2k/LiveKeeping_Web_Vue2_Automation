import { test, expect } from '@playwright/test';
import { ReportPage } from '../pages/ReportPage.js'; // Ensure the file extension is correct
import { BasePage } from '../pages/BasePage';
import { loginUser, Dashboard,verifyCompanySelection1,Report4 } from '../utils/baseTest';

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
let Report1Page;
let BasePage1;


test.use({ //vishnu
  viewport: {width:1920, height: 1080}
});


  test.describe(' TC_Favorites Group', () => {
    const TEST_ID = "TC_02"; //02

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
    Report1Page = new ReportPage(page);

    await loginUser(page, selectedRecord);
    await Dashboard(page);
   await verifyCompanySelection1(page, selectedRecord);   
   await Report4(page, BasePage1);  

  });
    
 
  test(`Favourites TC_01 Verify  the validation for the favorites items count along with popup message for max & min  : `, async () => {
    await page.waitForTimeout(2000);
  //  await BasePage1.clickOnMenu('Reports');
    await page.waitForTimeout(2000);
    await Report1Page.verifyFavoriteSelectAndDeselectLimitBehaviorMaxandMin();
    await page.waitForTimeout(5000);
});



test('Favourites TC_02 Verify  the correct  items along with their  labels  added  over the favorites list as per the action performed for the favorites', async () => {

  await Report1Page.correctitemsalongwiththeirlabelsaddedoverthefavoriteslist([ 'Inactive Items', 'All Due', 'By Month', 'Items Purchased by Value' ])   
  await page.waitForTimeout(5000);

});

  test('Favourites TC_03  Verify default favorites for new user', async () => {
  
    await Report1Page.page.waitForLoadState('networkidle'); // optional but recommended
  
    const titles = await Report1Page.getAllReportTitlesFromList();
    console.log('✅ Final Titles Array:', titles);
  
    // Optional: add an assertion
    expect(titles.length).toBeGreaterThan(0);
    await page.waitForTimeout(5000);

  });
    

  test('Favourites TC_04  Verify select deselect is also being performed from the label list', async () => {

    await Report1Page.selectFavoriteItemsAndVerifyInFavoritesList11(['Day Book', 'Expenses']);
    await page.waitForTimeout(5000);
  });


  test('Favourites TC_05  Verify items whom are favorites are also showing in their  labels list', async () => {
 
    await Report1Page.selectFavoriteItemsAndVerifyInFavoritesList1(['Inactive Items', 'All Due', 'By Month', 'Items Purchased by Value']);
    await page.waitForTimeout(5000);
  
  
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
});
  })

// ------------------ TC_02 GROUP ------------------


test.describe(' TC_Search Group', () => {
   const TEST_ID = "TC_02"; //02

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
    Report1Page = new ReportPage(page);
    await loginUser(page, selectedRecord);
    await Dashboard(page);
    await verifyCompanySelection1(page, selectedRecord); 
    await Report4(page, BasePage1);    
  })
//Tested - 1 
  test('Search TC_06- Verify search with empty placeholder', async () => {
    await page.waitForTimeout(3000);
  
    await page.waitForTimeout(4000);
    await Report1Page.verifysearchlabelempty();
    await page.waitForTimeout(5000);
  });
  test('Search TC_07 - Verify search button state & clickability', async () => {
    await page.waitForTimeout(3000);
    await BasePage1.clickOnMenu('Reports');
    await Report1Page.verifysearchlabelempty1();
    await page.waitForTimeout(5000);
  });  
  /*test('Search TC_02 -(3)  - Verify placeholder text', async () => {
    await page.waitForTimeout(3000);
    await BasePage1.clickOnMenu('Reports');
    await Report1Page.verifysearchlabelhavetext();
  });
*/


  test('Search TC_08 - Verify search with any letter and check the recommendations over the page ', async () => {
    await page.waitForTimeout(3000);
    await BasePage1.clickOnMenu('Reports');
    await Report1Page.verifysearchrecommendations1('X');
    await page.waitForTimeout(5000);
  });
  test('Search TC_09 - Verify seach with proper keywords and check recommendations over the page ', async () => {
    await page.waitForTimeout(3000);
    await BasePage1.clickOnMenu('Reports');
    await Report1Page.verifysearchrecommendations2('By Bills');
    await page.waitForTimeout(5000);
  });
  test('Search TC_10 - Verify search with improper keyword and check the recommendations over the page ', async () => {
    await page.waitForTimeout(3000);
    await BasePage1.clickOnMenu('Reports');  
    await Report1Page.verifysearchrecommendations3('0');
    await page.waitForTimeout(5000);
  });
  /*test('Search TC_02 -(7)  - Verify the seach with inner item keyword showing the recommendations along with the correct labels ', async () => {
    await page.waitForTimeout(3000);
    await BasePage1.clickOnMenu('Reports');
    await Report1Page.verifysearchrecommendations2('My Quotations');
    await page.waitForTimeout(3000);
  });
  */
  test('Search TC_11 -Verify the seach with  labels  keyword showing the correct  recommendations labels  along with the correct items ', async () => {
    await page.waitForTimeout(3000);
    await BasePage1.clickOnMenu('Reports');
    await page.waitForTimeout(3000);
    await Report1Page.verifysearchrecommendations4('Stock Reports');
    await page.waitForTimeout(5000);

  });

  test('Search TC_12  - Verify search field can be cleared', async () => {
    await page.waitForTimeout(3000);
    await BasePage1.clickOnMenu('Reports');
    await page.waitForTimeout(3000);
    await Report1Page.verifySearchPlaceholderAfterClear('My Quotations');
    await page.waitForTimeout(5000);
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
  });
});


















// ------------------ TC_03 GROUP ------------------



 test.describe('TC_Navigations Group', () => {
                    const TEST_ID = "TC_02"; //02
                  
                    // Get all occurrences of TEST_ID
                    const selectedRecords = records.filter(record => record.TestId === TEST_ID);
                    console.log(`Found ${selectedRecords.length} occurrences of ${TEST_ID}.`);
                    console.log(`Records:`, selectedRecords);
                  
                    // Try to get the fourth occurrence (index 3), fallback to first occurrence (index 0)
                    const selectedRecord = selectedRecords[3] || selectedRecords[0];
                  
                    test.beforeEach(async ({ browser }) => {
                      context = await browser.newContext();
                      page = await context.newPage();
                      await loginUser(page, selectedRecord);
                      await Dashboard(page);
                      BasePage1 = new BasePage(page);
                      Report1Page = new ReportPage(page);
                      await verifyCompanySelection1(page, selectedRecord);
                      await Report4(page, BasePage1);
                    });


test(' Navigations TC_13 -  Verify Labels Navigations from Accounting Reports  - Daybook  ', async () => {
  await page.waitForTimeout(3000);
 
  await Report1Page.performHeaderNavigation5({
    topHeader: "Accounting Reports",       // Top header text
    innerHeader: "Day Book",      // Inner header text
    innerText: "Day Book"  // Inner text after clicking
  });
  await page.waitForTimeout(5000);
});  



test(' Navigations TC_14 - Labels Navigations from Accounting Reports  - Expenses   ', async () => {
  await page.waitForTimeout(3000);

  await Report1Page.performHeaderNavigation5({
    topHeader: "Accounting Reports",       // Top header text
    innerHeader: "Expenses",      // Inner header text
    innerText: "Expenses"  // Inner text after clicking
  }); 
  await page.waitForTimeout(5000); 
});




test(' Navigations TC_15 - Labels Navigations from Accounting Reports  - Inactive Customers   ', async () => {
  await page.waitForTimeout(3000);
 
  await Report1Page.performHeaderNavigation5({
    topHeader: "Accounting Reports",       // Top header text
    innerHeader: "Inactive Customers",      // Inner header text
    innerText: "Inactive Customers"  // Inner text after clicking
  });
  await page.waitForTimeout(5000);
});



test(' Navigations TC_16 - Labels Navigations from Accounting Reports  - Inactive items   ', async () => {
  await page.waitForTimeout(3000);
 
  await Report1Page.performHeaderNavigation5({
    topHeader: "Accounting Reports",      // Top header text
    innerHeader: "Inactive Items",      // Inner header text
    innerText: "Inactive Items"  // Inner text after clicking
  });
  await page.waitForTimeout(5000);
});



test(' Navigations TC_17 - Labels Navigations from Accounting Reports  - Ledger Report   ', async () => {
  await page.waitForTimeout(3000);

  await Report1Page.performHeaderNavigation6({
    topHeader: "Accounting Reports",       // Top header text
    innerHeader: "Ledger Report",      // Inner header text
    InnerText: "Ledger Report"  // Inner text after clicking
  });
  await page.waitForTimeout(5000);
});

test(' Navigations TC_18  - Labels Navigations from My Entries  - My Vouchers   ', async () => {
  await page.waitForTimeout(3000);

  await Report1Page.performHeaderNavigation5({
    topHeader: "My Entries",       // Top header text
    innerHeader: "My Vouchers",      // Inner header text
    innerText: "My Vouchers"  // Inner text after clicking
  });
  await page.waitForTimeout(5000);
});

  test(' Navigations TC_19 - Labels Navigations from My Entries   - My Qutotations  ', async () => {
    await page.waitForTimeout(3000);
    await Report1Page.performHeaderNavigation5({
      topHeader: "My Entries",       // Top header text
      innerHeader: "My Quotations",      // Inner header text
      innerText: "My Quotations"  // Inner text after clicking
    });
    await page.waitForTimeout(5000);
  });


    test(' Navigations TC_20 -Labels Navigations from My Entries   - My eway Bills   ', async () => {
      await page.waitForTimeout(3000);
    
      await page.waitForTimeout(5000);
      await Report1Page.performHeaderNavigation5({
        topHeader: "My Entries",       // Top header text
        innerHeader: "My eWay Bills",      // Inner header text
        innerText: "My eWay Bills"  // Inner text after clicking
      });
      await page.waitForTimeout(5000);
    });

      test(' Navigations TC_21 - Labels Navigations from My Entries  - My einvoices   ', async () => {
        await page.waitForTimeout(3000);
     
        await Report1Page.performHeaderNavigation5({
          topHeader: "My Entries",       // Top header text
          innerHeader: "My eInvoices",      // Inner header text
          innerText: "My eInvoices"  // Inner text after clicking
        });
        await page.waitForTimeout(5000);
      });
   
        test(' Navigations TC_22  - Labels Navigations from My Entries   - My parties   ', async () => {
          await page.waitForTimeout(3000);
      
          await Report1Page.performHeaderNavigation5({
            topHeader: "My Entries",       // Top header text
            innerHeader: "My Parties",      // Inner header text
            innerText: "My Ledgers"  // Inner text after clicking
          });
          await page.waitForTimeout(5000);
        });
     
          test(' Navigations TC_23 - Labels Navigations from My Entries  - My Stock Items    ', async () => {
            await page.waitForTimeout(3000);
         
            await Report1Page.performHeaderNavigation5({
              topHeader: "My Entries",       // Top header text
              innerHeader: "My Stock Items",      // Inner header text
              innerText: "My Stock Items"  // Inner text after clicking
            });
            await page.waitForTimeout(5000);
          });
       
            test(' Navigations TC_24 - Labels Navigations from My Entries   - TrackinG Report   ', async () => {
              await page.waitForTimeout(3000);
             
              await Report1Page.performHeaderNavigation5({
                topHeader: "My Entries",       // Top header text
                innerHeader: "Tracking Report",      // Inner header text
                innerText: "Tracking Report"  // Inner text after clicking
              });
              await page.waitForTimeout(5000);
            });

            test(' Navigations TC_25 - Labels Navigations from Financial Reports  - Balance Sheet   ', async () => {
              await page.waitForTimeout(3000);
           
              await Report1Page.performHeaderNavigation5({
                topHeader: "Financial Reports",       // Top header text
                innerHeader: "Balance Sheet",      // Inner header text
                innerText: "Balance Sheet"  // Inner text after clicking
              });
              await page.waitForTimeout(5000);
            });

            test(' Navigations TC_26- Labels Navigations from Financial Reports   - Profit & Loss   ', async () => {
              await page.waitForTimeout(3000);
         
              await Report1Page.performHeaderNavigation5({
                topHeader: "Financial Reports",       // Top header text
                innerHeader: "Profit & Loss",      // Inner header text
                innerText: "Profit & Loss"  // Inner text after clicking
              });
              await page.waitForTimeout(5000);
            });
     
                  test(' Navigations TC_27- Labels Navigations from Financial Reports   - Trial Balance    ', async () => {
                    await page.waitForTimeout(3000);
                
                    await Report1Page.performHeaderNavigation5({
                      topHeader: "Financial Reports",     // Top header text
                      innerHeader: "Trial Balance",      // Inner header text
                      innerText: "Trial Balance"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });

             
                    test(' Navigations TC_28 - Labels Navigations from Top Reports   - Top Customers   ', async () => {
                      await page.waitForTimeout(3000);
                    
                      await Report1Page.performHeaderNavigation6({
                        topHeader: "Top Reports",       // Top header text
                        innerHeader: "Top Customers",      // Inner header text
                        InnerText : "Customers"
                      });
                      await page.waitForTimeout(5000);
                    });

                
                    test(' Navigations TC_29 - Labels Navigations from Top Reports   - Top Suppliers   ', async () => {
                      await page.waitForTimeout(3000);
                
                      await Report1Page.performHeaderNavigation6({
                        topHeader: "Top Reports",       // Top header text
                        innerHeader: "Top Suppliers",      // Inner header text
                        InnerText: "Suppliers"  // Inner text after clicking
                      });
                      await page.waitForTimeout(5000);
                    });
                  
                    test(' Navigations TC_30- Labels Navigations from Top Reports   - Items Sold By Value    ', async () => {
                      await page.waitForTimeout(3000);
                    
                      await Report1Page.performHeaderNavigation6({
                        topHeader: "Top Reports",       // Top header text
                        innerHeader: "Items Sold by Value",      // Inner header text
                       InnerText: "Items Sold by Value"  // Inner text after clicking
                      });
                      await page.waitForTimeout(5000);
                    });

              
                  test(' Navigations TC_31- Labels Navigations from Top Reports   - Items Purchased  By Value   ', async () => {
                    await page.waitForTimeout(3000);
                 
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Top Reports",       // Top header text
                      innerHeader: "Items Purchased by Value",      // Inner header text
                      InnerText: "Items Purhcased by Value "  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });

                  test(' Navigations TC_32- Labels Navigations from Top Reports   - Items Sold  By Qty    ', async () => {
                    await page.waitForTimeout(3000);
                 
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Top Reports",       // Top header text
                      innerHeader: "Items Sold by Qty",      // Inner header text
                      InnerText: "Items Sold by Qty"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });
             
                  test(' Navigations TC_33 - Labels Navigations from Top Reports   - Items Purchased  By Qty    ', async () => {
                    await page.waitForTimeout(3000);
                   
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Top Reports",       // Top header text
                      innerHeader: "Items Purchased by Qty",      // Inner header text
                      InnerText: "Items Purchased by Qty"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });

         
                  test(' Navigations TC_34 - Labels Navigations from Sales Overview    - By Month   ', async () => {
                    await page.waitForTimeout(3000);
                 
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Sales Overview",       // Top header text
                      innerHeader: "By Month",      // Inner header text
                      InnerText: "Month"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });
   
                  test(' Navigations TC_35- Labels Navigations from Sales Overview    - By Bills    ', async () => {
                    await page.waitForTimeout(3000);
                  
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Sales Overview",       // Top header text
                      innerHeader: "By Bills",      // Inner header text
                      InnerText: "Bill"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });
               
                  test(' Navigations TC_36 - Labels Navigations from Sales Overview    - By Ledger    ', async () => {
                    await page.waitForTimeout(3000);
                 
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Sales Overview",       // Top header text
                      innerHeader: "By Ledger",      // Inner header text
                      InnerText: "Ledger"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });
                     


                
                  test(' Navigations TC_37 - Labels Navigations from Sales Overview    - By Stock Item    ', async () => {
                    await page.waitForTimeout(3000);
                  
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Sales Overview",       // Top header text
                      innerHeader: "By Stock Item",      // Inner header text
                      InnerText: "Stock Item"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });

 
                  test(' Navigations TC_38 - Labels Navigations from Sales Overview    - By Voucher Type    ', async () => {
                    await page.waitForTimeout(3000);
                
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Sales Overview",       // Top header text
                      innerHeader: "By Voucher Type",      // Inner header text
                      InnerText: "Voucher Type"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });

 
                  test(' Navigations TC_39- Labels Navigations from Sales Overview    - By Ledger Group    ', async () => {
                    await page.waitForTimeout(3000);
                  
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Sales Overview",       // Top header text
                      innerHeader: "By Ledger Group",      // Inner header text
                      InnerText: "Ledger Group"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });

          
                  test(' Navigations TC_40 - Labels Navigations from Sales Overview    - By Stock  Group    ', async () => {
                    await page.waitForTimeout(3000);
               
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Sales Overview",       // Top header text
                      innerHeader: "By Stock Group",      // Inner header text
                      InnerText: "Stock Group"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });


                  test(' Navigations TC_41 - Labels Navigations from Sales Overview    - By Stock Category     ', async () => {
                    await page.waitForTimeout(3000);
                 
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Sales Overview",       // Top header text
                      innerHeader: "By Stock Category",      // Inner header text
                      InnerText: "Stock Category"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });  


                  test(' Navigations TC_42 - Labels Navigations from Stock Reports    - In Stock      ', async () => {
                    await page.waitForTimeout(3000);
               
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Stock Reports",       // Top header text
                      innerHeader: "In Stock",      // Inner header text
                      InnerText: "In Stock"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });
                
                  test(' Navigations TC_43 - Labels Navigations from Stock Reports  - Not  In Stock      ', async () => {
                    await page.waitForTimeout(3000);
                  
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Stock Reports",       // Top header text
                      innerHeader: "Not In Stock",      // Inner header text
                      InnerText: "Not In Stock"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  }); 
                 
                  test(' Navigations TC_44 - Labels Navigations from Stock Reports  - Negative Stock      ', async () => {
                    await page.waitForTimeout(3000);
             
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Stock Reports",       // Top header text
                      innerHeader: "Negative Stock",      // Inner header text
                      InnerText: "Negative Stock"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });
                    //Tested - 1
                    test(' Navigations TC_45 - Labels Navigations from Stock Reports  - Stock Groups      ', async () => {
                      await page.waitForTimeout(3000);
                     
                      await Report1Page.performHeaderNavigation7({
                        topHeader: "Stock Reports",       // Top header text
                        innerHeader: "Stock Groups",      // Inner header text
                        InnerText1: "Group"  // Inner text after clicking
                      });
                      await page.waitForTimeout(5000);
                  });
  
                  test(' Navigations TC_46 - Labels Navigations from Stock Reports  - Stock Category     ', async () => {
                    await page.waitForTimeout(3000);
                 
                    await Report1Page.performHeaderNavigation7({
                      topHeader: "Stock Reports",       // Top header text
                      innerHeader: "Stock Category",      // Inner header text
                      InnerText1: "Category"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                });
  
                     test(' Navigations TC_47 - Labels Navigations from Recievables   - All Due       ', async () => {
                    await page.waitForTimeout(3000);
             
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Receivables",       // Top header text
                      innerHeader: "All Due",      // Inner header text
                      InnerText: "All Due"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });
                  //Tested - 1
                  test(' Navigations TC_48 - Labels Navigations from  Recievables  - Due Today    ', async () => {
                    await page.waitForTimeout(3000);
                 
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Receivables",       // Top header text
                      innerHeader: "Due Today",      // Inner header text
                      InnerText: "Due Today"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });
                    //Tested - 1
                  test(' Navigations TC_49 - Labels Navigations from Recievables  - Not Due      ', async () => {
                    await page.waitForTimeout(3000);
             
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Receivables",       // Top header text
                      innerHeader: "Not Due",      // Inner header text
                      InnerText: "Not Due"  // Inner text after clicking
                    });
                    await page.waitForTimeout(5000);
                  });

//Tested` - 1  


          test(' Navigations TC_50 - Verify the items  from the different labels  along with the redirection to their correct pages ', async () => {
                    await page.waitForTimeout(3000);
                    await Report1Page.performHeaderNavigation5({
                      topHeader: "Accounting Reports",       // Top header text
                      innerHeader: "Day Book",      // Inner header text
                      innerText: "Day Book"  // Inner text after clicking
                    });
                    await page.waitForTimeout(3000);
                    await Report1Page.performHeaderNavigation5({
                      topHeader: "My Entries",       // Top header text
                      innerHeader: "My Vouchers",      // Inner header text
                      innerText: "My Vouchers"  // Inner text after clicking
                    });
                    await page.waitForTimeout(3000)
                    
                    await Report1Page.performHeaderNavigation5({
                      topHeader: "Financial Reports",       // Top header text
                      innerHeader: "Balance Sheet",      // Inner header text
                      innerText: "Balance Sheet"  // Inner text after clicking
                    });
                    await page.waitForTimeout(3000)
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Top Reports",       // Top header text
                      innerHeader: "Top Customers",      // Inner header text
                      InnerText : "Customers"
                      
                    });
                    await page.waitForTimeout(3000)
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Sales Overview",       // Top header text
                      innerHeader: "By Month",      // Inner header text
                      InnerText: "Month"  // Inner text after clicking
                    });
                    await page.waitForTimeout(3000)
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Stock Reports",       // Top header text
                      innerHeader: "In Stock",      // Inner header text
                      InnerText: "In Stock"  // Inner text after clicking
                    });
                    await page.waitForTimeout(3000)
                    await Report1Page.performHeaderNavigation6({
                      topHeader: "Receivables",       // Top header text
                      innerHeader: "Due Today",      // Inner header text
                      InnerText: "Due Today"  // Inner text after clicking
                    });
                    await page.waitForTimeout(6000)
            
                  });   

  // ✅ Logout after each test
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
  });

                    });