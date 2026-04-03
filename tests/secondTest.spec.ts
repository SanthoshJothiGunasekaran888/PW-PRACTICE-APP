import {expect, test} from '@playwright/test'
import { timeout } from 'rxjs-compat/operator/timeout'


 test.describe("test suite 1", () => {

      test.beforeEach(" go to this website ", async ({page})=> {

        await page.goto('http://localhost:4200/')
     //   await page.getByText("Forms").click()
       // await page.getByText("Form Layouts").click()

      })



      test.skip('Extracting values 1 - text value ', async({page})=> {


        // const buttonText = await page.locator('nb-card').filter({ hasText: 'Using the grid' }).getByRole('button').textContent()

        // expect(buttonText).toEqual("Sign in")


      })

      test.skip('Extracting values 2 - All text content', async({page})=> {


        const buttonText = await page.locator('nb-radio').filter({ hasText: 'Using the grid' }).getByRole('radiogroup').allTextContents()

        expect(buttonText).toContain("Option 1")


      })

      
      test.skip('Extracting values 3 - Input Value', async({page})=> {


        const buttonText = page.locator('nb-card').filter({ hasText: 'Basic Form' }).getByRole('textbox', { name: ("email")})

        await page.getByPlaceholder('Email').first().click({timeout: 15000})

        await buttonText.fill("test@test.com")

        const emailValue = await buttonText.inputValue()

         //Assertions
        expect.soft(emailValue).toEqual("test@test.com")


      })

      test('checkboxes', async ({page}) => {


        await page.getByText("Modal & Overlays").click()
        await page.getByText("Toastr").click()

        
        const checkBox = page.getByRole('checkbox', {name: "Hide on click"})
        await checkBox.check({force: true})

        
        expect(checkBox).toBeTruthy()

      })

      test('radiobutton', async ({page}) => {

      await page.getByText("Forms").click()
      await page.getByText("Form Layouts").click()

        
       const radioHeaderLocator = page.locator('nb-card', {hasText: 'Using the Grid'})

      
       await radioHeaderLocator.getByRole('radio', {name: ("Option 1")}).click({force: true})


      })


      test('Practice app', async ({page})=> {


           await page.getByText("Forms").click()
           await page.getByText("Form Layouts").click()

      })














    /*  

      test("test 1 - reusing locators", async({page}) => {

      //  await page.locator('nb-card').locator('text=Block form').click() 

        const BlockForm = page.locator('nb-card').filter({hasText: 'Block form'})

        const FirstName = BlockForm.getByPlaceholder('First Name')
        const LastName = BlockForm.getByPlaceholder('Last Name')
        const Submit = BlockForm.getByRole( "button", {name: "Submit"})
       
       await FirstName.fill("test@test.com")
       
       await LastName.fill("Welcome 123")
        
       await Submit.click()
         

      })


      */ 

    })