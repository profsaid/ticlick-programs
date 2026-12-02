module.exports=async T=>{const {ev,W,shot,p,log}=T;
for(const h of ['documents','sa/school-applications']){await ev(h=>{location.hash='#'+h},h);await W(900);await p.click('[data-act=subMenu]');await W(300);await shot('a3_'+h.replace('/','_'));await p.keyboard.press('Escape');}
await ev(()=>document.body.classList.add('menu-collapsed'));await ev(()=>{location.hash='#tracker'});await W(900);await p.hover('[data-act=subMenu]');await W(200);await shot('a3_collapsed');
await p.screenshot({path:'/home/claude/ex/shots/a3_zoom.png',clip:{x:260,y:0,width:520,height:80}});
};
