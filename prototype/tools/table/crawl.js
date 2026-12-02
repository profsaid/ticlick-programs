// Crawl every route (+ its tabs) and record every table found, with its structure.
const fs = require('fs');
const { open, go } = require('./lib');

const collect = () => {
  const deepAll = (root, sel, out = []) => {
    root.querySelectorAll(sel).forEach(e => out.push(e));
    root.querySelectorAll('*').forEach(e => { if (e.shadowRoot) deepAll(e.shadowRoot, sel, out); });
    return out;
  };
  const txt = e => (e?.innerText || e?.textContent || '').replace(/\s+/g, ' ').trim();
  const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const tables = deepAll(document, 'table');
  return tables.filter(vis).map(t => {
    const inShadow = t.getRootNode() !== document;
    const chain = []; let e = t.parentElement;
    while (e && e.tagName !== 'MAIN' && chain.length < 8) { chain.push((e.id ? '#' + e.id : '') + '.' + String(e.className?.baseVal ?? e.className ?? '').trim().split(/\s+/).slice(0, 5).join('.')); e = e.parentElement; }
    const key = t.querySelector('[data-act="selAll"]')?.dataset.k || t.querySelector('[data-act="sort"]')?.dataset.k || '';
    const wrap = t.closest('.tbl-wrap');
    const card = t.closest('.card, .np-tcard, .tbl-compact, .wcard') || wrap?.parentElement;
    const scope = card || t.parentElement;
    // toolbar: the element holding the search input for this key
    const q = key ? document.querySelector(`input[data-q="${key}"]`) : null;
    const tb = q ? q.closest('.p-4.flex') : null;
    const tbInfo = tb && vis(tb) ? {
      searchPh: q.placeholder,
      slashKbd: !!tb.querySelector('kbd'),
      filter: !!tb.querySelector('[data-act="filterMenu"]'),
      groupBy: !!tb.querySelector('[data-act="grpMenu"]'),
      savedViews: !!tb.querySelector('[data-act="savedViews"]'),
      gear: !!tb.querySelector('[data-act="colSet"]'),
      board: !!tb.querySelector('[aria-label="Board view"]'),
      buttons: [...tb.querySelectorAll('.ml-auto button, .ml-auto a')].filter(vis).map(b => txt(b) || b.getAttribute('aria-label') || '?'),
      otherBtns: [...tb.querySelectorAll(':scope > button, :scope > span > button, :scope > a')].filter(vis).map(b => (txt(b) || b.getAttribute('aria-label') || '?').slice(0, 40)),
    } : null;
    const ths = [...t.querySelectorAll('thead th')];
    const cs = el => getComputedStyle(el);
    const head = {
      n: ths.length,
      labels: ths.map(th => txt(th) || (th.querySelector('input[type=checkbox]') ? '☐' : '')),
      sort: ths.filter(th => th.querySelector('[data-act="sort"]')).length,
      colFilter: ths.filter(th => th.querySelector('.colf')).length,
      resize: ths.filter(th => th.querySelector('.col-rz')).length,
      icons: ths.filter(th => th.querySelector('.hico')).length,
      pinned: ths.filter(th => th.hasAttribute('data-pin')).map(th => txt(th)),
      selAll: !!t.querySelector('thead [data-act="selAll"]'),
      h: ths[0] ? Math.round(ths[0].getBoundingClientRect().height) : 0,
      bg: ths[1] ? cs(ths[1]).backgroundColor : '',
      font: ths[1] ? cs(ths[1]).fontSize + '/' + cs(ths[1]).fontWeight + ' ' + cs(ths[1]).color : '',
      stickyTop: ths[1] ? cs(ths[1]).position : '',
      firstSticky: ths[1] ? cs(ths[1]).position + ' left:' + cs(ths[1]).left : '',
      lastLabel: ths.length ? txt(ths[ths.length - 1]) : '',
      lastSticky: ths.length ? cs(ths[ths.length - 1]).position + ' right:' + cs(ths[ths.length - 1]).right : '',
    };
    const trs = [...t.querySelectorAll('tbody > tr')];
    const dataRows = trs.filter(r => !r.classList.contains('grp') && !r.classList.contains('sk'));
    const r0 = dataRows[0];
    const fcTypes = {}; t.querySelectorAll('tbody .fc').forEach(f => { const c = [...f.classList].filter(x => x.startsWith('fc-') && x !== 'fc-v')[0] || 'fc'; fcTypes[c] = (fcTypes[c] || 0) + 1; });
    const fcCols = [...new Set([...(r0?.querySelectorAll('.fc') || [])].map(f => f.dataset.fc + ':' + ([...f.classList].filter(x => x.startsWith('fc-'))[0] || '')))];
    const body = {
      rows: dataRows.length,
      skeleton: trs.filter(r => r.classList.contains('sk')).length,
      groups: trs.filter(r => r.classList.contains('grp')).length,
      rowH: r0 ? Math.round(r0.getBoundingClientRect().height) : 0,
      checkbox: !!t.querySelector('tbody [data-act="selRow"]'),
      rnum: !!t.querySelector('tbody .rnum'),
      clickable: dataRows.filter(r => r.classList.contains('clickable')).length,
      cursor: r0 ? cs(r0).cursor : '',
      dup: t.querySelectorAll('tbody tr.dup').length, arch: t.querySelectorAll('tbody tr.arch').length,
      rowClasses: [...new Set(dataRows.flatMap(r => [...r.classList]))],
      fcCols,
      cellFont: r0?.children[1] ? cs(r0.children[1]).fontSize + ' ' + cs(r0.children[1]).color : '',
      zebra: dataRows[1] ? cs(dataRows[1].children[1] || dataRows[1]).backgroundColor : '',
      actBtns: r0 ? [...(r0.lastElementChild?.querySelectorAll('button,a') || [])].map(b => b.getAttribute('aria-label') || b.dataset.tip || txt(b) || b.dataset.act || '?') : [],
      subRows: t.querySelectorAll('tbody tr.sa-sub, tbody tr[class*="sub"]').length,
    };
    const pg = wrap ? wrap.parentElement.querySelector(':scope > .pgr') : scope?.querySelector?.('.pgr');
    const pager = pg && vis(pg) ? {
      text: txt(pg).slice(0, 80), perPage: !!pg.querySelector('[data-act="pgSize"]'), goTo: !!pg.querySelector('[data-pgjump]'),
      pageBtns: pg.querySelectorAll('[aria-label^="Page "]').length, prevNext: !!pg.querySelector('[aria-label="Next page"]'),
    } : null;
    const empty = wrap ? txt(wrap.querySelector('.tbl-empty, .py-16')) : '';
    const r = t.getBoundingClientRect();
    return {
      cls: t.className, key, inShadow, chain: chain.slice(0, 5),
      variant: t.closest('.tbl-compact') ? 'compact' : t.closest('.np-tcard') ? 'full(np-tcard)' : tb ? 'full' : (t.classList.contains('tbl') ? 'bare' : 'other'),
      toolbar: tbInfo, head, body, pager, empty,
      size: Math.round(r.width) + 'x' + Math.round(r.height), scrollW: wrap ? wrap.scrollWidth + '/' + wrap.clientWidth : '',
      border: wrap ? cs(wrap).borderTopWidth + ' ' + cs(wrap).borderRadius : '',
      bulkbar: !!document.querySelector('#bulkbar'),
    };
  });
};

