import {expect, test} from '@playwright/test'
import { Page } from '@playwright/test'
import { assert } from 'console'
import { timeout } from 'rxjs-compat/operator/timeout'


 test.describe("test suite 1", () => {

      test.beforeEach(" go to this website ", async ({page})=> {

        await page.goto('http://localhost:4200/')

      })

        test ('1) Switching themes', async({page})=> {

        await page.getByText("Modal & Overlays").click()
        
        const colors = await page.locator('.select-button').first().click()
        const Dark = await page.locator('nb-option').nth(2).click()


      
       const toastr =  await page.getByText("Toastr").click()  
       const expectedUrl = 'http://localhost:4200/pages/modal-overlays/toastr'
       await expect(page).toHaveURL(expectedUrl);

       const titler = await page.locator('.form-group').filter({hasText: "HI there!"}).clear()
          
      //  const title = await page.locator('.ng-untouched ng-pristine ng-valid size-medium status-basic shape-rectangle nb-transition').fill('Man City is a Small Club Mentality')

       // const randomToast = await page.locator('.status-success appearance-filled size-medium shape-rectangle nb-transition').click()

    })

})