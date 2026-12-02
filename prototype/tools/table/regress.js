const { open, go } = require('./lib');
(async () => { const { browser, page, errs } = await open('leads');
 const routes = await page.evaluate(() => Object.keys(ROUTES)); let n = 0, bad = [];
 for (const r of routes) { await go(page, r, 700); n++; const t = await page.evaluate(() => document.body.innerText); if (/undefined|NaN/.test(t.replace(/0 \/ undefined/g,''))) bad.push(r); }
 console.log('routes', n, 'js errors', errs.length, errs.slice(0,3), 'undefined/NaN on', bad); await browser.close(); })();
