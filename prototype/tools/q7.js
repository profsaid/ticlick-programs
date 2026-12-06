module.exports=async T=>{const {ev,W,log,shot}=T;await ev(()=>{location.hash='#applications'});await W(1200);
log('cells:',await ev(()=>[...new Set([...document.querySelectorAll('#page [data-act=ceAppSt]')].map(b=>b.innerText.trim()))].join(' | ')));
log('cards:',await ev(()=>[...document.querySelectorAll('#page .card')].slice(0,4).map(c=>c.innerText.replace(/\s+/g,' ')).join(' | ')));
log('filter:',await ev(()=>{const f=filterFields('ceApps').find(f=>/Application/.test(f.label));return f.label+': '+f.vals.join(',')}));
await ev(()=>document.querySelector('#page [data-act=ceAppSt]').click());await W(300);log('menu:',await ev(()=>document.querySelector('.ddm')?.innerText.replace(/\n+/g,' | ')));await shot('q7');
await ev(()=>[...document.querySelectorAll('.ddm button')].find(b=>b.innerText.trim()==='Archive').click());await W(300);log('after:',await ev(()=>document.querySelector('#page [data-act=ceAppSt]').innerText.trim()));};
