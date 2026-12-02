module.exports=async T=>{const {ev,W,log,shot,p}=T;
await ev(()=>{location.hash='#leads'});await W(1000);
// 1 phone
const open=async()=>{await ev(()=>{const td=[...document.querySelectorAll('#page tbody tr')][0].querySelector('[data-fc=phone]');td.scrollIntoView({inline:'center'});(td.querySelector('.fc-pen')||td.closest('td').querySelector('[data-act=fcEdit]')).click()});await W(400)};
await open();await shot('r2_1_phone');
await p.fill('.fc-ed .fc-in','');await p.press('.fc-ed .fc-in','Enter');await W(300);
log('1 empty number:',await ev(()=>document.querySelector('.fc-ed .fc-err')?.textContent),'| still open',await ev(()=>!!document.querySelector('.fc-ed')));await shot('r2_1_phone_err');
await p.keyboard.press('Escape');await W(200);
log('1 kept:',await ev(()=>JSON.stringify(fcGet(S.leads.filter(r=>!r.archived)[0],'phone'))));
// 6 screen cell -> dialog
await ev(()=>{const c=[...document.querySelectorAll('#page .fc[data-fc=screen]')][0];c.scrollIntoView({inline:'center'});c.click()});await W(400);
log('6 table cell opens:',await ev(()=>document.querySelector('#layer .modal h2,#layer .modal [class*=text-lg],#layer .modal')?.innerText.split('\n')[0]));await shot('r2_6_dialog');
await p.keyboard.press('Escape');await W(300);
// side panel
const id=await ev(()=>{const r=S.leads.find(r=>!r.archived&&fcGet(r,'screen')&&!r.si?.type);return r.id});
await ev(id=>H.pvOpen({dataset:{id},matches:()=>false}),id);await W(800);
await shot('r2_pv_top');
const card=async n=>ev(n=>{const c=[...document.querySelectorAll('#pv-layer [data-card]')].find(e=>e.innerText.includes(n));if(c){c.scrollIntoView();return c.innerText.replace(/\s+/g,' ').slice(0,300)}return 'none'},n);
log('5 programs:',await card('Programs Interested'));await W(200);await shot('r2_5_prog');
await ev(()=>{const c=[...document.querySelectorAll('#pv-layer [data-card]')].find(e=>e.innerText.includes('Programs Interested'));c.querySelector('.fc-all').click()});await W(400);await shot('r2_5_prog_open');
log('5 editor:',await ev(()=>document.querySelector('.fc-ed')?.innerText.slice(0,120).replace(/\s+/g,' ')));
await ev(()=>{const b=[...document.querySelectorAll('.fc-ed [role=option]')].find(b=>b.getAttribute('aria-selected')==='false');b.click()});await W(200);
await p.click('.fc-ed [data-x=apply]');await W(500);
log('5 after add:',await card('Programs Interested'));
log('5 majors:',await card('Majors Interested'));
await ev(()=>{const c=[...document.querySelectorAll('#pv-layer [data-card]')].find(e=>e.innerText.includes('Majors Interested'));c.querySelector('.fc-all').click()});await W(400);await shot('r2_5_maj_open');
await p.keyboard.press('Escape');await W(300);
log('6 card:',await card('Screening interview'));await shot('r2_6_card');
};
