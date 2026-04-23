import { time } from 'console';
import { BasePage } from '../pages/BasePage';
import { serverURLs } from '../playwright.config';
import { BackEntry } from '../pages/BackEntry';
import { ReportPage } from '../pages/ReportPage';
import { expect } from '@playwright/test';

const serverEnv = process.env.SERVER_ENV || 'staging';
const baseURL = serverURLs[serverEnv];
//  Login Function (Reusable, uses Playwright config baseURL)
export async function loginUser(page, selectedRecord) {
  const login = new BasePage(page);

  const customerStatusPage = new BasePage(page);
 // console.log(` Navigating to login page: ${page.context()._options.baseURL}`);
    // await page.goto(baseURL); 
  await login.gotoLoginPage();
 // console.log('Base URL:', page.context()._options.baseURL);
  await login.login(selectedRecord.login, selectedRecord.otp1, selectedRecord.otp2, selectedRecord.otp3, selectedRecord.otp4);
}


// ✅ Navigate to Home Page
export async function Dashboard(page) {
  await page.waitForSelector("//span[normalize-space()='Dashboard']", { timeout: 5000 });
  console.log(" User logged in successfully"); 

}

// ✅ Verify Company Selection
export async function verifyCompanySelection(page, targetCompany = 'Livekeeping Testing') {
 let customerStatusPage = new BasePage(page); 
 

  try {
    const targetCompany = 'Livekeeping Testing';
     console.log(`🔹 Target Company: '${targetCompany}'`);

     const availableCompanies = await customerStatusPage.getAvailableCompanies();
     console.log(` Available Companies: ${availableCompanies.join(', ')}`);

     if (availableCompanies.length === 0) {
         console.log(` No companies found in the dropdown.`);
         return;
     }


     if (availableCompanies.includes(targetCompany)) {
       //  console.log(` Target company '${targetCompany}' found. Selecting now...`);
         await customerStatusPage.selectCompany(targetCompany);
       //  await page.waitForTimeout(2000);

         const selectedCompanyRaw = await customerStatusPage.getSelectedCompany();
         const selectedCompany = selectedCompanyRaw ? selectedCompanyRaw.trim() : '';
         
         if (selectedCompany.toLowerCase() === targetCompany.toLowerCase()) {
             console.log(` Company '${targetCompany}' selected successfully.`);
         } else {
             console.log(` Expected '${targetCompany}', but got '${selectedCompany}'.`);
         }
     } else {
         console.log(`  Target company '${targetCompany}' not found.`);
     }
 } catch (error) {
     console.error(` Error - ${error.message}`);
 }

 //selectedRecord.login


}
export async function verifyCompanySelection1(page,selectedRecord) {
  let customerStatusPage = new BasePage(page); 
  
   try {
     const targetCompany = (selectedRecord.targetCompany);
      console.log(`🔹 Target Company: '${targetCompany}'`);
 
      const availableCompanies = await customerStatusPage.getAvailableCompanies();
      console.log(` Available Companies: ${availableCompanies.join(', ')}`);
 
      if (availableCompanies.length === 0) {
          console.log(` No companies found in the dropdown.`);
          return;
      }
 
 
      if (availableCompanies.includes(targetCompany)) {
        //  console.log(` Target company '${targetCompany}' found. Selecting now...`);
          await customerStatusPage.selectCompany1(targetCompany);
        //  await page.waitForTimeout(2000);
 
          const selectedCompanyRaw = await customerStatusPage.getSelectedCompany();
          const selectedCompany = selectedCompanyRaw ? selectedCompanyRaw.trim() : '';
          
          if (selectedCompany.toLowerCase() === targetCompany.toLowerCase()) {
              console.log(` Company '${targetCompany}' selected successfully.`);
          } else {
              console.log(` Expected '${targetCompany}', but got '${selectedCompany}'.`);
          }
      } else {
          console.log(`  Target company '${targetCompany}' not found.`);
      }
  } catch (error) {
      console.error(` Error - ${error.message}`);
  }
}

export async function Report4(page) {
  await page.waitForSelector("//span[normalize-space()='Reports']", { timeout: 5000 });
  await page.click("//span[normalize-space()='Reports']");
  console.log("Successfully navigated to Reports page"); 
await page.waitForTimeout(3000);
}  
export async function ConfigurationNe(page) {
  await page.waitForSelector("//span[normalize-space()='Configurations']", { timeout: 5000 });
  await page.waitForTimeout(3000);
  await page.click("//span[normalize-space()='Configurations']");
  console.log("Successfully navigated to Configuration page"); 
 await page.waitForTimeout(3000);
}  

// Navigates to Configuration Page and handles Choose Plan popup if it appears
export async function ConfigurationNew(page) {
  try {
    await page.waitForSelector("//span[normalize-space()='Configurations']", { timeout: 5000 });
    await page.waitForTimeout(3000); // Replace with dynamic wait if possible
    await page.click("//span[normalize-space()='Configurations']");
    console.log("Successfully navigated to Configuration page");
    await page.waitForTimeout(3000);

    // Handle 'Choose Plan' popup if it appears
    const choosePlanLocator = page.locator("text=Choose A Plan"); // Adjust locator as needed
    if (await choosePlanLocator.isVisible({ timeout: 3000 }).catch(() => false)) {
      const choosePlanText = await choosePlanLocator.innerText();
      console.log("Choose A Plan popup text:", choosePlanText);

      const cancelBtn = page.locator("//button[normalize-space()='×']"); // Adjust if you have a more specific locator
      await cancelBtn.waitFor({ state: 'visible', timeout: 3000 }).catch(() => {});
      await cancelBtn.click();

      throw new Error("Test Failed: Crown is Visible (Choose Plan popup appeared).");
    }
  } catch (err) {
    console.error("Error during Configuration navigation:", err);
    throw err;
  }
}

