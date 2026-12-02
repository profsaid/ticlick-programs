module.exports=async T=>{const {ev,W,log,shot,p}=T;
// h: lead full profile status pipe + header
await ev(()=>{location.hash='#lead'});await W(1000);await shot('b7_h_profile');
log('pipe colours:',await ev(()=>[...new Set([...document.querySelectorAll('#page [data-act*=Stat],#page .pipe *,#page [class*=pipe] *')].map(e=>getComputedStyle(e).backgroundColor))].slice(0,8).join(' ')));
// i: programs tooltip on leads
await ev(()=>{location.hash='#leads'});await W(900);
const el=await ev(()=>{const m=[...document.querySelectorAll('#page .fc-multi[data-tip]')][0];m.scrollIntoView({inline:'center',block:'center'});return m.dataset.tip});
log('i tip text:',JSON.stringify(el));
await p.hover('#page .fc-multi[data-tip]');await W(600);
log('i shown lines:',await ev(()=>{const t=document.querySelector('#ttip');return t.classList.contains('on')+' h='+t.offsetHeight+' '+JSON.stringify(t.innerText)}));
await shot('b7_i_tip');
};
