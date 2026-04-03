import {test} from '@playwright/test'


 test.describe("test suite 1 ", () => {

      test.beforeEach(" go to this website ", async ({page})=> {

        await page.goto('http://localhost:4200/')
        await page.getByText("Forms").click()
        await page.getByText("Form Layouts").click()

      })



      test(" test 1 = Parent Locators ", async ( {page}) => { 

        /* 1st method using has text */ 

        await page.locator('nb-card', {hasText: "Using the Grid"}).getByRole("textbox", {name: "Email"}).click() 

        /* 2nd method using has Object (page.locator) */
        
        await page.locator('nb-card', {has: page.locator('#exampleInputEmail1') }).getByRole("textbox", {name: "Email"}).fill("test@test.com")

        /* 3rd method using has filter (has object inside filter way ) */

        await page.locator('nb-card').filter({has: page.getByText("Basic Form")}).getByRole("button", {name: "Submit"}).click()


        /* 4th methods using has filter two times to narrow it more down (has object inside filter way ) */
/*
        await page.locator('nb-card').filter({has: page.getByText("Form without labels")}).filter({has: page.getByPlaceholder("Message")})
        .getByRole("button", {name: "Send"}).click()

*/ 
      })





      test.skip(" test 2 = Child Locators ", async ( {page}) => { 

        await page.getByPlaceholder("Email").first().fill("test@test.com")
        await page.getByText("Remember me").first().click()
        await page.locator('button', {hasText: "Submit"}).first().click()
        await page.locator('nb-card').locator('nb-radio').locator(':text-is("Option 1")').click()
        await page.locator('nb-card').getByPlaceholder('Recipients').fill("test@santhosh.com")

      })

 
    })


































    /*
      
      test (`the first test`, async ({page}) => {

        await page.getByText('Forms').click()
        await page.getByText('Form Layouts').click()
        await page.getByRole("textbox", {name: "Email"}).first().click()
        await page.locator("#inputEmail1").click()
        // var inputField = await page.getByPlaceholder('Email').first().fill("Hello Playwright")
        // var janeDoe = await page.getByPlaceholder('Jane Doe').first().fill("SJ was here")
        
      })
      */ 
 

 

/*
test.describe ("finding locators", () => {

  test.beforeEach('test 1',async({page}) => {
  await page.goto("http://localhost:4200/")
  })

  test( 'email text box', async ({page}) =>  {

  await page.getByText("Forms").click()
  await page.getByText("Form Layouts").click()
  await page.locator('#inputEmail1').fill("test@test.com")
  await page.locator('nb-card').filter({hasText: "Password"}).click()


              })

})

*/