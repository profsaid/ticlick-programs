module.exports=async({p,W,ev,log,tab})=>{
 await ev(()=>{location.hash='#profile'});await W(1200);
 log('participant tabs',await ev(()=>document.querySelectorAll('.ptabs-f button').length),'assigned shown',await ev(()=>/Assigned to/.test(document.querySelector('#page').innerText)));
 await ev(()=>{location.hash='#sa/profile'});await W(1200);
 log('sa tabs',await ev(()=>document.querySelectorAll('.ptabs-f button').length));
 await ev(()=>{location.hash='#lead'});await W(1000);
 await tab('Documents');log('docs empty state',await ev(()=>/No documents yet/.test(document.querySelector('#page').innerText)));
 await ev(()=>{location.hash='#leads'});await W(900);
 log('leads page ok',await ev(()=>!!document.querySelector('.tbl-page')));
};
