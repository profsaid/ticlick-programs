const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.route(/^https?:\/\//,r=>r.abort());
await p.goto('file:///home/claude/ex/v2/build.html',{waitUntil:'load'});await p.waitForTimeout(800);
const out=await p.evaluate(()=>{const r=S.leads[3];fcSeed(r);return {n:S.leads.length,rec:JSON.parse(JSON.stringify(r)),keys:Object.keys(S.leads[0]),LEAD_ST:LEAD_ST,LSRC,LABELS:typeof LABELS!=='undefined'?LABELS:null,ASG:typeof ASG!=='undefined'?ASG:null,RANKS:typeof RANKS!=='undefined'?RANKS:null,fcdef:Object.keys(FC_DEF),lint:String(leadInt).slice(0,300)}});
console.log(JSON.stringify(out).slice(0,3500));
await b.close()})();
