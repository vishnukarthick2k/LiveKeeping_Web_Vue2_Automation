
import { serverURLs } from '../playwright.config';
import { test, expect } from '@playwright/test'; //vishnu
export class BasePage { // ✅ Extend BasePage
    constructor(page) {
        
        this.page = page;  
//const serverEnv = process.env.SERVER_ENV || 'staging';
//const baseURL = serverURLs[serverEnv];
this.serverURL = page.context()._options.baseURL || serverURLs.dev; 


   // console.log(` Base URL in BasePage: ${this.serverURL}`); // Debugging Log

//Report Locators -

        this.favoriteslabel =  page.locator("//h5[normalize-space()='Favorites']")
        this.saleoverviewlabel = page.locator("//h5[normalize-space()='Sales Overview']")
        this.AccountingReportslabel = page.locator("//h5[normalize-space()='Accounting Reports']")
       this.stockReportslabel = page.locator("//h5[normalize-space()='Stock Reports']")
       this.Recieavableslabel = page.locator("//h5[normalize-space()='Receivables']")
       this.FinancialReportslabel = page.locator("//h5[normalize-space()='Financial Reports']")
        this.TopReportslabel = page.locator("//h5[normalize-space()='Top Reports']") 

this.favouriteicon = page.locator("//div[@class='row']//div[1]//div[1]//div[1]//div[2]//ul[1]//li[6]//div[1]//span[1]//img[1]")










     //Bank Locators - 

     this.BankName1 = page.locator("//a[@class='onclick_details'][normalize-space()='Cash']")
     this.BankBalance1 = page.locator("//div[@class='balance']")
     this.BankDate = page.locator("//span[normalize-space()='01/04/2025 - 31/03/2026']")    
   //  this.Bankpdf = page.locator("//button[@class='btn btn-primary btn-sm']")
//td[normalize-space()='01 Apr 2025 03:25:51']
    //TalLYBackup Locators - 
       this.LastBackupDateLabel = page.locator("//th[normalize-space()='Last Backup Date']")
       this.fileNamelAbel = page.locator("//th[normalize-space()='File Name']")//th[2]
       this.ActionLabel = page.locator("//th[normalize-space()='Action']")
       

        this.LastBackupDate1 = page.locator("//td[normalize-space()='01 Apr 2025 03:25:51']")
          this.LastBackfilename1 =   page.locator("//td[normalize-space()='manual-01042025-15255064220.zip']")
          this.LastBackupDate2 = page.locator("//td[normalize-space()='01 Apr 2025 04:42:28']")
          this.LastBackfilename2 =   page.locator("//td[normalize-space()='manual-01042025-15255064220.zip']")
          this.LastBackupDate3 = page.locator("//td[normalize-space()='01 Apr 2025 06:44:02']")
             this.LastBackfilename3 =   page.locator("//td[normalize-space()='manual-01042025-18440098452.zip']")
            this.gmailbutton = page.locator("//tbody/tr[2]/td[3]/a[1]/img[1]")
            this.popupTexttally = page.locator("//div[contains(@class, 'popup-content-Tally-DataBackup')]//h3[contains(text(), 'Data Backup Sent Successfully')]")

      //Company Locator  
this.selectedCompany = this.page.locator('.NewHeaderDropdownHeadingPortion h6'); // Selected company
this.dropdownButton = this.page.locator('.NewHeaderDropdownArrowIcon'); // Dropdown button
this.companyList = this.page.locator('.NewHeaderDropdownPortionUl li h6'); // Companies list


 //Create Party Locators - 

 this.partiesmod = "//span[normalize-space()='Parties']" ;      
 this.addparty = "//a[normalize-space()='Add New']";
 this.ledgerinput = 'Ledger Name' ;   
 this.caps = 'CapsLock' ;      
 this.arrow = 'ArrowLeft' ;   
 this.newlo = '.row > div:nth-child(2)'        
 this.ledgergroupInput = 'Search Ledger Group';   
 this.ledgergroupselectoption = 'Sundry Creditors'
 this.statename = 'Uttar Pradesh'
this.partyitem = "//a[normalize-space()='Partyjuicer']"
 this.state1 = '#state';                 
 this.postalAddress1 = 'Postal Address' ;               
 this.createpartybutton = "//button[@id='create-party']"   
     
       
         //  Delete party  -

        this.search = 'Search' ;   
       // this.yoeshh = 'tbody tr:nth-child(1) td:nth-child(4) a:nth-child(1) i:nth-child(1)'   
       this.deleteButton = '//tbody/tr[1]/td[4]/a[1]/i[1]';
``
         // Update party locator  - 
          this.partyitem = "//a[normalize-space()='LedgerDangerous']"
       // this.selectparty = 'tbody tr:nth-child(1) td:nth-child(1) div:nth-child(1) a:nth-child(1)'   

        this.updateparty = "//button[@id='create-party']" ;  
        this.enter =  'Enter'
        this.arrowdown = 'ArrowDown'
    
        
        //items locators 

        // Create Item - 

        this.itemmod = "//span[normalize-space()='Items']" ;
        this.additem = '.new_addnew_button_table'
        this.stockinput = 'Stock Name'  
        this.HSNinput = "//input[@placeholder='HSN Code']" 
        this.selecitemunit = "//select[@class='form-select' and @name='itemunit']"
        this.selecitemunit1 = 'select[name="itemunit"]'
        this.createitem = '#submit_add_items'
         this.search = 'Search'
         this.caps = 'CapsLock' 
        this.arrow = 'ArrowLeft'    
        this.itemselect = "//a[normalize-space()='Detergent']"
        this.itemdelete13 = 'tbody tr:nth-child(1) td:nth-child(4)'
       this.updateitem = '#submit_add_items'  
       this.enter =  'Enter'  
       this.reportsMenu= "//span[normalize-space()='Items']"
       this.MyStockItems= "//a[normalize-space()='My Stock Items']"
        

           //Cash Locators - 
           
           this.cashName1 = page.locator("//a[@class='onclick_details'][normalize-space()='Cash']");
           this.cashBalance1 = page.locator("//div[@class='balance']")
           this.cashDate = page.locator("//span[normalize-space()='01/04/2025 - 31/03/2026']")    
          // this.cashpdf = page.locator("//button[@class='btn btn-primary btn-sm']")
      //login page locators- 
                this.baseURL = page.context()._options.baseURL; // Get baseURL from Playwright config
               this.nobilenumberinput = 'Mobile Number';
                this.green = '#mobile_code';
                this.arrow = 'ArrowLeft';
                this.procedbutton = '#login_submit';
              this.otpinput1 = '#otp-number-input-1';
               this.otpinput2 = '#otp-number-input-2';
              this.otpinput3 = '#otp-number-input-3';
            this.otpinput4 = '#otp-number-input-4';
                this.profiledropdown = "//i[@class='fa fa-chevron-down']";
               this.logout = "//a[normalize-space()='Logout']";
               this.profiledropdown1 = "//button[@class='btn user-profile-btn']//img[@class='img-fluid']"
           

              //LiveLocators     //button[normalize-space()='Proceed']
          //    this.procedbutton = "//button[normalize-space()='Proceed']";
          //   this.otpinput1 = "(//input[@type='tel'])[1]";
           //    this.otpinput2 = "(//input[@type='tel'])[2]";
          //     this.otpinput3 = "(//input[@type='tel'])[3]";
          //  this.otpinput4 = "(//input[@type='tel'])[4]"                

              //this.nobilenumberinput = 
              
              /*  await page.goto('https://www.livekeeping.com/');
                await page.getByRole('button', { name: '
                ' }).click();
                await page.getByRole('textbox', { name: 'Mobile Number', exact: true }).click();
                await page.getByRole('textbox', { name: 'Mobile Number', exact: true }).fill('9999999999');
                await page.getByRole('button', { name: 'Proceed' }).click();
                await page.locator('input[type="tel"]').first().click();
                await page.locator('input[type="tel"]').first().fill('1');
                await page.locator('input[type="tel"]').nth(1).fill('2');
                await page.locator('input[type="tel"]').nth(2).fill('3');
                await page.locator('input[type="tel"]').nth(3).fill('4');
                await page.getByRole('button', { name: 'Hi Gavaskar chetti ' }).click();
                await page.getByRole('link', { name: 'Logout' }).click();
               */

    //Common Locators  for all pages - 

        this.logo = page.getByRole('link', { name: 'livekeeping logo' });
        this.dashboardMenu = page.getByRole('link', { name: 'Dashboard' });
        this.createVoucher = page.getByRole('link', { name: 'Create Vouchers' });
        this.cashBankMenu1=page.getByRole('link', { name: 'Cash & Bank ' });
        this.C_CashMenu1= page.locator("//a[normalize-space()='Cash']");
        this.C_BankMenu1=page.locator("//a[normalize-space()='Bank']");
        this.configuration = page.locator("//span[normalize-space()='Configurations']");
        this.tallybackup = page.locator("//span[normalize-space()='Tally Data Backup']");

        this.salesinvoicelabel = page.locator("//h3[normalize-space()='Create Sales Voucher']");
        this.configurationlabel = page.locator("//h3[normalize-space()='Configurations']");

        this.tallybackuplabel = page.locator(" //h3[normalize-space()='Tally Company Backup']");
        this.tallythemeButton = page.locator("//div[@class='TallyThemeButtonHeader mobile-device-hide-premium']//a[1]")
        this.salesMenu = page.locator("//span[normalize-space()='Sales']")
        this.Sales = page.locator("//a[@class='slide-item'][normalize-space()='Sales']");
        this.viewpdf = page.locator("//button[normalize-space()='View Pdf']");

 

    //All Converted Common Locators
        //ConvertedT2 
        this.banner1 = page.locator("//h6[@class='mb-0']");
        this.banner = page.locator("//a[normalize-space()='RENEW NOW']"); 

        
        this.upgrageButton = page.locator("//div[@class='new-button-premium-after-login-button-div mobile-device-hide-premium']");
        this.choosePlan = page.locator("//h4[normalize-space()='Choose a Plan']");
        this.chooseplancancelbutton = page.locator("//button[normalize-space()='×']");
    
        //InstallationDone
        this.bannerI = page.locator("//div[@class='SubscriptionEndDiv SubscriptionExpired d-flex align-items-center justify-content-center p-2 mt-2 mb-2 ms-2 me-2 text-center']");  // 

        //InstallationExpired  
        this.banner1E = page.locator("//h6[normalize-space()='Trial has expired!']")
        this.bannerE = page.locator("//a[normalize-space()='PURCHASE NOW']");  // 
        
        //NoteRenewed 
        this.tallyTheme = page.locator("div[class='TallyThemeButtonHeader mobile-device-hide-premium'] a:nth-child(1)")
        this.planExpiredBanner = page.locator("//h6[normalize-space()='Plan has expired!']");
        this.renewNowButton = page.locator("//a[normalize-space()='RENEW NOW']");
        this.upgradeButton = page.locator("//a[normalize-space()='Upgrade']");
        this.tallyDataBackup = page.locator("//span[normalize-space()='Tally Data Backup']");
        this.Configurations = page.locator("(//span[normalize-space()='Configurations'])[1]");
        this.closeButtonOnPopup = page.locator("//button[normalize-space()='×']");
        this.createVoucher = page.getByRole('link', { name: 'Create Vouchers' });
        this.ChooseaPlanText = page.locator("//h4[normalize-space()='Choose a Plan']");
        this.proceedBtnOnPopup = page.locator("//button[normalize-space()='Proceed']");
        this.textOnQuotationPage = page.locator("//h3[normalize-space()='Create Quotation']");
        this.lateralMenu = page.locator("//a[@class='open-toggle']//*[name()='svg']");
        this.salesMenu = page.locator("//span[normalize-space()='Sales']")
        this.Sales = page.locator("//a[@class='slide-item'][normalize-space()='Sales']");
        this.viewpdf = page.locator("//button[normalize-space()='View Pdf']");
        this.choosePlan = page.locator("//h4[normalize-space()='Choose a Plan']");
        this.chooseplancancelbutton = page.locator("//button[normalize-space()='×']");

        this.configurationsWithoutCrown=page.locator("//h3[normalize-space()='Configurations']");

        //Sales Inner Screen
        this.salesMenu = page.getByRole('link', { name: 'Sales ' });
        this.S_SalesMenu = page.getByRole('link', { name: 'Sales', exact: true });
        this.viewPdf = page.locator("//button[normalize-space()='View Pdf']");

    
    //Opened  - 

    this.popupText = page.locator("//h4[normalize-space()='Connect your Tally']");
    this.downloadAppButton = page.locator("//*[@class='download-popup-tally-connector-new-btn']");
    this.logoutMenu = page.locator("//i[@class='fa fa-ellipsis-v']")
    this.logoutT = page.locator("//a[normalize-space()='Logout']");

    //Dashboard - 
    
    this.logo = page.getByRole('link', { name: 'livekeeping logo' });
    this.dashboardMenu = page.getByRole('link', { name: 'Dashboard' });
    this.createVoucher = page.getByRole('link', { name: 'Create Vouchers' });
    this.profileDropdown = page.locator("//i[@class='fa fa-chevron-down']");
    this.logout = page.locator("//a[normalize-space()='Logout']");
    this.logoutButton = page.getByRole('button', { name: 'Logout' });

    // Voucher Dictionary (Stores All Voucher Elements)
    this.salesMenu=page.getByRole('link', { name: 'Sales ' });
    //this.S_SalesMenu = page.locator("//a[contains(text(),'Sales')]")
    this.S_SalesMenu=page.getByRole('link', { name: 'Sales', exact: true });
    this.S_CreditNoteMenu=page.getByRole('link', { name: 'Credit Note' });
    this.S_ReceiptMenu=page.getByRole('link', { name: 'Receipt' });
    this.S_ReceivablesMenu=page.getByRole('link', { name: 'Receivables' });
    this.S_SalesOrdermenu=page.getByRole('link', { name: 'Sales Order' });
    this.purchaseMenu=page.getByRole('link', { name: 'Purchase ' });    //a[normalize-space()='Payables']
    this.P_PurchaseMenu=page.locator("//a[@class='slide-item'][normalize-space()='Purchase']");
    this.P_DebitNoteMenu=page.getByRole('link', { name: 'Debit Note' });
    this.P_Payment_Menu = page.locator("//a[contains(text(),'Payment')]");  // cORRECT
    this.P_PayablesMenu= page.locator("//a[contains(text(),'Payables')]");
  //  page.locator("//a[contains(text(),'Payables')]")
   // this.P_PurchaseOrderMenu=page.getByText('Total Purchase Order: ₹');
    this.P_PurchaseOrderMenu=page.locator("//a[contains(text(),'Purchase Order')]")
   // page.getByRole('link', { name: 'Purchase', exact: true });
  //  page.locator("//a[contains(text(),'Payables')]");
    this.cashBankMenu=page.getByRole('link', { name: 'Cash & Bank ' });
    this.C_CashMenu= page.locator("//a[normalize-space()='Cash']");
    this.C_BankMenu=page.locator("//a[normalize-space()='Bank']");  ////a[normalize-space()='Cash']
    this.partiesMenu=page.locator("//span[normalize-space()='Parties']");
    this.itemsMenu=page.getByRole('link', { name: 'items' });     
    this.reportsMenu=page.getByRole('link', { name: 'Reports' });
    this.configurationsMenu=page.getByRole('link', { name: 'Configurations' });
    this.tallyBackupMenu=page.getByRole('link', { name: 'Tally Data Backup' })
  //  page.locator("//a[contains(text(),''Configurations')]")
   // Tally Data Backup
    this.vouchers = {
        Quotation: {
            button: page.locator('div').filter({ hasText: /^Quotation$/ }).getByRole('link'),
            header: page.getByRole('heading', { name: 'Create Quotation' })
        },
        Sales: {
            button: page.getByRole('link', { name: 'Sales Invoice' }).nth(2),
            header: page.getByRole('heading', { name: 'Create Sales Voucher' })
        },
        Receipt: {
            button: page.locator("//span[normalize-space()='Receipt']"),
            header: page.locator("//h4[normalize-space()='Create Receipt']")
            //header: page.getByRole('heading', { name: 'Create Receipt' })   //h4[normalize-space()='Create Receipt']
        },
        Payment: {
           // button: page.locator("//a[contains(text(),'Payment')]"),
            button: page.getByRole('link', { name: 'Payment' }).nth(2),
            header: page.getByRole('heading', { name: 'Create Payment' })
        },                                                                         
        SalesOrder: {
            button: page.getByRole('link', { name: 'Sales Order' }).nth(2),
            header: page.getByRole('heading', { name: 'Create Sales Order Voucher' })
        },
        Purchase: {
            button: page.getByRole('link', { name: 'Purchase Invoice' }).nth(2),
            header: page.getByRole('heading', { name: 'Create Purchase Voucher' })
        },
        Journal: {
            button: page.getByRole('link', { name: 'Journal' }).nth(2),
            header: page.getByRole('heading', { name: 'Create Journal' })
        },
        Contra: {
            button: page.getByRole('link', { name: 'Contra' }).nth(2),
            header: page.getByRole('heading', { name: ' Contra' })
        },
        PurchaseOrder: {
            button: page.getByRole('link', { name: 'Purchase Order' }).nth(2),
            header: page.getByRole('heading', { name: 'Create Purchase Order' })
        },
        CreditNote: {
            button: page.getByRole('link', { name: 'Credit Note' }).nth(2),
            header: page.getByRole('heading', { name: 'Create Credit Note' })
        },
        DebitNote: {
            button: page.getByRole('link', { name: 'Debit Note' }).nth(2),
            header: page.getByRole('heading', { name: 'Create Debit Note' })
        // Ensure this closing brace corresponds to an open block and is placed correctly.
        // If this is an extra closing brace, remove it or adjust the code structure above.
        }
    };

    //Not Renewed - 

    this.tallyTheme = page.locator("div[class='TallyThemeButtonHeader mobile-device-hide-premium'] a:nth-child(1)")
    this.planExpiredBanner = page.locator("//h6[normalize-space()='Plan has expired!']");
    this.renewNowButton = page.locator("//a[normalize-space()='RENEW NOW']");
    this.upgradeButton = page.locator("//a[normalize-space()='Upgrade']");
    this.tallyDataBackup = page.locator("//span[normalize-space()='Tally Data Backup']");
    this.Configurations = page.locator("(//span[normalize-space()='Configurations'])[1]");
    this.closeButtonOnPopup = page.locator("//button[normalize-space()='×']");
    this.createVoucher = page.getByRole('link', { name: 'Create Vouchers' });
    this.ChooseaPlanText = page.locator("//h4[normalize-space()='Choose a Plan']");
    this.proceedBtnOnPopup = page.locator("//button[normalize-space()='Proceed']");
    this.textOnQuotationPage = page.locator("//h3[normalize-space()='Create Quotation']");
    this.lateralMenu = page.locator("//a[@class='open-toggle']//*[name()='svg']");
    this.salesMenu = page.locator("//span[normalize-space()='Sales']")
    this.Sales = page.locator("//a[@class='slide-item'][normalize-space()='Sales']");
    this.viewpdf = page.locator("//button[normalize-space()='View Pdf']");
    this.choosePlan = page.locator("//h4[normalize-space()='Choose a Plan']");
    this.chooseplancancelbutton = page.locator("//button[normalize-space()='×']");
    // Update all locators to use Playwright's locator API

    this.configurationsWithoutCrown=page.locator("//h3[normalize-space()='Configurations']");

    //Sales Inner Screen - 

    this.salesMenu = page.getByRole('link', { name: 'Sales ' });
    this.S_SalesMenu = page.getByRole('link', { name: 'Sales', exact: true });
    this.viewPdf = page.locator("//button[normalize-space()='View Pdf']");



    }

  
     //Dashboard   Methods  - 
 // Utility function to check element visibility and click
 async clickElement(element, name) {
    try{
        //await element.click();
        // await expect(element).toBeVisible({ timeout: 2000 }); //vishnu
        // await expect(element).toBeEnabled({ timeout: 2000 }); //vishnu
        let status = await element.isEnabled().catch(()=>false);
            if (status) {
                await element.click();
                status = await this.choosePlan.isVisible().catch(()=>false); // my touch
                if(status) {  //my touch
                    await this.chooseplancancelbutton.click(); 
                } 
                console.log(`  Successfully clicked on ${name}`);
                return true;
            } else {
                console.log(`  ${name} not enabled or visible`);
                return false;
            }
    }catch(e){ console.log("Error happened in clickElementMethod for element-> "+ name + e); return false;}
    
}

// Check element visibility
async isElementVisible(element, name) {
    try{
      const visible = await element.isVisible();
      console.log(`${name}: ${visible ? 'Yes' : 'No'}`);
      return visible;
    }catch(e){
        console.log("Error Happened in isElementVisible method "+ e);
    }
    
}

// Print Dashboard Elements
async printDashboardElements() {
    console.log("Dashboard Elements:");

    if (await this.logo.count() > 0) {
        await this.isElementVisible(this.logo, "Logo");
    } else {
        console.log("Logo is not found");
    }

    await this.isElementVisible(this.dashboardMenu, "Dashboard Menu");
}

// Create Voucher Function with Test Case Logging
async createVoucherFunc(voucherType) {
    if (!(voucherType in this.vouchers)) {
        console.log(`  Invalid voucher type - ${voucherType}`);
        return;
    }

    if (!(await this.createVoucher.isVisible())) {
        console.log(`  Create Voucher Menu for ${voucherType} not visible`);
        return;
    }

    console.log(`Create ${voucherType} Menu: Yes`);
    await this.clickElement(this.createVoucher, "Create Voucher");
    const { button, header } = this.vouchers[voucherType];

    await button.waitFor({ state: 'visible' });
    await this.clickElement(button, `Voucher Type - ${voucherType}`);

    const headerVisible = await this.isElementVisible(header, `Header for ${voucherType}`);
    if (headerVisible) {
        console.log(`  Successfully opened ${voucherType} voucher`);
    } else {
        console.log(` Header for ${voucherType} not found`);
    }
}

// Click on menu items with validation
async clickOnMenu(menuName) {
    const menuItems = {
        'Sales': this.salesMenu,
        'S_Sales': this.S_SalesMenu,
        'S_CreditNote': this.S_CreditNoteMenu,
        'S_Receipt': this.S_ReceiptMenu,
        'S_Receivables': this.S_ReceivablesMenu,
        'S_Salesorder': this.S_SalesOrdermenu,
        'Purchase': this.purchaseMenu,
        'P_Purchase': this.P_PurchaseMenu,
        'P_DebitNote': this.P_DebitNoteMenu,
        'P_payment': this.P_Payment_Menu,
        'P_Payables': this.P_PayablesMenu,
        'P_PurchaseOrder': this.P_PurchaseOrderMenu,
        'Cash_Bank': this.cashBankMenu,
        'C_Cash': this.C_CashMenu,
        'C_Bank': this.C_BankMenu,
        'Parties': this.partiesMenu,
        'Items': this.itemsMenu,
        'Reports': this.reportsMenu,
        'Configurations': this.configurationsMenu,
        'Tally_Data_Backup': this.tallyBackupMenu
    };

    if (menuName in menuItems) {
        await this.clickElement(menuItems[menuName], menuName);
    } else {
        console.log(` Menu "${menuName}" not found.`);
    }
}

    
    //Opened Method ------

