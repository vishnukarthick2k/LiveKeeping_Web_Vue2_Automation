import { BasePage } from './BasePage';

export class CommonConvertedMethodPage extends BasePage { // ✅ Extend BasePage
    constructor(page) {
        super(page); // ✅ Call BasePage constructor
        this.page = page;  

    }  




async tallythemeButtoncheck() {
  
    const count = await this.tallythemeButton.count();

if (count > 0) {
    const tallythemebuttonVisible = await this.tallythemeButton.isVisible();
    const tallythemebuttonText = await this.tallythemeButton.innerText(); // ✅ Fetch banner text

    console.log(" TallyThemeButton is found and visible:", tallythemebuttonText);
    return { visible: true, text: tallythemebuttonText };
} else {
    console.log(" Tally Theme Button is not found");
    return { visible: false, text: null };
}

}  

async tallybackupcheck() {
    await this.page.waitForTimeout(5000); 
    await this.tallybackup.click();
    const tallybackuplabelVisible = await this.tallybackuplabel.isVisible();

    if (tallybackuplabelVisible) {
        const tallybackuplabelText = await this.tallybackuplabel.innerText();
        console.log(" Tally backup label is visible:", tallybackuplabelText);
        return { visible: true, text: tallybackuplabelText };
    } else {
        console.log(" Crown is Visible on Tally Data Backup.");
        await this.chooseplancancelbutton.click();
        return { visible: false, text: null };
    }
}


async configurationcheck() {
    await this.page.waitForTimeout(5000); 
    await this.configuration.click();
    const configurationlabelVisible = await this.configurationlabel.isVisible();
    if (configurationlabelVisible) {
        const configurationlabelText = await this.configurationlabel.innerText();
        console.log(" Configuration label is visible:", configurationlabelText);
        return { visible: true, text: configurationlabelText };
    } else {
        console.log(" Configuration label not found.");
        await this.chooseplancancelbutton.click();       // choose a plan popup closing
        return { visible: false, text: null };
    }
 
} 


async upgradebuttoncheck() {
    // await page.waitForTimeout(5000);
    const count = await this.upgrageButton.count(); // ✅ Fixed Typo
    if (count > 0) {
        const visible = await this.upgrageButton.isVisible();
        const text = await this.upgrageButton.innerText();
        console.log(" Upgrade button is found and visible:", text);
        return { visible, text };  // ✅ Return an object with visibility status & text
    } else {
        console.log(" Upgrade button is not found");
        return { visible: false, text: "No Upgrade Button" };
    }
}


async checkviewpdf() {  
    await this.salesMenu.click();
    await this.Sales.click(); 
    await this.viewpdf.click(); 
    const choosePlanVisible = await this.choosePlan.isVisible();
    if (choosePlanVisible) {
        const choosePlanpOpupText = await this.choosePlan.innerText();
        console.log(" Choose A Plan popup Text:", choosePlanpOpupText);
       // await this.chooseplancancelbutton.click();
       await this.chooseplancancelbutton.click();
        return { visible: true, text: choosePlanpOpupText };
    

    } 
    else {
        console.log(" Choose A Plan popup  not found ");
        return { visible: false, text: null };
    }
}
async TallyThemeCheckR() {
    if (await this.tallyTheme.isVisible()) {
        const tallyThemeText = await this.tallyTheme.innerText();
        return true;
    } else {
        console.log("✅ Tally Theme button NOT FOUND.");
        return false;
    }
}

} 