
export class BackEntry {

    constructor(){

       this.MyEntries = "//span[text()='My Entries']";
       this.EntriesList = "//span[text()='My Entries']//following :: ul[1]//li//a";

       // locators for Quotation,SI,SO,PI,PO,CN,DD ~
       this.VoucherType = "//input[@placeholder='Select Type']";
       this.Party = "//input[@placeholder='Select Party']";
       this.PartyList = ".partynameleftsearchabledrpdwnRechanges p";
       this.Ledger = "//input[contains(@placeholder,'Select Ledger')]";
       this.EnterLedger = "";
       this.VoucherNo_2 = "//label[@class='voucherNumberLabel']//following-sibling :: p[1]";
       this.GrandTotal = "//td[text()='Grand Total']//following-sibling :: td";
       this.LedgerList = ".ledgertypeinnerdropdownRechanges p";
       this.VoucherInputBox = ".VoucherNumberNewEntryRechanges p:nth-of-type(1)";
       this.PencilIcon = "p.PencilIconRight a";
       this.ReferenceNo = "//span[text()='Reference Number']//following-sibling :: input";
       this.ReferenceDate = "//span[text()='Reference Date']//following-sibling :: div//input";
       this.DefaultRadio = "//label[contains(text(),'Default')]";
       this.CustomRadio = "//label[contains(text(),'Custom')]";
       this.Prefix = "//input[contains(@placeholder,'Prefix')]";
       this.VoucherNo_1 = "//input[contains(@placeholder,'Voucher no')]";
       this.VoucherNoVal = ".VoucherNumberNewEntryRechanges p:nth-of-type(1)";
       this.Suffix = "//input[contains(@placeholder,'Suffix')]";
       this.ReferenceType = "//input[@placeholder='Search...']";
       this.ReferenceTypeList = ".QuotationEditVoucherBoxRechanges ul li";
       this.CancelButton = "button.VoucherCancelButtonRechanges";
       this.SaveButton = "button.VoucherSaveButtonRechanges";
       this.Items = "//input[@placeholder='Search Item']";
       this.ItemsList = ".itemsnamewithhsnRechanges h6";
       this.ItemTableRows = ".TableMiddleBackEntryRechanges tbody tr";
       this.ItemTableHeader = ".TableMiddleBackEntryRechanges thead tr th"; //
       this.Quantity = "(//div[@class='InnerTableBackEntrytdDivRechanges']/input)[1]";
       this.Rate = "(//div[@class='InnerTableBackEntrytdDivRechanges']/input)[2]";
       this.Discount = "(//div[@class='InnerTableBackEntrytdDivRechanges']/input)[3]";
       this.Select = "(//select)[1]";  // used for quotation module godown
       this.SelectGodown = "//select/option[text()='Select Godown']"; // used for quotation module godown
       this.Godown = "//input[@placeholder='Search godown']";
       this.GodownList = ".TableItemsserachableDropdownRechanges >ul >li";
       this.Description = "//textarea[@placeholder='Enter Notes']";
       this.Amount = "//input[@placeholder='0.00']";
       this.Date = "(//div[@class='vdp-datepicker']//input)[1]";
       this.CalenderMonth = "(//span[contains(@class,'day__month_btn')])[1]";
       this.CalenderPrev = "(//span[@class='day__month_btn up']//preceding-sibling :: span[@class='prev'])[1]";
       this.CalenderNext = "(//span[@class='day__month_btn up']//following-sibling :: span[@class='next'])[1]";
       this.CalenderDates = "//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'day blank'))]";
       this.TaxIncl = ".TaxInclusivecheckboxRechanges input#customCheckbox";
       this.ItemSectionAdder = ".NewItemNewBackEtryRechanges .fa-plus";
       this.NarrationArrow = ".NarrationLabelCloseRechanges i";
       this.Narration = ".TextareaNarrationRechanges textarea";
       this.AdvSetting = ".AdvanceSettingsFirstCaptionRechanges i";
       this.AdvHeaders = ".advancedSetingsulRechanges li a";
       this.AddTaxes = "//span[contains(@class,'newaddplus') and normalize-space(text())='Add Taxes']";
       this.AddTaxSection = "//div[contains(@class,'TaxesBGwhiteboxRechanges')][1]//table";
       this.AddOtherLedgers = "//span[contains(@class,'newaddplus') and normalize-space(text())='Add Other Ledgers']";
       this.AddOtherLedgersSection = "//div[contains(@class,'TaxesBGwhiteboxRechanges')][2]//table";
       this.OtherLedgers = "(//span[text()='Other Ledger']//following-sibling :: input)[1]"; //"//input[@placeholder='Ledger Name']";
       this.SelectLedgers = "//input[contains(@placeholder,'Select Ledgers')]";  //
       this.OtherLedgersList = ".itemsnamewithhsnRechanges h6";
       this.Taxes = "//input[@placeholder='Taxes']";
       this.Igsts = "//input[@placeholder='Select IGST Ledger']";
       this.Cgsts = "//input[@placeholder='Select CGST Ledger']";
       this.Sgsts = "//input[@placeholder='Select SGST Ledger']";
       this.TaxAmounts = "//input[@placeholder='Amount']";   // ALSO USED FOR LEDGER AMT INPUTS
       this.OriginalInvoiceNo = "//span[text()='Original Invoice No.']//following-sibling :: input";
       this.OriginalInvoiceDate = "//span[text()='Date']//following-sibling :: div//input";
       this.allTaxesList = ".TaxSelectoptionDropdownRechanges li h6";
       this.CreateVoucher = ".CreateVoucherButtonBottomRechanges";
       this.Warns = "//div[contains(@class,'qrl_error_box')]";
       this.WarnMessages = "//div[contains(@class,'qrl_error_box')]//p";
       this.UpdateVoucher = "//button[contains(text(),'Update Voucher')]";
       this.inputWarns = "span.error-validation";
       this.inputWarn_1 = "span.error-validation:nth-of-type(1)"; // ex.tx type req
       this.inputWarn_2 = "span.error-validation:nth-of-type(2)";  // ex. tx amt req
       this.trashButton = " i.fa-trash";  // mingles with other CSS selectors  // ADD SOME SPACE BEFORE WHEN USING CSS WHILE CONCAT OTHER CSS SELECTORS...
       this.trashButtonX = "//i[@class='fa fa-trash']"; // mingles with other xpath selectors
       this.totalCalSection = "//div[contains(@class,'InnerSubTotalBoxes')]//tr";
       // for debit note
       this.ReasonForReturn = "//input[@placeholder='Select Reason for return']";
       this.ReasonList = ".OtherTypeSearchDropdownRechanges ul > li";
       this.TransferReturnNo = "//span[text()='Transfer Return Number']//following-sibling :: input";
       this.TransferDate = "//input[@placeholder='Transfer Date']";
       this.TransDateMonth = "(//span[contains(@class,'day__month_btn')])[2]";
       this.TransMonthPrev = "(//span[@class='day__month_btn up']//preceding-sibling :: span[@class='prev'])[2]";
       this.TransMonthNext = "(//span[@class='day__month_btn up']//following-sibling :: span[@class='next'])[2]";
       this.TransMonthDates = "(//div[@class='vdp-datepicker__calendar'])[4]//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'day blank'))]";

       //concat after with the respective inputbox if it is xpath ~
       this.inputBoxClearButton = "//following-sibling:: button[@class='inputcrossiconRechanges']";
       //Css Locs ~
       this.itemsCss = "input[placeholder='Search Item']";
       //QRDA - inputs (but we use Qty,Rate,Disc,Amount)
       this.qrdaCss = "div[class='InnerTableBackEntrytdDivRechanges'] input";
       this.selectCss = "select";  // used for quotation module godown

       this.descCss = "textarea[placeholder='Enter Notes']";
       this.amtCss = "input[placeholder='0.00']";
       this.txinclCss = ".TaxInclusivecheckboxRechanges input#customCheckbox";

       // locators for Journal,Contra ~
       this.jrnl_VoucherType = "//input[@placeholder='Journal']";
       this.jrnl_VoucherList = "//input[@placeholder='Journal']/following-sibling :: div";
       this.jrnl_UpdateButton = "//button[contains(text(),'Update Journal')]";

       this.ctra_VoucherType = "//input[@placeholder='Contra']";
       this.ctra_VoucherList = "//input[@placeholder='Contra']/following-sibling :: div";
       this.ctra_UpdateButton = "//button[contains(text(),'Update Contra')]";

       this.jc_VoucherNo = "//label[text()='Voucher Number']//following :: input[1]";
       this.jc_Date = "//input[@placeholder='Date']";
       this.jc_AddParticularPlusIcon = "table tr button .fa-plus";
       this.jc_AddParticularList = "//table/tr[@class='inventory_table_tr']//following-sibling :: tr"; 
       this.jc_Type = "//select[contains(@class,'journal_select')]";
       this.jc_PartyName = "//td//input[@name='dropdown']";  //old: //input[@placeholder= 'Select Party Name']";
       this.jc_PartyNameList = "//input[@placeholder= 'Select Party Name']//following-sibling :: div//div";
       this.jc_Amount = "//input[@placeholder='Amount']";
       this.jc_TrashButton = "//button/*[contains(@class, 'fa-trash')]";
       this.jc_Narration = "//textarea[@placeholder='Narration']";

       this.jc_CalenderMonth = "//span[contains(@class, 'day__month_btn up')]";
       this.jc_prev = "(//span[@class='prev'])[1]";
       this.jc_next = "(//span[@class='next'])[1]";
       this.jc_dates = "(//div[@class='vdp-datepicker__calendar'])[1]//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'blank'))]";
       this.jrnl_createJournal = "//button[contains(text(),'Create Journal')]";
       this.ctra_createContra = "//button[contains(text(),'Create Contra')]";
       
       //locators for Receipt / Payment ~
       this.rp_VoucherType = "//div[text()='Voucher Type']//following-sibling :: div//input";
       this.rp_VoucherList = "//div[text()='Voucher Type']//following-sibling :: div//input//following-sibling :: div";
       this.rp_VoucherNo = "//div[text()='Voucher Number']//following-sibling :: input";
       this.rp_PartyName = "//div[contains(text(), 'Select Party Name')]//following-sibling :: div//input";
       this.rp_PartyList = "//div[contains(text(), 'Select Party Name')]//following-sibling :: div//input//following-sibling :: *//div[@class='dropdown-item']";
       this.rp_Date = "(//input[@placeholder='Date'])[1]";
       this.rp_CalenderMonth = "(//span[contains(@class,'day__month_btn')])[1]";
       this.rp_CalenderNext = "(//span[@class='day__month_btn up']//following-sibling :: span[@class='next'])[1]";
       this.rp_CalenderPrev = "(//span[@class='day__month_btn up']//preceding-sibling :: span[@class='prev'])[1]";
       this.rp_CalenderDates = "(//div[@class='vdp-datepicker__calendar'])[1]//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'day blank'))]";
     
       this.rp_TransactionType = "//select";
       this.rp_SelectLedger = "//div[contains(text(), 'Select ledger')]//following-sibling :: div//input";
       this.rp_LedgerList = "//div[contains(text(), 'Select ledger')]//following-sibling :: div//input//following-sibling ::*//div[@class='dropdown-item']";
       this.rp_ClosingBalance = "//input[@placeholder='Closing Balance']";
       this.rp_Amount = "(//input[@placeholder='Amount'])[1]";
       this.rp_Narration = "//input[@placeholder='Enter Narration']";
       
       this.CreateReceipt = "//button[contains(text(),'Create Receipt')]";
       this.UpdateReceipt = "//button[contains(text(),'Update Receipt')]";
       this.CreatePayment = "//button[contains(text(),'Create Payment')]";
       this.UpdatePayment = "//button[contains(text(),'Update Payment')]";

       // rp Bank Details ~
       this.rp_ChequeNo = "//input[@placeholder='Cheque Number']";
       this.rp_SelectBank = "//input[@placeholder='select bank']";
       this.rp_BankList = "//input[@placeholder='select bank']//following-sibling ::*//li";
       this.rp_BankAccNo = "//input[@placeholder='Bank Account Number']";
       this.rp_InstrumentNo = "//input[@placeholder='Instrument No']";
       this.rp_BankDate = "(//input[@placeholder='Date'])[2]"
       this.rp_BankCalenderMonth = "(//span[contains(@class,'day__month_btn')])[2]";
       this.rp_BankCalenderNext = "(//span[@class='day__month_btn up']//following-sibling :: span[@class='next'])[2]";
       this.rp_BankCalenderPrev = "(//span[@class='day__month_btn up']//preceding-sibling :: span[@class='prev'])[2]";
       this.rp_BankCalenderDates = "(//div[@class='vdp-datepicker__calendar'])[4]//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'day blank'))]";

       //rp Bill fields ~
       this.rp_AddBill = "//a[text()='Add Bill']";  // link
       this.rp_FixedAmount = "(//input[@placeholder='Amount'])[2]";
       this.rp_TableRowAmount = "//input[@placeholder='Amount']";
       this.rp_CurrentOutstanding = "//h4[text()='Add Bills']//following-sibling ::div[2]";
       this.rp_TableRows = "//tbody/tr";  // also used for displayed added bill ~
       // rp Radios ~
       this.AgstRef = "//label[contains(text(), 'Agst Ref')]";
       this.NewRef = "//label[contains(text(), 'New Ref')]";
       this.BillAddButton = "//button[contains(text(),'Add')]";
       this.AddBillsClose = "//button[@class='close']";
       // rp Bill Warns ~
       this.rp_Warn = "div.addreceipterrormessage p";

       //rp Bill fields after added ~
       this.BillRows = "//table//tr";
       this.BillRemover = "//a/i";
       // rp On Account ~
       this.rp_OnAccountMsg = "//div[contains(@id,'on_account')]//p";
       this.rp_OnAccountClose = "//button[@class='close']";
       this.rp_OnAccountCancel = "//button[text()='Cancel']";
       this.rp_OnAccountCreate = "//button[text()='Create']";
    
    }

