
import { test, expect } from '@playwright/test';


//Create a test to validate footer items hover effect (in a for loop for all items in 1 test).
test('Hover footer items test', async ({ page }) => {

    await page.goto('http://nop-qa.portnov.com', { waitUntil: 'networkidle'});

    const footerlinks = await page.locator('ul.list li a');
    const noOfFooterLinks = await footerlinks.count();
    console.log(noOfFooterLinks);
    for (let i = 0; i < noOfFooterLinks; i++) {
        
        const text = await footerlinks.nth(i);

        await expect(text).toHaveCSS('text-decoration-color', 'rgb(119, 119, 119)');
        await text.hover();
        await expect(text).toHaveCSS('text-decoration-color', 'rgb(74, 178, 241)');

    }
});