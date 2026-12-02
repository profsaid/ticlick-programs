module.exports=async T=>{const {ev,W,log,shot,p}=T;
await ev(()=>{location.hash='#leads'});await W(900);
await ev(()=>{S.grp.leads='status';render()});await W(500);
await ev(()=>{const w=document.querySelector('#page .tbl-wrap, #page .overflow-auto, #page [class*=overflow-x]');document.querySelectorAll('#page *').forEach(e=>{if(e.scrollWidth>e.clientWidth+50&&getComputedStyle(e).overflowX!=='visible')e.scrollLeft=400})});await W(300);
await shot('grp1');log(await ev(()=>{const b=document.querySelector('tr.grp button');const r=b.getBoundingClientRect();return [r.left,r.top,r.width,b.textContent]}));
};