  //adv objects ~   
  advQuote = {   

    buyersdetails: {
        dropdowns: {
              buyersname: ['//input[@placeholder="Buyer\'s Name"]',".TabContentDivMainTabSpace li"], // const [inputSelector, listSelector, paymentType] = buyersConfig;
              country: ['//input[@placeholder="Buyer\'s Country"]',".TabContentDivMainTabSpace li"], //2
              state: ['//input[@placeholder="Buyer\'s State"]', ".TabContentDivMainTabSpace li"],
              registrationtype: ['//input[@placeholder="Registration Type"]', ".TabContentDivMainTabSpace li"],
              placeofsupply: ['//input[@placeholder="Place of Supply"]', ".TabContentDivMainTabSpace li"],
        },
        inputfields:{
             postalcode: ["(//input[@placeholder='Postal Code'])[1]","Postal Code"], // 1
             gstinuin: ["(//input[@placeholder='GSTIN'])[1]","GSTIN/UIN"],  //
             address: ["(//textarea[@placeholder='Address'])[1]","Address"] //
         },
    },
    consigneedetails:{
        dropdowns:{
           consigneename: ['//input[@placeholder="Consignee Name"]', ".TabContentDivMainTabSpace li"], //2
           country: ['//input[@placeholder="Consignee Country"]', ".TabContentDivMainTabSpace li"],
           state: ['//input[@placeholder="Consignee State"]', ".TabContentDivMainTabSpace li"]
        },
        inputfields:{
           gstinuin: ["(//input[@placeholder='GSTIN'])[2]","GSTIN/UIN"],  //1
           postalcode: ["(//input[@placeholder='Postal Code'])[2]","Postal Code"],
           address: ["(//textarea[@placeholder='Address'])[2]","Address"]
        } 
    },
    dispatchdetails:{  
        calender:[ "Shipping Date",
                   "(//input[@placeholder='Date'])[1]",
                   "(//div[@class='vdp-datepicker'])[2]//span[@class='day__month_btn up']",
                   "((//div[@class='vdp-datepicker'])[2]//span[@class='prev'])[1]",
                   "((//div[@class='vdp-datepicker'])[2]//span[@class='next'])[1]",
                   "(//div[@class='vdp-datepicker__calendar'])[4]//span[contains(@class,'cell day') and not(contains(@class,'-header'))]"
                 ],//6
        inputfields:{
            dispatchnote: ["//input[@placeholder='Dispatch Note']","Dispatch Note"],  //1
            documentno: ["//input[@placeholder='Document No.']","Document No."],
            billnumber: ["//input[@placeholder='Bill Number']","Bill Number"],
            dispatchthrough: ["//input[@placeholder='Dispatch Through']","Dispatch Through"],
            vehiclenumber: ["//input[@placeholder='Vehicle Number']","Vehicle Number"],
            destination : ["//input[@placeholder='Destination']","Destination"]
        }
    },
    orderdetails:{
         calender:["Order Date",
                   "(//input[@placeholder='Date'])[2]",
                   "(//div[@class='vdp-datepicker'])[3]//span[@class='day__month_btn up']",
                   "((//div[@class='vdp-datepicker'])[3]//span[@class='prev'])[1]",
                   "((//div[@class='vdp-datepicker'])[3]//span[@class='next'])[1]",
                   "(//div[@class='vdp-datepicker__calendar'])[7]//span[contains(@class,'cell day') and not(contains(@class,'-header'))]"
                  ],//6
         inputfields:{
            ordernumber: ["//input[@placeholder='Order Number']","Order Number"],
            modeofpayment: ["//span[contains(text(),'Mode of Payment')]//following-sibling :: input","Mode of Payment"],
            otherreference: ["//span[contains(text(),'Other Reference')]//following-sibling :: input","Other Reference"],
            termsofdelivery: ["//span[contains(text(),'Terms of Delivery')]//following-sibling :: textarea","Terms of Delivery"]
         }
      }
   };

