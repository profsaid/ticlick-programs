module.exports=async T=>{const {ev,W,log,shot}=T;await ev(()=>{location.hash='#leads/follow-ups'});await W(1200);
log('unres:',await ev(()=>[...document.querySelectorAll('#page thead th')].map(t=>t.innerText.trim()).filter(Boolean).join(' | ')));
log('src/created sample:',await ev(()=>{const r=document.querySelector('#page tbody tr');return r?r.innerText.replace(/\s+/g,' ').slice(0,300):''}));await shot('p9');
await ev(()=>[...document.querySelectorAll('#page button,#page [role=tab]')].find(b=>/^Resolved/.test(b.innerText.trim()))?.click());await W(600);
log('res:',await ev(()=>[...document.querySelectorAll('#page thead th')].map(t=>t.innerText.trim()).filter(Boolean).join(' | ')));};
