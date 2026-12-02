module.exports=async T=>{const {ev,W,log,p}=T;
await ev(()=>{location.hash='#leads'});await W(900);
const n=await ev(()=>document.querySelectorAll('#page [data-act=colFilt]').length);log('colFilt btns',n);
await ev(()=>document.querySelector('#page [data-act=colFilt][data-c=status]')?.click());await W(300);
log(await ev(()=>{const p=document.querySelector('.pop2');return p?{q:!!p.querySelector('[data-cq]'),foot:p.querySelector('[data-cclr]')?.textContent}:null}));
};
