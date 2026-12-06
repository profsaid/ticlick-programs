module.exports=async T=>{const {ev,W,log,shot}=T;await ev(()=>{location.hash='#leads'});await W(1000);
await ev(()=>{const c=[...document.querySelectorAll('#page .fc[data-fc=screen]')][0];c.click()});await W(60);
log('main class on open:',await ev(()=>document.querySelector('#layer .mdrawer').className));await W(400);
await ev(()=>document.querySelector('#layer [data-siview=choose]')?.click()||document.querySelector('#layer [data-siview]')?.click());await W(60);
log('sub class:',await ev(()=>document.querySelector('#layer .msub')?.className),'main:',await ev(()=>document.querySelector('#layer .mdrawer').className));await W(400);
const r=await ev(()=>{const a=document.querySelector('#layer .msub').getBoundingClientRect();return Math.round(a.top)+'-'+Math.round(a.bottom)+' / '+innerHeight});log('sub rect',r);await shot('q14_sub');
await ev(()=>{const i=document.querySelector('#layer [data-sitab=Member]');i?.click()});await W(60);log('sub after tab:',await ev(()=>document.querySelector('#layer .msub')?.className));
await ev(()=>document.querySelector('#layer [data-act=subClose]').click());await W(60);log('ghost:',await ev(()=>document.querySelector('#layer .msub.sub-out')?'yes':'no'));await W(300);log('ghost gone:',await ev(()=>!document.querySelector('#layer .msub')));
await ev(()=>document.querySelector('#layer [data-act=closeModal]').click());await W(60);log('closing:',await ev(()=>document.querySelector('#layer .mdrawer')?.className));await W(300);log('closed:',await ev(()=>!document.querySelector('#layer .overlay')));};
