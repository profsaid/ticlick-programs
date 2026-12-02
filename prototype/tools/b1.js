module.exports=async T=>{const {ev,W,log,shot,p}=T;
const go=async h=>{await ev(h=>{location.hash='#'+h},h);await W(1000)};
const esc=async()=>{await p.keyboard.press('Escape');await W(250)};
const openCF=async lab=>{await ev(lab=>{const th=[...document.querySelectorAll('#page thead th')].find(t=>t.textContent.trim()===lab);th.scrollIntoView({inline:'center'});th.querySelector('[data-act=colFilt]').click()},lab);await W(400)};
const popTxt=()=>ev(()=>[...document.querySelectorAll('.pop2')].pop()?.innerText.replace(/\n+/g,' | '));
const cnt=()=>ev(()=>document.querySelector('#page').innerText.match(/of ([\d,]+)/)?.[1]);
const panel=async()=>{await ev(()=>[...document.querySelectorAll('#page button')].find(x=>/^Filter/.test(x.textContent.trim())||x.dataset.act==='cfPanel').click());await W(500);const t=await ev(()=>[...document.querySelectorAll('.pop2,[role=dialog]')].pop().innerText.replace(/\n+/g,' | '));await esc();return t};
// c: Leads — both notes columns, same pop-up
await go('leads');
for(const l of ['Lead Notes','Meetings Note']){await openCF(l);log('c',l,'|',await popTxt());await shot('b1_'+l.replace(' ','_'));await esc();}
// g: number of notes on Lead Notes: Exactly 2
const before=await cnt();
await openCF('Lead Notes');
await p.selectOption('.pop2 [data-ncop]','eq');await p.fill('.pop2 [data-ncv]','2');await p.click('.pop2 [data-ncgo]');await W(600);
const after=await cnt();
log('g leads exactly 2:',before,'->',after,'| all rows have 2:',await ev(()=>VIS.leads.every(r=>pxNotes(r).length===2)),'| real count:',await ev(()=>S.leads.filter(r=>!r.archived&&pxNotes(r).length===2).length),'| header on:',await ev(()=>!!document.querySelector('#page thead [data-c=ln].on')));
await shot('b1_g_applied');
await openCF('Lead Notes');log('g pop',await popTxt());await shot('b1_g_pop');
await p.click('.pop2 [data-cclr]');await W(500);log('g cleared ->',await cnt());
// invalid
await openCF('Lead Notes');await p.fill('.pop2 [data-ncv]','');await p.click('.pop2 [data-ncgo]');await W(300);log('g invalid toast',await ev(()=>[...document.querySelectorAll('.tst-s,.tst-b')].map(x=>x.innerText).join('|')));await esc();
// At least 1 on Meetings Note + date AND
await openCF('Meetings Note');await p.selectOption('.pop2 [data-ncop]','ge');await p.fill('.pop2 [data-ncv]','1');await p.keyboard.press('Enter');await W(600);
log('g mn >=1',await cnt(),await ev(()=>VIS.leads.every(r=>mnNotes(r).length>=1)));
await openCF('Meetings Note');await p.click('.pop2 [data-dq=none]');await W(500);log('date none AND >=1 ->',await cnt());
await openCF('Meetings Note');await p.click('.pop2 [data-cclr]');await W(400);
// other tables with notes
for(const [h,l] of [['tracker','Notes'],['leads/follow-ups','Meetings Note'],['leads/follow-ups','Lead Notes'],['sa/applications','Notes'],['applications','Notes'],['placements','Notes'],['sa/tracker','Labels']]){
 await go(h);const has=await ev(l=>!![...document.querySelectorAll('#page thead th')].find(t=>t.textContent.trim()===l),l);if(!has){log(h,l,'no column');continue}
 await openCF(l);log(h,l,'|',(await popTxt()).slice(0,170));await esc();}
// panel duplicates
for(const h of ['tracker','leads','sa/applications']){await go(h);log('panel',h,(await panel()).slice(0,400))}
// d/e: options count check on 2 dropdowns
await go('sa/applications');await ev(()=>{const th=[...document.querySelectorAll('#page thead th')].find(t=>t.textContent.trim()==='Assigned to');th.querySelector('[data-act=colFilt]').click()});await W(400);
log('d/e assigned (n opts / search / footer)',await ev(()=>{const m=[...document.querySelectorAll('.pop2')].pop();return m.querySelectorAll('[data-cv]').length+' / '+!!m.querySelector('input[type=search],input[data-cq]')+' / '+m.querySelector('[data-cclr]')?.textContent}));
await p.locator('.pop2 [data-cv]').first().check();await W(300);log('after tick',await ev(()=>[...document.querySelectorAll('.pop2')].pop().querySelector('[data-cclr]').textContent));await esc();
};
