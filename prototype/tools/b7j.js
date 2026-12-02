module.exports=async T=>{const {ev,W,log,shot,p}=T;
await ev(()=>{location.hash='#leads'});await W(1000);
const open=async()=>{await ev(()=>{const td=[...document.querySelectorAll('#page tbody tr')][0].querySelector('[data-fc=phone]');td.scrollIntoView({inline:'center'});(td.querySelector('.fc-pen')||td.closest('td').querySelector('.fc-pen,[data-act=fcEdit]')).click()});await W(400)};
await open();await shot('b7_phone_open');
log('fields:',await ev(()=>[...document.querySelectorAll('.fc-ed input,.fc-ed button.fc-code')].map(i=>i.className.split(' ')[0]+'='+(i.value||i.getAttribute('aria-label'))).join(' | ')));
// delete code and type +966
await p.fill('.fc-ed .fc-cc','');await p.type('.fc-ed .fc-cc','966');await W(200);
log('typed 966 ->',await ev(()=>document.querySelector('.fc-ed .fc-cc').value+' flag:'+document.querySelector('.fc-ed .fc-code').textContent.trim()));
await shot('b7_phone_966');
await p.keyboard.press('Enter');await W(400);
log('saved:',await ev(()=>JSON.stringify(fcGet(S.leads.filter(r=>!r.archived)[0],'phone'))),'| cell:',await ev(()=>[...document.querySelectorAll('#page tbody tr')][0].querySelector('[data-fc=phone]').innerText));
// unknown code
await open();await p.fill('.fc-ed .fc-cc','');await p.type('.fc-ed .fc-cc','+888');await W(200);
log('unknown flag:',await ev(()=>document.querySelector('.fc-ed .fc-code').getAttribute('aria-label')));await p.keyboard.press('Enter');await W(400);
log('unknown saved:',await ev(()=>JSON.stringify(fcGet(S.leads.filter(r=>!r.archived)[0],'phone'))),'| cell:',await ev(()=>[...document.querySelectorAll('#page tbody tr')][0].querySelector('[data-fc=phone]').innerText));
// empty code -> error
await open();await p.fill('.fc-ed .fc-cc','');await p.press('.fc-ed .fc-in','Enter');await W(300);
log('empty code err:',await ev(()=>document.querySelector('.fc-ed .fc-err')?.textContent));await shot('b7_phone_err');
await p.keyboard.press('Escape');await W(200);
// pick from list still works
await open();await p.click('.fc-ed .fc-code');await W(200);await p.fill('.fc-ed .fc-srch input','germ');await p.keyboard.press('Enter');await W(200);
log('picked:',await ev(()=>document.querySelector('.fc-ed .fc-cc').value));await p.keyboard.press('Escape');
};
