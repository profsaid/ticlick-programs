const { chromium } = require('/opt/npm-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1512,height:982}});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console: '+m.text())});
await p.route(/^https?:\/\//,r=>r.abort());
p.setDefaultTimeout(5000);await p.goto('file:///home/claude/ex/v2/build.html');await p.waitForTimeout(1300);
const W=ms=>p.waitForTimeout(ms),shot=n=>p.screenshot({path:'/home/claude/exs/'+n+'.png'}),ev=(f,a)=>p.evaluate(f,a);
const step=async(n,f)=>{try{await f();console.log('ok',n)}catch(e){console.log('FAIL',n,e.message.split('\n')[0])}};
await ev(()=>{location.hash='#tracker'});await W(1200);
await step('tracker',async()=>{await shot('x1_tracker')});
// row 3-dots on an active row
await step('row menu active',async()=>{await p.click('tbody tr:nth-child(1) [data-act=pstRow]');await W(300);await shot('x2_rowmenu')});
await step('mark complete',async()=>{await p.click('.pst-pop [data-pk=complete]');await W(300);await shot('x3_complete_confirm');await p.click('#layer [data-act=modalBtn][data-i="1"]');await W(500);await shot('x4_after_complete')});
// status tag in column → exit
await step('tag exit',async()=>{const b=p.locator('tbody tr:nth-child(1) [data-act=pstMenu]');await b.scrollIntoViewIfNeeded();await b.click();await W(300);await shot('x5_tagmenu');await p.click('.pst-pop [data-pk=exit]');await W(300);
 await p.click('#layer [data-act=modalBtn][data-i="1"]');await W(300);await shot('x6_exit_err');
 await p.click('#layer [data-act=exR][data-v=withdrawn]');await W(200);await p.click('#layer [data-act=modalBtn][data-i="1"]');await W(300);
 await p.click('#layer [data-act=exS] >> nth=1');await W(200);await p.fill('#layer [data-exn]','Called twice');await shot('x7_exit_filled');await p.click('#layer [data-act=modalBtn][data-i="1"]');await W(600);await shot('x8_after_exit')});
await step('other reason',async()=>{await p.click('tbody tr:nth-child(1) [data-act=pstRow]');await W(200);await p.click('.pst-pop [data-pk=exit]');await W(200);await p.click('#layer [data-act=exR][data-v=other]');await W(200);await p.fill('#layer [data-exo]','Joined the army');await p.click('#layer [data-act=modalBtn][data-i="1"]');await W(500)});
await step('exited tab',async()=>{await p.click('[data-act=pstView][data-v=Exited]');await W(500);await shot('x9_exited_tab')});
await step('exited row menu',async()=>{await p.click('tbody tr:nth-child(1) [data-act=pstRow]');await W(300);await shot('x10_exited_menu');await p.click('.pst-pop [data-pk=arch]');await W(500);await shot('x11_archived')});
await step('show archived',async()=>{await p.click('[data-act=pstArch]');await W(400);await shot('x12_show_arch')});
await step('move back',async()=>{await p.click('tbody tr:nth-child(1) [data-act=pstRow]');await W(200);await p.click('.pst-pop [data-pk=back]');await W(300);await shot('x13_back_confirm');await p.click('#layer [data-act=modalBtn][data-i="1"]');await W(500)});
await step('delete',async()=>{await p.click('tbody tr:nth-child(2) [data-act=pstRow]');await W(200);await p.click('.pst-pop [data-pk=del]');await W(300);await shot('x14_del');await p.click('#layer [data-act=modalBtn][data-i="1"]');await W(500);await shot('x15_after_del')});
await step('completed tab',async()=>{await p.click('[data-act=pstView][data-v=Completed]');await W(400);await shot('x16_completed')});
await step('back to active + requests',async()=>{await p.click('[data-act=pstView][data-v=Active]');await W(400);const q=await p.$('[data-act=pstReqs]');if(q){await q.click();await W(300);await p.click('.popover.ddm .ddm-l button >> nth=0');await W(500);await shot('x17_req')}else console.log('  no requests in this program')});
await step('req accept',async()=>{const a=await p.$('.pst-pop [data-pk=wAccept]');if(!a)return console.log('  no pop');await a.click();await W(300);await shot('x18_req_exit');await p.click('#layer [data-act=modalBtn][data-i="1"]');await W(500)});
// side profile + full profile
await step('side profile',async()=>{await p.click('tbody tr:nth-child(2) .nm-td');await W(800);await shot('x19_pv');await p.click('#pv-layer [data-act=pstMenu]');await W(300);await shot('x20_pv_menu');await p.keyboard.press('Escape');await W(200)});
await step('full profile',async()=>{await p.click('#pv-layer button[data-act=pvFull] >> nth=0');await W(1000);await shot('x21_profile');await p.click('[data-act=profKebab]');await W(300);await shot('x22_prof_kebab');await p.keyboard.press('Escape')});
await step('nfu',async()=>{await p.click('[data-act=nfuSet]');await W(300);await p.fill('#layer [data-nfu]','2026-12-20');await p.click('#layer [data-act=modalBtn][data-i="1"]');await W(400)});
await step('tabs',async()=>{for(const t of ['Main Info','Notes & Tasks','Flights info','Documents']){await ev(t=>[...document.querySelectorAll('[data-act=ptab2]')].find(x=>x.dataset.t===t).click(),t);await W(500);await shot('x23_tab_'+t.replace(/\W/g,''))}});
await step('kanban',async()=>{await ev(()=>{location.hash='#tracker'});await W(800);await p.click('[data-act=kbSet][data-v="1"]');await W(700);await shot('x24_kanban')});
await step('app statuses',async()=>{console.log('  APP_STS',await ev(()=>APP_STS.join(',')))});
console.log('errors',errs);await b.close()})();
