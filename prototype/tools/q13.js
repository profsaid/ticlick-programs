module.exports=async T=>{const {ev,W,log,shot}=T;await ev(()=>{location.hash='#tracker'});await W(1200);
await ev(()=>{const b=[...document.querySelectorAll('#page [data-act=dateAct]')].find(b=>b.classList.contains('bg-red-100'));b.scrollIntoView({block:'center',inline:'center'});b.click()});await W(400);
log('rejected log:',await ev(()=>document.querySelector('.pop2')?.innerText.replace(/\n+/g,' / ')));await shot('q13_rej');
await ev(()=>document.querySelector('.pop2 [data-dpx]').click());
await ev(()=>{const b=[...document.querySelectorAll('#page [data-act=dateAct]')].find(b=>b.classList.contains('bg-yellow-100'));b.scrollIntoView({block:'center',inline:'center'});b.click()});await W(400);
await ev(()=>document.querySelector('.pop2 [data-dpa]').click());await W(400);
await ev(()=>{const b=[...document.querySelectorAll('#page [data-act=dateAct]')].find(b=>/Approved/.test(b.dataset.tip||'')&&b.closest('tr'));});
log('toast:',await ev(()=>[...document.querySelectorAll('.toast,[role=status]')].map(t=>t.innerText.replace(/\s+/g,' ')).join('|')));
// assigned dropdown in side panel
await ev(()=>{location.hash='#leads'});await W(900);
const id=await ev(()=>S.leads.find(r=>!r.assigned||r.assigned==='—')?.id||S.leads[0].id);
await ev(id=>{const r=S.leads.find(x=>x.id===id);r.assigned=null;H.pvOpen({dataset:{id},matches:()=>false})},id);await W(600);
log('asg shows:',await ev(()=>document.querySelector('#pv-layer .pv-asg')?.innerText.trim()));
await ev(()=>document.querySelector('#pv-layer .pv-asg .fc').click());await W(300);
log('asg menu:',await ev(()=>!!document.querySelector('.fc-ed .fc-srch input')),await ev(()=>document.querySelector('.fc-ed')?.innerText.replace(/\n+/g,' | ').slice(0,120)));await shot('q13_asg');
log('main info:',await ev(()=>[...document.querySelectorAll('#pv-layer [data-card="Main Info"] .text-sm')].map(e=>e.innerText.replace(/\s+/g,' ')).join(' / ')));
};
