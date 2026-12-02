module.exports=async T=>{const {ev,W,log,shot,p}=T;
const go=async h=>{await ev(h=>{location.hash='#'+h},h);await W(900)};
for(const h of ['documents','sa/school-applications','programs','sa/schools','all-placements','core/creation','leads','profile']){await go(h);
 log(h,'| dd:',await ev(()=>{const b=document.querySelector('[data-act=subMenu]');return b?b.innerText.trim()+' visible='+(b.offsetParent!==null):'none'}));}
await go('documents');await shot('a_title');
await p.click('[data-act=subMenu]');await W(300);await shot('a_open');
log('menu',await ev(()=>[...document.querySelectorAll('.ddm button')].map(b=>b.innerText.trim()+(b.classList.contains('on')?' ✓':'')).join(' | ')));
await ev(()=>[...document.querySelectorAll('.ddm button')].find(b=>b.innerText.trim()==='Placements').click());await W(800);
log('after pick',await ev(()=>location.hash+' / '+document.querySelector('[data-act=subMenu]').innerText.trim()));
// collapsed menu
await ev(()=>document.body.classList.add('menu-collapsed'));await W(200);log('collapsed visible',await ev(()=>document.querySelector('[data-act=subMenu]').offsetParent!==null));
await p.click('[data-act=subMenu]');await W(200);await p.click('[data-act=subMenu]');await W(200);log('toggle closes',await ev(()=>!document.querySelector('.ddm')));
// keyboard
await p.focus('[data-act=subMenu]');await p.keyboard.press('Enter');await W(300);log('keyboard opens',await ev(()=>!!document.querySelector('.ddm')));await p.keyboard.press('Escape');await W(200);
log('esc closes',await ev(()=>!document.querySelector('.ddm')),await ev(()=>document.activeElement?.dataset?.act));
};
