module.exports=async T=>{const {ev,W,log}=T;const out={};
for(const h of ['leads','leads/follow-ups','tracker','documents','placements','applications','sa/tracker','sa/documents','sa/applications','sa/school-applications','tasks','reminders','settings','lead']){await ev(h=>{location.hash='#'+h},h);await W(900);
 const r=await ev(()=>[...document.querySelectorAll('input[type=checkbox]')].filter(i=>i.offsetParent!==null&&!i.classList.contains('ck')&&!i.classList.contains('sr-only')&&getComputedStyle(i).appearance!=='none').map(i=>(i.className||'(no class)').slice(0,40)));if(r.length)out[h]=[...new Set(r)].join(' | ')+' ×'+r.length}
log(JSON.stringify(out,null,1));
};