    async waitForPopupText() {
        console.log(" Waiting for Popup Text...");
        await this.popupText.waitFor({ state: 'visible', timeout: 10000 });
        console.log(" Popup Text is visible.");
    }

    async getPopupTextContent() {
        return await this.popupText.textContent();
    }

    async isDownloadButtonVisible() {
        return await this.downloadAppButton.isVisible();
    }

    async isDownloadButtonEnabled() {
        if (!(await this.isDownloadButtonVisible())) {
            console.log(" Download Button is NOT visible. Skipping enabled check.");
            return false;
        }
        return await this.downloadAppButton.isEnabled();
    }

    async waitForDownloadButton() {
        console.log(" Waiting for Download Button...");
        try {
            await this.downloadAppButton.waitFor({ state: 'visible', timeout: 10000 });
            console.log(" Download Button is now visible.");
        } catch (error) {
            console.error(" Timeout: Download Button did not appear within 10 seconds.");
        }
    }

    async getDownloadButtonText() {
        return await this.downloadAppButton.textContent();
    }

    async logout1() {
        console.log(" Logging out...");
        await this.logoutMenu.click()
        await this.logoutT.click()  
        console.log(" Successfully logged out.");
    }     




    


    async gotoLoginPage() {
       // console.log(` Navigating to login page: ${this.serverURL}`);
        await this.page.goto(this.serverURL); // Explicitly use baseURL
        
      }  
    async login(mobilenumber, otp1, otp2, otp3, otp4) {
      //  await this.page.locator("//button[@class='bg-primary font-semibold text-white py-1.5 px-4 992:px-6 border-0 rounded cursor-pointer text-sm 992:text-base max-md:hidden']").click()
      //  await this
        await this.page.getByPlaceholder(this.nobilenumberinput, { exact: true }).click();
        await this.page.getByPlaceholder(this.nobilenumberinput, { exact: true }).fill(mobilenumber);
        await this.page.locator(this.green).press(this.arrow);
        await this.page.waitForTimeout(2000);
        await this.page.locator(this.procedbutton).click();
//await this.page.locator("//button[normalize-space()='Proceed']").click();
       await this.page.waitForSelector(this.otpinput1, { timeout: 5000 });
        await this.page.locator(this.otpinput1).fill(otp1);
        await this.page.locator(this.otpinput2).fill(otp2);
        await this.page.locator(this.otpinput3).fill(otp3);
        await this.page.locator(this.otpinput4).fill(otp4);
        await this.page.locator(this.green).press(this.arrow); 
        await this.page.waitForTimeout(1000);
         

    }

