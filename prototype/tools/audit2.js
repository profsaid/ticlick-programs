const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async()=>{
 const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
 await p.route(/^https?:\/\//,r=>r.abort());
 await p.goto('file:///home/claude/ex/v2/build.html',{waitUntil:'load'});await p.waitForTimeout(800);
 await p.evaluate(()=>{location.hash='#lead'});await p.waitForTimeout(600);
 const tabs=await p.$$eval('.ptabs-f button',a=>a.map(x=>x.textContent.trim()));
 for(const t of ['__header',...tabs]){
  if(t!=='__header'){await p.evaluate(t=>{[...document.querySelectorAll('.ptabs-f button')].find(x=>x.textContent.trim()===t).click()},t);await p.waitForTimeout(400)}
  const r=await p.evaluate(()=>[...document.querySelectorAll('#page [data-act="toast"],#page [data-act="toastx"]')].filter(e=>!e.closest('.ptabs-f')).map(e=>(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,30)+' -> '+e.dataset.msg));
  console.log('\n## '+t+'\n'+r.join('\n'));
 }
 await b.close();
})();
