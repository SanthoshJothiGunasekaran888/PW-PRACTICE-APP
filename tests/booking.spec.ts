import {expect, test} from '@playwright/test'

test.describe("test suite 1", () => {

    test("go to this website", async ({page})=> {

      await page.goto('https://www.booking.com/')

      await page.locator('.onetrust-accept-btn-handler').click()

      const WhereAreYouGoing = page.locator(".eb46370fe1")

      await WhereAreYouGoing.fill("chennai")


    })


})