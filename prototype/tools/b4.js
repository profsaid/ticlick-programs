module.exports=async T=>{const {ev,W,log,shot,p}=T;
await ev(()=>{location.hash='#leads'});await W(1000);
const id=await ev(()=>S.leads.find(r=>!r.archived&&leadMajs(r).length>1&&r.progs?.length).id);
await ev(id=>H.pvOpen({dataset:{id}}),id);await W(700);
await p.screenshot({path:'/home/claude/ex/shots/b4_head.png',clip:await ev(()=>{const b=document.querySelector('.pv-drawer .card').getBoundingClientRect();return {x:b.x-4,y:b.y-4,width:b.width+8,height:b.height+8}})});
log('panel width',await ev(()=>document.querySelector('.pv-drawer').offsetWidth),'| btn overflow:',await ev(()=>[...document.querySelectorAll('.pv-acts .btn')].map(b=>b.textContent.trim()+':'+(b.scrollWidth>b.clientWidth+1?'CUT':'ok')).join(', ')));
// l status change
await p.click('.pv-drawer .pv-tags [data-fc=status]');await W(300);log('l status menu:',await ev(()=>[...document.querySelectorAll('.fcp [role=option],.pop2 [role=option]')].slice(0,4).map(x=>x.innerText.trim()).join(' | ')));await shot('b4_status_menu');
await ev(()=>{closePop();document.querySelectorAll('.fcp,.ddm').forEach(x=>x.remove())});await W(200);
// o majors
await ev(()=>document.querySelector('.pv-drawer [data-card="Majors Interested"]').scrollIntoView());await W(200);
log('o card:',await ev(()=>document.querySelector('.pv-drawer [data-card="Majors Interested"]').innerText.replace(/\n+/g,' | ')));
await shot('b4_majors');
await p.click('.pv-drawer [data-card="Majors Interested"] .fc-all');await W(400);await shot('b4_maj_add');
log('o editor:',await ev(()=>document.querySelector('.fc-ed')?.innerText.replace(/\n+/g,' | ').slice(0,200)));
await p.keyboard.press('Escape');await W(300);
// m enroll twice
await p.click('.pv-drawer [data-act=enroll]');await W(400);await shot('b4_enroll');
log('m enroll menu:',await ev(()=>[...document.querySelectorAll('.pop2,.ddm,#layer .modal')].pop()?.innerText.replace(/\n+/g,' | ').slice(0,250)));
// participant panel
await p.keyboard.press('Escape');await ev(()=>{location.hash='#tracker'});await W(900);await ev(()=>document.querySelector('#page [data-act=pvOpen]').click());await W(600);
await p.screenshot({path:'/home/claude/ex/shots/b4_pax_head.png',clip:await ev(()=>{const b=document.querySelector('.pv-drawer .card').getBoundingClientRect();return {x:b.x-4,y:b.y-4,width:b.width+8,height:b.height+8}})});
};
