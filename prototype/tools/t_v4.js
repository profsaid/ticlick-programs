module.exports=async T=>{const {ev,W,log}=T;
await ev(()=>{location.hash='#tracker'});await W(1000);
log(await ev(()=>[...document.querySelectorAll('#page [data-act=dateAct]')].map(b=>b.closest('tr').dataset.id+' '+b.dataset.dk+':'+b.className.match(/bg-(green|yellow|red)/)[1]).join(', ')));
};
