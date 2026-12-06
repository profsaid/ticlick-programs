module.exports=async T=>{const {ev,W,log,p}=T;await ev(()=>{location.hash='#leads'});await W(1000);
await ev(()=>{const c=[...document.querySelectorAll('#page .fc[data-fc=screen]')][0];c.click()});await W(400);
await ev(()=>document.querySelector('#layer [data-siview=choose]').click());await W(400);
await p.click('#layer [data-siq]');await p.keyboard.type('da');await W(30);
log('overlay anim while typing:',await ev(()=>getComputedStyle(document.querySelector('#layer .overlay')).animationName),await ev(()=>document.querySelector('#layer .msub').className),await ev(()=>document.activeElement.matches('[data-siq]')));
await ev(()=>document.querySelector('#layer [data-siview=add]').click());await W(30);log('swap:',await ev(()=>document.querySelector('#layer .msub').className));};
