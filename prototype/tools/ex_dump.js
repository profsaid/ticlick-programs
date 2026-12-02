const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1512,height:950}});
await p.route(/^https?:\/\//,r=>r.abort());
await p.goto('file:///home/claude/ex/v2/build.html',{waitUntil:'load'});await p.waitForTimeout(800);
const out=await p.evaluate(()=>{const g=n=>{try{return eval(n)}catch(e){return null}};
 const css=[...document.querySelectorAll('style')].map(s=>s.textContent);
 return {P:g('P'),M20:g('M20'),VX:g('VX'),PT_ICO:g('PT_ICO'),keys:Object.keys(g('VX')||{}).length,
  ic:String(g('ic')).slice(0,600),vx:String(g('vx')).slice(0,600),mi:String(g('mi')).slice(0,400),kebab:String(g('kebab')).slice(0,300),
  styleLens:css.map(c=>c.length)}});
fs.writeFileSync('/home/claude/ex/react/extract/dump.json',JSON.stringify(out));
console.log(Object.keys(out.P).length,Object.keys(out.M20).length,out.keys,out.styleLens);console.log(out.ic);console.log(out.vx);console.log(out.mi);console.log(out.kebab);
await b.close()})();