//vishnu
 export async function inputDropDownSelector(page, dpdownInputBox, dpdownList, targetElement, selectOption) {
      try {
        const base_page = new BasePage(page);
        const updatedTarget = targetElement.trim();
        if (!dpdownInputBox) {
          console.error(`dpdownInputBox is empty/null for ${updatedTarget}`);
          return Error (`dpdownInputBox is empty/null for ${updatedTarget}`);
        }

        const dpInput = page.locator(dpdownInputBox);
        let dpEnable = await dpInput.isEnabled().catch(() => false);
        let dpVisible = await dpInput.isVisible().catch(() => false);
        const placeholder = await dpInput.getAttribute("placeholder").catch(() => `input box containing option:${updatedTarget} not found..`);

       if (!dpEnable && !dpVisible && !selectOption) {
          throw Error(
            `your dropdownInput ${updatedTarget} isn't clickable — enabled: ${dpEnable}, visible: ${dpVisible}`
          );
        }  
        if (selectOption){
          await dpInput.click();
          const selectOptions = await dpInput.locator("option");
          const optionCount = await selectOptions.count();
          for(let i=0;i<optionCount;i++){
              let OPTION = await selectOptions.nth(i);
              const isHidden = await OPTION.getAttribute("hidden");
              if(isHidden) continue;
              await OPTION.waitFor({ state: 'attached', timeout: 5000 }); //
              OPTION = await OPTION.getAttribute("value");
              if(OPTION.toLowerCase().trim() == updatedTarget.toLowerCase()) await dpInput.selectOption({ value: OPTION });
          }
          //const value = await dpInput.inputValue();  // or
          const selectedOption = dpInput.locator('option:checked');             // else
          const optionValue = await selectedOption.evaluate(opt => opt.value); //  these
          dpEnable = await dpInput.isEnabled().catch(() => false);
          dpVisible = await dpInput.isVisible().catch(() => false);
          console.log(`Selected Option: ${optionValue} clicked successfully... Enable: ${dpEnable}, Visible: ${dpVisible}`);
          return { message: `Selected Option: ${optionValue} clicked successfully... Enable: ${dpEnable}, Visible: ${dpVisible}`, status: dpEnable};
        }

        if (!selectOption) {
            console.log(`${placeholder} Enable: ${dpEnable}, Visible: ${dpVisible}`);
            // Open dropdown and fill
            await dpInput.waitFor({ state: "visible" });
            await dpInput.click();
            //await page.waitForTimeout(2000);
            console.log(`Clicked placeholder: ${placeholder}`);
            await dpInput.fill("");
            await dpInput.type(updatedTarget); // .fill() 
            // Get list items
            const locList = await captureElements(page, dpdownList); //vishnu
            if (!locList?.length) {
              return Error(`${updatedTarget} is not available in the dropdown!!!`);
            }
           const optionNames = [];
           for(let option of locList) {
              const text = (await option.textContent()).trim();
              optionNames.push(text.toLowerCase());
                if ( text.toLowerCase() == updatedTarget.toLowerCase() ) {
                    await base_page.clickElement(option,text); 
                    let verify = await dpInput.inputValue();
                    verify = verify.trim();
                    console.log(`Grabbed input Value: ${verify}`);
                    if(verify=="") {await dpInput.click(); await base_page.clickElement(option,text);}
                    break;
                }
            } //console.log(optionNames);
            await page.keyboard.press('Escape'); // clears freezing bootstrap dropdown 
           if(!optionNames.includes(updatedTarget.toLowerCase())){
                return { message:`${updatedTarget} is not found in the dropdown!!`,status:false};
          }else return { message:`${updatedTarget} is found in the dropdown..`,status: true};
        }  
    } catch (e) {
        console.log(`Error in dropDownSelector for ${targetElement}:`, e);
        throw e;
    }
};

//vishnu - currently not used
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

//vishnu
export async function sendInput(page,inputBox,data,inputName){
  let inputStatus = false;
  let inputVisibility = false; 
    try{
      let inputField = page.locator(inputBox);
      inputStatus = await inputField.isEnabled().catch(()=>false);
      inputVisibility = await inputField.isVisible().catch(()=>false);
      console.log(`${inputName} Enabled status: ${inputStatus}, Visiblity status: ${inputVisibility}`);
      if(inputStatus && inputVisibility){
         await inputField.click(); await inputField.fill(""); await inputField.type(data);
         console.log(`${inputName} is successfully clicked.. and filled with data: ${data}`);
      }else throw Error(`${inputName} is not able to clickable. Reason -> Enabled status: ${inputStatus}, Visiblity status: ${inputVisibility}`);
    }catch(e){
         console.error(`Error happened in sendInputMethod!!! Due to when interact with ${inputName}.Enabled status: ${inputStatus}, Visiblity status: ${inputVisibility}`);
         throw e;
    }
}

//vishnu
export async function hitcheckBox(page,checkInput,checkBoxName){
    try{
      let checkBox = await page.locator(checkInput);
      const ck_boxStatus = await checkBox.isEnabled();
      const ck_boxVisibility = await checkBox.isVisible();
      const checkStatus = await checkBox.isChecked();
      await console.log(`CheckBox: ${checkBoxName} Enabled status: ${ck_boxStatus}, Visiblity status: ${ck_boxVisibility} checkBox ${checkStatus ? "already checked.." : "not checked.."}`);
      if(!ck_boxStatus || !ck_boxVisibility){
         throw Error(`Unable to Check CheckBox: ${checkBoxName} Enabled status: ${ck_boxStatus}, Visiblity status: ${ck_boxVisibility}`);
      }else{
          if(!checkStatus){
             await checkBox.check(); // alter .click();
             console.log(`CheckBox: ${checkBoxName} checked successfully..`);
             return true;
          }
          if(checkStatus){ // alter .click();
             await checkBox.uncheck();
             console.log(`CheckBox: ${checkBoxName} unchecked successfully..`);
             return false;
          }
      }
    }catch(e){
         console.error(`Error happened in hitcheckBoxMethod!!! Due to when interact with ${checkBoxName}.Enabled status: ${ck_boxStatus}, Visiblity status: ${inputVisibility}`);
         throw Error("New error", { cause: e });
    }
}

