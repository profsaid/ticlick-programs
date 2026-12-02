// Probe 2: differences between tables + cells + editors + variants. Each section is isolated.
const fs = require('fs');
const { open, go } = require('./lib');
const F = {};
(async () => {
  const { browser, page, errs } = await open('leads');
  const shot = n => page.screenshot({ path: `shots/P_${n}.png` });
  const clip = (n, sel, pad = 12) => page.evaluate(([sel, pad]) => { const e = document.querySelector(sel); if (!e) return null; const r = e.getBoundingClientRect(); return { x: Math.max(0, r.x - pad), y: Math.max(0, r.y - pad), width: Math.min(innerWidth, r.width + pad * 2), height: Math.min(innerHeight, r.height + pad * 2) }; }, [sel, pad]).then(c => c && c.width > 0 && c.height > 0 ? page.screenshot({ path: `shots/P_${n}.png`, clip: c }) : null);
  const closeAll = async () => { await page.keyboard.press('Escape'); await page.waitForTimeout(120); await page.evaluate(() => { try { fcClose(false); } catch (e) { } try { closePop(); } catch (e) { } document.querySelectorAll('.pop2,.popover,.fc-ed').forEach(e => e.remove()); document.querySelectorAll('#layer .overlay,[data-fmodal],[data-coldrawer]').forEach(e => e.remove()); }); await page.waitForTimeout(120); };
  const tab = async name => { const b = page.locator('#page .tabrow button', { hasText: name }).first(); await b.click(); await page.waitForTimeout(700); };
  const ONLY = process.argv[2]; const sec = async (name, fn) => { if (ONLY && !ONLY.split(',').includes(name)) return; try { await fn(); } catch (e) { F[name + '_ERR'] = String(e.message).slice(0, 300); await closeAll().catch(() => { }); } };
  const pop = () => page.evaluate(() => { const p = [...document.querySelectorAll('.pop2,.popover,.fc-ed,#layer .overlay .modal,#layer .overlay aside')].pop(); return p ? { cls: p.className.slice(0, 60), w: p.offsetWidth, h: p.offsetHeight, text: p.innerText.replace(/\s+/g, ' ').trim().slice(0, 420), inputs: [...p.querySelectorAll('input,textarea,select')].map(i => i.tagName.toLowerCase() + ':' + (i.type || '') + (i.placeholder ? '[' + i.placeholder + ']' : '')).slice(0, 12), btns: [...p.querySelectorAll('button')].map(b => (b.innerText || b.getAttribute('aria-label') || '').trim()).filter(Boolean).slice(0, 40) } : null; });

  // ===== 1. Group by on list (np) tables: first render after a tab click, and the labels in the menu
  await sec('npGroup', async () => {
    await page.reload(); await page.waitForTimeout(2300);
    await go(page, 'accounting', 1300); await tab('Payments');
    F.np_pay_groupBtn_afterTabClick = await page.evaluate(() => !!document.querySelector('#page [data-act="grpMenu"]'));
    await shot('01_payments_after_tab');
    await page.locator('#page input[data-q]').fill('a'); await page.waitForTimeout(400); await page.locator('#page input[data-q]').fill(''); await page.waitForTimeout(400);
    F.np_pay_groupBtn_afterRerender = await page.evaluate(() => !!document.querySelector('#page [data-act="grpMenu"]'));
    if (F.np_pay_groupBtn_afterRerender) { await page.locator('#page [data-act="grpMenu"]').click(); await page.waitForTimeout(350); await shot('02_payments_group_menu'); F.np_pay_groupMenu = await page.evaluate(() => [...document.querySelectorAll('.popover.ddm button')].map(b => b.innerText.trim())); F.np_pay_headers = await page.evaluate(() => [...document.querySelectorAll('#page thead th')].map(t => t.innerText.trim())); await closeAll(); }
    await go(page, 'commissions', 1300);
    F.np_comm_headers = await page.evaluate(() => [...document.querySelectorAll('#page thead th')].map(t => t.innerText.trim()));
    await page.locator('#page [data-act="grpMenu"]').click(); await page.waitForTimeout(350); await shot('03_commissions_group_menu');
    F.np_comm_groupMenu = await page.evaluate(() => [...document.querySelectorAll('.popover.ddm button')].map(b => b.innerText.trim())); await closeAll();
  });

  // ===== 2. Auto date detection on a text column (Accounting › Invoices › Products)
  await sec('autoDate', async () => {
    await go(page, 'accounting', 1300);
    const th = page.locator('#page thead th', { hasText: /^\s*Products\s*$/ }).first();
    await th.hover({ position: { x: 20, y: 20 } }); await th.locator('.colf').click(); await page.waitForTimeout(350); await shot('04_invoices_products_filter');
    F.invoices_products_filter = (await pop())?.text; await closeAll();
  });

  // ===== 3. Checkbox look: table (.ck) vs column filter vs filter panel
  await sec('checkbox', async () => {
    await go(page, 'leads', 1300);
    await page.locator('#page tbody tr').nth(1).locator('.ck').click({ force: true }); await page.waitForTimeout(250);
    F.ck_table = await page.evaluate(() => { const c = document.querySelector('#page tbody tr.sel .ck'), s = getComputedStyle(c); return [s.width, s.borderTopWidth, s.borderTopColor, s.borderRadius, s.backgroundColor].join(' | '); });
    await page.locator('#bulkbar [data-act="clearSel"]').click(); await page.waitForTimeout(200);
    const th = page.locator('#page thead th', { hasText: /^\s*Status\s*$/ }).first(); await th.hover({ position: { x: 20, y: 20 } }); await th.locator('.colf').click(); await page.waitForTimeout(350);
    await page.locator('.pop2 label').nth(1).click(); await page.waitForTimeout(300);
    F.ck_colFilter = await page.evaluate(() => { const c = document.querySelector('.pop2 input:checked'), s = getComputedStyle(c); return [s.width, s.borderTopWidth, s.borderTopColor, s.borderRadius, s.backgroundColor].join(' | '); });
    await clip('05_checkbox_colfilter', '.pop2', 6);
    await page.locator('.pop2 [data-cclr]').click(); await page.waitForTimeout(250); await closeAll();
    await page.locator('#page [data-act="filterMenu"]').click(); await page.waitForTimeout(350);
    await page.locator('.pop2 [data-ff="x:assigned"]').click(); await page.waitForTimeout(350);
    F.ck_filterPanel = await page.evaluate(() => { const c = document.querySelector('.ff-list input[type=checkbox], .pop2 input[type=checkbox]'); if (!c) return 'no checkbox'; const s = getComputedStyle(c); return c.className + ' → ' + [s.width, s.borderTopWidth, s.borderTopColor, s.borderRadius].join(' | '); });
    await shot('06_filter_panel_field_open'); await closeAll();
  });

  // ===== 4. Field editors: one of each type (real click on the cell)
  await sec('editors', async () => {
    await go(page, 'leads', 1300);
    const edit = async (fc, name, pen) => {
      await page.evaluate(fc => { const c = document.querySelector(`#page tbody tr .fc[data-fc="${fc}"]`); const w = document.querySelector('#page .tbl-wrap'); const td = c.closest('td'); if (!td.hasAttribute('data-pin')) w.scrollLeft = Math.max(0, td.offsetLeft - 760); }, fc); await page.waitForTimeout(200);
      const cell = page.locator(`#page tbody tr .fc[data-fc="${fc}"]`).first();
      if (pen) { await cell.hover(); await cell.locator('.fc-pen').click(); } else await cell.click();
      await page.waitForTimeout(400); await shot('ed_' + name);
      const r = await page.evaluate(() => { const e = document.querySelector('.fc-ed'); if (!e) return null; return { cls: e.className, w: e.offsetWidth, h: e.offsetHeight, text: e.innerText.replace(/\s+/g, ' ').trim().slice(0, 260), inputs: [...e.querySelectorAll('input,textarea')].map(i => i.tagName.toLowerCase() + ':' + (i.type || '') + (i.placeholder ? '[' + i.placeholder + ']' : '')), foot: [...e.querySelectorAll('button')].map(b => b.innerText.trim()).filter(t => /clear|apply|cancel|save|unassign|remove|today/i.test(t)) }; });
      await closeAll(); return r;
    };
    F.ed_single_assigned = await edit('assigned', 'single_assigned');
    F.ed_single_status = await edit('status', 'single_status');
    F.ed_single_rank = await edit('rank', 'single_rank');
    F.ed_multi_programs = await edit('prog', 'multi_programs');
    F.ed_multi_labels = await edit('labels', 'multi_labels');
    F.ed_dd_gender = await edit('gender', 'dd_gender');
    F.ed_country = await edit('nat', 'country');
    F.ed_date_age = await edit('age', 'date_age');
    F.ed_phone = await edit('phone', 'phone', true);
    F.ed_email = await edit('email', 'email', true);
    // locked
    await page.evaluate(() => { const c = document.querySelector('#page tbody tr .fc[data-fc="src"]'); document.querySelector('#page .tbl-wrap').scrollLeft = Math.max(0, c.closest('td').offsetLeft - 760); }); await page.waitForTimeout(150);
    await page.locator('#page tbody tr .fc[data-fc="src"]').first().click(); await page.waitForTimeout(350);
    F.ed_locked = await page.evaluate(() => ({ editor: !!document.querySelector('.fc-ed'), toast: document.querySelector('.tst-s, .tst-b')?.innerText.trim() || null, title: document.querySelector('#page .fc[data-fc="src"]').title })); await shot('ed_locked');
    // short / long / number via a custom column of each type is out of scope here: use Universities (short) and Announcements
    await go(page, 'universities', 1300);
    const c1 = page.locator('#page tbody tr .fc[data-fc="city"]').first(); await c1.click(); await page.waitForTimeout(350); await shot('ed_short');
    F.ed_short = await page.evaluate(() => { const e = document.querySelector('.fc-ed'); return e ? { cls: e.className, inputs: [...e.querySelectorAll('input,textarea')].map(i => i.tagName.toLowerCase() + ':' + i.type), text: e.innerText.trim().slice(0, 80) } : null; });
    await page.keyboard.press('Control+A'); await page.keyboard.press('Backspace'); await page.keyboard.press('Enter'); await page.waitForTimeout(350);
    F.ed_short_emptySave = await page.evaluate(() => ({ editorOpen: !!document.querySelector('.fc-ed'), err: document.querySelector('.fc-err')?.innerText || null, cell: document.querySelector('#page tbody tr .fc[data-fc="city"]').innerText.trim() })); await shot('ed_short_empty'); await closeAll();
    const nm = page.locator('#page tbody tr .fc[data-fc="uname"]').first(); await nm.click(); await page.waitForTimeout(300); await page.keyboard.press('Control+A'); await page.keyboard.press('Backspace'); await page.keyboard.press('Enter'); await page.waitForTimeout(350);
    F.ed_required = await page.evaluate(() => ({ editorOpen: !!document.querySelector('.fc-ed'), err: document.querySelector('.fc-err')?.innerText || null })); await shot('ed_required_error'); await closeAll();
    await go(page, 'announcements', 1300);
    const lk = page.locator('#page tbody tr .fc[data-fc="alink"]').first(); await lk.hover(); await lk.locator('.fc-pen').click(); await page.waitForTimeout(300); await page.keyboard.press('Control+A'); await page.keyboard.type('abc'); await page.keyboard.press('Enter'); await page.waitForTimeout(350);
    F.ed_link_invalid = await page.evaluate(() => ({ editorOpen: !!document.querySelector('.fc-ed'), err: document.querySelector('.fc-err')?.innerText || null })); await shot('ed_link_invalid'); await closeAll();
    const dt = page.locator('#page tbody tr .fc[data-fc="ashare"]').first(); await dt.click(); await page.waitForTimeout(350); await shot('ed_date_calendar'); F.ed_date = await page.evaluate(() => { const e = document.querySelector('.fc-ed'); return e ? { cls: e.className, w: e.offsetWidth, text: e.innerText.replace(/\s+/g, ' ').slice(0, 160) } : null; }); await closeAll();
    const ty = page.locator('#page tbody tr .fc[data-fc="atype"]').first(); await ty.click(); await page.waitForTimeout(350); F.ed_dd_short = await page.evaluate(() => { const e = document.querySelector('.fc-ed'); return e ? { text: e.innerText.replace(/\s+/g, ' ').slice(0, 120), search: !!e.querySelector('input') } : null; }); await shot('ed_dd_2options'); await closeAll();
  });

  // ===== 5. Custom column of each of the 9 types on a small table → editors for long / num / custom
  await sec('customCols', async () => {
    await go(page, 'tasks', 1300);
    const types = ['Long Text', 'Numbers', 'Multiple Selection'];
    for (const t of types) {
      await page.locator('#page [data-act="colSet"]').click(); await page.waitForTimeout(350);
      await page.locator('[data-coldrawer] [data-cadd]').click(); await page.waitForTimeout(300);
      await page.locator('[data-cxadd] [data-xn]').fill('T ' + t);
      await page.locator('[data-cxadd] [data-xt]').click(); await page.waitForTimeout(250);
      await page.locator('.popover.ddm button', { hasText: t }).click(); await page.waitForTimeout(250);
      if (/Selection/.test(t)) { await page.locator('[data-cxadd] [data-xop]').fill('One'); await page.keyboard.press('Enter'); await page.locator('[data-cxadd] [data-xop]').fill('Two'); await page.keyboard.press('Enter'); await page.waitForTimeout(150); }
      await page.locator('[data-cxadd] [data-xs]').click(); await page.waitForTimeout(600); await closeAll();
    }
    F.custom_headers = await page.evaluate(() => [...document.querySelectorAll('#page thead th')].map(t => t.innerText.trim()));
    await page.evaluate(() => { const w = document.querySelector('#page .tbl-wrap'); w.scrollLeft = w.scrollWidth; }); await page.waitForTimeout(250); await shot('07_custom_columns');
    const openCx = async (label, name) => { const idx = await page.evaluate(l => [...document.querySelectorAll('#page thead th')].findIndex(t => t.innerText.trim() === l), label); const cell = page.locator('#page tbody tr').first().locator('td').nth(idx).locator('.fc'); await cell.click(); await page.waitForTimeout(350); await shot(name); const r = await page.evaluate(() => { const e = document.querySelector('.fc-ed'); return e ? { cls: e.className, inputs: [...e.querySelectorAll('input,textarea')].map(i => i.tagName.toLowerCase() + ':' + i.type), text: e.innerText.replace(/\s+/g, ' ').slice(0, 120) } : null; }); await closeAll(); return r; };
    F.ed_long = await openCx('T Long Text', 'ed_long');
    F.ed_num = await openCx('T Numbers', 'ed_num');
    F.ed_cx_multi = await openCx('T Multiple Selection', 'ed_cx_multi');
    await page.locator('#page [data-act="colSet"]').click(); await page.waitForTimeout(350); await shot('08_columns_drawer_custom');
    F.custom_rowBtns = await page.evaluate(() => { const r = [...document.querySelectorAll('[data-coldrawer] .col-row')].find(x => /Custom/.test(x.innerText)); return r ? [...r.querySelectorAll('button,input')].map(b => b.getAttribute('aria-label')) : null; });
    await closeAll(); await page.evaluate(() => { localStorage.removeItem('ticlick.cx'); });
  });

  // ===== 6. Special cells: notes, document, placement, invoice, start/end date, stage, schools chip, enroll, school applications sub-rows
  await sec('cells', async () => {
    await page.reload(); await page.waitForTimeout(2300);
    const clickCell = async (route, act, name, nth = 0) => { await go(page, route, 1300); const c = page.locator(`#page tbody [data-act="${act}"]`).nth(nth); await page.evaluate(([act, nth]) => { const c = document.querySelectorAll(`#page tbody [data-act="${act}"]`)[nth]; const td = c?.closest('td'); if (td && !td.hasAttribute('data-pin')) document.querySelector('#page .tbl-wrap').scrollLeft = Math.max(0, td.offsetLeft - 900); }, [act, nth]); await page.waitForTimeout(200); await c.click(); await page.waitForTimeout(450); await shot('cell_' + name); const r = await pop(); await closeAll(); return r; };
    F.cell_notes = await clickCell('leads', 'cellNote', 'notes');
    F.cell_doc = await clickCell('documents', 'docInfo', 'doc');
    F.cell_placement_open = await clickCell('tracker', 'plOpen', 'placement_review');
    F.cell_placement_assign = await clickCell('tracker', 'plAssign1', 'placement_assign');
    F.cell_invoice = await clickCell('tracker', 'payAdd', 'invoice_add');
    F.cell_dates = await clickCell('tracker', 'dateAct', 'dates');
    F.cell_schools = await clickCell('sa/tracker', 'schPop', 'schools_pop');
    F.cell_enroll = await clickCell('leads', 'enroll', 'enroll');
    F.cell_stage = await (async () => { await go(page, 'tracker', 1300); const c = page.locator('#page tbody .fc[data-fc="stage"]').first(); await c.click(); await page.waitForTimeout(400); await shot('cell_stage'); const r = await page.evaluate(() => { const e = document.querySelector('.fc-ed'); return e ? e.innerText.replace(/\s+/g, ' ').slice(0, 200) : null; }); await closeAll(); return r; })();
    // tooltips: truncated value + multi-value
    await go(page, 'leads', 1300);
    await page.locator('#page tbody .fc-multi[data-tip]').first().hover(); await page.waitForTimeout(500); await shot('cell_tooltip_multi');
    F.tooltip_multi = await page.evaluate(() => { const t = document.querySelector('.ttip, .itip'); return t ? { text: t.innerText, ws: getComputedStyle(t).whiteSpace } : null; });
    // SA Applications sub-rows
    await go(page, 'sa/applications', 1300);
    await page.locator('#page tbody [data-act="saTog"]').first().click(); await page.waitForTimeout(700); await shot('cell_sa_subrows');
    F.sa_sub = await page.evaluate(() => { const s = document.querySelector('#page tr.sa-sub'); const t = s?.querySelector('table.sa-st'); return t ? { head: [...t.querySelectorAll('th')].map(x => x.innerText.trim()), rows: t.querySelectorAll('tbody tr').length, thH: t.querySelector('th').offsetHeight, tdH: t.querySelector('td').offsetHeight, checkbox: !!t.querySelector('input[type=checkbox]'), sort: !!t.querySelector('[data-act=sort]') } : null; });
  });

  // ===== 7. Bulk bar per table (select the first row with a real click)
  await sec('bulk', async () => {
    F.bulk = {};
    for (const r of ['leads', 'leads/follow-ups', 'programs', 'applications', 'placements', 'tracker', 'documents', 'sa/applications', 'sa/school-applications', 'sa/documents', 'sa/tracker', 'sa/schools', 'sa/majors', 'tasks', 'universities', 'accounting', 'all-placements']) {
      await go(page, r, 1300);
      const row = page.locator('#page table.tbl tbody tr[data-id]').first(); await row.hover(); await row.locator('.ck').click(); await page.waitForTimeout(350);
      F.bulk[r] = await page.evaluate(() => { const b = document.querySelector('#bulkbar'); return b ? [...b.querySelectorAll('button')].map(x => (x.innerText || x.getAttribute('aria-label')).trim()).filter(t => t !== 'Clear Selection') : 'NO BULK BAR'; });
      if (r === 'tracker') { await shot('09_bulk_tracker'); await page.locator('#bulkbar [data-act="paxMore"]').click(); await page.waitForTimeout(300); F.bulk_more_tracker = await page.evaluate(() => [...document.querySelectorAll('.popover.ddm button')].map(b => b.innerText.trim())); await shot('10_bulk_more_tracker'); await closeAll(); }
      if (r === 'programs') { await page.locator('#bulkbar [aria-label="More"]').click(); await page.waitForTimeout(300); F.bulk_more_generic = await page.evaluate(() => document.querySelector('.tst-s, .tst-b')?.innerText.trim() || [...document.querySelectorAll('.popover.ddm button')].map(b => b.innerText.trim())); await shot('11_bulk_more_generic'); }
      const cs = page.locator('#bulkbar [data-act="clearSel"]'); if (await cs.count()) await cs.click(); await page.waitForTimeout(200);
    }
  });

  // ===== 8. Variants: bare (profile tabs) and compact (proposal compare) — selection, bulk bar, filter, sort
  await sec('variants', async () => {
    await go(page, 'lead', 1300); await page.locator('#page .ptabs-f button, #page [role=tablist] button', { hasText: 'Programs Interested' }).first().click(); await page.waitForTimeout(700); await shot('12_bare_lead_programs');
    const row = page.locator('#page table.tbl tbody tr[data-id]').first(); await row.hover(); await row.locator('.ck').click(); await page.waitForTimeout(350); await shot('13_bare_selected');
    F.bare_bulk = await page.evaluate(() => { const b = document.querySelector('#bulkbar'); return b ? [...b.querySelectorAll('button')].map(x => (x.innerText || x.getAttribute('aria-label')).trim()) : 'NO BULK BAR'; });
    F.bare_parts = await page.evaluate(() => { const t = document.querySelector('#page table.tbl'), w = t.closest('.tbl-wrap'); return { search: !!document.querySelector('#page input[data-q]'), pager: w.parentElement.querySelector('.pgr')?.innerText.replace(/\s+/g, ' '), colFilters: t.querySelectorAll('.colf').length, resize: t.querySelectorAll('.col-rz').length, lastSticky: getComputedStyle(t.querySelector('thead th:last-child')).position, minW: t.style.minWidth, wrapW: w.clientWidth }; });
    const cs = page.locator('#bulkbar [data-act="clearSel"]'); if (await cs.count()) await cs.click();
    await go(page, 'sa/profile', 1300); await page.locator('#page .ptabs-f button, #page [role=tablist] button', { hasText: 'Proposals' }).first().click(); await page.waitForTimeout(600);
    const cmp = page.locator('#page [data-act$="Tab"], #page button', { hasText: /^Compare$/ }).first(); await cmp.click(); await page.waitForTimeout(600); await shot('14_compact_proposal_compare');
    F.compact_parts = await page.evaluate(() => { const t = document.querySelector('#page table.tbl'); if (!t) return null; const w = t.closest('.tbl-wrap'); return { ths: [...t.querySelectorAll('thead th')].map(x => x.innerText.trim() || '☐'), pager: w.parentElement.querySelector('.pgr')?.innerText.replace(/\s+/g, ' '), lastSticky: getComputedStyle(t.querySelector('thead th:last-child')).position + ' / shadow ' + getComputedStyle(t.querySelector('thead th:last-child')).boxShadow.slice(0, 40), scroll: w.scrollWidth + '/' + w.clientWidth }; });
    await go(page, 'profile', 1300); await page.locator('#page .ptabs-f button, #page [role=tablist] button', { hasText: 'Payments' }).first().click(); await page.waitForTimeout(600); await shot('15_bare_profile_payments');
    const pp = page.locator('#page [data-act="payTab"]', { hasText: 'Payments' }).first(); if (await pp.count()) { await pp.click(); await page.waitForTimeout(500); await shot('16_profile_payments_empty'); F.profile_payments_empty = await page.evaluate(() => ({ table: !!document.querySelector('#page table.tbl'), text: document.querySelector('#page .prof-body')?.innerText.replace(/\s+/g, ' ').slice(-160) })); }
  });

  // ===== 9. Row click: what each table opens
  await sec('rowClick', async () => {
    F.rowClick = {};
    for (const r of ['leads', 'leads/follow-ups', 'programs', 'applications', 'placements', 'tracker', 'documents', 'sa/applications', 'sa/school-applications', 'sa/documents', 'sa/tracker', 'sa/schools', 'sa/majors', 'tasks', 'universities', 'accounting']) {
      await go(page, r, 1300);
      const h0 = await page.evaluate(() => location.hash);
      await page.locator('#page table.tbl tbody tr[data-id] td.nm-td').first().click(); await page.waitForTimeout(700);
      F.rowClick[r] = await page.evaluate(h0 => ({ hash: location.hash === h0 ? 'same' : location.hash, sidePanel: !!document.querySelector('#pv-layer .pv-drawer, #pv-layer aside, body.pv-shown'), peek: !!document.querySelector('.pk-on, [data-peek]'), modal: !!document.querySelector('#layer .overlay'), toast: document.querySelector('.tst-s')?.innerText.trim() || null }), h0);
      if (r === 'leads') await shot('17_rowclick_leads_sidepanel');
      await page.keyboard.press('Escape'); await page.waitForTimeout(250); await page.evaluate(() => { try { S.pv.open = null; pvRender(); } catch (e) { } });
    }
  });

  // ===== 10. Empty states
  await sec('empty', async () => {
    await go(page, 'sa/school-applications', 1300); await tab('Shortlisted'); await shot('18_empty_tab_zero');
    F.empty_tab = await page.evaluate(() => ({ text: document.querySelector('#page .tbl-wrap')?.innerText.replace(/\s+/g, ' ').slice(-200), pager: !!document.querySelector('#page .pgr'), headShown: !!document.querySelector('#page thead th') }));
    await go(page, 'leads', 1300);
    const th = page.locator('#page thead th', { hasText: /^\s*Status\s*$/ }).first(); await th.hover({ position: { x: 20, y: 20 } }); await th.locator('.colf').click(); await page.waitForTimeout(300); await page.locator('.pop2 label', { hasText: 'Canceled' }).click(); await page.waitForTimeout(400); await closeAll(); await shot('19_empty_filter');
    F.empty_filter = await page.evaluate(() => document.querySelector('.tbl-empty')?.innerText.replace(/\s+/g, ' '));
    await page.locator('#page input[data-q]').fill('zzz'); await page.waitForTimeout(400); await shot('20_empty_search_and_filter');
    F.empty_both = await page.evaluate(() => document.querySelector('.tbl-empty')?.innerText.replace(/\s+/g, ' '));
  });

  fs.writeFileSync(ONLY ? 'facts2_' + ONLY.replace(/,/g, '_') + '.json' : 'facts2.json', JSON.stringify({ F, errs }, null, 1));
  console.log('done', Object.keys(F).length, 'ERR sections:', Object.keys(F).filter(k => k.endsWith('_ERR')), 'js errs', errs.slice(0, 4));
  await browser.close();
})().catch(e => { fs.writeFileSync('facts2.json', JSON.stringify({ F, err: String(e.stack).slice(0, 1500) }, null, 1)); console.log('FAILED', String(e.message).slice(0, 600)); process.exit(1); });
