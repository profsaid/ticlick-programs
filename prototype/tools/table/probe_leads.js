// Interactive inventory of the reference table (Leads): toolbar, filters, columns drawer, header, rows, bulk bar, pager, states.
const fs = require('fs');
const { open, go } = require('./lib');
const F = {}; // facts
(async () => {
  const { browser, page, errs } = await open('leads');
  const shot = n => page.screenshot({ path: `shots/L_${n}.png` });
  const txt = sel => page.evaluate(s => [...document.querySelectorAll(s)].map(e => (e.innerText || '').replace(/\s+/g, ' ').trim()), sel);
  const esc = async () => { await page.keyboard.press('Escape'); await page.waitForTimeout(250); };
  const closeAll = async () => { await page.evaluate(() => { document.querySelectorAll('.pop2,.popover,.overlay,.fc-ed').forEach(e => e.remove()); try { closePop(); } catch (e) { } }); await page.waitForTimeout(150); };
  const reset = async () => { await page.reload(); await page.waitForTimeout(2300); };

  // ---------- loading skeleton (route change)
  await go(page, 'tasks', 60); await shot('00_loading_skeleton');
  F.skeleton = await page.evaluate(() => ({ rows: document.querySelectorAll('table.tbl tr.sk').length, pager: !!document.querySelector('.pgr') }));
  await go(page, 'leads', 1200);

  // ---------- toolbar: search
  const q = page.locator('#page input[data-q="leads"]');
  await page.keyboard.press('/'); await page.waitForTimeout(150);
  F.slashFocus = await page.evaluate(() => document.activeElement?.dataset?.q || null);
  await q.fill('omar'); await page.waitForTimeout(500); await shot('01_search_omar');
  F.search = await page.evaluate(() => ({ pager: document.querySelector('.pgr')?.innerText.replace(/\s+/g, ' ').slice(0, 40), clearBtn: !!document.querySelector('#page [data-act="qClear"]'), kbd: !!document.querySelector('#page input[data-q] ~ kbd, #page kbd') }));
  await q.fill('zzzzqq'); await page.waitForTimeout(500); await shot('02_empty_search');
  F.emptySearch = (await txt('.tbl-empty'))[0];
  F.emptySearchPager = await page.evaluate(() => !!document.querySelector('.pgr'));
  await page.locator('.tbl-empty [data-act="qClear"]').click(); await page.waitForTimeout(400);
  F.afterClear = await page.evaluate(() => document.querySelector('#page input[data-q]').value);

  // ---------- filter panel (popover) + expanded drawer
  await page.locator('#page [data-act="filterMenu"]').click(); await page.waitForTimeout(400); await shot('03_filter_panel');
  F.filterPanel = await page.evaluate(() => { const p = document.querySelector('.pop2'); return { w: p?.offsetWidth, h: p?.offsetHeight, head: p?.querySelector('.ff-head')?.innerText.replace(/\s+/g, ' '), fields: [...p.querySelectorAll('[data-ff], .ff-row, .ff-f')].map(e => e.innerText.replace(/\s+/g, ' ').trim().slice(0, 40)), chips: [...p.querySelectorAll('.ff-chip')].map(e => e.innerText.trim()), foot: [...p.querySelectorAll('[data-fnew],[data-fclr]')].map(b => b.innerText.trim() + (b.disabled ? ' (disabled)' : '')), html: p?.querySelector('[data-fb]')?.innerHTML.slice(0, 1500) }; });
  await page.locator('.pop2 [data-fexp]').click(); await page.waitForTimeout(400); await shot('04_filter_drawer');
  F.filterDrawer = await page.evaluate(() => { const d = document.querySelector('[data-fmodal] aside'); return { w: d?.offsetWidth, overlayBg: getComputedStyle(document.querySelector('[data-fmodal]')).backgroundColor, labels: [...d.querySelectorAll('[data-fb] > *')].map(e => e.innerText.replace(/\s+/g, ' ').trim().slice(0, 50)) }; });
  // open first field menu inside the drawer
  const firstField = page.locator('[data-fmodal] [data-fb] button').first();
  await firstField.click(); await page.waitForTimeout(350); await shot('05_filter_field_menu');
  await esc(); await closeAll(); await page.evaluate(() => document.querySelector('[data-fmodal]')?.remove());

  // ---------- column filter popovers: choice (Status), multi (Programs), date (Created Date), notes (Lead Notes)
  const colF = async (label, name) => {
    await page.evaluate(l => { const th = [...document.querySelectorAll('#page table.tbl thead th')].find(t => t.innerText.trim() === l); const w = document.querySelector('#page .tbl-wrap'); if (th) w.scrollLeft = Math.max(0, th.offsetLeft - 760); }, label);
    await page.waitForTimeout(200);
    const th = page.locator('#page table.tbl thead th', { hasText: new RegExp('^\\s*' + label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\s*$') }).first();
    await th.hover({ position: { x: 20, y: 20 } }); await th.locator('.colf').click(); await page.waitForTimeout(400); await shot(name);
    const r = await page.evaluate(() => { const p = document.querySelector('.pop2'); if (!p) return null; return { w: p.offsetWidth, search: !!p.querySelector('[data-cq]'), opts: [...p.querySelectorAll('label')].map(l => l.innerText.replace(/\s+/g, ' ').trim()).slice(0, 30), nOpts: p.querySelectorAll('label').length, foot: p.querySelector('[data-cclr]')?.innerText, cbClass: p.querySelector('input[type=checkbox]')?.className || '', cbStyle: (() => { const c = p.querySelector('input[type=checkbox]'); if (!c) return ''; const s = getComputedStyle(c); return s.width + ' ' + s.borderRadius + ' ' + s.appearance; })(), text: p.innerText.replace(/\s+/g, ' ').slice(0, 400) }; });
    await closeAll(); return r;
  };
  F.colF_status = await colF('Status', '06_colfilter_status');
  F.colF_programs = await colF('Programs', '07_colfilter_programs');
  F.colF_created = await colF('Created Date', '08_colfilter_date');
  F.colF_notes = await colF('Lead Notes', '09_colfilter_notes');
  F.colF_labels = await colF('Labels', '09b_colfilter_labels');
  await page.evaluate(() => document.querySelector('#page .tbl-wrap').scrollLeft = 0);

  // apply a status filter → chips + badge
  await page.evaluate(() => { const th = [...document.querySelectorAll('#page table.tbl thead th')].find(t => t.innerText.trim() === 'Status'); th.querySelector('.colf').click(); });
  await page.waitForTimeout(300); await page.locator('.pop2 label', { hasText: 'Contacted' }).first().click(); await page.waitForTimeout(400); await closeAll(); await shot('10_filter_applied');
  F.filterApplied = await page.evaluate(() => ({ badge: document.querySelector('#page [data-act="filterMenu"]')?.innerText.replace(/\s+/g, ' '), chips: [...document.querySelectorAll('#page .fchip')].map(e => e.innerText.replace(/\s+/g, ' ').trim()), chipRow: document.querySelector('#page .fchip')?.parentElement?.innerText.replace(/\s+/g, ' ').slice(0, 120), savedViewsArea: [...document.querySelectorAll('#page [role=group][aria-label="Filters"] button, #page [data-act="fClearAll"], #page [data-act="viewCreate"]')].map(b => (b.innerText || b.getAttribute('aria-label')).trim()), colfOn: document.querySelectorAll('#page .colf.on').length, pager: document.querySelector('.pgr')?.innerText.replace(/\s+/g, ' ').slice(0, 40) }));
  await reset();

  // ---------- group by
  await page.locator('#page [data-act="grpMenu"]').click(); await page.waitForTimeout(350); await shot('11_groupby_menu');
  F.groupMenu = await txt('.popover.ddm button, .popover.ddm [role=menuitem]');
  await page.locator('.popover.ddm').getByText('Statuses', { exact: true }).click(); await page.waitForTimeout(600); await shot('12_grouped');
  F.grouped = await page.evaluate(() => ({ btn: document.querySelector('#page [data-act="grpMenu"]').innerText.trim(), groups: [...document.querySelectorAll('#page tr.grp')].map(r => r.innerText.replace(/\s+/g, ' ').trim()), grpH: document.querySelector('#page tr.grp td')?.offsetHeight, pager: document.querySelector('.pgr')?.innerText.replace(/\s+/g, ' ').slice(0, 50) }));
  await page.locator('#page tr.grp button').first().click(); await page.waitForTimeout(400); await shot('13_group_collapsed');
  F.groupCollapsed = await page.evaluate(() => document.querySelector('#page tr.grp button').getAttribute('aria-expanded'));
  await reset();

  // ---------- saved views
  await page.locator('#page [data-act="savedViews"]').click(); await page.waitForTimeout(400); await shot('14_saved_views');
  F.savedViews = await page.evaluate(() => { const p = document.querySelector('.pop2, .vmenu'); return { w: p?.offsetWidth, text: p?.innerText.replace(/\s+/g, ' ').slice(0, 500) }; });
  await closeAll();

  // ---------- table settings (columns drawer) + add column drawer
  await page.locator('#page [data-act="colSet"]').click(); await page.waitForTimeout(450); await shot('15_columns_drawer');
  F.colDrawer = await page.evaluate(() => { const d = document.querySelector('[data-coldrawer] aside'); const rows = [...d.querySelectorAll('.col-row')]; return { w: d.offsetWidth, title: d.querySelector('.text-lg')?.innerText, counter: d.innerText.match(/\d+ of \d+ columns shown/)?.[0], first: d.querySelector('[data-cl] > div')?.innerText.replace(/\s+/g, ' '), rows: rows.length, rowBtns: [...rows[0].querySelectorAll('button,input')].map(b => b.getAttribute('aria-label')), pinned: rows.filter(r => r.querySelector('[data-cp][aria-pressed=true]')).map(r => r.innerText.trim()), hidden: rows.filter(r => !r.querySelector('[data-ch]').checked).map(r => r.innerText.trim()), footer: !!d.querySelector('[data-vupd]'), overlay: getComputedStyle(document.querySelector('[data-coldrawer]')).backgroundColor }; });
  // pin a column → footer appears
  await page.locator('[data-coldrawer] .col-row', { hasText: 'Email' }).first().locator('[data-cp]').click(); await page.waitForTimeout(350); await shot('16_columns_drawer_changed');
  F.colDrawerChanged = await page.evaluate(() => [...document.querySelectorAll('[data-coldrawer] aside > div:last-child button')].map(b => b.innerText.trim()));
  await page.locator('[data-coldrawer] .col-row', { hasText: 'Email' }).first().locator('[data-crn]').click(); await page.waitForTimeout(300); await shot('17_columns_drawer_rename');
  await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  await page.locator('[data-coldrawer] [data-cadd]').click(); await page.waitForTimeout(400); await shot('18_add_column_drawer');
  await page.locator('[data-cxadd] [data-xt]').click(); await page.waitForTimeout(300); await shot('19_add_column_types');
  F.cxTypes = await txt('.popover.ddm button');
  await reset();

  // ---------- header: sort cycle, resize, sticky
  const sortBtn = page.locator('#page table.tbl thead [data-act="sort"][data-f="name"]');
  const sortState = () => page.evaluate(() => ({ aria: document.querySelector('#page thead [data-f="name"]').closest('th').getAttribute('aria-sort'), first: document.querySelector('#page tbody tr .nm-td').innerText.split('\n')[0] }));
  F.sort = [await sortState()];
  for (let i = 0; i < 3; i++) { await sortBtn.click(); await page.waitForTimeout(450); F.sort.push(await sortState()); if (i === 0) await shot('20_sorted_asc'); }
  F.sortableCols = await page.evaluate(() => [...document.querySelectorAll('#page thead th')].map(th => th.innerText.trim() + (th.querySelector('[data-act=sort]') ? ' ✓' : ' ✗')));
  // resize: drag Email column handle
  const rz = page.locator('#page thead th', { hasText: /^\s*Email\s*$/ }).locator('.col-rz');
  const b = await rz.boundingBox();
  const w0 = await page.evaluate(() => [...document.querySelectorAll('#page thead th')].find(t => t.innerText.trim() === 'Email').offsetWidth);
  await page.mouse.move(b.x + 3, b.y + 20); await page.mouse.down(); await page.mouse.move(b.x + 123, b.y + 20, { steps: 6 }); await shot('21_resizing'); await page.mouse.up(); await page.waitForTimeout(400);
  const w1 = await page.evaluate(() => [...document.querySelectorAll('#page thead th')].find(t => t.innerText.trim() === 'Email').offsetWidth);
  const rz2 = page.locator('#page thead th', { hasText: /^\s*Email\s*$/ }).locator('.col-rz'); await rz2.dblclick(); await page.waitForTimeout(400);
  const w2 = await page.evaluate(() => [...document.querySelectorAll('#page thead th')].find(t => t.innerText.trim() === 'Email').offsetWidth);
  F.resize = { w0, afterDrag: w1, afterDblClick: w2 };
  // min width when dragging far left
  const b3 = await page.locator('#page thead th', { hasText: /^\s*Email\s*$/ }).locator('.col-rz').boundingBox();
  await page.mouse.move(b3.x + 3, b3.y + 20); await page.mouse.down(); await page.mouse.move(b3.x - 400, b3.y + 20, { steps: 6 }); await page.mouse.up(); await page.waitForTimeout(400);
  F.resize.min = await page.evaluate(() => [...document.querySelectorAll('#page thead th')].find(t => t.innerText.trim() === 'Email').offsetWidth);
  await shot('22_resized_min');
  await reset();
  // horizontal scroll → sticky columns + shadows
  await page.evaluate(() => { document.querySelector('#page .tbl-wrap').scrollLeft = 900; }); await page.waitForTimeout(350); await shot('23_scrolled_x');
  F.sticky = await page.evaluate(() => { const w = document.querySelector('#page .tbl-wrap'); const ths = [...w.querySelectorAll('thead th')]; return { wrapCls: w.className, stuck: ths.filter(t => { const r = t.getBoundingClientRect(), wr = w.getBoundingClientRect(); return getComputedStyle(t).position === 'sticky' && (r.left - wr.left < 800 || wr.right - r.right < 5); }).map(t => t.innerText.trim() || '☐') }; });
  await page.evaluate(() => { document.querySelector('#page .tbl-wrap').scrollTop = 500; }); await page.waitForTimeout(300); await shot('24_scrolled_y');
  F.headerStickyTop = await page.evaluate(() => { const w = document.querySelector('#page .tbl-wrap'); return Math.round(w.querySelector('thead th').getBoundingClientRect().top - w.getBoundingClientRect().top); });
  await reset();

  // ---------- rows: hover, select, select all, bulk bar, duplicate, archived
  const row3 = page.locator('#page table.tbl tbody tr').nth(2);
  await row3.hover(); await page.waitForTimeout(250); await shot('25_row_hover');
  F.rowHover = await page.evaluate(() => { const r = document.querySelectorAll('#page table.tbl tbody tr')[2]; const c = r.querySelector('.ck'); return { bg: getComputedStyle(r.children[1]).backgroundColor, ckOpacity: getComputedStyle(c).opacity, rnumDisplay: getComputedStyle(r.querySelector('.rnum')).display }; });
  await row3.locator('.ck').click(); await page.waitForTimeout(400); await shot('26_row_selected_bulkbar');
  F.selected = await page.evaluate(() => { const r = document.querySelectorAll('#page table.tbl tbody tr')[2]; const h = document.querySelector('#page thead .ck'); const bb = document.querySelector('#bulkbar'); return { rowCls: r.className.trim(), bg: getComputedStyle(r.children[1]).backgroundColor, headInd: h.dataset.ind || '', headIndeterminate: h.indeterminate, headChecked: h.checked, bulk: [...bb.querySelectorAll('button')].map(b => (b.innerText || b.getAttribute('aria-label')).trim()), bulkBg: getComputedStyle(bb).backgroundColor, bulkPos: Math.round(innerHeight - bb.getBoundingClientRect().bottom), count: bb.querySelector('span').innerText.trim() }; });
  await page.locator('#page thead .ck').click(); await page.waitForTimeout(400); await shot('27_select_all');
  F.selectAll = await page.evaluate(() => ({ count: document.querySelector('#bulkbar span').innerText.trim(), sel: document.querySelectorAll('#page tbody tr.sel').length, banner: document.querySelector('#page')?.innerText.match(/Select all [\d,]+[^\n]*/)?.[0] || null }));
  for (const act of ['bbAssign', 'bbLabel', 'bbStatus']) { await page.locator(`#bulkbar [data-act="${act}"]`).click(); await page.waitForTimeout(350); await shot('28_bulk_' + act); F['bulk_' + act] = (await txt('.popover.ddm, .pop2'))[0]?.slice(0, 200); await closeAll(); }
  await page.locator('#bulkbar [data-act="clearSel"]').click(); await page.waitForTimeout(300);
  F.afterClearSel = await page.evaluate(() => ({ bulk: !!document.querySelector('#bulkbar'), head: document.querySelector('#page thead .ck').checked }));
  F.dup = await page.evaluate(() => { const r = document.querySelector('#page tbody tr.dup'); return r ? { bg: getComputedStyle(r.children[1]).backgroundColor, icon: r.querySelector('.nm-td [data-tip], .nm-td svg')?.getAttribute('data-tip') || r.querySelector('.nm-td [data-tip]')?.dataset.tip || 'icon', nameHtml: r.querySelector('.nm-td').innerHTML.slice(0, 300) } : null; });
  // archived rows: Show = Archived only via filter panel
  await page.evaluate(() => { S.leads.slice(0, 3).forEach(r => r.archived = true); S.leadShow = 'Show all'; render(); }); await page.waitForTimeout(400); await shot('29_archived_rows');
  F.arch = await page.evaluate(() => { const r = document.querySelector('#page tbody tr.arch'); return r ? { opacity: getComputedStyle(r.children[2]).opacity, firstOpacity: getComputedStyle(r.children[0]).opacity, nameHtml: r.querySelector('.nm-td').innerHTML.slice(0, 260) } : null; });
  await reset();

  // ---------- pager
  await page.locator('.pgr [data-act="pgSize"]').click(); await page.waitForTimeout(300); await shot('30_page_size_menu');
  F.pageSizes = await txt('.popover.ddm button'); await closeAll();
  await page.locator('.pgr [data-pgjump]').fill('7'); await page.keyboard.press('Enter'); await page.waitForTimeout(600); await shot('31_goto_page');
  F.goto7 = await page.evaluate(() => ({ text: document.querySelector('.pgr').innerText.replace(/\s+/g, ' '), firstNum: document.querySelector('#page tbody .rnum').innerText, scrollTop: document.querySelector('#page .tbl-wrap').scrollTop }));
  await page.locator('.pgr [data-pgjump]').fill('999'); await page.keyboard.press('Enter'); await page.waitForTimeout(600);
  F.goto999 = await page.evaluate(() => document.querySelector('.pgr').innerText.replace(/\s+/g, ' ').slice(0, 60));
  await page.locator('.pgr [aria-label="Previous page"]').click(); await page.waitForTimeout(500);
  F.prev = await page.evaluate(() => document.querySelector('.pgr').innerText.replace(/\s+/g, ' ').slice(0, 40));

  fs.writeFileSync('facts_leads.json', JSON.stringify({ F, errs }, null, 1));
  console.log('done', Object.keys(F).length, 'errs', errs);
  await browser.close();
})().catch(e => { fs.writeFileSync('facts_leads.json', JSON.stringify({ F, err: String(e.stack).slice(0, 1500) }, null, 1)); console.log('FAILED', String(e.message).slice(0, 600)); process.exit(1); });
