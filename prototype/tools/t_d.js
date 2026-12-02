module.exports=async T=>{const {ev,W,log,shot}=T;
await ev(()=>{location.hash='#documents'});await W(900);
log(await ev(()=>[...document.querySelectorAll('#page .doc-ico')].slice(0,6).map(b=>b.dataset.tip)));
await ev(()=>document.querySelector('#page .doc-ico').click());await W(400);await shot('doc1');
log(await ev(()=>!!document.querySelector('.pop2,.popover')));
await ev(()=>{location.hash='#tracker'});await W(900);
log(await ev(()=>[...document.querySelectorAll('#page thead th')].map(t=>t.textContent.trim()).join('|')));
};