  advSalesInvoice = {

    buyersdetails: {
        dropdowns: {
              buyersname: ['//input[@placeholder="Buyer\'s Name"]',".TabContentDivMainTabSpace li"], // const [inputSelector, listSelector, paymentType] = buyersConfig;
              country: ['//input[@placeholder="Buyer\'s Country"]',".TabContentDivMainTabSpace li"],
              state: ['//input[@placeholder="Buyer\'s State"]', ".TabContentDivMainTabSpace li"],
              registrationtype: ['//input[@placeholder="Registration Type"]', ".TabContentDivMainTabSpace li"],
              placeofsupply: ['//input[@placeholder="Place of Supply"]', ".TabContentDivMainTabSpace li"],
        },
        inputfields:{
             postalcode: ["(//input[@placeholder='Postal Code'])[1]","Postal Code"], //
             gstinuin: ["(//input[@placeholder='GSTIN'])[1]","GSTIN/UIN"],  //
             address: ["(//textarea[@placeholder='Address'])[1]","Address"] //
         },
    },
    consigneedetails:{
        dropdowns:{
           consigneename: ['//input[@placeholder="Consignee Name"]', ".TabContentDivMainTabSpace li"],
           country: ['//input[@placeholder="Consignee\'s Country"]', ".TabContentDivMainTabSpace li"],
           state: ['//input[@placeholder="Consignee\'s State"]', ".TabContentDivMainTabSpace li"]
        },
        inputfields:{
           gstinuin: ["(//input[@placeholder='GSTIN'])[2]","GSTIN/UIN"],
           postalcode: ["(//input[@placeholder='Postal Code'])[2]","Postal Code"],
           address: ["(//textarea[@placeholder='Address'])[2]","Address"]
        } 
    },
    dispatchdetails:{
        calender:["Shipping Date",
                  "(//input[@placeholder='Shipping Date'])[1]",
                  "(//div[@class='vdp-datepicker'])[2]//span[@class='day__month_btn up']",
                  "((//div[@class='vdp-datepicker'])[2]//span[@class='prev'])[1]",
                  "((//div[@class='vdp-datepicker'])[2]//span[@class='next'])[1]",
                  "(//div[@class='vdp-datepicker__calendar'])[4]//span[contains(@class,'cell day') and not(contains(@class,'-header'))]"
                 ],
        inputfields:{
            dispatchnote: ["//input[@placeholder='Note..']","Dispatch Note"],
            documentno: ["//input[@placeholder='Document No.']","Document No."],
            billnumber: ["(//input[@placeholder='Bill Number'])[1]","Bill Number"],
            dispatchthrough: ["//input[@placeholder='Dispatch Through']","Dispatch Through"],
            vehiclenumber: ["//input[@placeholder='Vehicle Number']","Vehicle Number"],
            destination : ["//input[@placeholder='Destination']","Destination"]
        }
    },
    orderdetails:{
         calender:["Order Date",
                   "(//input[@placeholder='Order Date'])[1]",
                   "(//div[@class='vdp-datepicker'])[3]//span[@class='day__month_btn up']",
                   "((//div[@class='vdp-datepicker'])[3]//span[@class='prev'])[1]",
                   "((//div[@class='vdp-datepicker'])[3]//span[@class='next'])[1]",
                   "(//div[@class='vdp-datepicker__calendar'])[7]//span[contains(@class,'cell day') and not(contains(@class,'-header'))]"
                  ],
         inputfields:{
            ordernumber: ["//input[@placeholder='Order Number']","Order Number"],
            modeofpayment: ["//span[contains(text(),'Mode of Payment')]//following-sibling :: input","Mode of Payment"],
            otherreference: ["//span[contains(text(),'Other Reference')]//following-sibling :: input","Other Reference"],
            termsofdelivery: ["//span[contains(text(),'Terms of Delivery')]//following-sibling :: textarea","Terms of Delivery"]
        }
     },
    ewaybills:{
         calender:["eWay Bill Date",
                   "//input[@placeholder='']",
                   "(//div[@class='vdp-datepicker'])[4]//span[@class='day__month_btn up']",
                   "((//div[@class='vdp-datepicker'])[3]//span[@class='prev'])[1]",
                   "((//div[@class='vdp-datepicker'])[4]//span[@class='next'])[1]",
                   "(//div[@class='vdp-datepicker__calendar'])[10]//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'day blank'))]"
                  ],
         inputfields:{
            ewaybillnumber: ["(//input[@placeholder='Bill Number'])[2]","eWay Bill Number"],
        }
     }
  };

