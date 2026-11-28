import {test, expect} from '@playwright/test'

test ('Sample Test', async({page}) =>{
    await page.goto('https://www.google.com/');
});

test ('Sample test 2', async({page}) =>{
    await page.goto('https://web.facebook.com/');
})