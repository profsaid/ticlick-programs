module.exports=async T=>{const {ev,W,log,shot}=T;
for(const h of ['sa/tracker','sa/documents','sa/applications','sa/school-applications','placements']){
 await ev(h=>{location.hash='#'+h},h);await W(900);
 log(h,'|',await ev(()=>[...document.querySelectorAll('#page thead th')].map(t=>t.textContent.trim()).filter(Boolean).join(' · ')));
 await shot('s2_'+h.replace(/\//g,'_'));}
// placements bulk more
await ev(()=>document.querySelector('#page tbody input[type=checkbox]')?.click());await W(300);
log('plMore',await ev(()=>!!document.querySelector('#page [data-act=paxMore][data-k=cePlace]')));
// tracker side panel
await ev(()=>{location.hash='#tracker'});await W(900);
await ev(()=>document.querySelector('#page [data-act=pvOpen]').click());await W(600);
log('pvStage',await ev(()=>!!document.querySelector('.pv-drawer .pv-fc')));
await ev(()=>{const b=[...document.querySelectorAll('.pv-drawer *')].find(e=>/^Payments$/.test(e.textContent.trim()));b?.scrollIntoView()});await W(300);await shot('s2_pv_pay');
log('pay',await ev(()=>{const t=document.querySelector('.pv-drawer').innerText;const i=t.indexOf('Payments');return t.slice(i,i+120).replace(/\n/g,' | ')}));
log('plc',await ev(()=>{const t=document.querySelector('.pv-drawer').innerText;const i=t.indexOf('Placements');return t.slice(i,i+200).replace(/\n/g,' | ')}));
await ev(()=>document.querySelector('[data-act=pvClose]').click());await W(300);
// lead full profile
await ev(()=>{location.hash='#lead'});await W(900);
log('leadTabs',await ev(()=>[...document.querySelectorAll('.ptabs-f button')].map(b=>b.textContent.trim()).join(',')));
log('enroll',await ev(()=>!!document.querySelector('[data-act=leadEnroll]')),'copy',await ev(()=>document.querySelector('#page .cp-btn')?.dataset.copy));
await T.tab('Majors Interested');await shot('s2_lead_maj');
log('majRows',await ev(()=>document.querySelectorAll('#page tbody tr').length));
await ev(()=>document.querySelector('#page [data-act=pvMajDel]')?.click());await W(500);
log('majRows after del',await ev(()=>document.querySelectorAll('#page tbody tr').length));
await T.tab('Tasks');await shot('s2_lead_notes');
log('badges',await ev(()=>[...document.querySelectorAll('#page [data-tip^="Written by"]')].length));
};
