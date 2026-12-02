module.exports=async T=>{const {ev,W,log,p,shot}=T;
for(const h of ['leads','sa/applications','sa/tracker','sa/school-applications','leads/follow-ups']){
 await ev(h=>{location.hash='#'+h},h);await W(900);
 const b=await ev(()=>{const b=[...document.querySelectorAll('#page button')].find(x=>/^Filter/.test(x.textContent.trim()));if(b){b.click();return true}return false});await W(500);
 log(h,'filterBtn',b,await ev(()=>{const P=document.querySelector('.pop2,[role=dialog]');if(!P)return 'no panel';return P.innerText.slice(0,160).replace(/\n/g,' | ')}));
 await shot('f2_'+h.replace(/\//g,'_'));
 await ev(()=>document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'})));await W(300);
}
await ev(()=>{location.hash='#lead'});await W(900);await T.tab('Tasks');
log('notes',await ev(()=>document.querySelector('#page').innerText.match(/Notes\s*\d+/)?.[0]), await ev(()=>document.querySelectorAll('#page [data-act=lpNoteMenu]').length));
};
