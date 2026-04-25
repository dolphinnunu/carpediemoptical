const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  const pages = [
    { url: 'http://localhost:3004/en/products', name: 'products' },
    { url: 'http://localhost:3004/en/products/aviator-classic', name: 'product-detail' },
    { url: 'http://localhost:3004/en/oem-odm', name: 'oem-odm' },
    { url: 'http://localhost:3004/en/about', name: 'about' },
    { url: 'http://localhost:3004/en/contact', name: 'contact' },
  ];

  for (const p of pages) {
    await page.goto(p.url, { waitUntil: 'networkidle' });
    await page.screenshot({ path: `C:\\Users\\ROG\\AppData\\Local\\Temp\\mars-p3-${p.name}.png`, fullPage: true });
    console.log(`✓ ${p.name}`);
  }

  await browser.close();
  console.log('Done!');
})();
