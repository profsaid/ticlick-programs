module.exports=async T=>{const {ev,W,log,shot}=T;
await ev(()=>{location.hash='#tracker'});await W(1000);
await ev(()=>{document.querySelectorAll('#page *').forEach(e=>{if(e.scrollWidth>e.clientWidth+50&&getComputedStyle(e).overflowX!=='visible')e.scrollLeft=1500})});await W(300);
await shot('trk3');
await ev(()=>document.querySelector('#page [data-act=dateAct][data-tip^="Waiting"]').click());await W(300);await shot('trk4');
};
