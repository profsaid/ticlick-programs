const { chromium } = require('/opt/npm-tools/node_modules/playwright');
const R=['leads','leads/follow-ups','applications','placements','tracker','documents','programs','sa/programs','sa/applications','sa/school-applications','sa/university-applications','sa/tracker','sa/schools','sa/majors','sa/documents','reminders','all-placements','tasks','universities','announcements','system-users','accounting','commissions','settings','dashboard','participants','sa/participants','sa/catalog'];
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1440,height:900}});
await p.route(/^https?:\/\//,r=>r.abort());await p.goto('file:///home/claude/ex/v2/build.html');await p.waitForTimeout(800);
for(const h of R){await p.evaluate(h=>location.hash='#'+h,h);await p.waitForTimeout(500);
 const tabs=await p.evaluate(()=>[...document.querySelectorAll('[data-act=npTab],[role=tab]')].map(t=>t.textContent.trim().replace(/\s+/g,' ')).slice(0,12));
 const r=await p.evaluate(()=>({h1:(document.querySelector('h1')||{}).textContent,q:document.querySelectorAll('input[data-q]').length,f:document.querySelectorAll('[data-act=filterMenu]').length,tbl:document.querySelectorAll('table').length,fake:[...document.querySelectorAll('button')].filter(b=>/^Filter/.test(b.textContent.trim())&&b.dataset.act!=='filterMenu').length}));
 console.log(h,JSON.stringify(r),tabs.join('|').slice(0,200));}
await b.close()})();
