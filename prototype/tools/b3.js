module.exports=async T=>{const {ev,W,log,shot,p}=T;
const go=async h=>{await ev(h=>{location.hash='#'+h},h);await W(1000)};
const toastTxt=()=>ev(()=>[...document.querySelectorAll('.tst-b,.tst-s')].map(x=>x.innerText.replace(/\n/g,' ')).join(' | '));
const undo=async()=>{await ev(()=>[...document.querySelectorAll('.tst-b button,.tst-s button')].find(b=>/Undo/.test(b.textContent))?.click());await W(400)};
const col=async lab=>{await ev(lab=>{const th=[...document.querySelectorAll('#page thead th')].find(t=>t.textContent.trim()===lab);th.scrollIntoView({inline:'center'})},lab);await W(300)};
await go('tracker');
// ---- y invoice
await col('Invoice');await shot('b3_inv');
const rid=await ev(()=>{const b=document.querySelector('#page [data-act=payAdd]');return b.dataset.id});
const before=await ev(id=>{const r=findRow(id).row;const a=invAmt(r);return a.paid+'/'+a.tot+' '+r.invoice},rid);
await p.click(`#page [data-act=payAdd][data-id="${rid}"]`);await W(400);await shot('b3_pay_dlg');
await p.fill('#layer [data-uf=amt]','999999');await ev(()=>[...document.querySelectorAll('#layer .modal button.btn')].pop().click());await W(300);
log('y over-amount error:',await ev(()=>document.querySelector('#layer [role=alert]')?.textContent));await shot('b3_pay_err');
await p.fill('#layer [data-uf=amt]','100');await ev(()=>[...document.querySelectorAll('#layer .modal button.btn')].pop().click());await W(500);
const after=await ev(id=>{const r=findRow(id).row;const a=invAmt(r);return a.paid+'/'+a.tot+' '+r.invoice},rid);
log('y',before,'->',after,'| cell:',await ev(id=>document.querySelector(`#page [data-act=payAdd][data-id="${id}"]`)?.closest('td')?.innerText||'(no + now) '+[...document.querySelectorAll('#page tbody tr')].find(t=>t.dataset.id===id)?.innerText.match(/Paid[^\t\n]*/)?.[0],rid),'| toast:',await toastTxt());
await undo();log('y undo ->',await ev(id=>{const r=findRow(id).row;const a=invAmt(r);return a.paid+'/'+a.tot+' '+r.invoice},rid));
// ---- z dates
await col('Start date');
const dw=await ev(()=>{const b=[...document.querySelectorAll('#page [data-act=dateAct]')].find(b=>/Waiting/.test(b.dataset.tip));return b.dataset.id});
log('z pair same status (25 rows):',await ev(()=>[...document.querySelectorAll('#page tbody tr')].every(tr=>{const b=[...tr.querySelectorAll('[data-act=dateAct]')];return b.length<2||b[0].className===b[1].className})));
await p.click(`#page [data-act=dateAct][data-id="${dw}"][data-dk=end]`);await W(400);await shot('b3_date_pop');
log('z pop:',await ev(()=>[...document.querySelectorAll('.pop2')].pop()?.innerText.replace(/\n+/g,' | ')));
await p.click('.pop2 [data-dpr]');await W(200);await p.click('.pop2 [data-dprj]');await W(300);
log('z empty reason alert:',await ev(()=>document.querySelector('.pop2 [role=alert]')?.textContent));await shot('b3_date_rej');
await p.fill('.pop2 [data-dpwhy]','Host season starts in July');await p.click('.pop2 [data-dprj]');await W(500);
log('z after reject both red:',await ev(id=>[...document.querySelectorAll(`#page [data-act=dateAct][data-id="${id}"]`)].map(b=>b.className.match(/bg-(red|green|yellow)/)[1]+':'+b.dataset.tip).join(' / '),dw),'|',await toastTxt());
await undo();
await p.click(`#page [data-act=dateAct][data-id="${dw}"][data-dk=start]`);await W(300);await p.click('.pop2 [data-dpa]');await W(500);
log('z approve both green:',await ev(id=>[...document.querySelectorAll(`#page [data-act=dateAct][data-id="${id}"]`)].map(b=>b.className.match(/bg-(red|green|yellow)/)[1]).join('/'),dw));
// ---- w placement
await col('Placement');await shot('b3_pl');
const wa=await ev(()=>{const b=document.querySelector('#page [data-act=plOpen]');if(!b)return null;const r=findRow(b.dataset.id).row;return [b.dataset.id,plView(r).items.findIndex(x=>x.st==='Pending')]});
log('w states on page:',await ev(()=>[...new Set([...document.querySelectorAll('#page tbody tr')].map(tr=>plState(findRow(tr.dataset.id).row)))].join(', ')));
log('w mixed waiting lines:',await ev(()=>{const r=[...document.querySelectorAll('#page tbody tr')].map(tr=>findRow(tr.dataset.id).row).find(r=>plState(r)==='Waiting approval'&&plView(r).items.some(x=>x.st==='Rejected'));return r?plView(r).items.map(x=>x.host+':'+x.st).join(', '):'none'}));
await p.click(`#page [data-act=plOpen][data-id="${wa[0]}"]`);await W(300);await shot('b3_pl_menu');
await p.click(`.pop2 [data-pla="${wa[1]}"]`);await W(500);
log('w approve ->',await ev(id=>JSON.stringify(plView(findRow(id).row)),wa[0]),await toastTxt());
await undo();log('w undo ->',await ev(id=>plState(findRow(id).row),wa[0]));
// reject all three
await ev(id=>{const r=findRow(id).row;plView(r).items.forEach(x=>x.st='Pending');render()},wa[0]);await W(300);
await p.click(`#page [data-act=plOpen][data-id="${wa[0]}"]`);await W(300);for(let j=0;j<3;j++){await p.click(`.pop2 [data-plr="${j}"]`);await W(300);}
log('w all rejected ->',await ev(id=>plState(findRow(id).row),wa[0]));await shot('b3_pl_rej');
// reopen from Rejected -> dialog
await p.click(`#page [data-act=plReopen][data-id="${wa[0]}"]`);await W(300);await ev(()=>document.querySelector('.ddm button').click());await W(400);
log('w reopen opens dialog:',await ev(()=>document.querySelector('#layer .modal')?.getAttribute('aria-label')));
await ev(()=>document.querySelector('#layer [data-plc]').click());await W(200);await ev(()=>[...document.querySelectorAll('#layer .modal button.btn')].pop().click());await W(500);
log('w after reassign ->',await ev(id=>plState(findRow(id).row),wa[0]));
// ---- ae bulk
const ids=await ev(()=>[...document.querySelectorAll('#page tbody tr')].slice(0,6).map(t=>t.dataset.id));
for(let i=0;i<6;i++){await p.locator('#page tbody tr').nth(i).locator('input[type=checkbox]').check();}
await W(300);await p.click('#bulkbar [data-act=paxMore]');await W(300);await ev(()=>[...document.querySelectorAll('.ddm button')].find(b=>/Assign placements/.test(b.textContent)).click());await W(400);await shot('b3_ae_dlg');
log('ae dlg:',await ev(()=>document.querySelector('#layer .modal').innerText.replace(/\n+/g,' | ').slice(0,300)));
log('ae button disabled before choosing:',await ev(()=>[...document.querySelectorAll('#layer .modal button.btn')].pop().disabled));
await p.fill('#layer [data-plq]','camp');await W(200);log('ae search camp ->',await ev(()=>document.querySelectorAll('#layer [data-plc]').length));
await p.fill('#layer [data-plq]','');await W(200);
await ev(()=>{const c=document.querySelectorAll('#layer [data-plc]');c[0].click()});await W(150);await ev(()=>{const c=document.querySelectorAll('#layer [data-plc]');c[2].click()});await W(150);
log('ae button label:',await ev(()=>[...document.querySelectorAll('#layer .modal button.btn')].pop().textContent));await shot('b3_ae_sel');
const pre=await ev(ids=>ids.map(id=>plState(findRow(id).row)),ids);
await ev(()=>[...document.querySelectorAll('#layer .modal button.btn')].pop().click());await W(500);
const post=await ev(ids=>ids.map(id=>plState(findRow(id).row)),ids);
log('ae before',pre.join(','),'\n   after ',post.join(','),'\n   toast',await toastTxt());
await undo();log('ae undo ->',(await ev(ids=>ids.map(id=>plState(findRow(id).row)),ids)).join(','));
// ---- placements page same component
await go('placements');await col('Status');await shot('b3_place_page');
log('placements page status cells interactive:',await ev(()=>document.querySelectorAll('#page [data-act=plItem],#page [data-act=plAssign1],#page [data-act=plReopen]').length));
};
