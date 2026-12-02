const { open, go } = require('./lib');
(async () => {
  const { browser, page } = await open('leads'); const out = {};
  for (const r of ['leads', 'leads/follow-ups', 'programs', 'sa/programs', 'applications', 'placements', 'tracker', 'documents', 'sa/applications', 'sa/school-applications', 'sa/documents', 'sa/tracker', 'sa/schools', 'sa/majors', 'tasks', 'universities', 'announcements', 'accounting', 'all-placements']) {
    await go(page, r, 1300);
    const info = await page.evaluate(() => { const tr = document.querySelector('#page table.tbl tbody tr[data-id]'); return { clickable: tr.classList.contains('clickable'), cur: getComputedStyle(tr).cursor, nmCur: getComputedStyle(tr.querySelector('td.nm-td')).cursor }; });
    const h0 = await page.evaluate(() => location.hash);
    await page.locator('#page table.tbl tbody tr[data-id] td.nm-td').first().click(); await page.waitForTimeout(800);
    const res = await page.evaluate(h0 => ({ hash: location.hash === h0 ? '' : location.hash, pv: document.body.classList.contains('pv-shown'), pvTitle: document.body.classList.contains('pv-shown') ? (document.querySelector('#pv-layer h2, #pv-layer [data-pvbody]')?.innerText || '').replace(/\s+/g, ' ').slice(0, 40) : '', editor: !!document.querySelector('.fc-ed') }), h0);
    out[r] = { ...info, ...res };
    await page.keyboard.press('Escape'); await page.waitForTimeout(200); await page.evaluate(() => { try { fcClose(false); S.pv.open = null; pvRender(); document.body.classList.remove('pv-shown'); } catch (e) { } });
  }
  for (const [k, v] of Object.entries(out)) console.log(k.padEnd(24), JSON.stringify(v));
  await browser.close();
})();
