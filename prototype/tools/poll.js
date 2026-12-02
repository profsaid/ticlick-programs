const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
p.on('pageerror',e=>console.log('PAGEERR',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CONSOLE',m.text().slice(0,200))});
await p.route(/^https?:\/\//,r=>r.abort());
await p.goto('file:///home/claude/ex/v2/build.html',{waitUntil:'load'});await p.waitForTimeout(800);
await p.evaluate(()=>{location.hash='#lead'});
for(let i=0;i<12;i++){await p.waitForTimeout(300);console.log(i*300,await p.evaluate(()=>JSON.stringify({route,sk:!!document.querySelector('.lp-sk'),tabs:document.querySelectorAll('.ptabs-f button').length,tbl:!!document.querySelector('.tbl-page')})))}
await b.close()})();