    async logoutM() {
        try {
            if (!this.page.isClosed()) {
                await this.page.waitForTimeout(3000);
                await this.page.locator(this.profiledropdown1).click();
                await this.page.waitForTimeout(5000);
                await this.page.waitForSelector(this.logout, { timeout: 5000 });
                await this.page.waitForTimeout(3000);
                await this.page.locator(this.logout).click();
                await this.page.waitForLoadState('load');
            }
        } catch (error) {
            console.error('Error during logout:', error.toString());
        }
    } 
  
  //Items Page Methods  - 
         
      async clickitem(){
       await this.page.waitForTimeout(1000);
      await this.page.locator(this.itemmod).click();
        } 

    async createitemN(itemname,HSNCODE,unit) { 

    await this.page.locator(this.additem).click();
    await this.page.getByPlaceholder(this.stockinput).click();
    await this.page.getByPlaceholder(this.stockinput).press( this.caps);
    await this.page.getByPlaceholder(this.stockinput).fill(itemname);
    await this.page.locator(this.HSNinput).click();
    //await this.page.getByPlaceholder(this.HSNinput).press(this.caps);
    await this.page.waitForTimeout(2000);  
    await this.page.locator(this.HSNinput).fill(HSNCODE);  
    await this.page.locator(this.selecitemunit).
    selectOption(unit);
    await this.page.waitForTimeout(2000);
    await this.page.locator(this.createitem).click();  
  
    
          }     

