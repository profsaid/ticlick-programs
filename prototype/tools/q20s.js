module.exports=async T=>{const {ev,W,shot}=T;await ev(()=>{location.hash='#tracker'});await W(1200);
await ev(()=>{const c=document.querySelector('.app-cell');c.scrollIntoView({inline:'center',block:'nearest'})});await W(300);await shot('q20s');
await ev(()=>document.querySelector('.app-cell').click());await W(300);await shot('q20m');};
