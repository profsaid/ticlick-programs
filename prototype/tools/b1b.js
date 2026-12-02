module.exports=async T=>{const {ev,W,log,shot,p}=T;
const go=async h=>{await ev(h=>{location.hash='#'+h},h);await W(1000)};
const esc=async()=>{await p.keyboard.press('Escape');await W(250)};
const cnt=()=>ev(()=>document.querySelector('#page').innerText.match(/of ([\d,]+)/)?.[1]||'0 rows');
const openPanel=async()=>{await ev(()=>[...document.querySelectorAll('#page button')].find(x=>/^Filter/.test(x.textContent.trim())).click());await W(500)};
for(const h of ['leads','tracker','sa/applications','leads/follow-ups','placements']){
 await go(h);const b=await cnt();await openPanel();
 const has=await ev(()=>!!document.querySelector('[data-ff=ncnt]'));
 if(!has){log(h,'NO number filter');await esc();continue}
 await ev(()=>{const b=document.querySelector('[data-ff=ncnt]');b.scrollIntoView({block:'center'});b.click()});await W(300);
 if(h==='leads')await shot('b1_panel_nc');
 await p.selectOption('.ff-menu [data-ncop]','ge');await p.fill('.ff-menu [data-ncv]','2');await p.keyboard.press('Enter');await W(500);
 const lbl=await ev(()=>document.querySelector('[data-ff=ncnt]').innerText.trim());
 if(h==='leads')await shot('b1_panel_nc_set');
 await esc();await W(200);
 const a=await cnt();const hdr=await ev(()=>{const b=document.querySelector('#page thead [data-act=colFilt].on');return b?b.dataset.c:'-'});
 const chip=await ev(()=>document.querySelector('#page .fchips')?.innerText.replace(/\n/g,' ')||'no chips row');
 log(h,'| before',b,'after',a,'| btn:',lbl,'| col header on:',hdr,'| chips:',chip.slice(0,80));
 await ev(()=>document.querySelector('#page .fchips [data-act=fChipX]')?.click());await W(400);log('   chip x ->',await cnt());
}
await go('leads');
await ev(()=>{const th=[...document.querySelectorAll('#page thead th')].find(t=>t.textContent.trim()==='Lead Notes');th.querySelector('[data-act=colFilt]').click()});await W(400);
log('no date count',await ev(()=>[...document.querySelectorAll('.pop2 [data-dq=none]')].pop().innerText.replace(/\n/g,' ')));await shot('b1_cf_ln');
};
