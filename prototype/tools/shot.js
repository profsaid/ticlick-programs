const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const fs=require('fs');
(async () => {
  const steps = JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const errs = [];
  p.on('pageerror', e => errs.push('pageerror: ' + e.message));
  await p.route(/^https?:\/\//, r => r.abort());
  await p.goto('file:///home/claude/ex/v2/build.html', { waitUntil: 'load' });
  await p.waitForTimeout(800);
  for (const s of steps) {
    try{
    if (s.hash!==undefined) { await p.evaluate(h => location.hash = h, s.hash); await p.waitForTimeout(600); }
    if (s.click) { await p.locator(s.click).first().click(); await p.waitForTimeout(s.w||400); }
    if (s.text) { await p.getByText(s.text,{exact:!!s.exact}).first().click(); await p.waitForTimeout(s.w||400); }
    if (s.eval) { const r = await p.evaluate(s.eval); if (r!==undefined) console.log('eval:', typeof r==='string'?r:JSON.stringify(r)); }
    if (s.shot) { await p.screenshot({ path: '/home/claude/ex/shots/' + s.shot + '.png', fullPage: !!s.full }); console.log('shot', s.shot); }
    }catch(e){console.log('STEP FAIL',JSON.stringify(s),e.message.split('\n')[0])}
  }
  console.log(errs.join('\n') || 'no JS errors');
  await b.close();
})();
