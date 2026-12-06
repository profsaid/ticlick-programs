module.exports=async T=>{const {ev,W,log}=T;await ev(()=>{location.hash='#leads'});await W(1000);
await ev(()=>{const c=[...document.querySelectorAll('#page .fc[data-fc=screen]')][0];c.click()});await W(400);
await ev(()=>document.querySelector('#layer [data-siview=choose]').click());await W(50);log('sub:',await ev(()=>document.querySelector('#layer .msub')?.className));await W(400);
log('has _sub:',await ev(()=>!!$('#layer')._sub),await ev(()=>typeof H.subClose));
await ev(()=>document.querySelector('#layer [data-act=subClose]').click());await W(60);
log('after:',await ev(()=>[...document.querySelectorAll('#layer .msub')].map(e=>e.className).join(',')));};