  advSalesOrder = {

    buyersdetails: {
        dropdowns: {
              buyersname: ['//input[@placeholder="Buyer\'s name"]',".TabContentDivMainTabSpace li"], // const [inputSelector, listSelector, paymentType] = buyersConfig;
              country: ['//input[@placeholder="Buyer\'s Country"]',".TabContentDivMainTabSpace li"],
              state: ['//input[@placeholder="Buyer\'s State"]', ".TabContentDivMainTabSpace li"],
              registrationtype: ['//input[@placeholder="Registration Type"]', ".TabContentDivMainTabSpace li"],
              placeofsupply: ['//input[@placeholder="Place of Supply"]', ".TabContentDivMainTabSpace li"],
        },
        inputfields:{
             postalcode: ["(//input[@placeholder='Postal Code'])[1]","Postal Code"], //
             gstinuin: ["(//input[@placeholder='GSTIN'])[1]","GSTIN/UIN"],  //
             address: ["(//textarea[@placeholder='Address'])[1]","Address"] //
         },
    },
    consigneedetails:{
        dropdowns:{
           consigneename: ['//input[@placeholder="Consignee Name"]', ".TabContentDivMainTabSpace li"],
           country: ['//input[@placeholder="Consignee Country"]', ".TabContentDivMainTabSpace li"],
           state: ['//input[@placeholder="Consignee State"]', ".TabContentDivMainTabSpace li"]
        },
        inputfields:{
           gstinuin: ["(//input[@placeholder='GSTIN'])[2]","GSTIN/UIN"],
           postalcode: ["(//input[@placeholder='Postal Code'])[2]","Postal Code"],
           address: ["(//textarea[@placeholder='Address'])[2]","Address"]
        } 
    },
    dispatchdetails:{
        calender:["Shipping Date",
                  "(//input[@placeholder='Select Date'])[1]",
                  "(//div[@class='vdp-datepicker'])[2]//span[@class='day__month_btn up']",
                  "((//div[@class='vdp-datepicker'])[2]//span[@class='prev'])[1]",
                  "((//div[@class='vdp-datepicker'])[2]//span[@class='next'])[1]",
                  "(//div[@class='vdp-datepicker__calendar'])[4]//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'blank'))]"
                 ],
        inputfields:{
            dispatchnote: ["//input[@placeholder='Dispatch Note']","Dispatch Note"],
            documentno: ["//input[@placeholder='Document No.']","Document No."],
            billnumber: ["(//input[@placeholder='Bill Number'])[1]","Bill Number"],
            dispatchthrough: ["//input[@placeholder='Dispatch Through']","Dispatch Through"],
            vehiclenumber: ["//input[@placeholder='Vehicle Number']","Vehicle Number"],
            destination : ["//input[@placeholder='Destination']","Destination"]
        }
    },
    orderdetails:{
         calender:["Order Date",
                   "(//input[@placeholder='Select Date'])[2]",
                   "(//div[@class='vdp-datepicker'])[3]//span[@class='day__month_btn up']",
                   "((//div[@class='vdp-datepicker'])[3]//span[@class='prev'])[1]",
                   "((//div[@class='vdp-datepicker'])[3]//span[@class='next'])[1]",
                   "(//div[@class='vdp-datepicker__calendar'])[7]//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'blank'))]"
                  ],
         inputfields:{
            ordernumber: ["//input[@placeholder='Order Number']","Order Number"],
            modeofpayment: ["//span[contains(text(),'Mode of Payment')]//following-sibling :: input","Mode of Payment"],
            otherreference: ["//span[contains(text(),'Other Reference')]//following-sibling :: input","Other Reference"],
            termsofdelivery: ["//span[contains(text(),'Terms of Delivery')]//following-sibling :: input","Terms of Delivery"]
        }
     }
  };

