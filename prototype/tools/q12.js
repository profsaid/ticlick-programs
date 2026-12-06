module.exports=async T=>{const {ev,W,log,shot,p}=T;
await ev(()=>{location.hash='#leads'});await W(1200);
const one=async(code)=>{const id=await ev(c=>S.leads.find(r=>r.code===c).id,code);await ev(id=>H.pvOpen({dataset:{id},matches:()=>false}),id);await W(600);
 return await ev(()=>[...document.querySelectorAll('#pv-layer .pv-ptag')].map(b=>b.innerText+(b.classList.contains('on')?'*':'')).join(' | '))};
log('Omar:',await one('#9847253'));await shot('q12_omar');
await ev(()=>document.querySelectorAll('#pv-layer .pv-ptag')[2].click());await W(500);
log(' SA tab:',await ev(()=>document.querySelector('#pv-layer .pv-tags')?.innerText.replace(/\s+/g,' ')),await ev(()=>[...document.querySelectorAll('#pv-layer [data-card]')].map(c=>c.dataset.card).slice(0,5).join(',')),'nav:',await ev(()=>document.querySelector('#pv-layer .tabular-nums')?.innerText));await shot('q12_sa');
await ev(()=>document.querySelectorAll('#pv-layer .pv-ptag')[1].click());await W(500);
log(' CE tab:',await ev(()=>document.querySelector('#pv-layer .pv-tags')?.innerText.replace(/\s+/g,' ')));
log('Karim:',await one('#9847401'));
// enroll a lead with 1 program into a second -> tabs
const id=await ev(()=>S.leads.find(r=>!r.archived&&r.progs?.length===1).id);
await ev(id=>{const r=S.leads.find(x=>x.id===id);r.progs.push(EXP.find(p=>!r.progs.includes(p)));leadPaxEnsure(r)},id);
await ev(id=>H.pvOpen({dataset:{id},matches:()=>false}),id);await W(500);
log('after enroll:',await ev(()=>[...document.querySelectorAll('#pv-layer .pv-ptag')].map(b=>b.innerText).join(' | ')));
// open participant record from tracker -> tabs
await ev(()=>H.pvClose());await ev(()=>{location.hash='#tracker'});await W(1000);
const pid=await ev(()=>S.leads[0].pax['Travel in Turkey']);
await ev(id=>H.pvOpen({dataset:{id},matches:()=>false}),pid);await W(600);
log('tracker pax:',await ev(()=>[...document.querySelectorAll('#pv-layer .pv-ptag')].map(b=>b.innerText+(b.classList.contains('on')?'*':'')).join(' | ')));
};