const tabList = () => {
  const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const main = document.querySelector('#page') || document.body;
  const groups = [];
  main.querySelectorAll('.tabrow, .ptabs-f, [role=tablist]').forEach((g, gi) => {
    const btns = [...g.querySelectorAll('button, a')].filter(vis);
    if (btns.length) groups.push(btns.map(b => (b.innerText || '').replace(/\s+/g, ' ').trim()));
  });
  // pill tabs (data-act ends with Tab) not inside a tabrow
  const pills = [...main.querySelectorAll('[data-act$="Tab"],[data-act="ptab2"],[data-act="ptab"]')].filter(b => vis(b) && !b.closest('.tabrow, .ptabs-f, [role=tablist]'));
  const byAct = {}; pills.forEach(b => { (byAct[b.dataset.act] ??= []).push((b.innerText || '').replace(/\s+/g, ' ').trim()); });
  return { groups, pills: byAct };
};

(async () => {
  const { browser, page, errs } = await open('leads');
  const routes = await page.evaluate(() => Object.keys(ROUTES));
  const out = []; const seen = new Set();
  const rec = async (route, tab, shot) => {
    const tables = await page.evaluate(collect);
    out.push({ route, tab, n: tables.length, tables });
    if (shot && tables.length) await page.screenshot({ path: `shots/${shot}.png` });
  };
  const clickTab = async (sel, i) => page.evaluate(([sel, i]) => {
    const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
    const main = document.querySelector('#page') || document.body;
    const btns = [...main.querySelectorAll(sel)].filter(vis); if (!btns[i]) return null; btns[i].click(); return (btns[i].innerText || '').replace(/\s+/g, ' ').trim();
  }, [sel, i]);
  for (const r of routes) {
    await go(page, r, 1300);
    const hash = await page.evaluate(() => location.hash);
    const slug = r.replace(/\W+/g, '_');
    await rec(r, '', 'r_' + slug);
    const tl = await page.evaluate(tabList);
    out[out.length - 1].tabs = tl; out[out.length - 1].hash = hash;
    // level-1 tabs
    const SEL1 = '.tabrow button, .ptabs-f button, [role=tablist] button';
    const n1 = tl.groups.flat().length;
    for (let i = 0; i < n1 && i < 24; i++) {
      await go(page, r, 500);
      const name = await clickTab(SEL1, i); if (name == null) continue;
      await page.waitForTimeout(700);
      await rec(r, name, 'r_' + slug + '__' + String(name).replace(/\W+/g, '_').slice(0, 30));
      // level-2 pill tabs under this tab
      const SEL2 = '[data-act$="Tab"]:not(.tabrow *):not(.ptabs-f *):not([role=tablist] *)';
      const n2 = await page.evaluate(sel => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }; return [...(document.querySelector('#page') || document.body).querySelectorAll(sel)].filter(vis).length; }, SEL2);
      for (let j = 0; j < n2 && j < 8; j++) {
        const nm2 = await clickTab(SEL2, j); if (nm2 == null) continue;
        await page.waitForTimeout(500);
        await rec(r, name + ' › ' + nm2, 'r_' + slug + '__' + String(name).replace(/\W+/g, '_').slice(0, 20) + '__' + String(nm2).replace(/\W+/g, '_').slice(0, 20));
      }
    }
    if (!n1) {
      const SEL2 = '[data-act$="Tab"]';
      const n2 = await page.evaluate(sel => { const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }; return [...(document.querySelector('#page') || document.body).querySelectorAll(sel)].filter(vis).length; }, SEL2);
      for (let j = 0; j < n2 && j < 10; j++) {
        const nm2 = await clickTab(SEL2, j); if (nm2 == null) continue;
        await page.waitForTimeout(600);
        await rec(r, '› ' + nm2, 'r_' + slug + '__p_' + String(nm2).replace(/\W+/g, '_').slice(0, 20));
      }
    }
  }
  fs.writeFileSync('crawl.json', JSON.stringify({ routes, out, errs }, null, 1));
  console.log('routes', routes.length, 'states', out.length, 'with tables', out.filter(o => o.n).length, 'errs', errs.length, errs.slice(0, 5));
  await browser.close();
})();
