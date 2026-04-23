import { BasePage } from '../pages/BasePage';


export class ConvertedCommonBannerMethodPage extends BasePage{
    constructor(page) {
        super(page); // ✅ Call BasePage constructor
        this.page = page; 
    }
   


//ConvertedT1
async bannercheckT1() {

      const count = await this.bannerI.count();
if (count > 0) {
   // const bannerVisible = await this.bannerI.isVisible();
   // const bannerText = await this.bannerI.innerText(); 

    console.log(" Banner is found :", );
    return { visible: true , text: null };
} else {
    console.log(" Banner is not found");
    return { visible: false, text: null };
}
    
}
async BannerCheckR() {
    if (await this.planExpiredBanner.isVisible()) {
        const bannerText = await this.planExpiredBanner.innerText();
        console.log("Banner Text is:" + bannerText)
        if(await this.renewNowButton.isVisible()){
            const renewNowText = await this.renewNowButton.innerText();
        console.log(`'Renew Now' button FOUND with text: "${renewNowText}"`);
        }
        return true;
    } else {
        console.log("' button with text: RENEW NOW NOT found.");
        return false;
    }
}



 //  T2-T5`

 async bannercheck() {
    const count = await this.banner.count();
    if (count > 0) {
        //  const bannerVisible = await this.banner.isVisible();
          const bannerText = await this.banner.innerText(); 
          const bannertext1 = await this.banner1.innerText();
  
          console.log(" Banner is found and visible:", bannerText,bannertext1);
          return { visible: true, text: bannerText, text1: bannertext1 };
      } else {
          console.log(" Banner is not found");
          return { visible: false, text: null };
      }
       
    
}
 //  T2-T5`


 //  T2-T5` this.banner1e = page.locator("//h6[normalize-space()='Trial has expired!']")
      
 
 async bannercheckE() {
    const count = await this.banner.count();
    if (count > 0) {
        //  const bannerVisible = await this.banner.isVisible();
          const bannerText = await this.bannerE.innerText(); 
          const bannertext1 = await this.banner1E.innerText();
  
          console.log(" Banner is found and visible:", bannerText,bannertext1);
          return { visible: true, text: bannerText, text1: bannertext1 };
      } else {
          console.log(" Banner is not found : Trial Has Expired Purchase Now " );
          return { visible: false, text: null };
      }
    //  this.banner1E = page.locator("//h6[normalize-space()='Trial has expired!']")
     // this.bannerE = page.locator("//a[normalize-space()='PURCHASE NOW']");  // 
    
}

    
}