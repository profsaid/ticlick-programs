module.exports=async T=>{const {ev,W,log,shot,p}=T;
const go=async h=>{await ev(h=>{location.hash='#'+h},h);await W(1000)};
const esc=async()=>{await p.keyboard.press('Escape');await W(250)};
await go('leads');
// (c) column filter of Lead Notes vs Meetings Note
for(const lab of ['Lead Notes','Meetings Note','Status']){
 const ok=await ev(lab=>{const th=[...document.querySelectorAll('#page thead th')].find(t=>t.textContent.trim()===lab);if(!th)return 'no th';th.scrollIntoView({inline:'center'});const b=th.querySelector('button[aria-haspopup],[data-act=colMenu],[data-cf],button');return b?(b.click(),'clicked '+(b.dataset.act||b.className.slice(0,30))):'no btn'},lab);await W(400);
 log('colmenu',lab,ok,'|',await ev(()=>{const m=[...document.querySelectorAll('.pop2')].pop();return m?m.innerText.slice(0,220).replace(/\n/g,' | '):'no pop'}));
 await shot('rv_cf_'+lab.replace(/ /g,'_'));await esc();await esc();}
// (h) status cell classes
log('h',await ev(()=>{const i=[...document.querySelectorAll('#page thead th')].findIndex(t=>t.textContent.trim()==='Status');return [...new Set([...document.querySelectorAll('#page tbody tr')].map(r=>{const c=r.children[i];const x=c?.querySelector('.pill,[class*=bg-]');return x?x.textContent.trim()+':'+(x.className.match(/bg-[a-z]+-\d+/)||['?'])[0]:''}))].join(' | ')}));
// (j) phone editor
await ev(()=>{const th=[...document.querySelectorAll('#page thead th')].find(t=>t.textContent.trim()==='Phone Number');th.scrollIntoView({inline:'center'})});
const r=await ev(()=>{const b=document.querySelector('#page tbody tr [data-f=phone] [data-fce], #page tbody tr [data-act=fcEdit][data-f=phone]');if(b){b.click();return 'edit'}return [...document.querySelectorAll('#page tbody tr:first-child [data-act]')].map(x=>x.dataset.act+':'+(x.dataset.f||'')).join(',')});await W(400);
log('j',r);await shot('rv_phone');
};
