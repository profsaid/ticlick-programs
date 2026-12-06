module.exports=async T=>{const {ev,W,log}=T;
for(const h of ['#documents','#placements','#applications','#leads']){await ev(h=>{location.hash=h},h);await W(1000);
 log(h,await ev(()=>location.hash),'|',await ev(()=>{const k=document.querySelector('[data-act=grpMenu]')?.dataset.k;return k+': '+grpList(k).map(f=>GRP_LBL[f]||f).join(', ')}));}
await ev(()=>{location.hash='#applications'});await W(1000);
log('apps cols:',await ev(()=>[...document.querySelectorAll('#page thead th')].map(t=>t.innerText.trim()).filter(Boolean).join(' | ')));
log('row1:',await ev(()=>document.querySelector('#page tbody tr')?.innerText.replace(/\s+/g,' ')));};
