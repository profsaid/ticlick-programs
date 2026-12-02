module.exports=async T=>{const {ev,W,log,shot,p}=T;
await ev(()=>{location.hash='#leads'});await W(900);
const id=await ev(()=>S.leads[1].id);await ev(id=>H.pvOpen({dataset:{id}}),id);await W(600);
await p.click('.pv-drawer .pv-tags [data-fc=status]');await W(300);await shot('b4_status2');
await ev(()=>[...document.querySelectorAll('[role=option],[data-o]')].find(x=>x.textContent.trim()==='Interested')?.click());await W(400);
log('after pick: panel',await ev(()=>document.querySelector('.pv-drawer .pv-tags').innerText.replace(/\n/g,' ')),'| table',await ev(id=>[...document.querySelectorAll('#page tbody tr')].find(t=>t.dataset.id===id)?.innerText.includes('Interested'),id),'| toast',await ev(()=>[...document.querySelectorAll('.tst-b,.tst-s')].map(x=>x.innerText.replace(/\n/g,' ')).join('|')));
// leads table status cell + status filter look
await ev(()=>H.pvClose());await W(300);
await ev(()=>{const th=[...document.querySelectorAll('#page thead th')].find(t=>t.textContent.trim()==='Status');th.scrollIntoView({inline:'center'});th.querySelector('[data-act=colFilt]').click()});await W(400);await shot('b4_status_filter');
};
