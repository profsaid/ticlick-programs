module.exports=async T=>{const {ev,W,log,shot}=T;
await ev(()=>{location.hash='#tracker'});await W(1000);
await ev(()=>{document.querySelectorAll('#page *').forEach(e=>{if(e.scrollWidth>e.clientWidth+50&&getComputedStyle(e).overflowX!=='visible')e.scrollLeft=900})});await W(300);
await shot('trk2');
await ev(()=>{location.hash='#documents'});await W(900);await shot('doc2');
};