  advPurchaseInvoice = {

    supplierdetails: {
        dropdowns: {
              buyersname: ['//input[@placeholder="Buyer\'s Name"]',".TabContentDivMainTabSpace li"], // const [inputSelector, listSelector, paymentType] = buyersConfig;
              country: ['//input[@placeholder="Buyer\'s Country"]',".TabContentDivMainTabSpace li"],
              state: ['//input[@placeholder="Buyer\'s State"]', ".TabContentDivMainTabSpace li"],
              registrationtype: ['//input[@placeholder="Registration Type"]', ".TabContentDivMainTabSpace li"],
              placeofsupply: ['//input[@placeholder="Place of Supply"]', ".TabContentDivMainTabSpace li"],
        },
        inputfields:{
             postalcode: ["(//input[@placeholder='Postal Code'])[1]","Postal Code"], //
             gstinuin: ["(//input[@placeholder='GSTIN'])[1]","GSTIN/UIN"],  //
             address: ["(//textarea[@placeholder='Address'])[1]","Address"] //
         },
    },
    consigneedetails:{
        dropdowns:{
           consigneename: ['//input[@placeholder="Consignee Name"]', ".TabContentDivMainTabSpace li"],
           country: ['//input[@placeholder="Consignee Country"]', ".TabContentDivMainTabSpace li"],
           state: ['//input[@placeholder="Consignee State"]', ".TabContentDivMainTabSpace li"]
        },
        inputfields:{
           gstinuin: ["(//input[@placeholder='GSTIN'])[2]","GSTIN/UIN"],
           postalcode: ["(//input[@placeholder='Postal Code'])[2]","Postal Code"],
           address: ["(//textarea[@placeholder='Address'])[2]","Address"]
        } 
    },
    dispatchdetails:{
        calender:["Shipping Date",
                  "(//input[@placeholder='Date'])[1]",
                  "(//div[@class='vdp-datepicker'])[2]//span[@class='day__month_btn up']",
                  "((//div[@class='vdp-datepicker'])[2]//span[@class='prev'])[1]",
                  "((//div[@class='vdp-datepicker'])[2]//span[@class='next'])[1]",
                  "(//div[@class='vdp-datepicker__calendar'])[4]//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'blank'))]"
                 ],
        inputfields:{
            dispatchnote: ["//input[@placeholder='Dispatch Note']","Dispatch Note"],
            documentno: ["//input[@placeholder='Document No.']","Document No."],
            billnumber: ["(//input[@placeholder='Bill Number'])[1]","Bill Number"],
            dispatchthrough: ["//input[@placeholder='Dispatch Through']","Dispatch Through"],
            vehiclenumber: ["//input[@placeholder='Vehicle Number']","Vehicle Number"],
            destination : ["//input[@placeholder='Destination']","Destination"]
        }
    },
    orderdetails:{
         calender:["Order Date",
                   "(//input[@placeholder='Date'])[2]",
                   "(//div[@class='vdp-datepicker'])[3]//span[@class='day__month_btn up']",
                   "((//div[@class='vdp-datepicker'])[3]//span[@class='prev'])[1]",
                   "((//div[@class='vdp-datepicker'])[3]//span[@class='next'])[1]",
                   "(//div[@class='vdp-datepicker__calendar'])[7]//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'blank'))]"
                  ],
         inputfields:{
            ordernumber: ["//input[@placeholder='Order Number']","Order Number"],
            modeofpayment: ["//span[contains(text(),'Mode of Payment')]//following-sibling :: input","Mode of Payment"],
            otherreference: ["//span[contains(text(),'Other Reference')]//following-sibling :: input","Other Reference"],
            termsofdelivery: ["//span[contains(text(),'Terms of Delivery')]//following-sibling :: textarea","Terms of Delivery"]
        }
     }
  };

