// import {test} from '@playwright/test'
// import {LoginPage} from '../page/login.js'
import '../hooks/hook.js'
import data from '../test-data/data.json'
import {test, expect} from '../fixtures/fixture.js'
import { randomNumber, randomEmail } from '../utils/common.js';

test('login page', async({page, loginPage})=>{
  // create method
  // const logIn = new LoginPage(page);
  await page.waitForTimeout(2000);
  await page.goto(process.env.BASE_URL); 
  await page.waitForTimeout(2000);
  await loginPage.login(data.validPassword.username, data.validPassword.password);
  await page.waitForTimeout(2000);
  await loginPage.dots();
})  

test('titile ', async({page})=>{
  // await page.goto("https://www.flipkart.com/")
  await page.waitForTimeout(5000);
})

test("utils", async({page})=>{
  console.log("Random Number: ", randomNumber());
  console.log("Random Email: ", randomEmail());
})