module.exports=async T=>{const {ev,W,log,shot,p}=T;
const go=async h=>{await ev(h=>{location.hash='#'+h},h);await W(1000)};
const esc=async()=>{await p.keyboard.press('Escape');await W(250)};
await go('tracker');
// (ah) columns drawer
await ev(()=>document.querySelector('#page [data-act=colSet],[data-act=colSet]')?.click());await W(600);await shot('rv_cols');
log('ah',await ev(()=>{const d=[...document.querySelectorAll('.pop2,[role=dialog],aside')].pop();return d?d.innerText.replace(/\n+/g,' | ').slice(0,300)+' ... '+d.innerText.replace(/\n+/g,' | ').slice(-160):'none'}));
await esc();
// (z) date
await ev(()=>{const b=[...document.querySelectorAll('#page [data-act=dateAct]')].find(b=>/^Waiting/.test(b.dataset.tip));b.scrollIntoView({inline:'center',block:'center'});b.click()});await W(400);
await ev(()=>[...document.querySelectorAll('.pop2 button,[role=menuitem]')].find(b=>/Reject/.test(b.textContent))?.click());await W(500);await shot('rv_date_rej');await esc();
// notes popup (ag/af)
await go('leads');
await ev(()=>{const b=document.querySelector('#page [data-act=cellNote]');b.scrollIntoView({inline:'center'});b.click()});await W(500);await shot('rv_notes');
log('notes',await ev(()=>[...document.querySelectorAll('.np')].pop()?.innerText.replace(/\n+/g,' | ').slice(0,400)));
// docs reject (s)
await go('documents');
await ev(()=>{const b=[...document.querySelectorAll('#page .doc-ico')].find(b=>/Pending/.test(b.dataset.tip||b.getAttribute('aria-label')||''));b?.click()});await W(500);await shot('rv_docpop');
await ev(()=>[...document.querySelectorAll('.pop2 button')].find(b=>/^Reject/.test(b.textContent.trim()))?.click());await W(500);await shot('rv_docrej');
};
