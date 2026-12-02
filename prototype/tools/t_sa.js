module.exports=async T=>{const {ev,W,log,shot}=T;
await ev(()=>{location.hash='#sa/tracker'});await W(1500);
await ev(()=>{document.querySelectorAll('#page *').forEach(e=>{if(e.scrollWidth>e.clientWidth+50&&getComputedStyle(e).overflowX!=='visible')e.scrollLeft=1400})});await W(400);await shot('sa_trk_r');
await ev(()=>document.querySelector('#page [data-act=pvOpen]').click());await W(800);await shot('sa_trk_pv');
log(await ev(()=>document.querySelector('.pv-drawer')?.innerText.slice(0,300).replace(/\n/g,' | ')));
await ev(()=>{location.hash='#sa/school-applications'});await W(1500);await shot('sa_sch');
await ev(()=>{location.hash='#lead'});await W(900);await T.tab('Majors Interested');await shot('lead_maj');
};
