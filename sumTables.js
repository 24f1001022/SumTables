const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  let totalSum = 0;
  const seeds = [71,72,73,74,75,76,77,78,79,80];

  for (const seed of seeds) {
    await page.goto(`https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`);
    const numbers = await page.$$eval('table td', tds => 
      tds.map(td => parseFloat(td.textContent) || 0)
    );
    const sum = numbers.reduce((a,b) => a+b, 0);
    totalSum += sum;
  }

  console.log('TOTAL SUM:', totalSum);
  await browser.close();
})();