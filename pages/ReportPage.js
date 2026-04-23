   //Report Locators -
   import { expect } from '@playwright/test';
  import { BasePage } from './BasePage';
  
  export class ReportPage extends BasePage { // ✅ Extend BasePage
      constructor(page) {
          super(page); // ✅ Call BasePage constructor
          this.page = page;  
          this.searchplaceholder = page.locator('//*[@id="app"]/div/div/div/div/section[2]/div[1]/div/div[2]/div/div/input');
          this.favoriteslabel =  page.locator("//h5[normalize-space()='Favorites']")
          this.saleoverviewlabel = page.locator("//h5[normalize-space()='Sales Overview']")
          this.AccountingReportslabel = page.locator("//h5[normalize-space()='Accounting Reports']")
          this.stockReportslabel = page.locator("//h5[normalize-space()='Stock Reports']")
          this.Recieavableslabel = page.locator("//h5[normalize-space()='Receivables']")
          this.FinancialReportslabel = page.locator("//h5[normalize-space()='Financial Reports']")
          this.TopReportslabel = page.locator("//h5[normalize-space()='Top Reports']") 
          this.restriction = page.locator("//div[@class='BillSuccessFullySent']//span[1]") 
          this.favIcon1 = this.page.locator('span.star_icon > img').first();
          this.favouritelessthan4popup = page.locator("//span[normalize-space()='You must have 4 Favourite Items']")
          this.favouritegreaterthan10popup = page.locator("//span[normalize-space()='You can add a maximum of 10 Favourite Items']") 

          //vishnu locators
          this.myQuotations = "//button[normalize-space()='My Quotations']";
          this.myVouchers = "//button[normalize-space()='My Vouchers']";
          //My Vouchers ~
          this.rowSelector = "(//div[@class='v-input__append-inner']//i)[2]";
          this.rowsPerPage = "[role='listbox'] div div div";
          this.footerPage = "//div[contains(@class,'footer__pagination')]";
          this.tableRowContents = "tbody tr td";
          this.tableRows = "tbody tr";
          this.nextPage = "(//button[@aria-label='Next page'])[2]";

      }  
// Used - 1 - 
      async verifyFavoriteSelectAndDeselectLimitBehaviorMaxandMin() {
        const filledStars = () => this.page.locator('.star_icon img[src*="filled"]');
        const allStars = this.page.locator('.star_icon img');
        const titles = await this.getAllReportTitlesFromList();
        let favoriteCount = titles.length;
        console.log(` Current favorites count: ${favoriteCount}`);
      
        // Case 0: Try to select more if less than 10
        if (favoriteCount < 10) {
          console.log(' Trying to select favorites until hitting limit (10)...');
      
          let maxSelectAttempts = 30;
          while (favoriteCount < 10 && maxSelectAttempts-- > 0) {
            const unfilledStars = this.page.locator('.star_icon img[src*="unfilled"]');
            const starToSelect = unfilledStars.nth(0);
            await starToSelect.click();
           //wait this.handleRestrictionOrPlanPopup(context, previousTabs, page);
            await this.page.waitForTimeout(500);
      
            const titlesAfterSelect = await this.getAllReportTitlesFromList();
            favoriteCount = titlesAfterSelect.length;
            console.log(` Selected one. Total favorites: ${favoriteCount}`);
          }
      
          // Try selecting the 11th
         // console.log(' Attempting to select the 11th favorite to trigger max limit...');
          const unfilledStar = this.page.locator('.star_icon img[src*="unfilled"]').nth(0);
          await unfilledStar.click();
         //wait this.handleRestrictionOrPlanPopup(context, previousTabs, page);
          await this.page.waitForTimeout(500);
      
          try {
            await this.favouritegreaterthan10popup.waitFor({ state: 'visible', timeout: 3000 });
            const popupText = await this.favouritegreaterthan10popup.textContent();
            console.log(" Max Popup Message:", popupText?.trim());
            expect(popupText).toContain('You can add a maximum of 10 Favourite Items');
          } catch {
            throw new Error(' Max limit popup did not appear after trying to select the 11th favorite.');
          }
        }  
        
      
        // Case 1: Exactly 4 favorites
        if (favoriteCount === 4) {
          const starToUnfavorite = filledStars().nth(0);
          await starToUnfavorite.click();
          await this.handleRestrictionOrPlanPopup(context, previousTabs, page);
          await this.page.waitForTimeout(500);
      
          const srcAfterClick = await starToUnfavorite.getAttribute('src');
          if (srcAfterClick?.includes('filled')) {
            try {
              const popupText = await this.favouritelessthan4popup.textContent();
              console.log(" Popup Message:", popupText?.trim());
              expect(popupText).toContain('You must have 4 Favourite Items');
            } catch {
              throw new Error(' Popup did not appear when deselecting with 4 favorites.');
            }
          } else {
            throw new Error(' Favorite was deselected when only 4 were selected — should not happen.');
          }
          return;
        }
      
        // Case 2: More than 4 favorites
        if (favoriteCount > 4) {
          console.log(' More than 4 favorites — unfavoriting one-by-one until 4 remain...');
      
          let maxAttempts = 30;
          while (favoriteCount > 4 && maxAttempts-- > 0) {
            const star = filledStars().nth(0);
            await star.click();
          //await this.handleRestrictionOrPlanPopup(context, previousTabs, page);
            await this.page.waitForTimeout(500);
      
            const titlesAfter = await this.getAllReportTitlesFromList();
            favoriteCount = titlesAfter.length;
            console.log(` Deselected one. Remaining favorites: ${favoriteCount}`);
          }
      
          if (favoriteCount !== 4) {
            throw new Error(` Could not reduce to 4 favorites. Final count: ${favoriteCount}`);
          }
      
          const starToUnfavorite = filledStars().nth(0);
          await starToUnfavorite.click();
       // await this.handleRestrictionOrPlanPopup(context, previousTabs, page);
          await this.page.waitForTimeout(500);
      
          const srcAfterClick = await starToUnfavorite.getAttribute('src');
          if (srcAfterClick?.includes('filled')) {
            try {
              await this.favouritelessthan4popup.waitFor({ state: 'visible', timeout: 3000 });
              const popupText = await this.favouritelessthan4popup.textContent();
              console.log(" Popup Message:", popupText?.trim());
              expect(popupText).toContain('You must have 4 Favourite Items');
            } catch {
              throw new Error(' Popup did not appear after reducing favorites to 4 and attempting deselect.');
            }
          } else {
            throw new Error(' Favorite was removed even when only 4 were selected.');
          }
        }
      }
      
      

      //Used - 2 
async correctitemsalongwiththeirlabelsaddedoverthefavoriteslist(items) {
  const failedItems = [];
  for (const itemName of items) {
    try {
      // Step 1: Get all favorite report titles
      const favoriteButtons = await this.getAllReportTitlesFromList();

      // Step 2: Clean the list
      const favoriteList = favoriteButtons.map(text => {
        const parts = text.split(' - ');
        return parts[parts.length - 1].trim(); // Handle format like "Shortcut - Daybook"
      });

      console.log(' Current Cleaned Favorites:', favoriteList);
      console.log(' Item to Add:', itemName);

      // Step 3: If already in favorites, mark as failed
      if (favoriteList.includes(itemName.trim())) {
        throw new Error(` '${itemName}' is already present in the favorites list.`);
      }

      // Step 4: Check if limit (10 max) is reached
      if (favoriteList.length >= 10) {
        const popup = this.page.locator('.popup-class'); // Replace with real selector
        if (await popup.isVisible()) {
          const popupText = await popup.textContent();
          console.log(` Popup appeared: ${popupText}`);
        } else {
          throw new Error(` Cannot add '${itemName}'. Favorites list already has 10 items.`);
        }
        failedItems.push(itemName);
        continue;
      }

      // Step 5: Find and click the star icon
      const itemContainer = this.page.locator(`//li[.//button[normalize-space()="${itemName}"]]`);
      const starIcon = itemContainer.locator('.star_icon img');
      await itemContainer.scrollIntoViewIfNeeded();
      await starIcon.waitFor({ state: 'visible' });
      await starIcon.click();
      await this.page.waitForTimeout(500);

      // Step 6: Validate if it’s added
      const updatedButtons = await this.getAllReportTitlesFromList();
      const updatedList = updatedButtons.map(text => {
        const parts = text.split(' - ');
        return parts[parts.length - 1].trim();
      });

      if (updatedList.includes(itemName.trim())) {
        console.log(` '${itemName}' successfully added to favorites.`);
      } else {
        throw new Error(` '${itemName}' was not found in the updated favorites list.`);
      }

    } catch (error) {
      console.log(` Error while adding '${itemName}':`, error.message);
      failedItems.push(itemName);
    }
  }

  // Final assertion: if any failed, throw at the end
  if (failedItems.length > 0) {
    throw new Error(` Some items could not be added to favorites: ${failedItems.join(', ')}`);
  }
}

      
   
  //Used - 3 
async getAllReportTitlesFromList() {
  const titles = [];

  // Simplified and robust locator
  const buttons = this.page.locator('section:nth-of-type(2) div:nth-of-type(2) .row div:nth-child(1) .ReportsPartPortionMain div:first-child .ReportsPortionULdiv ul li div button');

  // Wait until buttons are visible
  await this.page.waitForSelector('section:nth-of-type(2) div:nth-of-type(2) .row div:nth-child(1) .ReportsPartPortionMain div:first-child .ReportsPortionULdiv ul li div button', {
    state: 'visible',
    timeout: 8000
  });

  const count = await buttons.count();
  console.log(' Found buttons count:', count);

  for (let i = 0; i < count; i++) {
    const text = await buttons.nth(i).textContent();
    console.log(` Button ${i} text:`, text);
    if (text) {
      titles.push(text.trim());
    }
  }

  return titles;
}
   
     


  
  

//Used - 4
async selectFavoriteItemsAndVerifyInFavoritesList11(itemNames = []) {
  let addedSuccessfully = false;
  let failedItems = [];

  let initialFavoriteCount = await this.getAllReportTitlesFromList();
  initialFavoriteCount = initialFavoriteCount.length;
  console.log(` Initial favorites count: ${initialFavoriteCount}`);

  for (const itemName of itemNames) {
    const favoriteButtons = await this.getAllReportTitlesFromList();
    const favoriteList = favoriteButtons.map(text => {
      const parts = text.split(' - ');
      return parts[parts.length - 1].trim();
    });

    console.log(' Current Cleaned Favorites:', favoriteList);
    console.log(' Item to Add:', itemName);

    if (favoriteList.includes(itemName.trim())) {
      console.log(` '${itemName}' is already present in the favorites list. Skipping...`);
      continue;
    }

    const currentFavoriteCount = await this.getAllReportTitlesFromList();
    if (currentFavoriteCount.length >= 10) {
      console.log(` Favorites list already has 10 items. Cannot add '${itemName}'.`);
      failedItems.push(itemName);
      continue;
    }

    const itemContainer = this.page.locator(`//li[.//button[normalize-space()="${itemName}"]]`);
    const starIcon = itemContainer.locator('.star_icon img');
    await starIcon.waitFor({ state: 'visible' });
    await itemContainer.scrollIntoViewIfNeeded();
    await starIcon.click();
    await this.page.waitForTimeout(500);

    const updatedButtons = await this.getAllReportTitlesFromList();
    const updatedList = updatedButtons.map(text => {
      const parts = text.split(' - ');
      return parts[parts.length - 1].trim();
    });

    if (!updatedList.includes(itemName.trim())) {
      console.log(` '${itemName}' was not found in the updated favorites list.`);
      failedItems.push(itemName);
      continue;
    }

    const updatedStarSrc = await starIcon.getAttribute('src');
    console.log(` Star icon src for '${itemName}':`, updatedStarSrc);

    if (updatedStarSrc.includes('filled')) {
      console.log(` Star icon for '${itemName}' is correctly filled.`);
      addedSuccessfully = true;
    } else {
      console.log(` Star icon for '${itemName}' is NOT filled after adding to favorites.`);
      failedItems.push(itemName);
    }

    const finalFavoriteCount = await this.getAllReportTitlesFromList();
    if (finalFavoriteCount.length > 10) {
      console.log(` Favorites list exceeded the limit of 10 items after adding '${itemName}'`);
      failedItems.push(itemName);
    }
  }

  // Deselect the added items and validate src becomes 'unfilled'
  console.log('\n Starting cleanup (deselection)...');
  for (const itemName of itemNames) {
    const itemContainer = this.page.locator(`//li[.//button[normalize-space()="${itemName}"]]`);
    const starIcon = itemContainer.locator('.star_icon img');

    const isVisible = await starIcon.isVisible();
    if (!isVisible) {
      console.log(` Star icon not visible for '${itemName}', skipping deselection.`);
      continue;
    }

    await itemContainer.scrollIntoViewIfNeeded();
    await starIcon.click();
    await this.page.waitForTimeout(500);

    const newStarSrc = await starIcon.getAttribute('src');
    console.log(`🔄 After deselection, star icon src for '${itemName}':`, newStarSrc);

    if (newStarSrc.includes('unfilled')) {
      console.log(` '${itemName}' successfully removed from favorites (unfilled star).`);
    } else {
      console.log(` Star icon for '${itemName}' is still filled after deselection.`);
    }
  }

  if (failedItems.length > 0) {
    throw new Error(`The following items could not be added to favorites or failed verification: ${failedItems.join(', ')}`);
  }

  if (!addedSuccessfully) {
    throw new Error(`None of the provided items could be added to favorites.`);
  }
}
  
  // Used - 5
async selectFavoriteItemsAndVerifyInFavoritesList1(itemNames = []) {
  let addedSuccessfully = false;
  let failedItems = [];

  // Check initial count of favorites
  let initialFavoriteCount = await this.getAllReportTitlesFromList();
  initialFavoriteCount = initialFavoriteCount.length;

  console.log(` Initial favorites count: ${initialFavoriteCount}`);

  for (const itemName of itemNames) {
    // Get the current list of favorite items
    const favoriteButtons = await this.getAllReportTitlesFromList();
    const favoriteList = favoriteButtons.map(text => {
      const parts = text.split(' - ');
      return parts[parts.length - 1].trim();
    });

    console.log(' Current Cleaned Favorites:', favoriteList);
    console.log(' Item to Add:', itemName);

    // Skip item if already in favorites
    if (favoriteList.includes(itemName.trim())) {
      console.log(` '${itemName}' is already present in the favorites list. Skipping...`);
      continue;
    }

    // Check the current number of favorites before adding a new one
    const currentFavoriteCount = await this.getAllReportTitlesFromList();
    if (currentFavoriteCount.length >= 10) {
      console.log(` Favorites list already has 10 items. Cannot add '${itemName}'.`);
      failedItems.push(itemName); // Add to the failed list
      continue;
    }

    // ⭐ Click on the star icon for the item to add to favorites
    
    const itemContainer = this.page.locator(`//li[.//button[normalize-space()="${itemName}"]]`);
   // await itemContainer.scrollIntoViewIfNeeded();
    const starIcon = itemContainer.locator('.star_icon img');
   // await itemContainer.scrollIntoViewIfNeeded();
    await starIcon.waitFor({ state: 'visible' });
    await itemContainer.scrollIntoViewIfNeeded();
    await starIcon.click();
    await this.page.waitForTimeout(500); // Wait for the UI to update

    // 🔍 Verify the item is now in the updated favorites list
    const updatedButtons = await this.getAllReportTitlesFromList();
    const updatedList = updatedButtons.map(text => {
      const parts = text.split(' - ');
      return parts[parts.length - 1].trim();
    });

    if (!updatedList.includes(itemName.trim())) {
      console.log(` '${itemName}' was not found in the updated favorites list.`);
      failedItems.push(itemName); // Add to the failed items list
      continue;
    }

    // ✅ Verify the star icon is now filled (favorited)
    const updatedStarSrc = await starIcon.getAttribute('src');
    console.log(` Star icon src for '${itemName}':`, updatedStarSrc);

    if (updatedStarSrc.includes('filled')) {
      console.log(` Star icon for '${itemName}' is correctly filled.`);
      addedSuccessfully = true; // Mark the item as successfully added
    } else {
      console.log(` Star icon for '${itemName}' is NOT filled after adding to favorites.`);
      failedItems.push(itemName); // Add to the failed items list
    }

    // Check the number of favorites after the addition attempt
    const finalFavoriteCount = await this.getAllReportTitlesFromList();
    if (finalFavoriteCount.length > 10) {
      console.log(` Favorites list exceeded the limit of 10 items after adding '${itemName}'`);
      failedItems.push(itemName); // Mark this item as failed due to exceeding the limit
    }
  }

  // If there are any failed items, throw an error
  if (failedItems.length > 0) {
    throw new Error(` The following items could not be added to favorites or failed verification: ${failedItems.join(', ')}`);
  }

  // If no items were added at all, throw a failure exception
  if (!addedSuccessfully) {
    throw new Error(` None of the provided items could be added to favorites.`);
  }



  }


   
    //Used - 6 
    async verifysearchlabelempty() {
      const searchBoxV = this.searchplaceholder; // assuming this is already a locator
    
      // Wait for the element to be visible
      await searchBoxV.waitFor({ state: 'visible', timeout: 10000 });
    
      // Get the placeholder value
      const placeholderText = await searchBoxV.getAttribute('placeholder');
    
      if (placeholderText === 'Search...') {
        console.log(" Search placeholder is empty as expected: 'Search...'");
      } else {
        console.log(` Search placeholder is incorrect. Found: '${placeholderText}'`);
        throw new Error(`Test Failed: Expected placeholder 'Search...' but found '${placeholderText}'`);
      }
    }
//Used - 7 
    async verifysearchlabelempty1() { 
      await this.page.waitForTimeout(2000);
    
      const searchVisible = await this.searchplaceholder.isVisible();
      const searchEnabled = await this.searchplaceholder.isEnabled(); 
      
      if (searchVisible && searchEnabled) {
        console.log(" Search placeholder is visible and enabled.");
      } else {
        console.log(" Search placeholder is either not visible or not enabled.");
        throw new Error("Test Failed: Search placeholder is not visible or not enabled.");
      }
    }
    

    

  //Used - 8
async verifysearchrecommendations1(keyword) {
  await this.page.waitForTimeout(2000);
  await this.searchplaceholder.fill(keyword);

  const recommendationword = this.page.locator("//button[normalize-space()='Expenses']");

  const isVisible = await recommendationword.isVisible({ timeout: 5000 });

  if (isVisible) {       
    const recommendationText = await recommendationword.textContent();
    console.log(" Recommendation is Visible: " + recommendationText);
  } else {
    console.log(" Recommendation is NOT Visible for keyword: " + keyword);
    throw new Error(`Test Failed: Recommendation is not visible for keyword "${keyword}"`);
  }
}

//Used - 9
async verifysearchrecommendations2(keyword) {
  await this.page.waitForTimeout(2000);
  await this.searchplaceholder.fill(keyword);

  const recommendationword = this.page.locator(`//button[normalize-space()='${keyword}']`);

  // Directly use expect to check visibility, without try/catch
  const isVisible = await recommendationword.isVisible({ timeout: 5000 });

  if (!isVisible) {
    // Log the message and throw an error to fail the test if not visible
    console.log("Recommendation is NOT Visible for: " + keyword);
    throw new Error(`Test Failed: Recommendation not visible for "${keyword}"`);
  } else {
    // If visible, print recommendation text
    const recommendationText = await recommendationword.textContent();
    console.log("Recommendation is Visible: " + recommendationText);
  }
}
//Used - 10
async verifysearchrecommendations3(keyword) {
  await this.page.waitForTimeout(2000);
  await this.searchplaceholder.fill(keyword);

  const recommendationword = this.page.locator(`//button[normalize-space()='${keyword}']`);

  // Check if the element is visible
  const isVisible = await recommendationword.isVisible({ timeout: 5000 });

  if (isVisible) {
    // If it's visible, log the message and fail the test
    const recommendationText = await recommendationword.textContent();
    console.log("Recommendation is Visible: " + recommendationText);
    throw new Error(`Test Failed: Recommendation should NOT be visible for "${keyword}"`);
  } else {
    // If not visible, log it and move on
    console.log(" Recommendation is NOT visible for: " + keyword);
  }
}



//Used - 11
async verifysearchrecommendations4(keyword) {
  await this.page.waitForTimeout(2000);
  await this.searchplaceholder.fill(keyword);

  const recommendationword = this.page.locator(`//button[normalize-space()='${keyword}']`);

  const isVisible = await recommendationword.isVisible({ timeout: 5000 });

  if (!isVisible) {
    console.log(`Recommendation is NOT visible for: ${keyword}`);
    throw new Error(`Test Failed: Recommendation should be visible for "${keyword}"`);
  } else {
    const recommendationText = await recommendationword.textContent();
    console.log("Recommendation is Visible: " + recommendationText);
  }
}


//Used - 12
async verifySearchPlaceholderAfterClear(keyword) {
  // Step 1: Wait to ensure page is stable 
  await this.page.waitForTimeout(2000);

  // Step 2: Fill the search field with the keyword
  await this.searchplaceholder.fill(keyword);
  console.log(`Filled search field with keyword: "${keyword}"`);
  
  // Step 3: Wait to simulate user pause / UI update
  await this.page.waitForTimeout(2000);

  // Step 4: Clear the search input
  await this.searchplaceholder.fill('');
  console.log("Cleared search field.");

  // Step 5: Optional blur to trigger UI placeholder reset
  await this.searchplaceholder.press('Tab');
  await this.page.waitForTimeout(1000);

  // Step 6: Get the placeholder attribute
  const placeholderText = await this.searchplaceholder.getAttribute('placeholder');

  // Step 7: Assert placeholder text
  if (placeholderText === 'Search...') {
    console.log(" Search placeholder is visible as expected: 'Search...'");
  } else {
    console.log(` Search placeholder is incorrect. Found: '${placeholderText}'`);
    throw new Error(`Test Failed: Expected placeholder 'Search...' but found '${placeholderText}'`);
  }
}
//this.getHeadingByText = (text) => page.locator(`//h5[normalize-space()='${text}']`);



  








async performHeaderNavigation5({ topHeader, innerHeader, innerText }) {
  const TopHeader = this.page.locator(`//h5[normalize-space()='${topHeader}']`);
  const innerHeaderBtn = this.page.locator(`//button[normalize-space()='${innerHeader}']`);
  const innerTextElem = this.page.locator(`//h3[normalize-space()='${innerText}']`);
  const backButton = this.page.locator(`//div[@class='back_button_comp']//button//img`);

  // 🛡️ Block any new tabs/windows from opening
  await this.page.route('**', route => {
    if (route.request().isNavigationRequest() && route.request().frame() !== this.page.mainFrame()) {
      console.log(" Blocked an attempt to open a new tab/window.");
      throw new Error("Test Failed: Attempted to open a new tab/window.");
    }
    route.continue();
  });

  // 🔥 Auto-close about:blank pages if somehow opened
  this.page.context().on('page', async newPage => {
    const url = newPage.url();
    if (url === 'about:blank') {
      console.log(" Detected about:blank page, closing it automatically...");
      await newPage.close();
    }
  });

  // Start interaction
  await TopHeader.scrollIntoViewIfNeeded();
  await TopHeader.waitFor({ state: 'visible', timeout: 5000 });
  const topText = await TopHeader.textContent();
  console.log("Top Header:", topText?.trim());

  await innerHeaderBtn.scrollIntoViewIfNeeded();
  await innerHeaderBtn.waitFor({ state: 'visible', timeout: 5000 });
  const innerHeaderText = await innerHeaderBtn.textContent();
  console.log("Inner Header:", innerHeaderText?.trim());

  // Clicking the button
  await innerHeaderBtn.click();

  // Waiting briefly for any potential UI transition (reduced timeout)
  await this.page.waitForTimeout(2000);

  // 1️⃣ Restriction popup check
  if (await this.restriction.isVisible({ timeout: 3000 }).catch(() => false)) {
    const restrictionText = await this.restriction.innerText();
    //await this.page.waitForTimeout(2000);
    console.log("Restriction popup text:", restrictionText);
    throw new Error("Test Failed: Restriction popup shown.");
  }

  // 2️⃣ Choose a Plan popup check
  if (await this.choosePlan.isVisible({ timeout: 3000 }).catch(() => false)) {
    const choosePlanText = await this.choosePlan.innerText();
    console.log("Choose A Plan popup text:", choosePlanText);
    await this.chooseplancancelbutton.waitFor({ state: 'visible', timeout: 3000 });
    await this.chooseplancancelbutton.click();
    throw new Error("Test Failed: Crown is Visible.");
  }

  // Wait for inner text after navigation
  await innerTextElem.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
  const content = await innerTextElem.textContent();

  if (content && content.trim()) {
    console.log("Inner Text After Navigation:", content.trim());
    await backButton.waitFor({ state: 'visible', timeout: 5000 });
    await backButton.click();
    console.log(" Back button clicked.");
  } else {
    throw new Error(`Test Failed: Could not locate inner text '${innerText}'.`);
  }
}
async performHeaderNavigation6({ topHeader, innerHeader, InnerText }) {
  const TopHeader = this.page.locator(`//h5[normalize-space()='${topHeader}']`);
  const innerHeaderBtn = this.page.locator(`//button[normalize-space()='${innerHeader}']`);
  const innerTextElem = this.page.locator("//li[@class='active']");
  const backButton = this.page.locator(`//div[@class='back_button_comp']//button//img`);
  const VisibleElement = this.page.locator("//p[@class='more_filter_text filter_relative']");

  // 🛡️ Block new tabs/windows opening
  await this.page.route('**', route => {
    if (route.request().isNavigationRequest() && route.request().frame() !== this.page.mainFrame()) {
      console.log(" Blocked an attempt to open a new tab/window.");
      throw new Error("Test Failed: Attempted to open a new tab/window.");
    }
    route.continue();
  });

  // 🔥 Auto-close about:blank pages if opened
  this.page.context().on('page', async newPage => {
    const url = newPage.url();
    if (url === 'about:blank') {
      console.log(" Detected about:blank page, closing it automatically...");
      await newPage.close();
    }
  });

  // Start interacting
  await TopHeader.scrollIntoViewIfNeeded();
  await TopHeader.waitFor({ state: 'visible', timeout: 5000 });
  const topText = await TopHeader.textContent();
  console.log("Top Header:", topText?.trim());

  await innerHeaderBtn.scrollIntoViewIfNeeded();
  await innerHeaderBtn.waitFor({ state: 'visible', timeout: 5000 });
  const innerHeaderText = await innerHeaderBtn.textContent();
  console.log("Inner Header:", innerHeaderText?.trim());

  // Click inner header button
  await innerHeaderBtn.click();
  await this.page.waitForTimeout(2000); // Short fixed wait for UI transition

  // 1️⃣ Restriction popup check
  if (await this.restriction.isVisible({ timeout: 3000 }).catch(() => false)) {
    const restrictionText = await this.restriction.innerText();
    console.log("Restriction popup text:", restrictionText);
    throw new Error("Test Failed: Restriction popup shown. Inner text not visible.");
  }

  // 2️⃣ Choose a Plan popup check
  if (await this.choosePlan.isVisible({ timeout: 3000 }).catch(() => false)) {
    const choosePlanText = await this.choosePlan.innerText();
    console.log("Choose A Plan popup text:", choosePlanText);
    
    await this.proceedBtnOnPopup.waitFor({ state: 'visible', timeout: 3000 }).catch(() => {});
    await this.proceedBtnOnPopup.click();
    await this.page.waitForTimeout(2000);

    await this.chooseplancancelbutton.waitFor({ state: 'visible', timeout: 3000 }).catch(() => {});
    await this.chooseplancancelbutton.click();
    throw new Error("Test Failed: Choose Plan flow redirected to payment. Inner text not visible.");
  }

  // 3️⃣ Wait for expected inner text after navigation
  await innerTextElem.waitFor({ state: 'attached', timeout: 5000 }).catch(() => {});
  const isInnerTextVisible = await innerTextElem.isVisible();

  if (isInnerTextVisible) {
    console.log(` Inner Text '${InnerText}' is visible.`);
    await backButton.waitFor({ state: 'visible', timeout: 5000 });
    await backButton.click();
    console.log(" Back button clicked.");
  } else {
    console.log(" Inner text not immediately visible, retrying by clicking VisibleElement...");
    await VisibleElement.waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});
    await VisibleElement.click();
    await this.page.waitForTimeout(2000);

    const retryInnerTextVisible = await innerTextElem.isVisible();
    if (retryInnerTextVisible) {
      console.log(` Inner Text '${InnerText}' became visible after retry.`);
      await backButton.waitFor({ state: 'visible', timeout: 5000 });
      await backButton.click();
      console.log(" Back button clicked.");
    } else {
      throw new Error(`Test Failed: Could not locate inner text '${InnerText}' after retry.`);
    }
  }
}
async performHeaderNavigation7({ topHeader, innerHeader, InnerText1 }) {
  const TopHeader = this.page.locator(`//h5[normalize-space()='${topHeader}']`);
  const innerHeaderBtn = this.page.locator(`//button[normalize-space()='${innerHeader}']`);
  const innerTextElem = this.page.locator(`//h3[normalize-space()='Items']`);
  const backButton = this.page.locator(`//div[@class='back_button_comp']//button//img`);

  // 🛡️ Block new tabs or windows opening
  await this.page.route('**', route => {
    if (route.request().isNavigationRequest() && route.request().frame() !== this.page.mainFrame()) {
      console.log(" Blocked an attempt to open a new tab/window.");
      throw new Error("Test Failed: Attempted to open a new tab/window.");
    }
    route.continue();
  });

  // 🔥 Auto-close about:blank backup
  this.page.context().on('page', async newPage => {
    const url = newPage.url();
    if (url === 'about:blank') {
      console.log(" Detected about:blank page, closing it automatically...");
      await newPage.close();
    }
  });

  // Start navigation
  await TopHeader.scrollIntoViewIfNeeded();
  await TopHeader.waitFor({ state: 'visible', timeout: 5000 });
  const topText = await TopHeader.textContent();
  console.log("Top Header:", topText?.trim());

  await innerHeaderBtn.scrollIntoViewIfNeeded();
  await innerHeaderBtn.waitFor({ state: 'visible', timeout: 5000 });
  const innerHeaderText = await innerHeaderBtn.textContent();
  console.log("Inner Header:", innerHeaderText?.trim());

  await innerHeaderBtn.click();
  await this.page.waitForTimeout(2000); // Short fixed wait

  // 1️⃣ Restriction popup check
  if (await this.restriction.isVisible({ timeout: 3000 }).catch(() => false)) {
    const restrictionText = await this.restriction.innerText();
    console.log("Restriction popup text:", restrictionText);
    throw new Error("Test Failed: Restriction popup shown.");
  }

  // 2️⃣ Choose Plan popup check
  if (await this.choosePlan.isVisible({ timeout: 3000 }).catch(() => false)) {
    const choosePlanText = await this.choosePlan.innerText();
    console.log("Choose A Plan popup text:", choosePlanText);

    await this.chooseplancancelbutton.waitFor({ state: 'visible', timeout: 3000 }).catch(() => {});
    await this.chooseplancancelbutton.click();
    throw new Error("Test Failed: Crown is Visible (Choose Plan popup appeared).");
  }

  // 3️⃣ Wait and verify Inner Text
  await innerTextElem.waitFor({ state: 'attached', timeout: 6000 }).catch(() => {});
  const isInnerTextVisible = await innerTextElem.isVisible();

  if (isInnerTextVisible) {
    console.log(` Inner Text '${InnerText1}' is visible.`);
    await backButton.waitFor({ state: 'visible', timeout: 5000 });
    await backButton.click();
    console.log("↩ Back button clicked.");
  } else {
    throw new Error(`Test Failed: Could not locate inner text '${InnerText1}'.`);
  }
}


  }
























  










  
  

