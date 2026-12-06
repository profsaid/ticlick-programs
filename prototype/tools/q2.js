module.exports=async T=>{const {ev,W,log,shot,p}=T;const cols=()=>ev(()=>[...document.querySelectorAll('#page thead th')].map(t=>t.innerText.trim()).filter(Boolean).join(' | '));
await ev(()=>{location.hash='#leads/follow-ups'});await W(1000);log('FU:',await cols());
await ev(()=>{location.hash='#leads'});await W(1000);log('screen cells:',await ev(()=>[...document.querySelectorAll('#page .fc[data-fc=screen]')].map(c=>c.innerText.trim()).filter(Boolean).slice(0,3).join(' | ')));
await ev(()=>{location.hash='#tracker'});await W(1200);log('Tracker:',await cols());
log('invoice:',await ev(()=>[...new Set([...document.querySelectorAll('#page td .inv-add')].map(b=>b.parentElement.innerText.trim()))].slice(0,4).join(' | ')),await ev(()=>[...document.querySelectorAll('#page td span[data-tip^="Paid"],#page td span[data-tip^="Unpaid"],#page td span[data-tip^="Partially"]')].slice(0,3).map(e=>e.innerText+'('+e.dataset.tip+')').join(' | ')));
log('pl cells:',await ev(()=>[...new Set([...document.querySelectorAll('#page .pl-cell')].map(c=>c.innerText.trim()+(c.querySelector('[data-act]')?'*':'')))].join(' | ')));
log('dates:',await ev(()=>[...new Set([...document.querySelectorAll('#page [data-act=dateAct]')].map(c=>c.innerText.trim()))].slice(0,4).join(' | ')));
await ev(()=>{const a=document.querySelector('#page [data-plcard]');a.scrollIntoView({block:'center',inline:'center'})});await W(300);
await ev(()=>document.querySelector('#page [data-plcard]').dispatchEvent(new MouseEvent('mouseover',{bubbles:true})));await W(300);
log('hover card:',await ev(()=>document.querySelector('.pl-hover')?.innerText.replace(/\n/g,' / ')));await shot('q2_hover');
await ev(()=>document.body.dispatchEvent(new MouseEvent('mouseover',{bubbles:true})));
// unassigned does nothing
await ev(()=>{const b=[...document.querySelectorAll('#page .pl-pill')].find(b=>/Unassigned/.test(b.innerText));b?.click()});await W(300);log('unassigned click opens:',await ev(()=>!!document.querySelector('#layer .overlay,.pop2:not(.pl-hover)')));
// waiting popover
await ev(()=>{const b=document.querySelector('#page [data-act=plOpen]');b.scrollIntoView({block:'center',inline:'center'});b.click()});await W(400);log('waiting pop:',await ev(()=>document.querySelector('.pop2')?.innerText.replace(/\n+/g,' / ').slice(0,300)));await shot('q2_wait');
await p.keyboard.press('Escape');await W(200);
// add dates
await ev(()=>{const b=[...document.querySelectorAll('#page [data-act=dateAct]')].find(b=>/Add dates/.test(b.innerText));b.scrollIntoView({block:'center',inline:'center'});b.click()});await W(400);await shot('q2_add');
await ev(()=>{const a=document.querySelector('.pop2 [data-dps]'),b=document.querySelector('.pop2 [data-dpe]');a.value='2027-06-03';b.value='2027-09-20';document.querySelector('.pop2 [data-dpsave]').click()});await W(400);
log('after add:',await ev(()=>[...document.querySelectorAll('#page [data-act=dateAct]')].map(c=>c.innerText.trim()).filter(t=>/03 Jun/.test(t)).join('|')));
// edit existing waiting
await ev(()=>{const b=[...document.querySelectorAll('#page [data-act=dateAct]')].find(b=>b.classList.contains('bg-yellow-100'));b.scrollIntoView({block:'center',inline:'center'});b.click()});await W(400);
log('waiting date pop:',await ev(()=>document.querySelector('.pop2')?.innerText.replace(/\n+/g,' / ')));
await ev(()=>document.querySelector('.pop2 [data-dpedit]').click());await W(300);await shot('q2_edit');
await ev(()=>{document.querySelector('.pop2 [data-dps]').value='2027-06-10';document.querySelector('.pop2 [data-dpsave]').click()});await W(400);
log('after edit:',await ev(()=>[...document.querySelectorAll('#page [data-act=dateAct]')].map(c=>c.innerText.trim()+':'+c.className.match(/bg-\w+-100/)?.[0]).filter(t=>/10 Jun/.test(t)).join('|')));
// placements host
await ev(()=>{location.hash='#placements'});await W(1200);
log('host col:',await ev(()=>{const th=[...document.querySelectorAll('#page thead th')];const i=th.findIndex(t=>t.innerText.trim()==='Host company');return [...document.querySelectorAll('#page tbody tr')].slice(0,6).map(tr=>tr.children[i]?.innerText.trim()).join(' | ')}));
// docs assignee
await ev(()=>{location.hash='#documents'});await W(1000);
log('docs filter:',await ev(()=>filterFields('ceDocs').map(f=>f.label).slice(0,3).join(', ')),await ev(()=>filterFields('ceDocs')[0].vals.join(',')));
await ev(()=>{const f=filterFields('ceDocs')[0];f.set.add('Aya Alaa');render()});await W(300);
log('docs rows w/ filter:',await ev(()=>document.querySelectorAll('#page tbody tr').length),await ev(()=>PAX.filter(r=>r.assigned==='Aya Alaa'&&ceProg(r)).length),'chip:',await ev(()=>document.querySelector('#page .fchips')?.innerText.replace(/\s+/g,' ')));
await ev(()=>{S.cf.asg.clear();render()});
// side panel assigned
await ev(()=>{location.hash='#leads'});await W(1000);
const id=await ev(()=>S.leads.find(r=>!r.archived).id);
await ev(id=>H.pvOpen({dataset:{id},matches:()=>false}),id);await W(700);
await ev(()=>document.querySelector('#pv-layer .pv-asg .fc').click());await W(400);
log('asg editor:',await ev(()=>!!document.querySelector('.fc-ed')),await ev(()=>document.querySelector('.fc-ed')?.innerText.replace(/\n+/g,' | ').slice(0,150)));await shot('q2_asg');
await ev(()=>[...document.querySelectorAll('.fc-ed [role=option]')].find(o=>/Aya Alaa/.test(o.innerText)).click());await W(500);
log('asg now:',await ev(()=>document.querySelector('#pv-layer .pv-asg')?.innerText.trim()),await ev(id=>S.leads.find(r=>r.id===id).assigned||fcGet(S.leads.find(r=>r.id===id),'assigned'),id));
};
