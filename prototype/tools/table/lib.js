const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const FILE = 'file:///home/claude/work/build/build.html';
async function open(hash, opts = {}) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: opts.w || 1512, height: opts.h || 982 } });
  const page = await ctx.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push(String(e.message).slice(0, 200)));
  await page.route(/^https?:\/\//, r => r.abort());
  await page.goto(FILE + '#' + (hash || 'leads'));
  await page.waitForTimeout(2200);
  return { browser, page, errs };
}
async function go(page, hash, wait = 900) {
  await page.evaluate(h => { location.hash = '#' + h; }, hash);
  await page.waitForTimeout(wait);
}
module.exports = { open, go, FILE };
