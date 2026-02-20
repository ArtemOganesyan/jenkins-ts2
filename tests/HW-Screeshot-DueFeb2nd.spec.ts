
import { test, expect } from '@playwright/test';

test('Full page test', async ({ page }) => {

    await page.goto('https://nop-qa.portnov.com/notebooks')

    await expect(page).toHaveScreenshot('notebooks.png', {
      fullPage: true,
      animations: 'disabled',
      maxDiffPixelRatio: 0.01,
    });
});
