import { test, expect } from '@playwright/test';

import credentials from '../session/credentials.json';  
const sessionFile = './session/session.json';

test('Launch Salesforce', async ({ page }) => { 
  const loginUsername = page.getByRole('textbox', { name: 'username' });
  const appLauncher = page.getByRole('button', { name: 'App Launcher' });
  console.log(credentials);
  await page.goto(credentials.url);

const state = await Promise.race([
    loginUsername.waitFor({ state: 'visible' }).then(() => 'LOGIN_PAGE' as const),
    appLauncher.waitFor({ state: 'visible' }).then(() => 'HOME_PAGE' as const),
    page.waitForTimeout(5000).then(() => 'UNKNOWN' as const), // fallback controlado
  ]);

  if(state === 'LOGIN_PAGE') {
    console.log('Login form is visible, proceeding with login.');
    await page.getByRole('textbox', { name: 'username' }).fill(credentials.username);
    await page.getByRole('textbox', { name: 'password' }).fill(credentials.password);
    await page.getByRole('button', { name: 'Log In' }).click();
    await page.pause();
  }
  else if(state === 'HOME_PAGE') {
    console.log('Login form is not visible, skipping login.');
    await page.getByRole('button', { name: 'App Launcher' }).click();
  }
  else{
    console.log('Neither login form nor app launcher is visible after waiting, check the page state.');
  }
    await page.context().storageState({ path: sessionFile });
});
