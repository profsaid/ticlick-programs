const fs = require('fs'); const { open, go } = require('./lib'); const F = {};
(async () => {
  const { browser, page, errs } = await open('leads');
  // click a plain (non-name) cell of a clickable row
  await page.evaluate(() => { const w = document.querySelector('#page .tbl-wrap'); const th = [...document.querySelectorAll('#page thead th')].find(t => t.innerText.trim() === 'Created Date'); w.scrollLeft = th.offsetLeft - 900; }); await page.waitForTimeout(200);
  const idx = await page.evaluate(() => [...document.querySelectorAll('#page thead th')].findIndex(t => t.innerText.trim() === 'Created Date'));
  const td = page.locator('#page tbody tr').nth(1).locator('td').nth(idx);
  F.plainCellCursor = await td.evaluate(e => getComputedStyle(e).cursor);
  await td.click(); await page.waitForTimeout(500);
  F.plainCellClick = await page.evaluate(() => ({ sidePanel: document.body.classList.contains('pv-shown') || !!document.querySelector('#pv-layer aside'), hash: location.hash }));
  await page.evaluate(() => document.querySelector('#page .tbl-wrap').scrollLeft = 0);
  await page.locator('#page tbody tr').nth(1).locator('td.nm-td').click(); await page.waitForTimeout(600);
  F.nameCellClick = await page.evaluate(() => ({ sidePanel: document.body.classList.contains('pv-shown'), rowCls: document.querySelectorAll('#page tbody tr')[1].className.trim(), padR: getComputedStyle(document.querySelector('#page .tbl-page')).paddingRight }));
  await page.screenshot({ path: 'shots/R_01_row_open_sidepanel.png' });
  await page.keyboard.press('Escape'); await page.waitForTimeout(300);
  // shift-select range
  const rows = page.locator('#page tbody tr');
  await rows.nth(1).hover(); await rows.nth(1).locator('.ck').click(); await page.waitForTimeout(200);
  await rows.nth(5).hover(); await rows.nth(5).locator('.ck').click({ modifiers: ['Shift'] }); await page.waitForTimeout(300);
  F.shiftSelect = await page.evaluate(() => document.querySelector('#bulkbar span')?.innerText.trim());
  // selection persists across pages?
  await page.locator('.pgr [aria-label="Next page"]').click(); await page.waitForTimeout(500);
  F.selAfterPage = await page.evaluate(() => ({ bulk: document.querySelector('#bulkbar span')?.innerText.trim(), selOnPage: document.querySelectorAll('#page tbody tr.sel').length, headInd: document.querySelector('#page thead .ck').indeterminate }));
  // selection persists after search?
  await page.locator('#page input[data-q]').fill('omar'); await page.waitForTimeout(500);
  F.selAfterSearch = await page.evaluate(() => document.querySelector('#bulkbar span')?.innerText.trim() || 'no bulk bar');
  await page.locator('#page input[data-q]').fill(''); await page.waitForTimeout(300);
  await page.locator('#bulkbar [data-act="clearSel"]').click().catch(() => { });
  // keyboard: Tab from an open text editor moves to the next cell
  await go(page, 'universities', 1300);
  await page.locator('#page tbody tr .fc[data-fc="city"]').first().click(); await page.waitForTimeout(300); await page.keyboard.press('Tab'); await page.waitForTimeout(350);
  F.tabNext = await page.evaluate(() => ({ editor: document.querySelector('.fc-ed')?.className, onCell: document.querySelector('.fc.fc-on')?.dataset.fc }));
  await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  // Enter/Space on a focused cell opens the editor
  await page.locator('#page tbody tr .fc[data-fc="ustatus"]').first().focus(); await page.keyboard.press('Enter'); await page.waitForTimeout(350);
  F.enterOpens = await page.evaluate(() => !!document.querySelector('.fc-ed')); await page.keyboard.press('Escape');
  // header checkbox + sort via keyboard focus ring
  // mobile width
  await page.setViewportSize({ width: 390, height: 844 }); await go(page, 'leads', 1400); await page.screenshot({ path: 'shots/R_02_mobile_leads.png' });
  F.mobile = await page.evaluate(() => { const w = document.querySelector('#page .tbl-wrap'), t = w?.querySelector('table'); return { pageScrollX: document.documentElement.scrollWidth > innerWidth, wrapScroll: w ? w.scrollWidth + '/' + w.clientWidth : null, toolbarWrap: getComputedStyle(document.querySelector('#page input[data-q]').closest('.p-4')).flexWrap, stickyName: t ? getComputedStyle(t.querySelector('tbody td:nth-child(2)')).position : null, stickyAct: t ? getComputedStyle(t.querySelector('tbody td:last-child')).position : null, pagerH: document.querySelector('.pgr')?.offsetHeight }; });
  fs.writeFileSync('facts3.json', JSON.stringify({ F, errs }, null, 1)); console.log(JSON.stringify(F, null, 1)); await browser.close();
})().catch(e => { console.log('FAILED', String(e.message).slice(0, 500), JSON.stringify(F)); process.exit(1); });
