module.exports=async T=>{const {ev,W,log,shot}=T;
// 1 ring on CE Applications
await ev(()=>{location.hash='#applications'});await W(1200);
log('ceApps cells:',await ev(()=>[...document.querySelectorAll('.app-cell')].slice(0,4).map(b=>b.innerText.replace(/\s+/g,' ')).join(' | ')));await shot('q20a');
const id=await ev(()=>document.querySelector('.app-cell').dataset.id);
await ev(()=>document.querySelector('.app-cell').click());await W(300);log('menu:',await ev(()=>document.querySelector('.ddm')?.innerText.replace(/\n+/g,'|')));
await ev(()=>[...document.querySelectorAll('.ddm button')].find(b=>/Withdraw/.test(b.innerText))?.click());await W(400);
log('after:',await ev(id=>document.querySelector(`.app-cell[data-id="${id}"]`)?.innerText.replace(/\s+/g,' '),id));
// 2 CE Tracker Profile stage
await ev(()=>{location.hash='#tracker'});await W(1200);
log('tracker headers:',await ev(()=>[...document.querySelectorAll('thead th')].map(t=>t.innerText.trim()).filter(Boolean).join('|')));
log('tracker cells:',await ev(()=>document.querySelectorAll('.app-cell').length));await shot('q20b');
// side panel
await ev(()=>document.querySelector('.app-cell').closest('tr').querySelector('[data-act=pvOpen]')?.click());await W(600);
log('panel status:',await ev(()=>document.querySelector('#pv-layer .app-cell')?.innerText.replace(/\s+/g,' ')),await ev(()=>[...document.querySelectorAll('#pv-layer .pv-ptag')].map(b=>b.innerText).join('|')));
// 3 one-program lead
await ev(()=>{location.hash='#leads'});await W(1000);
const nm=await ev(()=>{const l=S.leads.find(x=>(x.progs||[]).length===1);if(!l)return 'none';H.pvOpen({dataset:{id:l.id},matches:()=>false});return l.name+' '+l.progs[0]});await W(600);
log('1-prog lead',nm,'tags:',await ev(()=>[...document.querySelectorAll('#pv-layer .pv-ptag')].map(b=>b.innerText+(b.classList.contains('on')?'*':'')).join('|')),'kind',await ev(()=>S.pv.kind));await shot('q20c');
// 4 SA documents
await ev(()=>{location.hash='#sa/documents'});await W(1200);
log('saDocs headers:',await ev(()=>[...document.querySelectorAll('thead th')].slice(0,6).map(t=>t.innerText.trim()).join('|')));
log('assignee filter first?',await ev(()=>filterFields('saDocs').map(f=>f.label).slice(0,3).join('|')));await shot('q20d');};
