// Per-table column matrix: every column, its flags, and the kind of cell it renders (classified from the DOM of the rows shown).
const fs = require('fs');
const { open, go } = require('./lib');
const PAGES = [
  ['leads', null], ['leads/follow-ups', null], ['programs', null], ['sa/programs', null], ['applications', null], ['placements', null], ['tracker', null], ['documents', null],
  ['sa/applications', null], ['sa/school-applications', null], ['sa/documents', null], ['sa/tracker', null], ['sa/schools', null], ['sa/majors', null],
  ['all-placements', null], ['host-companies', null], ['tasks', null], ['universities', null], ['announcements', null],
  ['system-users', 'Staff'], ['system-users', 'Partners'], ['system-users', 'Roles'], ['accounting', 'Invoices'], ['accounting', 'Payments'], ['accounting', 'Products'], ['commissions', null],
  ['reminders', 'All reminders'], ['dashboard', 'Employee'],
];
const classify = () => {
  const t = document.querySelector('#page table.tbl'); if (!t) return null;
  const key = t.querySelector('[data-act="selAll"]')?.dataset.k;
  const cols = COLS[key] || [];
  const ths = [...t.querySelectorAll('thead th')].slice(1);
  const rows = [...t.querySelectorAll('tbody > tr[data-id]')];
  const shownKeys = ths.map(th => th.querySelector('[data-act=sort]')?.dataset.f || th.querySelector('.colf')?.dataset.c || th.querySelector('.col-rz')?.dataset.rz || 'act');
  const kindOf = td => {
    if (!td) return '';
    const k = new Set();
    const fc = td.querySelector('.fc');
    if (fc) { const c = [...fc.classList].filter(x => x.startsWith('fc-') && !['fc-v', 'fc-on', 'fc-saved'].includes(x)); k.add('editable:' + c.join('+')); }
    td.querySelectorAll('[data-act]').forEach(e => { const a = e.dataset.act; if (!['fcEdit', 'fcCopy', 'fcLocked', 'selRow'].includes(a)) k.add('act:' + a); });
    if (td.querySelector('.rank-tag')) k.add('rank-tag');
    if (td.querySelector('.pill')) k.add('pill');
    if (td.querySelector('.fc-pill')) k.add('fc-pill');
    if (td.querySelector('.doc-ico')) k.add('doc-ico');
    if (td.querySelector('.sub2')) k.add('2-line');
    if (td.querySelector('img, [class*="rounded-full"][style*="width"]')) k.add('avatar');
    if (td.querySelector('.tnum')) k.add('tnum');
    if (td.classList.contains('copy-td')) k.add('copy-td');
    if (td.querySelector('[data-tip]')) k.add('tip');
    if (!k.size) k.add(td.querySelector('span,div') ? 'text' : 'plain');
    return [...k].join(' ');
  };
  const out = shownKeys.map((ck, j) => {
    const c = cols.find(x => x.k === ck) || {};
    const kinds = {}; rows.slice(0, 25).forEach(r => { const kd = kindOf(r.children[j + 1]); kinds[kd] = (kinds[kd] || 0) + 1; });
    const sample = rows[0]?.children[j + 1]?.innerText.replace(/\s+/g, ' ').trim().slice(0, 40) || '';
    return { k: ck, label: ths[j].innerText.trim(), w: ths[j].offsetWidth, sort: !!c.sort, filter: !!ths[j].querySelector('.colf'), dateFilter: !!c.dv, notesFilter: !!c.nc, fspec: !!c.fspec, custom: !!c.cx, icon: ths[j].querySelector('.hico')?.dataset.i || '', pinned: ths[j].hasAttribute('data-pin'), kinds, sample };
  });
  const hidden = cols.filter(c => !shownKeys.includes(c.k)).map(c => String(c.label).replace(/<[^>]+>/g, ''));
  return { key, n: out.length, hidden, cols: out, grp: (typeof grpList === 'function' ? grpList(key).map(g => GRP_LBL[g] || g) : []), pageSize: PS[key] || 25, total: document.querySelector('.pgr')?.innerText.match(/of ([\d,]+)/)?.[1] };
};
(async () => {
  const { browser, page, errs } = await open('leads');
  const res = [];
  for (const [r, tab] of PAGES) {
    await go(page, r, 1200);
    if (tab) { const b = page.locator('#page .tabrow button', { hasText: tab }).first(); if (await b.count()) { await b.click(); await page.waitForTimeout(700); } }
    const c = await page.evaluate(classify);
    res.push({ route: r, tab, ...c });
    console.log(r, tab || '', c ? `${c.key} cols=${c.n} hidden=${c.hidden.length} grp=${c.grp.length}` : 'NO TABLE');
  }
  fs.writeFileSync('cols.json', JSON.stringify({ res, errs }, null, 1));
  await browser.close();
})();