    async deleleitems(itemname){
     await this.page.getByPlaceholder(this.search).click();
     await this.page.getByPlaceholder(this.search).fill(itemname);
     await this.page.getByPlaceholder(this.search).press(this.arrow);
     await this.page.waitForTimeout(2000);
     await this.page.locator(this.itemdelete13).click(); 
   // await this.page.waitForSelector(this.itemdelete13, { state: 'detached' });
    await this.page.getByPlaceholder(this.search).fill(itemname);
    //const itemExists = await this.page.getByText(itemname).isVisible();
    

   // const itemExists = await this.page.locator(`text=${itemname}`).isVisible();
    //expect(itemExists).toBeFalsy();  // The item should not be found  
   }   
   
    async update1item(itemname,HSNCODE,unit){ 
    await this.page.waitForTimeout(2000);  
   
   await this.page.locator(this.itemselect).nth(0).click();
    await this.page.getByPlaceholder(this.stockinput).fill('');
    await this.page.getByPlaceholder(this.stockinput).fill(itemname);
    await this.page.locator(this.HSNinput).click();
    //await this.page.getByPlaceholder(this.HSNinput).press(this.caps);
    await this.page.waitForTimeout(2000);  
    await this.page.locator(this.HSNinput).fill(HSNCODE);  
    await this.page.locator(this.selecitemunit).selectOption(unit);
   // await this.page.locator(this.itemselect).click(); 
    await this.page.locator(this.updateitem).click(); 
   

       }  
       async searchitem1(itemname){   
       await this.page.getByPlaceholder(this.search).click(); 
       await this.page.waitForTimeout(2000); 
       await this.page.getByPlaceholder(this.search).fill(itemname);
       await this.page.waitForTimeout(3000);
       await this.page.getByPlaceholder(this.search).press( this.arrow)
       await this.page.waitForTimeout(3000);
       await this.page.getByPlaceholder(this.search).press(this.enter) ; 
       }
    async searchitem(itemname){    
    await this.page.waitForTimeout(3000);  
    await this.page.locator(this.itemmod).click();
    await this.page.waitForTimeout(3000); 
    await this.page.getByPlaceholder(this.search).click(); 
    await this.page.waitForTimeout(5000); 
    await this.page.getByPlaceholder(this.search).press(this.caps);
    await this.page.getByPlaceholder(this.search).fill(itemname);
    await this.page.waitForTimeout(3000);
    await this.page.getByPlaceholder(this.search).press( this.arrow)
    await this.page.waitForTimeout(3000);
    await this.page.getByPlaceholder(this.search).press(this.enter) ;   
    
    
       }
    
        
    //Party Methods
           
    
        async clickparty(){
            await this.page.locator(this.partiesmod).click();
        }
             async partycreate(ledgername,postalAddress){
             await this.page.locator(this.addparty).click();  
             await this.page.waitForTimeout(3000); 
             await this.page.getByPlaceholder(this.ledgerinput).click(); 
             await this.page.waitForTimeout(3000);  
             await this.page.getByPlaceholder( this.ledgerinput).press(this.caps); 
             await this.page.waitForTimeout(3000); 
             await this.page.getByPlaceholder(this.ledgerinput).fill(ledgername);
             await this.page.waitForTimeout(3000); 
             await this.page.getByPlaceholder(this.ledgergroupInput).click()
             await this.page.waitForTimeout(3000); 
             await this.page.getByText(this.ledgergroupselectoption).click();
             await this.page.waitForTimeout(3000); 
             await this.page.keyboard.press(this.arrowdown);
             await this.page.waitForTimeout(3000);  // Navigate to the correct option
             await this.page.keyboard.press(this.enter);
             await this.page.waitForTimeout(3000); 
             await this.page.locator(this.state1).first().selectOption(this.statename);
             await this.page.waitForTimeout(3000); 
             await this.page.getByPlaceholder(this.postalAddress1).click();
             await this.page.waitForTimeout(3000); 
             await this.page.getByPlaceholder(this.postalAddress1).press(this.caps);
             await this.page.waitForTimeout(3000); 
             await this.page.getByPlaceholder(this.postalAddress1).fill(postalAddress); 
             await this.page.waitForTimeout(3000); 
             await this.page.locator(this.createpartybutton).click();   
             await this.page.waitForTimeout(3000);  

        }
        async searchparty1(ledgername){
           await this.page.getByPlaceholder(this.search).press(this.caps);
          await this.page.getByPlaceholder(this.search).fill(ledgername);
           await this.page.getByPlaceholder(this.search).press( this.arrow)
           await this.page.getByPlaceholder(this.search).press(this.enter)
    
             }

    
    