   advPurchaseOrder = {

    supplierdetails: {
        dropdowns: {
              buyersname: ['//input[@placeholder="Buyer\'s Name"]',".TabContentDivMainTabSpace li"], // const [inputSelector, listSelector, paymentType] = buyersConfig;
              country: ['//input[@placeholder="Buyer\'s Country"]',".TabContentDivMainTabSpace li"],
              state: ['//input[@placeholder="Buyer\'s State"]', ".TabContentDivMainTabSpace li"],
              registrationtype: ['//input[@placeholder="Registration Type"]', ".TabContentDivMainTabSpace li"],
              placeofsupply: ['//input[@placeholder="Place of Supply"]', ".TabContentDivMainTabSpace li"],
        },
        inputfields:{
             postalcode: ["(//input[@placeholder='Postal Code'])[1]","Postal Code"], //
             gstinuin: ["(//input[@placeholder='GSTIN'])[1]","GSTIN/UIN"],  //
             address: ["(//textarea[@placeholder='Address'])[1]","Address"] //
         },
    },
    consigneedetails:{
        dropdowns:{
           consigneename: ['//input[@placeholder="Consignee Name"]', ".TabContentDivMainTabSpace li"],
           country: ['//input[@placeholder="Consignee Country"]', ".TabContentDivMainTabSpace li"],
           state: ['//input[@placeholder="Consignee State"]', ".TabContentDivMainTabSpace li"]
        },
        inputfields:{
           gstinuin: ["(//input[@placeholder='GSTIN'])[2]","GSTIN/UIN"],
           postalcode: ["(//input[@placeholder='Postal Code'])[2]","Postal Code"],
           address: ["(//textarea[@placeholder='Address'])[2]","Address"]
        } 
    },
    dispatchdetails:{
        calender:["Shipping Date",
                  "(//input[@placeholder='Date..'])[1]",
                  "(//div[@class='vdp-datepicker'])[2]//span[@class='day__month_btn up']",
                  "((//div[@class='vdp-datepicker'])[2]//span[@class='prev'])[1]",
                  "((//div[@class='vdp-datepicker'])[2]//span[@class='next'])[1]",
                  "(//div[@class='vdp-datepicker__calendar'])[4]//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'blank'))]"
                 ],
        inputfields:{
            dispatchnote: ["//input[@placeholder='Dispatch Note']","Dispatch Note"],
            documentno: ["//input[@placeholder='Document No.']","Document No."],
            billnumber: ["(//input[@placeholder='Bill Number'])[1]","Bill Number"],
            dispatchthrough: ["//input[@placeholder='Dispatch Through']","Dispatch Through"],
            vehiclenumber: ["//input[@placeholder='Vehicle Number']","Vehicle Number"],
            destination : ["//input[@placeholder='Destination']","Destination"]
        }
    },
    orderdetails:{
         calender:["Order Date",
                   "(//input[@placeholder='Date..'])[2]",
                   "(//div[@class='vdp-datepicker'])[3]//span[@class='day__month_btn up']",
                   "((//div[@class='vdp-datepicker'])[3]//span[@class='prev'])[1]",
                   "((//div[@class='vdp-datepicker'])[3]//span[@class='next'])[1]",
                   "(//div[@class='vdp-datepicker__calendar'])[7]//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'blank'))]"
                  ],
         inputfields:{
            ordernumber: ["//input[@placeholder='Order Number']","Order Number"],
            modeofpayment: ["//span[contains(text(),'Mode of Payment')]//following-sibling :: input","Mode of Payment"],
            otherreference: ["//span[contains(text(),'Other Reference')]//following-sibling :: input","Other Reference"],
            termsofdelivery: ["//span[contains(text(),'Terms of Delivery')]//following-sibling :: input","Terms of Delivery"]
        }
     }
  };

