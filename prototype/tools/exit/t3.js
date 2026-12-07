const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1512,height:982}});p.setDefaultTimeout(5000);
const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.route(/^https?:\/\//,r=>r.abort());
await p.goto('file:///home/claude/ex/v2/build.html');await p.waitForTimeout(1300);
const W=ms=>p.waitForTimeout(ms),shot=n=>p.screenshot({path:'/home/claude/exs/'+n+'.png'}),ev=(f,a)=>p.evaluate(f,a);
await ev(()=>{location.hash='#tracker'});await W(1000);
// open an exited participant's profile
await p.click('[data-act=pstView][data-v=Exited]');await W(500);await shot('z0_exited');
await p.click('tbody tr:nth-child(1) .nm-td');await W(800);await shot('z1_pv_exited');
await p.click('#pv-layer button[data-act=pvFull] >> nth=0');await W(1200);await shot('z2_prof_exited');
await p.click('.pst-tag');await W(300);await shot('z3_tag_exited');await p.click('.pst-tag');await W(200);
await ev(()=>[...document.querySelectorAll('[data-act=ptab2]')].find(x=>x.dataset.t==='Main Info').click());await W(500);await shot('z4_maininfo');
await p.click('.pta-l');await W(600);await shot('z5_scrolled');
console.log('errors',errs);await b.close()})();
