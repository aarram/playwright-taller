import { test, expect } from '@playwright/test';
//import { readFile } from 'fs/promises';

import credentials from '../session/credentials.json';  
const sessionFile = './session/session.json';

/*
export interface Credentials {
  url: string;
  username: string;
  password: string;
}


export async function loadCredentials() {
    const credentialsFile = './session/credentials.json';
    const raw = await readFile(credentialsFile, 'utf-8');
    const data = JSON.parse(raw);
    return data as Credentials; 
} */

test('Launch Salesforce', async ({ page }) => {
  //const credentials = await loadCredentials();  
  const loginUsername = page.getByRole('textbox', { name: 'username' });
  console.log(credentials);
  await page.goto(credentials.url);
  if(await loginUsername.isVisible()) {
    console.log('Login form is visible, proceeding with login.');
    await page.getByRole('textbox', { name: 'username' }).fill(credentials.username);
    await page.getByRole('textbox', { name: 'password' }).fill(credentials.password);
    await page.getByRole('button', { name: 'Log In' }).click();
    await page.pause();
  }
  else{
    console.log('Login form is not visible, skipping login.');
    await page.getByRole('button', { name: 'App Launcher' }).click();

  }
    return;

    await page.pause();

    // Expect a title "to contain" a substring.
    // await expect(page).toHaveTitle(/Playwright/);
    await page.context().storageState({ path: sessionFile });
    ;

});