  advCreditNote = {

    buyersdetails: {
        dropdowns: {
              buyersname: ['//input[@placeholder="Buyer\'s Name"]',".TabContentDivMainTabSpace li"], // const [inputSelector, listSelector, paymentType] = buyersConfig;
              country: ['//input[@placeholder="Buyer\'s Country"]',".TabContentDivMainTabSpace li"],
              state: ['//input[@placeholder="Buyer\'s State"]', ".TabContentDivMainTabSpace li"],
              registrationtype: ['//input[@placeholder="Registration Type"]', ".TabContentDivMainTabSpace li"],
              placeofsupply: ['//input[@placeholder="Place of Supply"]', ".TabContentDivMainTabSpace li"],
        },
        inputfields:{
             postalcode: ["(//input[@placeholder='Postal Code'])[1]","Postal Code"], //
             gstinuin: ["(//input[@placeholder='GSTIN'])[1]","GSTIN/UIN"],  //
             address: ["(//textarea[@placeholder='Address'])[1]","Address"] //
         },
    },
    consigneedetails:{
        dropdowns:{
           consigneename: ['//input[@placeholder="Consignee Name"]', ".TabContentDivMainTabSpace li"],
           country: ['//input[@placeholder="Consignee Country"]', ".TabContentDivMainTabSpace li"],
           state: ['//input[@placeholder="Consignee State"]', ".TabContentDivMainTabSpace li"]
        },
        inputfields:{
           gstinuin: ["(//input[@placeholder='GSTIN'])[2]","GSTIN/UIN"],
           postalcode: ["(//input[@placeholder='Postal Code'])[2]","Postal Code"],
           address: ["(//textarea[@placeholder='Address'])[2]","Address"]
        } 
    },
    dispatchdetails:{
        calender:["Shipping Date",
                  "(//input[@placeholder='Select Date'])[1]",
                  "(//div[@class='vdp-datepicker'])[2]//span[@class='day__month_btn up']",
                  "((//div[@class='vdp-datepicker'])[2]//span[@class='prev'])[1]",
                  "((//div[@class='vdp-datepicker'])[2]//span[@class='next'])[1]",
                  "(//div[@class='vdp-datepicker__calendar'])[4]//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'blank'))]"
                 ],
        inputfields:{
            dispatchnote: ["//input[@placeholder='Dispatch Note']","Dispatch Note"],
            documentno: ["//input[@placeholder='Document No..']","Document No."],
            billnumber: ["(//input[@placeholder='Bill Number'])[1]","Bill Number"],
            dispatchthrough: ["//input[@placeholder='Dispatch Through']","Dispatch Through"],
            vehiclenumber: ["//input[@placeholder='Vehicle Number']","Vehicle Number"],
            destination : ["//input[@placeholder='Destination']","Destination"]
        }
    },
    orderdetails:{
         calender:["Order Date",
                   "(//input[@placeholder='Select Date'])[2]",
                   "(//div[@class='vdp-datepicker'])[3]//span[@class='day__month_btn up']",
                   "((//div[@class='vdp-datepicker'])[3]//span[@class='prev'])[1]",
                   "((//div[@class='vdp-datepicker'])[3]//span[@class='next'])[1]",
                   "(//div[@class='vdp-datepicker__calendar'])[7]//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'blank'))]"
                  ],
         inputfields:{
            ordernumber: ["//input[@placeholder='Order Number']","Order Number"],
            modeofpayment: ["//span[contains(text(),'Mode of Payment')]//following-sibling :: input","Mode of Payment"],
            otherreference: ["//span[contains(text(),'Other Reference')]//following-sibling :: input","Other Reference"],
            termsofdelivery: ["//span[contains(text(),'Terms of Delivery')]//following-sibling :: input","Terms of Delivery"]
        }
     }
  };


