module.exports=async T=>{const {ev,W,log,shot,p}=T;
const go=async h=>{await ev(h=>{location.hash='#'+h},h);await W(1000)};
await go('applications');
log('b cols:',await ev(()=>[...document.querySelectorAll('#page thead th')].map(t=>t.textContent.trim()).filter(Boolean).join(' · ')));
await ev(()=>{const th=[...document.querySelectorAll('#page thead th')].find(t=>t.textContent.trim()==='Age');th.scrollIntoView({inline:'center'})});await W(200);await shot('b6_apps');
log('b sample row:',await ev(()=>document.querySelector('#page tbody tr').innerText.replace(/\n+/g,' | ').slice(0,300)));
// aa
await go('tracker');
const tabCount=await ev(()=>document.querySelector('#page .tabrow button.on')?.textContent);
await ev(()=>[...document.querySelectorAll('#page button')].find(x=>/^Filter/.test(x.textContent.trim())).click());await W(400);
log('aa panel order:',await ev(()=>[...document.querySelectorAll('[data-ff]')].map(b=>b.closest('.ff').querySelector('.ff-lbl')?.textContent).join(' › ')));
await shot('b6_panel');
await ev(()=>document.querySelector('[data-ff=stg]').click());await W(300);
for(const v of ['Ticket','Visa'])await ev(v=>[...document.querySelectorAll('.ff-menu [data-fv]')].find(x=>x.dataset.fv===v).click(),v);await W(400);
await p.keyboard.press('Escape');await W(300);
log('aa rows stages:',await ev(()=>[...new Set(VIS.ceTrack.map(r=>r.stage))].join(',')+' n='+VIS.ceTrack.length+' | tab on: '+(document.querySelector('#page .tabrow button.on')?.textContent||'none')));
await shot('b6_stg');
// click a tab clears
await ev(()=>document.querySelector('#page .tabrow button[data-v=Interview]').click());await W(400);
log('aa tab click ->',await ev(()=>[...new Set(VIS.ceTrack.map(r=>r.stage))].join(',')+' | toast '+[...document.querySelectorAll('.tst-s')].map(x=>x.innerText).join('|')));
// stage filter names on Interview
await ev(()=>[...document.querySelectorAll('#page button')].find(x=>/^Filter/.test(x.textContent.trim())).click());await W(400);
log('aa Interview stage filters:',await ev(()=>filterFields('ceTrack').filter(f=>/^x:c_st/.test(f.id)).map(f=>f.label).join(', ')));
};
