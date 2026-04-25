const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await page.goto('https://www.designprompts.dev/bauhaus', { waitUntil: 'networkidle' });
  await page.waitForTimeout(3000);
  
  for (let i = 0; i < 8; i++) {
    await page.evaluate(y => window.scrollTo(0, y), i * 900);
    await page.waitForTimeout(600);
    await page.screenshot({ path: `C:/Users/ROG/AppData/Local/Temp/bp-section-${i+1}.png` });
    console.log(`Captured section ${i+1}`);
  }
  
  const height = await page.evaluate(() => document.body.scrollHeight);
  console.log(`Total page height: ${height}px`);
  
  await browser.close();
  console.log('Done');
})();
