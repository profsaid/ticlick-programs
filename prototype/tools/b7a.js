module.exports=async T=>{const {ev,W,log,shot,p}=T;
await ev(()=>{location.hash='#tracker'});await W(1000);
await ev(()=>document.querySelector('#page [data-act=colSet]').click());await W(500);
log('rename buttons:',await ev(()=>document.querySelectorAll('[data-crn]').length),'of rows',await ev(()=>document.querySelectorAll('[data-ck]').length));
log('footer before change:',await ev(()=>!!document.querySelector('[data-vsave],[data-vupd],[data-vnew]')));
// rename Email (not pinned)
await ev(()=>document.querySelector('[data-ck=email] [data-crn]').click());await W(200);
await p.fill('[data-crni]','Mail');await p.keyboard.press('Enter');await W(300);
log('header now:',await ev(()=>[...document.querySelectorAll('#page thead th')].map(t=>t.textContent.trim()).filter(Boolean).slice(0,4).join(' · ')),'| row:',await ev(()=>document.querySelector('[data-ck=email]').innerText.replace(/\n/g,' | ')));
log('footer after change:',await ev(()=>[...document.querySelectorAll('[data-vsave],[data-vupd],[data-vnew],[data-vcancel]')].map(b=>b.textContent.trim()).join(', ')));
await shot('b7_cols');
await ev(()=>document.querySelector('[data-ck=email] [data-crr]').click());await W(300);
log('after reset:',await ev(()=>[...document.querySelectorAll('#page thead th')].map(t=>t.textContent.trim()).filter(Boolean).slice(0,3).join(' · ')));
};