  advDebitNote = {

    buyersdetails: {
        dropdowns: {
              buyersname: ['//input[@placeholder="Buyer\'s Name"]',".TabContentDivMainTabSpace li"], // const [inputSelector, listSelector, paymentType] = buyersConfig;
              country: ['//input[@placeholder="Buyer\'s Country"]',".TabContentDivMainTabSpace li"],
              state: ['//input[@placeholder="Buyer\'s State"]', ".TabContentDivMainTabSpace li"],
              registrationtype: ['//input[@placeholder="Registration Type"]', ".TabContentDivMainTabSpace li"],
              placeofsupply: ['//input[@placeholder="Place of Supply"]', ".TabContentDivMainTabSpace li"],
        },
        inputfields:{
             postalcode: ["(//input[@placeholder='Postal Code'])[1]","Postal Code"], //
             gstinuin: ["(//input[@placeholder='GSTIN/UIN'])[1]","GSTIN/UIN"],  //
             address: ["(//textarea[@placeholder='Address'])[1]","Address"] //
         },
    },
    consigneedetails:{
        dropdowns:{
           consigneename: ['//input[@placeholder="Consignee Name"]', ".TabContentDivMainTabSpace li"],
           country: ['//input[@placeholder="Consignee Country"]', ".TabContentDivMainTabSpace li"],
           state: ['//input[@placeholder="Consignee State"]', ".TabContentDivMainTabSpace li"]
        },
        inputfields:{
           gstinuin: ["(//input[@placeholder='GSTIN/UIN'])[2]","GSTIN/UIN"],
           postalcode: ["(//input[@placeholder='Postal Code'])[2]","Postal Code"],
           address: ["(//textarea[@placeholder='Address'])[2]","Address"]
        } 
    },
    dispatchdetails:{
        calender:["Shipping Date",
                  "(//input[@placeholder='Date..'])[1]",
                  "(//div[@class='vdp-datepicker'])[3]//span[@class='day__month_btn up']",
                  "((//div[@class='vdp-datepicker'])[3]//span[@class='prev'])[1]",
                  "((//div[@class='vdp-datepicker'])[3]//span[@class='next'])[1]",
                  "(//div[@class='vdp-datepicker__calendar'])[7]//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'blank'))]"
                 ],
        inputfields:{
            dispatchnote: ["//input[@placeholder='Dispatch Note']","Dispatch Note"],
            documentno: ["//input[@placeholder='Document No.']","Document No."],
            billnumber: ["(//input[@placeholder='Bill Number'])[1]","Bill Number"],
            dispatchthrough: ["//input[@placeholder='Dispatch Through']","Dispatch Through"],
            vehiclenumber: ["//input[@placeholder='Vehicle Number']","Vehicle Number"],
            destination : ["//input[@placeholder='Destination']","Destination"]
        }
    },
    orderdetails:{
         calender:["Order Date",
                   "(//input[@placeholder='Date..'])[2]",
                   "(//div[@class='vdp-datepicker'])[4]//span[@class='day__month_btn up']",
                   "((//div[@class='vdp-datepicker'])[4]//span[@class='prev'])[1]",
                   "((//div[@class='vdp-datepicker'])[4]//span[@class='next'])[1]",
                   "(//div[@class='vdp-datepicker__calendar'])[10]//span[contains(@class,'cell day') and not(contains(@class,'-header') or contains(@class,'blank'))]"
                  ],
         inputfields:{
            ordernumber: ["//input[@placeholder='Order Number']","Order Number"],
            modeofpayment: ["//span[contains(text(),'Mode of Payment')]//following-sibling :: input","Mode of Payment"],
            otherreference: ["//span[contains(text(),'Other Reference')]//following-sibling :: input","Other Reference"],
            termsofdelivery: ["//span[contains(text(),'Terms of Delivery')]//following-sibling :: input","Terms of Delivery"]
        }
     }
  };
 
}

