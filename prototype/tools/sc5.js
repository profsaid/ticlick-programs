module.exports=async({p,W,ev,clk,shot,log,tab})=>{
 const state=()=>ev(()=>JSON.stringify([document.querySelector('#page').innerHTML.length,document.querySelector('#layer').innerHTML.length,document.querySelectorAll('.pop2,.popover,.tst-b,.tst-s,.fc-ed,.fcpop').length,location.hash,document.querySelectorAll('.fc-on').length]));
 const tabs=await ev(()=>[...document.querySelectorAll('.ptabs-f button')].map(x=>x.textContent.trim()));
 for(const t of ['(header)',...tabs]){
  if(t!=='(header)')await tab(t);else await W(300);
  const items=await ev(()=>[...document.querySelectorAll('#page button,#page [data-act],#page a')].filter(e=>!e.closest('.ptabs-f')&&!e.closest('thead')&&e.getBoundingClientRect().width>0&&!e.disabled).map((e,i)=>({i,l:(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,30),a:e.dataset.act||e.tagName})));
  const dead=[];
  for(const it of items){
   const b=await state();
   const ok=await ev(i=>{const e=[...document.querySelectorAll('#page button,#page [data-act],#page a')].filter(e=>!e.closest('.ptabs-f')&&!e.closest('thead')&&e.getBoundingClientRect().width>0&&!e.disabled)[i];if(!e)return false;e.scrollIntoView({block:'center'});e.click();return true},it.i);
   await W(220);const a=await state();
   if(b===a)dead.push(it.a+' "'+it.l+'"');
   await ev(()=>{closeModal&&closeModal();closePop&&closePop();document.querySelectorAll('.tst-b,.tst-s').forEach(x=>x.remove());try{fcClose&&fcClose(false)}catch(e){}});
   if(await ev(()=>location.hash)!=='#lead'){await ev(()=>{location.hash='#lead'});await W(700);if(t!=='(header)')await tab(t)}
   else if(await ev(()=>!document.querySelector('.ptabs-f'))){await ev(()=>{render()});await W(300)}
  }
  log('##',t,items.length,'controls; NO EFFECT:',dead.join(' ; ')||'none');
 }
};