             // Delete party
    
             async deleteparty(ledgername){   
             await this.page.getByPlaceholder(this.search).click();
             await this.page.getByPlaceholder(this.search).fill(ledgername);
             await this.page.getByPlaceholder(this.search).press( this.arrow);
             await this.page.waitForSelector(this.deleteButton, { timeout: 5000 });
             await this.page.locator(this.deleteButton).click();
             await this.page.waitForTimeout(1000);
            // await this.page.locator(this.yoeshh).click(); 
             await this.page.waitForTimeout(3000); 

             }
           
        
               async update1party(ledgername){ 
                await this.page.locator( this.partyitem).click();
             await this.page.getByPlaceholder(this.ledgerinput).fill('');
             await this.page.waitForTimeout(2000); 
             await this.page.getByPlaceholder(this.ledgerinput).fill(ledgername);
             await this.page.waitForTimeout(2000); 
             await this.page.locator(this.updateparty).click();
             await this.page.waitForTimeout(2000); 
    
             
           }
           // Search party
           async searchparty(ledgername){    
    
        await this.page.waitForTimeout(3000);  
        await this.page.locator(this.partiesmod).click();
        await this.page.waitForTimeout(3000); 
    
        await this.page.getByPlaceholder(this.search).click(); 
        await this.page.waitForTimeout(3000); 
        await this.page.getByPlaceholder(this.search).press(this.caps);
        await this.page.getByPlaceholder(this.search).fill(ledgername);
        await this.page.getByPlaceholder(this.search).press( this.arrow)
       await this.page.getByPlaceholder(this.search).press(this.enter) ;   
    
           }





    
          //Bank Page Methods  -
             async printBankName(){ 
                // await this.page.locator(this.reportsMenu).click();
                const BankNameVisible = await this.BankName1.isVisible();
                if (BankNameVisible) {
                    const BankNameText = await this.BankName1.innerText();
                    console.log("BankNameText:", BankNameText, );
                    return { visible: true, text: choosePlanpOpupText };
    
                } 
                else {
                    console.log(" Bank Name not found." ,);
                    return { visible: false, text: null };
                }

            }


