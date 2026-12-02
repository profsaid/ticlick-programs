module.exports=async T=>{const {ev,W,log,shot,p}=T;
const go=async h=>{await ev(h=>{location.hash='#'+h},h);await W(1000)};
const esc=async()=>{await p.keyboard.press('Escape');await W(250)};
const heads=()=>ev(()=>[...document.querySelectorAll('#page thead th')].map(t=>t.textContent.trim()).filter(Boolean));
// ---- f
await go('leads');
const H=await heads();log('f: Follow-up Status col gone:',!H.includes('Follow-up Status'));
log('f: dots vs data (first 25 rows):',await ev(()=>{let ok=0,bad=[];document.querySelectorAll('#page tbody tr').forEach(tr=>{const r=S.leads.find(x=>x.id===tr.dataset.id);if(!r)return;const d=tr.querySelector('.fu-dot');const exp=fuDotOf(r);const got=d?(d.className.includes('red')?'red':'blue'):null;(got===(exp?.c||null))?ok++:bad.push(r.id)});return ok+' ok, bad: '+bad.join(',')}));
log('f: dots shown red/blue:',await ev(()=>document.querySelectorAll('#page .fu-dot.bg-red-600').length+'/'+document.querySelectorAll('#page .fu-dot.bg-blue-600').length));
await ev(()=>{const d=document.querySelector('#page .fu-dot');d?.scrollIntoView({inline:'center',block:'center'})});await W(200);
await p.hover('#page .fu-dot');await W(400);await shot('b2_f_dot');
log('f: tip',await ev(()=>document.querySelector('#page .fu-dot').dataset.tip));
// filter panel keeps Follow-up status
await ev(()=>[...document.querySelectorAll('#page button')].find(x=>/^Filter/.test(x.textContent.trim())).click());await W(400);
const has=await ev(()=>!!document.querySelector('[data-ff="x:fus"],[data-ff=fus]'));log('f: panel has Follow-up status:',has);
if(has){await ev(()=>{const b=document.querySelector('[data-ff="x:fus"],[data-ff=fus]');b.scrollIntoView({block:'center'});b.click()});await W(300);
 await ev(()=>{const i=[...document.querySelectorAll('.ff-menu [data-fv]')].find(x=>x.dataset.fv==='Overdue');i.click()});await W(500);await esc();
 log('f: Overdue filter -> rows all red:',await ev(()=>VIS.leads.length+' rows, all overdue: '+VIS.leads.every(r=>leadFuSt(r)==='Overdue')+', all red dot: '+VIS.leads.slice(0,25).every(r=>fuDotOf(r)?.c==='red')));
 await ev(()=>document.querySelector('#page .fchips [data-act=fChipX]')?.click());await W(300);}
// ---- ag: partner notes in the pop-up
const pr=await ev(()=>{const r=S.leads.find(r=>!r.archived&&pxNotes(r).some(n=>n.role==='partner'));return r?r.id:null});const sr=await ev(()=>S.leads.find(r=>!r.archived&&fcGet(r,'screen')).id);log('ag: lead with partner note',pr,await ev(()=>S.leads.filter(r=>pxNotes(r).some(n=>n.role==='partner')).length));
await ev(id=>{const r=S.leads.find(x=>x.id===id);const i=S.leads.filter(x=>!x.archived).indexOf(r);PG.leads=Math.floor(i/25)+1;render()},pr);await W(500);
await ev(id=>{const b=document.querySelector(`#page [data-act=cellNote][data-id="${id}"]:not([data-kind])`);b.scrollIntoView({inline:'center',block:'center'});b.click()},pr);await W(500);await shot('b2_ag_pop');
log('ag pop:',await ev(()=>{const P=[...document.querySelectorAll('.np')].pop();return [...P.querySelectorAll('.nrow')].map(x=>x.innerText.split('\n')[0]+' | '+x.innerText.split('\n')[1]+' | kebab:'+!!x.querySelector('[data-nmenu]')).join(' || ')}));
await esc();
// meeting notes partner
const mp=await ev(()=>{const r=S.leads.find(r=>mnNotes(r).some(n=>n.role==='partner'));return r?.id});log('ag: meeting partner note lead',mp);
// ---- af: meeting notes pop has no search / note-by filter
await ev(()=>{const b=document.querySelector('#page [data-act=cellNote][data-kind=mn]');b.scrollIntoView({inline:'center'});b.click()});await W(400);
log('af: search/filter in pop:',await ev(()=>{const P=[...document.querySelectorAll('.np')].pop();return 'inputs:'+P.querySelectorAll('input:not([type=hidden]):not([type=date])').length+' selects:'+P.querySelectorAll('select').length+' title:'+P.innerText.split('\n')[0]}));await shot('b2_af');await esc();
// side panel Last Notes tab + lead profile notes
await ev(id=>H.pvOpen({dataset:{id}}),pr);await W(600);
await ev(()=>document.querySelector('.pv-drawer [data-act=pvNTab][data-v=last]')?.click());await W(400);
await ev(()=>document.querySelector('.pv-drawer [data-card="Notes & Tasks"]')?.scrollIntoView());await W(200);await shot('b2_ag_pv');
log('ag pv badges:',await ev(()=>[...document.querySelectorAll('.pv-drawer [data-card="Notes & Tasks"] [data-tip^="Written by"]')].map(x=>x.textContent.trim()).join(',')));
// ---- q: interview notes
await ev(()=>H.pvClose());await W(300);await ev(id=>H.pvOpen({dataset:{id}}),sr);await W(600);
await ev(()=>document.querySelector('.pv-drawer [data-card="Screening interview"]')?.scrollIntoView());await W(200);
const hasSi=await ev(()=>!!document.querySelector('.pv-drawer [data-act=siNotes]'));log('q: siNotes button',hasSi);
if(!hasSi){log('q card:',await ev(()=>document.querySelector('.pv-drawer [data-card="Screening interview"]')?.innerText.replace(/\n/g,' | ')))}
else{await p.click('.pv-drawer [data-act=siNotes]');await W(400);
 log('q pop:',await ev(()=>{const P=[...document.querySelectorAll('.np')].pop();return P.innerText.split('\n')[0]+' | followup btn:'+!!P.querySelector('[data-nfu]')}));
 await ev(()=>{const e=document.querySelector('.np [data-ned]');e.innerHTML='Asked about the interview format.'});await p.click('.np [data-ns]');await W(500);
 await ev(()=>document.querySelector('.np [data-nx]')?.click());await W(300);await ev(()=>document.querySelector('.pv-drawer [data-card="Screening interview"]')?.scrollIntoView());await W(200);await shot('b2_q_card');
 log('q card after add:',await ev(()=>document.querySelector('.pv-drawer [data-card="Screening interview"]').innerText.replace(/\n/g,' | ').slice(0,300)));
 log('q separate from lead notes:',await ev(id=>{const r=S.leads.find(x=>x.id===id);return 'si:'+r.si.notes.length+' lead notes has it:'+pxNotes(r).some(n=>/interview format/.test(n.t))},sr));
 // edit + delete with undo
 await p.click('.pv-drawer [data-act=siNotes]');await W(400);
 await p.click('.np [data-nmenu="0"]');await W(200);await p.click('.np [data-ndel="0"]');await W(200);await p.click('.np [data-ndb="0"]');await W(400);
 log('q after delete',await ev(id=>S.leads.find(x=>x.id===id).si.notes.length,sr),await ev(()=>[...document.querySelectorAll('.tst-b,.tst-s')].map(x=>x.innerText.replace(/\n/g,' ')).join('|')));
 await ev(()=>[...document.querySelectorAll('.tst-b button,.tst-s button')].find(b=>/Undo/.test(b.textContent))?.click());await W(400);
 log('q after undo',await ev(id=>S.leads.find(x=>x.id===id).si.notes.length,sr),await ev(()=>document.querySelector('.pv-drawer [data-card="Screening interview"]').innerText.includes('interview format')));
}
await esc();
// lead profile notes tab
await ev(id=>{S.leadId=id;location.hash='#lead'},pr);await W(900);await T.tab('Tasks');await shot('b2_ag_profile');
log('ag profile:',await ev(()=>[...document.querySelectorAll('#page .card')].filter(c=>c.querySelector('[data-tip^="Written by"]')).map(c=>c.querySelector('[data-tip^="Written by"]').textContent.trim()+' kebab:'+!!c.querySelector('[data-act=lpNoteMenu]')).join(' | ')));
};
