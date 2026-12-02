module.exports=async T=>{const {ev,W,log,shot,p}=T;
const go=async h=>{await ev(h=>{location.hash='#'+h},h);await W(1000)};
const esc=async()=>{await p.keyboard.press('Escape');await W(250)};
await go('leads');
// (j)
await ev(()=>{const bs=[...document.querySelectorAll('#page tbody tr:first-child [data-act=fcEdit]')];bs[1]?.click()});await W(500);
log('j',await ev(()=>{const m=[...document.querySelectorAll('.pop2,.fc-pop,[data-fcp]')].pop();return m?m.innerHTML.replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').slice(0,200)+' || inputs:'+[...m.querySelectorAll('input')].map(i=>i.value+'/'+(i.getAttribute('aria-label')||i.placeholder)).join(';'):'no pop'}));
await shot('rv_phone');await esc();
// tracker filter panel (aa)
await go('tracker');
await ev(()=>document.querySelector('#page [data-act=cfPanel]').click());await W(500);
log('aa',await ev(()=>{const P=[...document.querySelectorAll('.pop2,[role=dialog]')].pop();return P.innerText.replace(/\n+/g,' | ').slice(0,500)}));await shot('rv_trk_filter');await esc();
await go('documents');await ev(()=>document.querySelector('#page [data-act=cfPanel]').click());await W(500);
log('u',await ev(()=>{const P=[...document.querySelectorAll('.pop2,[role=dialog]')].pop();return P.innerText.replace(/\n+/g,' | ').slice(0,500)}));await esc();
await go('placements');await ev(()=>document.querySelector('#page [data-act=cfPanel]').click());await W(500);
log('v',await ev(()=>{const P=[...document.querySelectorAll('.pop2,[role=dialog]')].pop();return P.innerText.replace(/\n+/g,' | ').slice(0,500)}));await esc();
// tracker: placement cell interactions (w), date (z)
await go('tracker');
log('w',await ev(()=>{const i=[...document.querySelectorAll('#page thead th')].findIndex(t=>t.textContent.trim()==='Placement');const cells=[...document.querySelectorAll('#page tbody tr')].map(r=>r.children[i]);return 'interactive els in placement cells: '+cells.reduce((a,c)=>a+c.querySelectorAll('button,[data-act],[role=button]').length,0)+' | '+[...new Set(cells.map(c=>c.innerText.split('\n')[0]))].join(' / ')}));
await ev(()=>{const i=[...document.querySelectorAll('#page thead th')].findIndex(t=>t.textContent.trim()==='Placement');document.querySelectorAll('#page thead th')[i].scrollIntoView({inline:'center'})});await W(300);await shot('rv_trk_plc');
// (ae)
await p.locator('#page tbody tr').nth(0).locator('input[type=checkbox]').click();await p.locator('#page tbody tr').nth(1).locator('input[type=checkbox]').click();await W(300);
await p.click('#bulkbar [data-act=paxMore]');await W(300);await shot('rv_more');
await ev(()=>[...document.querySelectorAll('.pop2 button,[role=menuitem]')].find(b=>/Assign placements/.test(b.textContent))?.click());await W(600);
log('ae',await ev(()=>({modal:!!document.querySelector('#layer .modal,#layer [role=dialog]'),toast:[...document.querySelectorAll('.tst-b,.tst-s')].map(x=>x.innerText.replace(/\n/g,' ')).join('|')})));await shot('rv_assign');
};
