// Catalog Setup (embedded app DataTable) + other embedded tables — structure and behaviour, to compare with the shared table.
const fs = require('fs');
const { open, go } = require('./lib');
const F = {};
(async () => {
  const { browser, page, errs } = await open('sa/catalog');
  await page.waitForTimeout(2500);
  const shot = n => page.screenshot({ path: `shots/C_${n}.png` });
  const sr = fn => page.evaluate(fn);
  const host = '#sa-host';
  F.hostExists = await sr(() => { const h = document.querySelector('#sa-host'); return { host: !!h, shadow: !!h?.shadowRoot, mode: h?.shadowRoot?.mode }; });
  const Q = `(sel) => [...document.querySelector('#sa-host').shadowRoot.querySelectorAll(sel)]`;
  F.structure = await sr(() => {
    const R = document.querySelector('#sa-host').shadowRoot; const q = s => [...R.querySelectorAll(s)]; const cs = e => getComputedStyle(e); const t = R.querySelector('table.dt');
    const th = q('table.dt thead th'), tr = q('table.dt tbody tr'), td = tr[0]?.children[1];
    return {
      toolbar: { search: R.querySelector('.tbar2 input')?.placeholder, searchH: R.querySelector('.tbar2 .sgrp')?.offsetHeight, filterBtn: !!R.querySelector('.tbar2 .fb'), right: q('.tbar2 button').map(b => b.innerText.trim()).filter(Boolean), kbd: !!R.querySelector('.tbar2 kbd') },
      head: { n: th.length, h: th[1]?.offsetHeight, bg: cs(th[1]).backgroundColor, font: cs(th[1]).fontSize + '/' + cs(th[1]).fontWeight + ' ' + cs(th[1]).color, sortBtns: q('table.dt thead th button, table.dt thead th [role=button]').length, sortIconAlways: q('table.dt thead th svg').length, sticky: cs(th[1]).position, lastSticky: cs(th[th.length - 1]).position, colFilter: q('table.dt thead .colf').length, resize: q('table.dt thead .col-rz').length, icons: q('table.dt thead .hico').length, borderR: cs(th[1]).borderRightWidth, labels: th.map(x => x.innerText.trim()) },
      body: { rows: tr.length, rowH: tr[0]?.offsetHeight, font: cs(td).fontSize + '/' + cs(td).fontWeight + ' ' + cs(td).color, zebra: [cs(tr[0].children[1]).backgroundColor, cs(tr[1].children[1]).backgroundColor], checkboxVisible: cs(tr[0].querySelector('input[type=checkbox], [role=checkbox]') || tr[0].children[0]).opacity, rnum: !!R.querySelector('table.dt .rnum'), borderB: cs(td).borderBottomWidth + ' ' + cs(td).borderBottomColor, cursor: cs(tr[0]).cursor, firstCell: tr[0].children[1].innerText.trim(), actions: [...tr[0].lastElementChild.querySelectorAll('button')].map(b => b.getAttribute('aria-label')) },
      pager: { text: R.querySelector('.pager')?.innerText.replace(/\s+/g, ' '), nativeSelect: q('.pager select').length, selectOpts: q('.pager select option').map(o => o.value), goTo: !!R.querySelector('.pager input'), onBtn: (() => { const b = R.querySelector('.pager .pg button.on'); return b ? cs(b).backgroundColor + ' ' + cs(b).color : ''; })() },
      nativeSelectsInApp: q('select').length,
      wrap: { minW: t.style.minWidth, scroll: R.querySelector('.tscroll')?.scrollWidth + '/' + R.querySelector('.tscroll')?.clientWidth },
    };
  });
  // hover
  const rows = page.locator('#sa-host table.dt tbody tr');
  await rows.nth(2).hover(); await page.waitForTimeout(200); await shot('01_hover');
  F.hoverBg = await sr(() => { const R = document.querySelector('#sa-host').shadowRoot; return getComputedStyle(R.querySelectorAll('table.dt tbody tr')[2].children[1]).backgroundColor; });
  // sort cycle on School
  const sortTh = page.locator('#sa-host table.dt thead th').nth(1);
  const firstCell = () => sr(() => document.querySelector('#sa-host').shadowRoot.querySelector('table.dt tbody tr').children[1].innerText.trim());
  F.sort = [await firstCell()];
  for (let i = 0; i < 3; i++) { await sortTh.locator('button, [role=button]').first().click().catch(() => sortTh.click()); await page.waitForTimeout(350); F.sort.push(await firstCell() + ' | aria-sort=' + await sortTh.getAttribute('aria-sort')); }
  await shot('02_sorted');
  // select a row → bulk
  await rows.nth(0).locator('input[type=checkbox], [role=checkbox], label').first().click(); await page.waitForTimeout(350); await shot('03_selected_bulk');
  F.bulk = await sr(() => { const R = document.querySelector('#sa-host').shadowRoot; const b = R.querySelector('.bulk'); return b ? { text: b.innerText.replace(/\s+/g, ' '), btns: [...b.querySelectorAll('button')].map(x => x.innerText.trim() || x.getAttribute('aria-label')), pos: getComputedStyle(b).position, rowBg: getComputedStyle(R.querySelector('table.dt tbody tr').children[1]).backgroundColor, searchStillShown: !!R.querySelector('.tbar2 input') } : null; });
  await page.locator('#sa-host .bulk button[aria-label="Clear selection"]').click().catch(() => { }); await page.waitForTimeout(250);
  // filter popover
  await page.locator('#sa-host .tbar2 .fb').click(); await page.waitForTimeout(350); await shot('04_filter_pop');
  F.filterPop = await sr(() => { const R = document.querySelector('#sa-host').shadowRoot; const p = R.querySelector('.fpop'); return p ? { w: p.offsetWidth, text: p.innerText.replace(/\s+/g, ' '), nativeSelect: p.querySelectorAll('select').length, fields: [...p.querySelectorAll('label, .lbl')].map(x => x.innerText.trim()).slice(0, 8) } : null; });
  await page.keyboard.press('Escape'); await page.locator('#sa-host .tbar2 .fb').click().catch(() => { }); await page.waitForTimeout(250);
  // search empty
  await page.locator('#sa-host .tbar2 input').fill('zzzzq'); await page.waitForTimeout(400); await shot('05_empty_search');
  F.empty = await sr(() => { const R = document.querySelector('#sa-host').shadowRoot; return { text: R.querySelector('.tbl')?.innerText.replace(/\s+/g, ' ').slice(0, 300), pager: R.querySelector('.pager')?.innerText.replace(/\s+/g, ' ') }; });
  await page.locator('#sa-host .tbar2 input').fill(''); await page.waitForTimeout(300);
  // pager: change size via the native select, next page
  await page.locator('#sa-host .pager select').selectOption('25'); await page.waitForTimeout(350);
  F.pager25 = await sr(() => document.querySelector('#sa-host').shadowRoot.querySelector('.pager').innerText.replace(/\s+/g, ' '));
  await page.locator('#sa-host .pager button[aria-label="Next page"]').click(); await page.waitForTimeout(350); await shot('06_page2');
  F.pagerNext = await sr(() => document.querySelector('#sa-host').shadowRoot.querySelector('.pager').innerText.replace(/\s+/g, ' '));
  // add school split menu
  await page.locator('#sa-host .tbar2 button', { hasText: 'Add School' }).first().click(); await page.waitForTimeout(350); await shot('07_add_school_menu');
  F.addMenu = await sr(() => { const R = document.querySelector('#sa-host').shadowRoot; return [...R.querySelectorAll('.menu button, .menu [role=menuitem]')].map(b => b.innerText.replace(/\s+/g, ' ').trim()).slice(0, 8); });
  await page.keyboard.press('Escape'); await page.waitForTimeout(200); await page.reload(); await page.waitForTimeout(3500);
  F.rowBg = await sr(() => { const R = document.querySelector('#sa-host').shadowRoot; const tr = R.querySelectorAll('table.dt tbody tr'); if (!tr.length) return 'no rows: ' + location.hash; return [getComputedStyle(tr[0]).backgroundColor, getComputedStyle(tr[1]).backgroundColor, getComputedStyle(tr[0].children[1]).borderBottom, getComputedStyle(tr[0]).borderBottom]; });
  // row click → school profile; then other embedded tables
  await rows.nth(0).locator('td').nth(1).click(); await page.waitForTimeout(900); await shot('09_school_profile');
  F.afterRowClick = await sr(() => ({ hash: location.hash, tables: [...document.querySelector('#sa-host').shadowRoot.querySelectorAll('table')].map(t => ({ cls: t.className, parent: t.parentElement.className, ths: [...t.querySelectorAll('th')].map(x => x.innerText.trim()), rows: t.querySelectorAll('tbody tr').length })), tabs: [...document.querySelector('#sa-host').shadowRoot.querySelectorAll('[role=tab], .tabs button')].map(b => b.innerText.trim()) }));
  const progTab = page.locator('#sa-host [role=tab], #sa-host .tabs button', { hasText: 'Programs' }).first();
  if (await progTab.count()) { await progTab.click(); await page.waitForTimeout(500); await shot('10_school_programs_tab');
    F.schoolPrograms = await sr(() => [...document.querySelector('#sa-host').shadowRoot.querySelectorAll('table')].map(t => { const th = t.querySelector('th'), td = t.querySelector('td'); const cs = e => e ? getComputedStyle(e) : {}; return { cls: t.className, parent: t.parentElement.className, ths: [...t.querySelectorAll('th')].map(x => x.innerText.trim()), rows: t.querySelectorAll('tbody tr').length, thH: th?.offsetHeight, thFont: cs(th).fontSize + '/' + cs(th).fontWeight, thBg: cs(th).backgroundColor, tdH: td?.offsetHeight, sort: !!t.querySelector('thead button'), checkbox: !!t.querySelector('input[type=checkbox]') }; }));
    const link = page.locator('#sa-host table tbody a').first(); if (await link.count()) { await link.click(); await page.waitForTimeout(900); await shot('11_program_profile');
      F.programTables = await sr(() => [...document.querySelector('#sa-host').shadowRoot.querySelectorAll('table')].map(t => { const th = t.querySelector('th'), td = t.querySelector('td'); const cs = e => e ? getComputedStyle(e) : {}; return { cls: t.className, parent: t.parentElement.className, ths: [...t.querySelectorAll('th')].map(x => x.innerText.trim()), rows: t.querySelectorAll('tbody tr').length, thH: th?.offsetHeight, thFont: cs(th).fontSize + '/' + cs(th).fontWeight, thBg: cs(th).backgroundColor, tdH: td?.offsetHeight }; })); } }
  // finder → compare
  await go(page, 'sa/finder', 2500); await shot('12_finder');
  F.finderTables = await sr(() => [...document.querySelector('#sa-host').shadowRoot.querySelectorAll('table')].length);
  const cmpBtns = page.locator('#sa-host button', { hasText: /^Compare$|Add to compare|Compare/ });
  F.finderCompareBtns = await cmpBtns.count();
  fs.writeFileSync('facts_catalog.json', JSON.stringify({ F, errs }, null, 1));
  console.log('done', Object.keys(F).length, errs.slice(0, 3));
  await browser.close();
})().catch(e => { fs.writeFileSync('facts_catalog.json', JSON.stringify({ F, err: String(e.stack).slice(0, 1500) }, null, 1)); console.log('FAILED', String(e.message).slice(0, 700)); process.exit(1); });
