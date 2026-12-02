module.exports=async T=>{const {ev,W,log,shot}=T;
for(const [h,k] of [['#tracker','ceTrack'],['#placements','cePlace'],['#documents','ceDocs'],['#applications','ceApps']]){
await ev(h=>{location.hash=h},h);await W(900);
log(k,await ev(k=>filterFields(k).map(f=>f.label).join(' | '),k));
log(' cols',await ev(()=>[...document.querySelectorAll('#page thead th')].map(t=>t.textContent.trim()).filter(Boolean).join('|')));}
await ev(()=>{location.hash='#tracker'});await W(900);await shot('trk1');
log(await ev(()=>document.querySelector('#page [data-act=dateAct]')?.outerHTML.slice(0,200)));
log(await ev(()=>[...document.querySelectorAll('#page tbody tr')].slice(0,3).map(t=>t.textContent.replace(/\s+/g,' ').slice(0,300))));
};