//vishnu
export async function hitRadioButton(page,radioBtnLoc,radioBtnName){
   let rad_enableStatus;
   let rad_Visibility;
   let rad_Status;
    try{
       let radioBox = await page.locator(radioBtnLoc);
       rad_enableStatus = await radioBox.isEnabled().catch(()=>false);
       rad_Visibility = await radioBox.isVisible().catch(()=>false);
       rad_Status = await radioBox.isChecked();
       await console.log(`RadioButton: ${radioBtnName} Enabled status: ${rad_enableStatus}, Visiblity status: ${rad_Visibility} checkBox ${rad_Status ? "already checked.." : "not checked.."}`);
      if(!rad_enableStatus && !rad_Visibility){
         throw Error(`Unable to Check Radio Button: ${radioBtnName} Enabled status: ${rad_enableStatus}, Visiblity status: ${rad_Visibility}`);
      }else{
          if(!rad_Status){
             await radioBox.check();
             return {message:`RadioButton: ${radioBtnName} checked successfully..`, status: true };  // true - checked 
          }
          if(rad_Status){
             return {message:`RadioButton: ${radioBtnName} already checked..`, status: false }  // false - already checked
          }
      }
    }catch(e){
         console.error(`Error happened in hitRadioButtonMethod!!! Due to when interact with ${radioBtnName}.Enabled status: ${rad_enableStatus}, Visiblity status: ${rad_Visibility}`);
         throw Error("New error", { cause: e });
    }
}
//vishnu
export async function captureElements(page, locator) {
  try {
    // capture all matching elements in elementHandles
    await page.waitForTimeout(3000);  //
    const elementHandles = await page.$$(locator);
    return elementHandles;
  } catch (e) {
    console.error(`Error in captureElements():`, e);
    return [];
  }
}
//vishnu
export function captureElementObjects(page, locator) { 
  try {
    // capture all matching elements in Objects
    const elements = page.locator(locator);
    return elements;
  } catch (e) {
    console.error(`Error in captureElements():`, e);
    return null;
  }
}

