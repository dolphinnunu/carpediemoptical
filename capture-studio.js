const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  
  try {
    await page.goto('http://localhost:3005/studio', { waitUntil: 'load', timeout: 60000 });
    await page.waitForTimeout(10000);
    await page.screenshot({ path: 'C:\\Users\\ROG\\AppData\\Local\\Temp\\mars-sanity-studio.png', fullPage: false });
    console.log('Sanity Studio screenshot saved');
  } catch (e) {
    console.error('Error:', e.message);
  }
  
  await browser.close();
})();
