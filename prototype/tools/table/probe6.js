const { open, go } = require('./lib');
(async () => {
  const { browser, page } = await open('leads'); const F = {};
  const groupBy = async (label) => { await page.locator('#page [data-act="grpMenu"]').click(); await page.waitForTimeout(300); await page.locator('.popover.ddm').getByText(label, { exact: true }).first().click(); await page.waitForTimeout(600); };
  const names = async () => { await page.locator('.pgr [data-act="pgSize"]').click(); await page.waitForTimeout(250); await page.locator('.popover.ddm').getByText('500 per page', { exact: true }).click(); await page.waitForTimeout(900); const out = new Set(); let guard = 0; while (guard++ < 8) { (await page.evaluate(() => [...document.querySelectorAll('#page tr.grp')].map(r => r.innerText.replace(/\s+/g, ' ').trim()))).forEach(x => out.add(x)); const nx = page.locator('.pgr [aria-label="Next page"]'); if (await nx.isDisabled()) break; await nx.click(); await page.waitForTimeout(700); } return [...out]; };
  await groupBy('Labels'); F.leads_labels = await names(); await page.screenshot({ path: 'shots/G_01_group_labels_last.png' });
  await go(page, 'tracker', 1300); await groupBy('Assigned to'); F.tracker_assigned = await names();
  await go(page, 'applications', 1300); await groupBy('Partner'); F.ceApps_partner = await names();
  await go(page, 'universities', 1300); await groupBy('Account Manager'); F.univ_manager = await page.evaluate(() => [...document.querySelectorAll('#page tr.grp')].map(r => r.innerText.replace(/\s+/g, ' ').trim()));
  console.log(JSON.stringify(F, null, 1)); await page.evaluate(() => localStorage.removeItem('ticlick.ps')); await browser.close();
})().catch(e => { console.log('FAILED', String(e.message).slice(0, 500)); process.exit(1); });
