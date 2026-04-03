import { Page } from "@playwright/test";
import test from "@playwright/test";
import { NavigationPage } from "../page-objects/navigationPage";

test.beforeEach("go to this website", async ({page}) => {

      await page.goto('http://localhost:4200/')

})

test('1. Navigate to form layouts', async({page}) => {

const navigateTo = new NavigationPage(page)

await navigateTo.formLayoutsPage()

})

