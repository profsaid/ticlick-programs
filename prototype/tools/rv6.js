module.exports=async T=>{const {ev,W,log,shot,p}=T;
await ev(()=>{location.hash='#leads'});await W(1000);
log('majors seeded when',await ev(()=>({majors:(S.T.majors||[]).length,l0:leadMajs(S.leads[0]),of:!!majOf(leadMajs(S.leads[0])[0])})));
await ev(()=>H.pvOpen({dataset:{id:S.leads[3].id},matches:()=>false},null));await W(600);
log('chip',await ev(()=>document.querySelector('.pv-drawer [data-card="Majors Interested"]')?.innerText.replace(/\n+/g,' | ')));
await ev(()=>H.pvClose());await W(300);
// phone edit
await p.locator('#page tbody tr').first().locator('td').nth(3).hover();await W(200);
await ev(()=>{const td=document.querySelectorAll('#page tbody tr')[0].children[3];td.querySelector('[data-act=fcEdit]')?.click()});await W(500);
log('phone ed',await ev(()=>{const m=document.querySelector('.fc-ed,.pop2');if(!m)return 'none';return [...m.querySelectorAll('input,button')].slice(0,6).map(i=>i.tagName+':'+(i.value||i.textContent.trim().slice(0,12))+':'+(i.readOnly?'ro':'')).join(' | ')}));await shot('rv_phone');
};