//
//vishnu
export async function myCalender(page,monYrLoc,prevLoc,nextLoc,dtLoc,dtMonyr){
 try{
  if(!dtMonyr.includes("-")){ console.log(`Provided Date ${dtMonyr} not valid format...`); return;}
  const myDate = dtMonyr.toLowerCase().trim().split("-"); //----> prev. '/'
  let currDate = (await page.locator(monYrLoc).textContent()).toLowerCase().trim().split(" ");
  console.log(`Target_Date: ${myDate}`);
  if(Number(myDate[0]) < 10) myDate[0] = myDate[0].substr(1);  // enable this if the provided date format is '05-jan-2025' then this will covert into '5-jan-2025'
  //myDate[2] = "20"+ myDate[2]; //                            // enable this piece of code when provided if fulldate format '24-jan-27' else if the date formate '24-jan-2027' then not required...
  console.log(`Current Calender_Date: ${currDate}`);
  let sameYr = currDate[1] == myDate[2];
  let yrGreater = currDate[1] < myDate[2];
  let monthStatus = currDate[0] == myDate[1];
  let avlDates = null;
    if(sameYr){

         if(monthStatus){ 
             avlDates = await captureElements(page,dtLoc);
             await dateSelector(avlDates,myDate[0]);
          }else{
            const months = ['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
            let date = (await page.locator(monYrLoc).textContent()).toLowerCase().trim().split(" "); 
            let targMonth = months.indexOf(myDate[1]);
            let currMonth = months.indexOf(date[0].toLowerCase().trim());
            while(targMonth > currMonth) {
                await page.locator(nextLoc).click();
                date = (await page.locator(monYrLoc).textContent()).toLowerCase().trim().split(" ");
                if(myDate[1] == date[0]){break;}
            }
            while(targMonth < currMonth) {
                await page.locator(prevLoc).click();
                date = (await page.locator(monYrLoc).textContent()).toLowerCase().trim().split(" ");
                if(myDate[1] == date[0]){break;}
            }
           avlDates = await captureElements(page,dtLoc);
           await dateSelector(avlDates,myDate[0]); // if date -> 07 converts -> 7 ASPEROURAPPBEHAVIOUR
        }
           
      }else{
          // Moving to next Month
          if(yrGreater){
              while(true){
                  await page.locator(nextLoc).click();
                  currDate = (await page.locator(monYrLoc).textContent()).toLowerCase().trim().split(" "); 
                  if(currDate[0] == myDate[1] && currDate[1] == myDate[2]) break;
              }
          }else{
              // Moving to prev Month
              while(true){
                  await page.locator(prevLoc).click();
                  currDate = (await page.locator(monYrLoc).textContent()).toLowerCase().trim().split(" "); 
                  if(currDate[0] == myDate[1] && currDate[1] == myDate[2]) break;
              }
         }
        avlDates = await captureElements(page,dtLoc);
        await dateSelector(avlDates,myDate[0]);
     }
    }catch(error){
        console.log(`Error in myCalender..:`, error);
        throw error; 
    }
  }

  //vishnu
  async function dateSelector(dates, myDate){
    try{
       for(let x of dates){
         if((await x.textContent()).trim() == myDate) {await x.click();break;}
       }
    }catch(error){
       console.log(`Error happened in dateSelector...`,error);
    }
     
  }

  //vishnu
  export async function dropDownSelectorByElement(page,dpdownInputBox, dpdownList, targetElement, selectOption) {
      try {
        const base_page = new BasePage(page);
        const updatedTarget = targetElement.trim();
        if (!dpdownInputBox) {
          console.error(`dpdownInputBox is empty/null for ${updatedTarget}`);
          return;
        }
        let dpEnable = await dpdownInputBox.isEnabled().catch(() => false);
        let dpVisible = await dpdownInputBox.isVisible().catch(() => false);
        const placeholder = await dpdownInputBox.getAttribute("placeholder").catch(() => `input box containing option:${updatedTarget} not found..`);

        if (!dpEnable && !dpVisible && !selectOption) {
          throw Error(
            `your dropdownInput: ${updatedTarget} isn't clickable — enabled: ${dpEnable}, visible: ${dpVisible}`
          );
        }  

       if (selectOption) {
          await dpdownInputBox.click();
          const selectOptions = await dpdownInputBox.locator("option");
          const option_count = await selectOptions.count();
          for(let i=0; i < option_count; i++){
              const optionElement = selectOptions.nth(i);
              await optionElement.waitFor({ state: 'attached', timeout: 5000 }); //
              const isDisabled = await optionElement.evaluate(option => option.disabled);  
              if(isDisabled) continue;
              let OPTION = await optionElement.getAttribute("value");
              if(OPTION){
                if(OPTION.toLowerCase().trim() == updatedTarget.toLowerCase()) {await dpdownInputBox.selectOption({ value: OPTION });break;}
              }else{
                OPTION = await selectOptions.nth(i).textContent();
                OPTION = OPTION.trim();
                if(OPTION.toLowerCase() == updatedTarget.toLowerCase()) {await dpdownInputBox.selectOption({ label: OPTION });break;}
              }
          }
          //const value = await dpdownInputBox.inputValue();  // or
          const selectedOption = dpdownInputBox.locator('option:checked');             // else
          const optionValue = await selectedOption.evaluate(opt => opt.value); //  these
          dpEnable = await dpdownInputBox.isEnabled().catch(() => false);
          dpVisible = await dpdownInputBox.isVisible().catch(() => false);
          console.log(`Selected Option: ${optionValue} clicked successfully... Enable: ${dpEnable}, Visible: ${dpVisible}`);
          return;
       }
        // Hidden or BootsTrap DropDown
        if (!selectOption) {
            console.log(`${placeholder} Enable: ${dpEnable}, Visible: ${dpVisible}`);
            // Open dropdown and fill
            await dpdownInputBox.click();
            //await page.waitForTimeout(2000);
            console.log(`Clicked placeholder: ${placeholder}`);
            await dpdownInputBox.fill("");
            await dpdownInputBox.type(updatedTarget); //

            // Get list items
            const locList = await captureElements(page, dpdownList); 
            if (!locList?.length) { 
               console.log(`${updatedTarget} is not found in the dropdown!!!`);
               return;
            }
            const optionNames = [];
            for (let option of locList) {
                const text = (await option.textContent()).trim();
                optionNames.push(text.toLowerCase());
               if(text.toLowerCase() == updatedTarget.toLowerCase()){
                  await base_page.clickElement(option,text);
                  break;
              } 
           }
           return (optionNames.includes(updatedTarget.toLowerCase()) == false) ? console.log(`${updatedTarget} is not found in the dropdown!!`) : console.log(`${updatedTarget} is found in the dropdown..`);
       }
        
      //await page.waitForTimeout(2000);
    } catch (e) {
        console.log(`Error in dropDownSelector for ${targetElement}:`, e);
        throw e;
    }
}

//vishnu
export async function sendInputByElement(inputBox,data,inputName){
  let inputStatus = false;
  let inputVisibility = false; 
    try{
      inputStatus = await inputBox.isEnabled().catch(()=>false);
      inputVisibility = await inputBox.isVisible().catch(()=>false);
      console.log(`${inputName} Enabled status: ${inputStatus}, Visiblity status: ${inputVisibility}`);
      if(inputStatus && inputVisibility){
         await inputBox.click(); await inputBox.fill(""); await inputBox.fill(data);
         console.log(`${inputName} is successfully clicked.. and filled with data: ${data}`);
      }else throw Error(`${inputName} is not able to clickable. Reason -> Enabled status: ${inputStatus}, Visiblity status: ${inputVisibility}`);
    }catch(e){
         console.error(`Error happened in sendInputMethod!!! Due to when interact with ${inputName}. Enabled status: ${inputStatus}, Visiblity status: ${inputVisibility}`);
         throw e;
    }
}

//vishnu
export async function simpleDropDownSelector(page, dpdownArrow, dpdownList, targetElement) {
      try {
        const base_page = new BasePage(page);
        const updatedTarget = targetElement.trim();
        if (!dpdownArrow) {
          console.error(`dpdownArrow is empty/null for ${updatedTarget}`);
          return;
        }

        const dpArrow = page.locator(dpdownArrow);
        let dpEnable = await dpArrow.isEnabled().catch(() => false);
        let dpVisible = await dpArrow.isVisible().catch(() => false);
    
       if (!dpEnable && !dpVisible) {
          throw Error(
            `your dpdownArrow ${updatedTarget} isn't clickable — enabled: ${dpEnable}, visible: ${dpVisible}`
          );
        }  
        // Open dropdown and fill
        await dpArrow.waitFor({ state: "visible" });
        await dpArrow.click();
        //await page.waitForTimeout(2000);

        // Get list items
        const locList = await captureElements(page, dpdownList);
        if (!locList?.length) {
          console.log(`${updatedTarget} is not found in the dropdown!!!`);
          return;
        }

        const optionNames = [];
        for (let option of locList) {
           const text = (await option.textContent()).trim();
           optionNames.push(text.toLowerCase());

          if ( text.toLowerCase() == updatedTarget.toLowerCase()) {
            await base_page.clickElement(option,text);
            return (optionNames.includes(updatedTarget.toLowerCase()) == false) ? console.log(`${updatedTarget} is not found in the dropdown!!`) : console.log(`${updatedTarget} is found in the dropdown..`);
          } 
       }
      //await page.waitForTimeout(2000);
    } catch (e) {
        console.log(`Error in simpleDropDownSelector for ${targetElement}:`, e);
        throw e;
    }
}

// vishnu
export async function advancedSettings_Setter(page,BasePage,advancedSettings,AdvHeaders){
   try{ 
      const props = Object.getOwnPropertyNames(advancedSettings);
            let headerCounter = 0;
              for(let x of props ){
                   console.log(x);
                   let header = AdvHeaders[headerCounter++];
                   let headerName = await header.textContent();
                   headerName = headerName.trim();
                   await header.click();
                   console.log(`${headerName} clicked successfully...`);
                   let section = Object.getOwnPropertyNames(advancedSettings[x]);
                   let hasDropdown = false;
                   let inpList = null; let inputValues = null;
                   if(section.includes("dropdowns") && section.includes("inputfields")) hasDropdown=true;
                   if(hasDropdown){
                      let drpList = Object.getOwnPropertyNames(advancedSettings[x].dropdowns);
                          inpList = Object.getOwnPropertyNames(advancedSettings[x].inputfields);
                          for(let drp of drpList){
                            let drpValues = advancedSettings[x].dropdowns[drp];
                            await inputDropDownSelector(page,drpValues[0],drpValues[1],drpValues[2],false);
                          }
                          for(let input of inpList){
                            inputValues = advancedSettings[x].inputfields[input];
                            await sendInput(page,inputValues[0],inputValues[1],inputValues[2]);
                          }
                    }else{
                       let calValues = advancedSettings[x].calender;
                           inpList = Object.getOwnPropertyNames(advancedSettings[x].inputfields);
                           await BasePage.clickElement(await page.locator(calValues[1]),calValues[0]); // locator,elementName
                           await myCalender(page,calValues[2],calValues[3],calValues[4],calValues[5],calValues[6]);
                           for(let input of inpList){
                               inputValues = advancedSettings[x].inputfields[input];
                               await sendInput(page,inputValues[0],inputValues[1],inputValues[2]);
                           }
                    }
               }     
    }catch(error){
         console.log(`Error happened in advancedSettings_Setter...`,error);
    }
}

//vishnu alternative for advancedSettings_Setter with dynamic data parameters

export async function advSetter(page,advHeaderLoc,advObject, ...dataList){// pass the datas in orderwise -> buy,cons,dispt,order,e-way bills
   try{
      const Base_pg = new BasePage(page);
      const AdvHeaders = await captureElements(page,advHeaderLoc);
      const SUBHEADERS = Object.getOwnPropertyNames(advObject);
      let index = 0;
      for(const header of AdvHeaders){
         let headName = await header.textContent(); //
         headName = headName.trim();
         console.log(headName); //
         await header.click();
         let DATA = null;
         switch(headName.toLowerCase()){
             case "supplier details": {DATA = dataList[0]; break;}
             case "buyer’s details": {DATA = dataList[0]; break;}
             case "consignee details": {DATA = dataList[1]; break;}
             case "dispatch details": {DATA = dataList[2]; break;}
             case "order details": {DATA = dataList[3]; break;}
             case "e-way bills": {DATA = dataList[4]; break;}
             default : {console.log(`No Headers Matched for ${headName}`); return;};
         }
         let hasDropdown = false;
         let inputList = null; let inputValues = null;
         if(advObject[SUBHEADERS[index]].dropdowns && advObject[SUBHEADERS[index]].inputfields) hasDropdown=true;  // SUBHEADERS[index] = buyersdetails, consignee details, etc...
           if(hasDropdown){
                let dpdownList = Object.getOwnPropertyNames(advObject[SUBHEADERS[index]].dropdowns);
                    inputList = Object.getOwnPropertyNames(advObject[SUBHEADERS[index]].inputfields);
                    let count = 0;
                for(let drpdown of dpdownList){
                    if(DATA.dpdata[count] == "" || DATA.dpdata[count] == null) continue;  // if data is not available for current iteration just skip it.
                    let dpValues = advObject[SUBHEADERS[index]].dropdowns[drpdown];
                    await inputDropDownSelector(page,dpValues[0],dpValues[1],DATA.dpdata[count++],false);
                }
                count = 0;
                for(let input of inputList){
                   if(DATA.inpdata[count] == "" || DATA.inpdata[count] == null) continue;
                   let inputValues = advObject[SUBHEADERS[index]].inputfields[input];
                   await sendInput(page,inputValues[0],DATA.inpdata[count++],inputValues[1]);
                }
                  
          }else{
                 let calValues = advObject[SUBHEADERS[index]].calender;
                     inputList = Object.getOwnPropertyNames(advObject[SUBHEADERS[index]].inputfields);
                 if(DATA.caldata[0] == "" || DATA.caldata[0] == null) continue;
                 await Base_pg.clickElement(await page.locator(calValues[1]),calValues[0]); // locator,elementName
                 await myCalender(page,calValues[2],calValues[3],calValues[4],calValues[5],DATA.caldata[0]);
                 let count = 0;
                 for(let input of inputList){
                      if(DATA.inpdata[count] == "" || DATA.inpdata[count] == null) continue;
                      inputValues = advObject[SUBHEADERS[index]].inputfields[input];
                      await sendInput(page,inputValues[0],DATA.inpdata[count++],inputValues[1]);
                 }
         }
        index++;
    } 
  }catch(error){
       console.log(`Error happened in advSetter...`,error);
  }    
}

export async function multiItemBuilder(page,tableRows,count,isSelectdpdown,isDebitNote, ...dataList){  // pass data params in orderwise item,qrda,godwn,descp,txin
  try{ 
    const Base_pg = new BasePage(page);
    const BackEntryPage = new BackEntry(page);
    for(let i=0; i<count; i++){  //  1st item_group is default opened so remaining 4 have to open to get total of 5 item_group
        let curRow = await tableRows.nth(i);
        let ITEMIN = await curRow.locator(BackEntryPage.itemsCss);
        let QRDAIN = await curRow.locator(BackEntryPage.qrdaCss);
        let GODOWNDP_1 = await curRow.locator(BackEntryPage.selectCss);  // if godown dropdown mades as select
        let DESCPIN = await curRow.locator(BackEntryPage.descCss);
        let TAXIN;
        if(!isDebitNote) { TAXIN = await curRow.locator(BackEntryPage.txinclCss);}
        let GODOWNDP_2 = await curRow.locator(BackEntryPage.Godown);  // if godown dropdown mades as bootstrap - hidden_dropdown 
        let ITEMPLUS = await page.locator(BackEntryPage.ItemSectionAdder);
    
        await dropDownSelectorByElement(page,ITEMIN, BackEntryPage.ItemsList, dataList[0],false);
        await sendInputByElement(await QRDAIN.nth(0), dataList[1], "Qty");
        await sendInputByElement(await QRDAIN.nth(1), dataList[2],"Rate");
        await sendInputByElement(await QRDAIN.nth(2), dataList[3],"Disc %");
        if(isSelectdpdown) await dropDownSelectorByElement(page,GODOWNDP_1,"",dataList[4],true); //page,dpdownInputBox, dpdownList, targetElement, selectOption
        else await dropDownSelectorByElement(page,GODOWNDP_2,BackEntryPage.GodownList,dataList[4],false);
        await sendInputByElement(DESCPIN,dataList[5], "Description");
        if(!isDebitNote) await Base_pg.clickElement(TAXIN,"Tax Incl.");

        // Item_Section Adder ~
        await Base_pg.clickElement(ITEMPLUS,"Party");
    }
  }catch(error){
      console.log(`Error happened in multiItemBuilder...`, error);
  }
}

//vishnu
export async function dropDownReader(page,inputLoc,dpListLoc,selectOption){
     try {
        if (!inputLoc) {  // only checking inputLoc, becos its crucial
          return Error (`input or dpList Locator is empty/null..`);
        }
        // validation check
        const dpInput = page.locator(inputLoc);
        let dpEnable = await dpInput.isEnabled().catch(() => false);
        let dpVisible = await dpInput.isVisible().catch(() => false);
        const placeholder = await dpInput.getAttribute("placeholder").catch(() => `NO P L A C E H O L D E R..`);

       if (!dpEnable && !dpVisible && !selectOption) {
          throw Error(
            `inputBox with ${placeholder} isn't clickable — enabled: ${dpEnable}, visible: ${dpVisible}`
          );
       }  
       let count = 0;
       if (selectOption){
            await dpInput.click();
            const selectOptions = await dpInput.locator("option").all();
            for(let OPTION of selectOptions){
                OPTION = await OPTION.textContent();
                console.log(OPTION.trim());
                count++;
            }
            console.log(`Total No.of Select Options found are ${count}`);
            return;
      }
      if (!selectOption) {
            console.log(`${placeholder} Enable: ${dpEnable}, Visible: ${dpVisible}`);
            // Open dropdown
            await dpInput.waitFor({ state: "visible" });
            await dpInput.click();
            console.log(`Clicked placeholder: ${placeholder}`);
            // Get list items
            const locList = await captureElements(page, dpListLoc);
            console.log(`Size of ${locList.length}`);
            if (!locList?.length) {
               return Error(`dropdown List having placeholder ${placeholder} is Empty!!!`);
            }
            for(let option of locList) {
              const text = (await option.textContent()).trim();
              console.log(text);
              count++;
            }
            console.log(`Total No.of Options in ${placeholder} are ${count}`);
      }
        
    } catch (e) {
        console.log(`Error in dropDownReader:`, e);
        throw e;
    }
}

export async function tableReader(page,name, no, type, date, amount, MYACTION){
  console.log(`${name} is going to selected..`); 
  const ReportPgObj = new ReportPage(page);
  const BasePage1 = new BasePage(page);
  let check = true;
  let found = false;
  try{
      while(check){
          await page.locator(ReportPgObj.footerPage).scrollIntoViewIfNeeded();
          let pagination = await page.locator(ReportPgObj.footerPage).textContent();
          if(!pagination.includes("of")){ 
              let noDataMessage = await page.locator(ReportPgObj.tableRowContents).textContent(); console.log(`${noDataMessage} on this table...`);
              break;
          }
          var currentVoc = pagination.substring(pagination.indexOf('-')+1,pagination.indexOf('of')-1);
          var maxVoc = pagination.substring(pagination.indexOf(' ',pagination.indexOf('of'))+1);
          let vocRows = await page.locator(ReportPgObj.tableRows);
          let RowCount = await vocRows.count();
          //const texts = await page.locator('tbody tr td p:nth-of-type(1)').allTextContents(); //
          //console.log(texts); //
          for(let i=0; i < RowCount; i++){
              await vocRows.nth(i).scrollIntoViewIfNeeded();
              let voc_colmgrp_1 = await vocRows.nth(i).locator("td a"); // vou name, edit, delete (Action Group)
              let voc_colmgrp_2 = await vocRows.nth(i).locator("td p:nth-of-type(1)");  // voc#,voctype,vocdate,vocamt,vocstatus (Info Group)
              const ACTION_GRP = [];
              const INFO_GRP = [];
              let count = await voc_colmgrp_1.count();
              for(let j=0; j<count;j++){
                  await voc_colmgrp_1.nth(j).waitFor({ state: 'visible', timeout: 5000 }); //returns void
                  ACTION_GRP.push(voc_colmgrp_1.nth(j));
              }
              count = await voc_colmgrp_2.count();
              for(let k=0; k<count;k++){
                  await voc_colmgrp_2.nth(k).waitFor({ state: 'visible', timeout: 5000 }); //returns void
                  INFO_GRP.push(voc_colmgrp_2.nth(k));
              }
              //extracting only names for equality check ~
              let VOC_NAME = await ACTION_GRP[0].textContent(); VOC_NAME = VOC_NAME.trim(); // voucher name is also used to click
              let VOC_NUM = await INFO_GRP[0].textContent();  VOC_NUM = VOC_NUM.trim();
              let VOC_TYPE = await INFO_GRP[1].textContent(); VOC_TYPE = VOC_TYPE.trim();
              let VOC_DATE = await INFO_GRP[2].textContent(); VOC_DATE = VOC_DATE.trim();
              let VOC_AMOUNT = await INFO_GRP[3].textContent(); VOC_AMOUNT = VOC_AMOUNT.trim();
                  VOC_AMOUNT = VOC_AMOUNT.replaceAll("\n","");
                  VOC_AMOUNT = VOC_AMOUNT.replaceAll(" ","");
                  VOC_AMOUNT = VOC_AMOUNT.replaceAll("₹","");
                  VOC_AMOUNT = VOC_AMOUNT.replaceAll(",","");
                  VOC_AMOUNT = VOC_AMOUNT.replaceAll(".00","");
              let VOC_STATUS = (await INFO_GRP[4].textContent()).trim();
              console.log(`Received ${VOC_NAME}, ${VOC_NUM}, ${VOC_TYPE},${VOC_DATE},${VOC_AMOUNT},${VOC_STATUS}`);
              if(VOC_NAME.includes(name) && VOC_NUM.includes(no) && VOC_TYPE.includes(type) && VOC_DATE.includes(date) && VOC_AMOUNT.includes(amount)){
                  if(VOC_STATUS.includes("Deleted") && (MYACTION == 'delete' || MYACTION == 'edit')) {
                     found=true;check=false;
                     throw Error(`Your Action: ${MYACTION} cannot be performed becos ${VOC_NAME} status is ${VOC_STATUS} already`);
                  }
                  if(VOC_STATUS.includes("Pending to Sync")){
                    
                      if(MYACTION == 'edit') {
                          if(VOC_TYPE.toLowerCase() == 'journal' || VOC_TYPE.toLowerCase() == 'contra' || VOC_TYPE.toLowerCase() == 'receipt' || VOC_TYPE.toLowerCase() == 'payment'){
                               await BasePage1.clickElement(ACTION_GRP[0],`Voucher_Name_Button_For ${VOC_TYPE}`); 
                               console.log(`${name} has been clicked successfully...`);found=true;check = false;break;
                          }else{ // remaining kinda vouchers ~
                               await BasePage1.clickElement(ACTION_GRP[1],"Voucher_Edit_Button"); 
                               console.log(`${name} has been clicked successfully...`);found=true;check = false;break;
                          }
                      }
                      if(MYACTION == 'delete') {
                          if(VOC_TYPE.toLowerCase() == 'journal' || VOC_TYPE.toLowerCase() == 'contra' || VOC_TYPE.toLowerCase() == 'receipt' || VOC_TYPE.toLowerCase() == 'payment'){
                               await BasePage1.clickElement(ACTION_GRP[1],`Voucher_Delete_Button_For ${VOC_TYPE}`); 
                               console.log(`${name} has been clicked successfully...`);found=true;check = false;break;
                          }else{ // remaining kinda vouchers ~
                               await BasePage1.clickElement(ACTION_GRP[2],"Voucher_Delete_Button"); 
                               console.log(`${name} has been deleted successfully...`);found=true;check = false;break;
                          }
                      }
                  }
              }
          }//for
          console.log(`${currentVoc} of ${maxVoc} vouchers`); //
          if(check && currentVoc < maxVoc){
              await page.locator(ReportPgObj.nextPage).scrollIntoViewIfNeeded();
              await BasePage1.clickElement(await page.locator(ReportPgObj.nextPage),"Web_Table Next Button");
              await page.waitForTimeout(100);  // crucial
          }else check = false;
      }//while
    }catch(error){
       console.error(`Error happened in tableReader... for given params ${name, no, type, date, amount, MYACTION}`);
       throw error;
    }
   return found; // false = no voucher is found, true found = and done some actions // if exception happens this will not be returnes
}
//vishnu
export async function myTab(page){
  try{
     await page.keyboard.down("Tab"); //
     await page.keyboard.up("Tab"); //
  }catch(error){
     console.log(`Error happened in myTab...`,error);
  }
}

//vishnu
export async function printTable(page){
  let total_vouchers=0;
  const ReportPgObj = new ReportPage(page);
  const BasePage1 = new BasePage(page);
  let check = true;
 try{
   while(check){
        await page.waitForTimeout(1000);
        await page.locator(ReportPgObj.footerPage).scrollIntoViewIfNeeded(); //
        let pagination = await page.locator(ReportPgObj.footerPage).textContent();
        if(!pagination.includes("of")){ 
            let noDataMessage = await page.locator(ReportPgObj.tableRowContents).textContent(); console.log(`${noDataMessage} on this table...`);
            break;
        }
        var currentVoc = pagination.substring(pagination.indexOf('-')+1,pagination.indexOf('of')-1);
        var maxVoc = pagination.substring(pagination.indexOf(' ',pagination.indexOf('of'))+1);
        let vocRows = await page.locator(ReportPgObj.tableRows);
        let rowLength = await vocRows.count();
        for(let i=0; i < rowLength; i++){
            await vocRows.nth(i).scrollIntoViewIfNeeded();//
            let voc_colms = await vocRows.nth(i).locator('td');
            let colmLength = await voc_colms.count();
            const array = [];
            for(let j=0; j < colmLength-1; j++){ // to avoid the action section (colmLength-1)
                array[j] = (await voc_colms.nth(j).textContent()).trim();
            }
            console.log(array);
            total_vouchers++;
        }
        console.log(`${currentVoc} of ${maxVoc}`);
        if(Number(currentVoc) < Number(maxVoc)) {
            await page.locator(ReportPgObj.nextPage).scrollIntoViewIfNeeded();
            await BasePage1.clickElement(await page.locator(ReportPgObj.nextPage),"Web_Table Next Button");
        }else check = false;
     }
    return total_vouchers;  
  }catch(error){
      console.error(`Error happened in printTable...`);
      throw error;
  }
}

// vishnu
export async function elementEnabledChecker(element){
  const isEnabled = await element.isEnabled().catch(() => false);
  if (isEnabled) {
    console.log('Element is enabled!');
    clearInterval(interval); // stop checking
  } else {
    console.log('Still disabled...');
  }
};

//vishnu
export async function addParticularBuilder(page, byParties, toParties, byAmounts, toAmounts){
  try{
    const Base_pg = new BasePage(page);
    const BackEntryPage = new BackEntry(page);
    const tableRows = await captureElementObjects(page, BackEntryPage.jc_AddParticularList);
    let row,TYPE,PARTY,AMOUNT;
    let count=0;
    let canOpenSection = false;
    //by
    while(count < byParties.length){
        row = await tableRows.nth(count);
        TYPE = await row.locator(BackEntryPage.jc_Type); //select //BackEntryPage.jc_Type
        PARTY = await row.locator(BackEntryPage.jc_PartyName);
        AMOUNT = await row.locator(BackEntryPage.jc_Amount);
                  
        await dropDownSelectorByElement(page, TYPE, "", "By", true);
        await dropDownSelectorByElement(page, PARTY, BackEntryPage.jc_PartyNameList, byParties[count], false);
        await sendInputByElement(AMOUNT, byAmounts[count], "By_Amount");
        if(++count == byParties.length) {canOpenSection = true; break;}
        // section adder ~
        await Base_pg.clickElement(await page.locator(BackEntryPage.jc_AddParticularPlusIcon),"+ Add_Particular");
    }
    count = 0;
    //to
    while(count < toParties.length){
        // section adder ~
        if(canOpenSection) await Base_pg.clickElement(await page.locator(BackEntryPage.jc_AddParticularPlusIcon),"+ Add_Particular");
        row = await tableRows.nth(count+byParties.length);
        TYPE = await row.locator(BackEntryPage.jc_Type);
        PARTY = await row.locator(BackEntryPage.jc_PartyName);
        AMOUNT = await row.locator(BackEntryPage.jc_Amount);
                  
        await dropDownSelectorByElement(page, TYPE, "", "To", true);
        await dropDownSelectorByElement(page, PARTY, BackEntryPage.jc_PartyNameList, toParties[count], false);
        await sendInputByElement(AMOUNT, toAmounts[count], "To_Amount");
        count++
        canOpenSection = true;
    }
  }catch(error){
      console.log(`Error happened in addParticularBuilder`,error);
  }
}

//vishnu
export async function addBillsManipulator(page,radioOps,Amounts,Action){
  try{
    const Base_pg = new BasePage(page);
    const BackEntryPage = new BackEntry(page);
    const tableRows = await captureElementObjects(page, BackEntryPage.rp_TableRows);
    let totalRow = await tableRows.count();
    let rcount = 0;
    let tableContent = [];
    while(rcount < totalRow){
      let row = await tableRows.nth(rcount);
      let colms = await row.locator('//td');
      let totalColm = await colms.count();
      let rowData = [];
      for(let i=0;i<totalColm;i++){
          if(i<3) {
            rowData.push((await colms.nth(i).textContent()).trim()); 
          }
          let radioButton;
          if(i==3){
              if(radioOps[rcount]=="" || radioOps[rcount]== null ) { console.log(`Given Radio Button at index:${rcount} is Empty...`); continue; }
              if(radioOps[rcount].toLowerCase() == "agstref") {
                radioButton = await colms.nth(i).locator("//label[1]");
                await radioButton.check(); rowData.push("Agst Ref"); 
              }
              else if(radioOps[rcount].toLowerCase() == "newref") {
                radioButton = await colms.nth(i).locator("//label[2]");
                await radioButton.check(); rowData.push("New Ref"); 
              }
              else{
                console.log(`Incorrect radio_button: ${radioOps[rcount]}`);
              }
          }
          if(i==4){
              if(Amounts[rcount]=="" || Amounts[rcount]== null ) { console.log(`Given Amount at index:${rcount} is Empty...`); continue; }
              let amtField = await colms.nth(i).locator(BackEntryPage.rp_TableRowAmount);
              await sendInputByElement(amtField, Amounts[rcount], "AddBills_tb_AmtField");
              rowData.push(Amounts[rcount]);
          }
      }
      tableContent.push(rowData);
      rcount++;
    }
    console.log(`Add Bill Table after filling...`);
    console.log(tableContent);
    //Action ~
    if(Action.toLowerCase() == 'add'){ await Base_pg.clickElement(await page.locator(BackEntryPage.BillAddButton),"Bill Add Button");}
    if(Action.toLowerCase() == 'close'){ await Base_pg.clickElement(await page.locator(BackEntryPage.AddBillsClose),"Bill Close Button");}
    if(Action.toLowerCase() != 'add' && Action.toLowerCase() != 'close'){ 
      console.log(`invalid action becos your action is ${Action}`); 
    } 
  }catch(error){
      console.log(`Error happened in addBillsManipulator...`,error);
  }
}

//vishnu
export async function readBills(page,myDate,myAction){
  try{
      // dialog prompt declaration ~
      page.on('dialog', async (dialog) => {
          console.log('Dialog message:', dialog.message());
          await page.waitForTimeout(1000);
          if (myAction.toLowerCase() == "ok") await dialog.accept();
          else if (myAction.toLowerCase() == "cancel") await dialog.dismiss();
          else {console.log(`your Action: ${myAction} is invalid, anyway going to dismiss the popup...`); await dialog.dismiss();}
      });

      myDate = myDate.trim();
      const Base_pg = new BasePage(page);
      const BackEntryPage = new BackEntry(page);
      let tableRows = await captureElementObjects(page, BackEntryPage.BillRows);
      let totalRow = await tableRows.count();
      let rcount = 0;
      let matchedDates = 0;
      let sameCounter = 0; //
      while(rcount < totalRow){ //rcount < totalRow
          let curRw = 0; //
          let finder = false; //
          let row = await tableRows.nth(rcount);
          let colms = await row.locator('//td');
          let totalColm = await colms.count();
          if(totalColm == 0) break; //
          let rowData = [];
          for(let i=0;i<totalColm-1;i++){
              let cData = (await colms.nth(i).textContent()).trim();
              rowData.push(cData);
          }
          console.log(`B4  ${rowData}`);
          if(rowData[1].toLowerCase().includes(myDate.toLowerCase())) {
              console.log(`B4  ${rowData}`);
              curRw = rcount; //
              finder = true; //
              matchedDates++;
              // clicking delete button ~
              let BILL_REMOVER = await colms.nth(3).locator(BackEntryPage.BillRemover);
              await Base_pg.clickElement(BILL_REMOVER,"Bill_Remover"); 
              if(myAction == 'ok') rcount--;
              tableRows = await captureElementObjects(page, BackEntryPage.BillRows);
          }
        rcount++;
        if(curRw == rcount) sameCounter++; //
        if(rcount < sameCounter && !finder) break; //
      }
      // Status Display ~
      if(matchedDates == 0){
            console.log(`NO RECORDS WHERE FOUND FOR REQUESTED DATE: ${myDate}`);
      }else console.log(`Total Records found for your Requested Data ${myDate} = ${matchedDates}`);
  }catch(error){
      console.log(`Error happened in readBills...`, error);
  }
}

//vishnu
export async function listSelector(page,parentLoc,listLoc,mySection){
  try{
     let found = false;
     const Base_pg = new BasePage(page);
     const pHead = await page.locator(parentLoc);
     await pHead.click();
     const subHeads = await captureElementObjects(page,listLoc);
     const headSize = await subHeads.count();
     for(let i=0; i<headSize; i++){
         let option = await subHeads.nth(i);
         let sectionName = (await option.textContent()).trim();
         if(sectionName.toLowerCase() == mySection.toLowerCase()) { 
            console.log(` ${sectionName} is going to select...>>>`);
            await Base_pg.clickElement(option, sectionName);
            found = true;
         }
     }
    if(!found) console.log(`Your Option:${mySection} is not found...`);

  }catch(error){
      console.log(`Error happened in myEntriesSelector`, error);
  } 
}
