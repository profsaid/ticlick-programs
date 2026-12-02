module.exports=async T=>{const {ev,W,log,p,shot}=T;
for(const h of ['sa/tracker','leads']){
await ev(h=>{location.hash='#'+h},h);await W(900);
await ev(()=>[...document.querySelectorAll('#page button')].find(x=>/^Filter/.test(x.textContent.trim())).click());await W(500);
const sels=await ev(()=>[...document.querySelectorAll('.pop2 button,[role=dialog] button')].filter(b=>b.textContent.trim()==='Select').length);
await ev(()=>[...document.querySelectorAll('.pop2 button,[role=dialog] button')].filter(b=>b.textContent.trim()==='Select')[0].click());await W(400);
log(h,sels,await ev(()=>{const m=[...document.querySelectorAll('.pop2,.menu,[role=listbox]')].pop();return m.innerText.slice(0,200).replace(/\n/g,' | ')+' || search:'+!!m.querySelector('input[type=search],input[placeholder*=Search]')}));
await shot('f3_'+h.replace('/','_'));
}};
