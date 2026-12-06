module.exports=async T=>{const {ev,W,log}=T;
for(const [h,k] of [['#leads','leads'],['#sa/tracker','saTrack'],['#applications','ceApps'],['#sa/documents','saDocs']]){await ev(h=>{location.hash=h},h);await W(1000);
 const tot=()=>ev(()=>document.querySelector('#page')?.innerText.match(/of ([\d,]+)/)?.[1]);
 const a=await tot();
 await ev(k=>{const f=filterFields(k)[0];f.set.add(f.vals.find(x=>x!=='__none'));PG[k]=1;render()},k);await W(400);
 const b=await tot();const chip=await ev(()=>document.querySelector('#page .fchips')?.innerText.replace(/\s+/g,' '));
 await ev(k=>{filterFields(k)[0].set.clear();render()},k);
 log(h,'before',a,'after',b,'|',chip);}};
