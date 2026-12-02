module.exports=async T=>{const {ev,W,log,shot,p}=T;
const go=async h=>{await ev(h=>{location.hash='#'+h},h);await W(1000)};
const heads=()=>ev(()=>[...document.querySelectorAll('#page thead th')].map(t=>t.textContent.trim()).filter(Boolean).join(' · '));
// (a) chevrons: visible when menu expanded? which modules?
for(const h of ['tracker','sa/tracker','sa/schools','placements/all','settings','programs','leads']){await go(h);
 log('a',h,await ev(()=>{const b=[...document.querySelectorAll('[data-act=subNav]')];return b.length+' btns, visible:'+b.filter(x=>x.offsetParent!==null).length+' | hash:'+location.hash}));}
// (b)
await go('applications');log('b',await heads());
// (f) leads cols
await go('leads');log('f',await heads());
log('f-dot',await ev(()=>document.querySelectorAll('#page [data-act=cellNote] .fu-dot, #page [data-act=cellNote] [class*=rounded-full]').length));
// (h) status colours
log('h',await ev(()=>[...new Set([...document.querySelectorAll('#page tbody td')].flatMap(td=>[...td.querySelectorAll('.pill')]).slice(0,200).map(x=>x.textContent.trim()+':'+(x.className.match(/bg-[a-z]+-\d+/)||[''])[0]))].slice(0,14).join(' | ')));
// (i) programs tooltip
log('i',await ev(()=>{const t=[...document.querySelectorAll('#page [data-tip]')].find(x=>/,|\n/.test(x.dataset.tip)&&x.closest('td'));return t?JSON.stringify(t.dataset.tip):'none'}));
// (g) number of notes filter text
log('g',await ev(()=>/Number of notes/i.test(document.documentElement.innerHTML)));
await shot('rv_leads');
};
