const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.route(/^https?:\/\//,r=>r.abort());
await p.goto('file:///home/claude/ex/v2/build.html',{waitUntil:'load'});await p.waitForTimeout(800);
const out=await p.evaluate(()=>({SHELL_ICONS,MB,BELL_ON,NAV_PAGES:typeof NAV_PAGES!=='undefined'?NAV_PAGES:null}));
fs.writeFileSync('/home/claude/ex/react/extract/shell.json',JSON.stringify(out));
console.log(Object.keys(out.SHELL_ICONS),Object.keys(out.MB).length,JSON.stringify(out.NAV_PAGES).slice(0,600));
await b.close()})();
