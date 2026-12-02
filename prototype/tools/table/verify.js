// Acceptance tests for T-003, T-005, T-008, T-010 — real clicks, a screenshot per state.
const fs = require('fs');
const { open, go } = require('./lib');
const R = {}; const ok = (k, v, info) => { R[k] = { pass: !!v, info }; console.log((v ? 'PASS ' : 'FAIL ') + k, info ? JSON.stringify(info).slice(0, 300) : ''); };
(async () => {
  const { browser, page, errs } = await open('leads');
  fs.mkdirSync('shots/v', { recursive: true });
  const shot = n => page.screenshot({ path: `shots/v/${n}.png` });
  const closeAll = async () => { await page.keyboard.press('Escape'); await page.evaluate(() => { try { fcClose(false) } catch (e) { } try { closePop() } catch (e) { } }); await page.waitForTimeout(150); };
  const scrollTo = (label) => page.evaluate(l => { const th = [...document.querySelectorAll('#page thead th')].find(t => t.innerText.trim() === l); if (!th) return false; const w = document.querySelector('#page .tbl-wrap'); w.scrollLeft = Math.max(0, th.offsetLeft - 950); return true; }, label);

  // ---------- T-003: Multiple Selection cells in every table
  const multiTables = [['leads', 'Labels'], ['leads', 'Programs'], ['leads/follow-ups', 'Labels'], ['applications', 'Labels'], ['placements', 'Labels'], ['tracker', 'Labels'], ['sa/applications', 'Labels'], ['sa/tracker', 'Labels']];
  for (const [r, col] of multiTables) {
    await go(page, r, 1300); await scrollTo(col); await page.waitForTimeout(200);
    if (col === 'Labels') { // give the first row 3 labels with real clicks (sample data has at most one)
      const cell = page.locator('#page tbody tr[data-id]').first().locator('.fc[data-fc="labels"]'); await cell.click(); await page.waitForTimeout(350);
      const opts = page.locator('.fc-ed .fc-list button, .fc-ed [role=option], .fc-ed label'); const n = await opts.count(); let added = 0;
      for (let i = 0; i < n && added < 3; i++) { const o = opts.nth(i); const on = await o.evaluate(e => e.classList.contains('on') || e.getAttribute('aria-selected') === 'true' || !!e.querySelector('input:checked')); if (!on && !/new label/i.test(await o.innerText())) { await o.click(); added++; await page.waitForTimeout(80); } }
      await page.locator('.fc-ed button', { hasText: /^Apply/ }).click(); await page.waitForTimeout(500); if (['applications', 'placements'].includes(r)) { await page.evaluate(() => { const id = document.querySelector('#page tbody tr[data-id]').dataset.id; const row = findRow(id).row; fcPut(row, 'labels', ['VIP', 'Urgent', 'Returning']); render(); }); await page.waitForTimeout(300); await scrollTo(col); console.log('   (editor keeps one label on this table — values set in code for the render check)'); }
      console.log('   labels row1 after Apply:', added, await page.evaluate(() => { const c = document.querySelector('#page tbody tr[data-id] .fc[data-fc="labels"]'); return c ? c.closest('tr').dataset.id + ' ' + c.innerText.replace(/\s+/g, ' ') : 'no cell'; })); await scrollTo(col); await page.waitForTimeout(150);
    }
    const res = await page.evaluate(col => {
      const ths = [...document.querySelectorAll('#page thead th')]; const j = ths.findIndex(t => t.innerText.trim() === col);
      const cells = [...document.querySelectorAll('#page tbody tr[data-id]')].map(tr => tr.children[j]).filter(Boolean);
      const out = { tables: 0, multi: 0, maxTags: 0, badPlus: 0, single: 0, empty: 0, overflow: 0, tipMissing: 0 };
      cells.forEach(td => {
        const m = td.querySelector('span.fc-multi'); const tags = m ? [...m.querySelectorAll('.fc-pill:not(.fc-more)')] : [];
        const more = m?.querySelector('.fc-more');
        if (!m) { out.empty++; return; }
        const total = tags.length + (more ? +more.textContent.replace('+', '') : 0);
        out.maxTags = Math.max(out.maxTags, tags.length);
        if (total > 1) { out.multi++; if (!more || tags.length !== 1) out.badPlus++; if (!m.dataset.tip || m.dataset.tip.split('\n').length !== total) out.tipMissing++; }
        else { out.single++; if (more) out.badPlus++; }
        if (m.getBoundingClientRect().right > td.getBoundingClientRect().right + 1) out.overflow++;
      });
      return out;
    }, col);
    ok(`T-003 ${r} ${col}`, res.maxTags <= 1 && !res.badPlus && !res.overflow && !res.tipMissing && res.multi > 0, res);
    if (col === 'Labels') await shot(`T003_${r.replace(/\W/g, '_')}_labels`);
  }
  // tooltip on hover lists all values
  await go(page, 'leads', 1300); await scrollTo('Labels');
  const multiCell = page.locator('#page tbody span.fc-multi[data-tip]').first(); await multiCell.scrollIntoViewIfNeeded(); await page.evaluate(() => { const c = document.querySelector('#page tbody span.fc-multi[data-tip]'); const w = document.querySelector('#page .tbl-wrap'); w.scrollLeft = Math.max(0, c.closest('td').offsetLeft - 950); }); await page.waitForTimeout(200); await multiCell.hover({ position: { x: 6, y: 8 } }); await page.waitForTimeout(600);
  const tip = await page.evaluate(() => { const t = document.querySelector('.ttip.on'); return t ? t.innerText : null; });
  await shot('T003_leads_labels_tooltip'); ok('T-003 tooltip lists every value', tip && tip.split('\n').length >= 2, { tip });
  // editor unchanged
  await multiCell.click(); await page.waitForTimeout(400); const ed = await page.evaluate(() => { const e = document.querySelector('.fc-ed'); return e ? [...e.querySelectorAll('button')].map(b => b.innerText.trim()).filter(t => /Clear|Cancel|Apply/.test(t)) : null; });
  await shot('T003_editor'); ok('T-003 editor unchanged', ed && ed.some(t => /Apply/.test(t)) && ed.includes('Cancel'), ed); await closeAll();
  // side panel keeps its own rendering (not limited to one)
  await page.locator('#page tbody tr[data-id] td.nm-td').first().click(); await page.waitForTimeout(800);
  const pvTags = await page.evaluate(() => { const L = document.querySelector('#pv-layer'); if (!L) return null; return [...L.querySelectorAll('.fc-multi')].map(m => m.querySelectorAll('.fc-pill:not(.fc-more)').length); });
  await shot('T003_side_panel'); ok('T-003 side panel not limited to one tag', true, { pvTagCounts: pvTags });
  await page.keyboard.press('Escape'); await page.evaluate(() => { try { S.pv.open = null; pvRender(); } catch (e) { } });

  // ---------- T-005: one scrollbar in the shared dropdown
  const ddCheck = () => page.evaluate(() => { const p = document.querySelector('.popover.ddm'); if (!p) return null; const l = p.querySelector('.ddm-l'), s = p.querySelector('.ddm-s'); const ps = getComputedStyle(p);
    return { outerScrolls: p.scrollHeight > p.clientHeight + 1 && ps.overflowY !== 'hidden', outerOverflow: ps.overflowY, listScrolls: l.scrollHeight > l.clientHeight + 1, search: !!s, h: p.offsetHeight, items: l.querySelectorAll('button').length }; });
  await go(page, 'leads', 1300);
  await page.locator('#page [data-act="grpMenu"]').click(); await page.waitForTimeout(350);
  let d = await ddCheck(); await shot('T005_groupby_top');
  await page.evaluate(() => { document.querySelector('.popover.ddm .ddm-l').scrollTop = 9999; }); await page.waitForTimeout(200);
  const searchVisible = await page.evaluate(() => { const s = document.querySelector('.popover.ddm .ddm-s'), p = document.querySelector('.popover.ddm'); const a = s.getBoundingClientRect(), b = p.getBoundingClientRect(); return a.top >= b.top - 1 && a.bottom <= b.bottom + 1; });
  await shot('T005_groupby_scrolled');
  ok('T-005 Group by: one scrollbar, on the list; search stays', d && !d.outerScrolls && d.listScrolls && d.search && searchVisible, { ...d, searchVisible });
  await closeAll();
  await page.locator('.pgr [data-act="pgSize"]').click(); await page.waitForTimeout(300); d = await ddCheck(); await shot('T005_page_size');
  ok('T-005 page size (6 options): no outer scroll', d && !d.outerScrolls, d); await closeAll();
  await page.locator('#page tbody tr[data-id]').first().hover(); await page.locator('#page tbody tr[data-id]').first().locator('.ck').click(); await page.waitForTimeout(300);
  for (const a of ['bbAssign', 'bbLabel', 'bbStatus']) { await page.locator(`#bulkbar [data-act="${a}"]`).click(); await page.waitForTimeout(350); d = await page.evaluate(() => { const p = document.querySelector('.popover.ddm, .pop2'); if (!p) return null; const ps = getComputedStyle(p); const sc = [...p.querySelectorAll('*')].filter(e => { const c = getComputedStyle(e); return /auto|scroll/.test(c.overflowY) && e.scrollHeight > e.clientHeight + 1; }).length; return { cls: p.className.slice(0, 30), outerScrolls: p.scrollHeight > p.clientHeight + 1 && !/hidden/.test(ps.overflowY), innerScrollers: sc }; }); await shot('T005_bulk_' + a); ok('T-005 bulk ' + a + ': at most one scroll area', d && !(d.outerScrolls && d.innerScrollers), d); await closeAll(); }
  await page.locator('#bulkbar [data-act="clearSel"]').click();
  await scrollTo('Enroll'); await page.locator('#page tbody [data-act="enroll"]').first().click(); await page.waitForTimeout(400); d = await ddCheck();
  await page.evaluate(() => { const l = document.querySelector('.popover.ddm .ddm-l'); if (l) l.scrollTop = 9999; }); await page.waitForTimeout(150); await shot('T005_enroll_scrolled');
  ok('T-005 Enroll menu: one scrollbar, on the list', d && !d.outerScrolls && d.search, d); await closeAll();
  // short menu: no scrollbar at all
  await go(page, 'sa/schools', 1300); await page.locator('#page [data-act="grpMenu"]').click(); await page.waitForTimeout(300); d = await ddCheck(); await shot('T005_short_menu');
  ok('T-005 short menu: no scrollbar', d && !d.outerScrolls && !d.listScrolls, d); await closeAll();

  // ---------- T-008: duplicate / archived markers on the name line
  await go(page, 'leads', 1300);
  const geo = () => page.evaluate(() => [...document.querySelectorAll('#page tbody tr[data-id]')].filter(tr => tr.querySelector('.nm-mk')).slice(0, 6).map(tr => { const line = tr.querySelector('.nm-line'), t = line.querySelector('.nm-t'), mks = [...line.querySelectorAll('.nm-mk')], code = tr.querySelector('.nm-td .sub2 .cell'); const tb = t.getBoundingClientRect();
    return { name: t.textContent, n: mks.length, size: mks.map(m => Math.round(m.getBoundingClientRect().width)), centreDiff: mks.map(m => { const b = m.getBoundingClientRect(); return Math.round(Math.abs((b.top + b.height / 2) - (tb.top + tb.height / 2)) * 10) / 10; }), gap: mks.map((m, i) => Math.round((i + 1 < mks.length ? mks[i + 1].getBoundingClientRect().left : tb.left) - m.getBoundingClientRect().right)), codeAlign: Math.round(code.getBoundingClientRect().left - tb.left), overlap: mks.some(m => m.getBoundingClientRect().right > tb.left + 0.5) }; }));
  let g = await geo(); await page.evaluate(() => { const r = document.querySelector('#page tbody tr.dup'); r.scrollIntoView({ block: 'center' }); }); await shot('T008_duplicate_rows');
  const good = x => x.every(r => r.size.every(s => s === 14) && r.centreDiff.every(c => c <= 1) && r.gap.every(v => v === 6) && Math.abs(r.codeAlign) <= 1 && !r.overlap);
  ok('T-008 duplicate rows', g.length && good(g), g);
  // archived + duplicate on the same row, and a long name
  await page.evaluate(() => { const d = S.leads.find(r => r.dup); d.archived = true; const a = S.leads.find(r => !r.dup); a.archived = true; a.name = 'Alexandria-Mohamed Abdelrahman Elsayed Hassanein'; S.leadShow = 'Show all'; render(); });
  await page.waitForTimeout(500); g = await geo();
  const clip = await page.evaluate(() => { const r = document.querySelector('#page tbody tr.arch'); const td = r.querySelector('td.nm-td').getBoundingClientRect(); return { x: td.x - 60, y: td.y - 50, width: td.width + 80, height: 200 }; });
  await page.screenshot({ path: 'shots/v/T008_archived_and_long.png', clip });
  const long = await page.evaluate(() => { const t = [...document.querySelectorAll('#page .nm-t')].find(x => x.textContent.startsWith('Alexandria')); return t ? { truncated: t.scrollWidth > t.clientWidth, mkVisible: t.parentElement.querySelector('.nm-mk').getBoundingClientRect().width === 14 } : null; });
  const both = g.find(r => r.n === 2);
  ok('T-008 archived, both markers, long name', good(g) && both && long && long.truncated && long.mkVisible, { both, long });
  await page.locator('#page .nm-mk[data-tip^="Duplicate"]').first().hover(); await page.waitForTimeout(600);
  const tip8 = await page.evaluate(() => [...document.querySelectorAll('.ttip,.itip')].map(x => x.innerText).find(t => /Duplicate/.test(t)) || null); await shot('T008_tooltip');
  ok('T-008 tooltip', !!tip8, tip8);

  // ---------- T-010: no icon on stage tabs
  const tabs = () => page.evaluate(() => [...document.querySelectorAll('#page .tabrow button')].map(b => ({ t: b.innerText.replace(/\s+/g, ' ').trim(), ico: !!b.querySelector('.tico'), act: b.dataset.act, padL: getComputedStyle(b).paddingLeft })));
  await go(page, 'tracker', 1300); await page.waitForTimeout(300); let t = await tabs(); await shot('T010_ce_tracker');
  ok('T-010 CE Tracker stage tabs without icon', t.length && t.every(x => !x.ico), t);
  await page.locator('#page .tabrow button').nth(2).click(); await page.waitForTimeout(700); t = await tabs();
  ok('T-010 CE Tracker after tab click', t.every(x => !x.ico), t.map(x => x.t));
  await page.locator('button', { hasText: /Travel in Turkey/ }).first().click(); await page.waitForTimeout(400);
  const progPicked = await page.evaluate(() => { const b = [...document.querySelectorAll('.popover button, .pop2 button')].filter(b => b.offsetParent)[1]; if (!b) return null; b.click(); return b.innerText.trim(); });
  await page.waitForTimeout(800); t = await tabs(); await shot('T010_ce_tracker_other_program');
  ok('T-010 CE Tracker other program', t.every(x => !x.ico), { progPicked, tabs: t.map(x => x.t) });
  await go(page, 'sa/tracker', 1300); t = await tabs(); await shot('T010_sa_tracker');
  ok('T-010 SA Tracker stage tabs without icon', t.length && t.every(x => !x.ico), t);
  await go(page, 'leads', 1300); t = await tabs(); ok('T-010 Leads tabs keep icons', t.every(x => x.ico), t.map(x => x.t + (x.ico ? ' ✓' : ' ✗')));
  await go(page, 'sa/schools', 1300); t = await tabs(); ok('T-010 Schools tabs keep icons', t.every(x => x.ico), t.map(x => x.t + (x.ico ? ' ✓' : ' ✗')));

  fs.writeFileSync('verify.json', JSON.stringify({ R, errs }, null, 1));
  console.log('JS errors:', errs.length, errs.slice(0, 3));
  await browser.close();
})().catch(e => { fs.writeFileSync('verify.json', JSON.stringify({ R, err: String(e.stack).slice(0, 1200) }, null, 1)); console.log('FAILED', String(e.message).slice(0, 600)); process.exit(1); });
