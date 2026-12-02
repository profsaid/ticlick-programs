const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text().slice(0, 200)); });
  await p.route(/^https?:\/\//, r => r.abort());
  await p.goto('file://' + process.argv[2], { waitUntil: 'load' });
  await p.waitForTimeout(1500);
  const info = await p.evaluate(() => ({ title: document.title, hash: location.hash, h1: (document.querySelector('h1') || {}).textContent, rows: document.querySelectorAll('tbody tr').length }));
  console.log(JSON.stringify(info));
  console.log(errs.filter(e => !/net::ERR_FAILED|Failed to load resource/.test(e)).join('\n') || 'no JS errors');
  await b.close();
})();