            async printBankBalance(){ 
                // await this.page.locator(this.reportsMenu).click();
                const BankBalanceVisible = await this.BankBalance1.isVisible();
                if (BankBalanceVisible) {
                    const BankBalanceText = await this.BankBalance1.innerText();
                    console.log("BankNameText:", BankBalanceText, );
                    return { visible: true, text:BankBalanceText};
    
                } 
                else {
                    console.log(" Bank Name not found." ,);
                    return { visible: false, text: null };
                }
            }

                async PrintSelectedDate(){
                    // await this.page.locator(this.reportsMenu).click();
                    const BankDateVisible = await this.BankDate.isVisible();
                    if (BankDateVisible) {
                        const BankDateText = await this.BankDate.innerText();
                        console.log("BankNameText:", BankDateText, );
                        return { visible: true, text:BankDateText  };
        
                    } 
                    else {
                        console.log(" Bank Name not found." ,);
                        return { visible: false, text: null };
                    }
                }

                    async ClickOnViewPdf(){
                        const BankBalanceVisible = await this.BankBalance1.isVisible();
                        if (BankBalanceVisible) {
                            await this.BankBalance1.click();
                          await  this.viewpdf .click();
                            console.log("Clicked ON View PDF " , );
                            return { visible: true, };
                        }
                            else {
                                console.log(" Bank Name not found - Not Able to Click on View PDF." ,);
                                return { visible: false, text: null };
                            }
    
                }
              















             
                //Cash Page Methods  -

