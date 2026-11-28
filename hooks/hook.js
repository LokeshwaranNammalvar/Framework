import {test} from '@playwright/test'

test.beforeAll(async()=>{
  console.log("Running before the first test case");
})

test.afterAll(async()=>{
  console.log("Running after the all test case completed");
})

test.beforeEach(async({page})=>{
  console.log("Running for every test case");
  await page.goto('https://www.saucedemo.com/');
})

test.afterEach(async()=>{
  console.log("Running for every test case after completed");
})