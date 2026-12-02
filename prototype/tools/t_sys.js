module.exports=async T=>{const {ev,W,log,shot}=T;
for(const h of ['sa/tracker','sa/documents','sa/applications','sa/school-applications','placements','applications','leads','leads/follow-ups','documents']){
 await ev(h=>{location.hash='#'+h},h);await W(900);
 log(h,'|',await ev(()=>[...document.querySelectorAll('#page thead th')].map(t=>t.textContent.trim()).filter(Boolean).join(' · ')));
 await shot('sys_'+h.replace(/\//g,'_'));}
};