                async printCashName() { 
                    const cashNameVisible = await this.cashName1.isVisible();
                    if (cashNameVisible) {
                        const cashNameText = await this.cashName1.innerText();
                        console.log("CashNameText:", cashNameText, );
                        return { visible: true, text: cashNameText };
                    } else {
                        console.log("Cash Name not found.", );
                        return { visible: false, text: null };
                    }
                }
                
                async printCashBalance() { 
                    const cashBalanceVisible = await this.cashBalance1.isVisible();
                    if (cashBalanceVisible) {
                        const cashBalanceText = await this.cashBalance1.innerText();
                        console.log("CashBalanceText:", cashBalanceText, );
                        return { visible: true, text: cashBalanceText };
                    } else {
                        console.log("Cash Balance not found.", );
                        return { visible: false, text: null };
                    }
                }
                
                async printSelectedCashDate() {
                    const cashDateVisible = await this.cashDate.isVisible();
                    if (cashDateVisible) {
                        const cashDateText = await this.cashDate.innerText();
                        console.log("CashDateText:", cashDateText, );
                        return { visible: true, text: cashDateText };
                    } else {
                        console.log("Cash Date not found.", );
                        return { visible: false, text: null };
                    }
                }
                
                async clickOnViewCashPdf() {
                    const cashBalanceVisible = await this.cashBalance1.isVisible();
                    if (cashBalanceVisible) {
                        await this.cashBalance1.click();
                        await this.viewPdf.click();
                        console.log("Clicked ON View Cash PDF", );
                        return { visible: true };
                    } else {
                        console.log("Cash Balance not found.", "Not Able to View PDF" ,);
                        return { visible: false, text: null };
                    }
                }
               








                
          //Tally Data Backup - 
          async TallyDataBackupAvailable() {
            const TallyDataBackupDateVisible = await this.LastBackupDate1.isVisible();
            if (TallyDataBackupDateVisible) {
                console.log("Tally Data Backup is available. ");
                return { visible: true };
            } else {
                console.log("Tally Data Backup is not available. ");
                return { visible: false };
            }
          }
          async TallyDataBackupData() {
            const TallyDataBackupDateVisible = await this.LastBackupDate1.isVisible();
            if (TallyDataBackupDateVisible) {
               // const  L1 = await this.LastBackupDateLabel
               // const  L2 = await this.fileNamelAbel
               // const  L3 = await this.ActionLabel
                const Data1Text = await this.LastBackupDate1.innerText();
                const Data2Text = await this.LastBackfilename1.innerText();
                const Data3Text = await this.LastBackupDate2.innerText();   
                const Data4Text = await this.LastBackfilename2.innerText();
                const Data5Text = await this.LastBackupDate3.innerText();
                const Data6Text = await this.LastBackfilename3.innerText();
                await this.gmailbutton.click();
              //  const popupText = await this.popupTexttally.innerText();
                console.log("TallyBackupText:", Data1Text,Data2Text,Data3Text,Data4Text ,Data5Text, Data6Text,);
                return { visible: true, text: Data1Text,Data2Text,Data3Text,Data4Text,Data5Text,Data6Text };

            } 
            else {
                console.log("Tally Backup Data not found." ,);
                return { visible: false, text: null };
            }

        }
        async TallyDataBackupPopup() {
            const isBackupDateVisible = await this.LastBackupDate1.isVisible();
            if (isBackupDateVisible) {
                await this.gmailbutton.click();
        
                try {
                    // Wait for popup to appear within 2 seconds
                    await this.popupTexttally.waitFor({ state: 'visible', timeout: 2000 });
        
                    const popupText = await this.popupTexttally.textContent(); // safer than innerText
                    console.log("Popup Message:", popupText?.trim());
        
                    return { visible: true, popupText: popupText?.trim() };
                } catch (error) {
                    console.log("Popup message not visible in time.");
                    return { visible:+ true, popupText: null }; // Gmail clicked, but popup missed
                }
            } else {
                console.log("Tally Data Backup is not available.");
                return { visible: false };
            }
        }
        
           
          
     
        
async tallybackupclick() {
    await this.page.waitForTimeout(3000); 
    await this.tallybackup.click();

}
  
async CashClick() {

    await this.page.waitForTimeout(3000); 
    await this.cashBankMenu1.click();
    await this.page.waitForTimeout(1000); 
    await this.C_CashMenu1.click();

    }
    async BankClick() {
        await this.page.waitForTimeout(3000); 
        await this.cashBankMenu1.click();
        await this.C_BankMenu1.click();
        await this.page.waitForTimeout(1000);
        
        }
     
