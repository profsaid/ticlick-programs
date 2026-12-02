module.exports=async T=>{const {ev,W,log,shot}=T;
for(const h of ['tracker','sa/tracker','leads/follow-ups','sa/applications','placements','documents','sa/documents']){
 await ev(h=>{location.hash='#'+h},h);await W(900);
 const ok=await ev(()=>{const b=document.querySelector('#page [data-act=pvOpen]');if(b){b.click();return 'pv'}const t=document.querySelector('#page tbody tr td:nth-child(3)');t?.click();return 'row'});await W(700);
 log(h,ok,await ev(()=>{const p=document.querySelector('.pv, #pv, [data-pv], aside[aria-label]');return p?p.innerText.slice(0,500).replace(/\n+/g,' | '):'no panel'}));
 await shot('pv_'+h.replace(/\//g,'_'));
 await ev(()=>document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'})));await W(300);}
};
