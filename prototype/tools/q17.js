module.exports=async T=>{const {ev,W,log,shot}=T;await ev(()=>{location.hash='#leads'});await W(1000);
const id=await ev(()=>{const l=S.leads[0];l.progs=['Travel in Turkey','Engineering in Germany','English in UK','Internship','Camp Counselor','Business in the UK'];leadPaxEnsure(l);return l.id});
await ev(id=>H.pvOpen({dataset:{id},matches:()=>false}),id);await W(600);
log('tags:',await ev(()=>[...document.querySelectorAll('#pv-layer .pv-ptag')].map(b=>b.innerText.trim()+(b.classList.contains('on')?'*':'')).join(' | ')));await shot('q17');
await ev(()=>document.querySelector('#pv-layer .pv-ptag.more').click());await W(300);log('menu:',await ev(()=>document.querySelector('.ddm')?.innerText.replace(/\n+/g,' | ')));
await ev(()=>[...document.querySelectorAll('.ddm button')].find(b=>/Business/.test(b.innerText)).click());await W(500);
log('after pick:',await ev(()=>[...document.querySelectorAll('#pv-layer .pv-ptag')].map(b=>b.innerText.trim()+(b.classList.contains('on')?'*':'')).join(' | ')),await ev(()=>document.querySelector('#pv-layer .pv-tags')?.innerText.replace(/\s+/g,' ')));await shot('q17b');};
