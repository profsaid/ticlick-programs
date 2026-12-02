const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async()=>{
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route(/^https?:\/\//,r=>r.abort());
 await p.goto('file:///home/claude/ex/v2/build.html',{waitUntil:'load'});await p.waitForTimeout(800);
 await p.evaluate(()=>{location.hash='#lead'});await p.waitForTimeout(600);
 const tabs=await p.$$eval('.ptabs-f button',a=>a.map(x=>x.textContent.trim()));
 const res={};
 for(const t of ['__header',...tabs]){
  if(t!=='__header'){await p.evaluate(t=>{[...document.querySelectorAll('.ptabs-f button')].find(x=>x.textContent.trim()===t).click()},t);await p.waitForTimeout(400)}
  const n=await p.evaluate(()=>[...document.querySelectorAll('#page button, #page a, #page [data-act]')].filter(e=>!e.closest('.ptabs-f')).length);
  const out=[];
  for(let i=0;i<n;i++){
   const info=await p.evaluate(i=>{const e=[...document.querySelectorAll('#page button, #page a, #page [data-act]')].filter(e=>!e.closest('.ptabs-f'))[i];if(!e)return null;const r=e.getBoundingClientRect();return {label:(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,40),act:e.dataset.act||'',href:e.getAttribute('href')||'',vis:r.width>0&&r.height>0,dis:e.disabled}},i);
   if(!info||!info.vis||info.dis)continue;
   const before=await p.evaluate(()=>document.body.innerHTML.length+'|'+location.hash+'|'+document.querySelectorAll('#layer *,.pop2,.popover,.toast,[role=dialog]').length);
   await p.evaluate(i=>{const e=[...document.querySelectorAll('#page button, #page a, #page [data-act]')].filter(e=>!e.closest('.ptabs-f'))[i];e.click()},i);await p.waitForTimeout(120);
   const after=await p.evaluate(()=>document.body.innerHTML.length+'|'+location.hash+'|'+document.querySelectorAll('#layer *,.pop2,.popover,.toast,[role=dialog]').length);
   out.push({...info,changed:before!==after});
   await p.evaluate(()=>{document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}))});await p.waitForTimeout(60);
   const h=await p.evaluate(()=>location.hash);if(h!=='#lead'){await p.evaluate(()=>{location.hash='#lead'});await p.waitForTimeout(400);
     if(t!=='__header')await p.evaluate(t=>{[...document.querySelectorAll('.ptabs-f button')].find(x=>x.textContent.trim()===t).click()},t),await p.waitForTimeout(300)}
  }
  res[t]=out;
 }
 for(const [t,o] of Object.entries(res)){console.log('\n## '+t+' ('+o.length+' elements)');console.log(o.filter(x=>!x.changed).map(x=>`DEAD  act=${x.act} "${x.label}" ${x.href}`).join('\n')||'(none dead)')}
 console.log('\nerrors',errs);
 await b.close();
})();
