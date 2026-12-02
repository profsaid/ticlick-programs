module.exports=async T=>{const {ev,W,log,shot,p}=T;
const go=async h=>{await ev(h=>{location.hash='#'+h},h);await W(1000)};
await go('leads');
await p.locator('#page tbody tr').first().locator('td').nth(2).click({position:{x:8,y:8}});await W(700);
log('row click -> pv?',await ev(()=>!!document.querySelector('.pv-drawer')),await ev(()=>location.hash));
if(!(await ev(()=>!!document.querySelector('.pv-drawer')))){await go('leads');await ev(()=>H.pvOpen({dataset:{id:S.leads[0].id},matches:()=>false},null));await W(700)}
await shot('rv_pv_lead');
log('cards',await ev(()=>[...document.querySelectorAll('.pv-drawer [data-card]')].map(c=>c.dataset.card).join(' / ')));
await ev(()=>document.querySelector('.pv-drawer [data-card="Programs Interested"]')?.scrollIntoView());await W(300);await shot('rv_pv_lead2');
await ev(()=>document.querySelector('.pv-drawer [data-card="Screening interview"]')?.scrollIntoView());await W(300);await shot('rv_pv_lead3');
await ev(()=>document.querySelector('.pv-drawer [data-act=siSched]')?.click());await W(600);await shot('rv_si_online');
log('si',await ev(()=>document.querySelector('#layer')?.innerText.replace(/\n+/g,' | ').slice(0,600)));
await ev(()=>[...document.querySelectorAll('#layer button,#layer label')].find(b=>/^On-?site$/i.test(b.textContent.trim()))?.click());await W(400);await shot('rv_si_onsite');
log('si onsite',await ev(()=>document.querySelector('#layer')?.innerText.replace(/\n+/g,' | ').slice(0,600)));
};
