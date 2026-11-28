import {test as base, expect} from '@playwright/test'
import { LoginPage } from '../page/login.js';

export const test = base.extend({
  loginPage : async({page}, use) => {
    const login = new LoginPage(page);
    await use(login);
  }
});

export {expect};