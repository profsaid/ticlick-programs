module.exports=async T=>{const {ev,W,log,shot,p}=T;
for(const h of ['#leads','#leads/follow-ups']){await ev(h=>{location.hash=h},h);await W(1200);
 await ev(()=>{const b=[...document.querySelectorAll('#page th [data-act=colFilt]')].find(b=>/Assigned/.test(b.getAttribute('aria-label')));b.click()});await W(400);
 await ev(()=>{const o=[...document.querySelectorAll('.pop2 input[type=checkbox], .pop2 [role=option], .pop2 label')].find(x=>x.offsetParent);o.click()});await W(300);
 await ev(()=>{const a=[...document.querySelectorAll('.pop2 button')].find(b=>/^Apply/.test(b.innerText.trim()));a?.click()});await W(500);
 log(h,'chips:',await ev(()=>document.querySelector('#page .fchips')?.innerText.replace(/\s+/g,' ')||'none'));await shot('p10'+h.replace(/\W/g,'_'));
 await ev(()=>document.querySelector('#page [data-act=colFChipX]')?.click());await W(400);
 log(h,'after x:',await ev(()=>document.querySelector('#page .fchips')?.innerText.replace(/\s+/g,' ')||'none'),'funnel on:',await ev(()=>document.querySelectorAll('#page .colf.on').length));}
};