    /*** 🔹 2️⃣ Get Company Details ***/
    async getSelectedCompany() {
        await this.selectedCompany.waitFor(); // Ensure element is visible
        const selectedCompanyText = await this.selectedCompany.innerText();
        console.log(`✔ Selected Company: ${selectedCompanyText.trim()}`);
        return selectedCompanyText.trim();
    }

    /*** 🔹 2️⃣ Get Available Companies ***/
    async getAvailableCompanies() {
        await this.dropdownButton.click(); // 
        await this.page.waitForTimeout(500); // Small delay to allow rendering

        const companyNames = (await this.companyList.allInnerTexts()).map(name => name.trim());
       // console.log(' Available Companies:', companyNames);
        return companyNames;
    }

    /*** 🔹 3️⃣ Select Target Company ***/
    async selectCompany(targetCompany = 'LiveKeeping Testing') {
       // console.log(`🔹 Looking for company: ${targetCompany}`);
     await this.page.waitForTimeout(2000); 
        // Open dropdown
        await this.dropdownButton.click();
       // await this.page.waitForTimeout(1000); // Ensure dropdown fully renders
    
        // Get list of available companies
        const companyNames = await this.getAvailableCompanies();

        console.log(` Available Companies: ${companyNames.join(", ")}`);
    
        if (companyNames.includes(targetCompany)) {
            console.log(` Found '${targetCompany}' in the dropdown.`);
    
            // Ensure element is visible before clicking
            const companyElement = this.page.getByText(targetCompany, { exact: true });
            await companyElement.waitFor({ state: 'visible', timeout: 3000 });
    
            // Click on the company
            await companyElement.click();
            await this.page.waitForTimeout(1500); // Ensure selection registers
    
            // Verify selection
            const selectedCompanyRaw = await this.getSelectedCompany();
            const selectedCompany = selectedCompanyRaw ? selectedCompanyRaw.trim() : '';
    
            if (selectedCompany.toLowerCase() === targetCompany.toLowerCase()) {
                console.log(`  '${selectedCompany}' selected.`);
            } else {
                console.log(` ERROR: Expected '${targetCompany}', but got '${selectedCompany}'`);
            }
        } else {
            throw new Error(` ERROR: '${targetCompany}' not found in dropdown.`);
        }
    }
    async selectCompany1(targetCompany) {
        // console.log(`🔹 Looking for company: ${targetCompany}`);
      await this.page.waitForTimeout(2000); 
         // Open dropdown
      await this.dropdownButton.click();
        // await this.page.waitForTimeout(1000); // Ensure dropdown fully renders
     
         // Get list of available companies
         const companyNames = await this.getAvailableCompanies();
 
         console.log(` Available Companies: ${companyNames.join(", ")}`);
     
         if (companyNames.includes(targetCompany)){
             console.log(` Found '${targetCompany}' in the dropdown.`);
     
             // Ensure element is visible before clicking
             const companyElement = this.page.getByText(targetCompany, { exact: true });
             await companyElement.waitFor({ state: 'visible', timeout: 3000 });
     
             // Click on the company
             await companyElement.click();
             await this.page.waitForTimeout(1500); // Ensure selection registers
     
             // Verify selection
             const selectedCompanyRaw = await this.getSelectedCompany();
             const selectedCompany = selectedCompanyRaw ? selectedCompanyRaw.trim() : '';
     
             if (selectedCompany.toLowerCase() === targetCompany.toLowerCase()) {
                 console.log(`  '${selectedCompany}' selected.`);
             } else {
                 console.log(` ERROR: Expected '${targetCompany}', but got '${selectedCompany}'`);
             }
         } else {
             throw new Error(` ERROR: '${targetCompany}' not found in dropdown.`);
         }
     }
    
    
}
    




    
    


    
