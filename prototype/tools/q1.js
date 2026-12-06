module.exports=async T=>{const {ev,W,log,shot,p}=T;
await ev(()=>{location.hash='#tracker'});await W(1200);
await ev(()=>[...document.querySelectorAll('#page button')].find(b=>b.innerText.trim().startsWith('Filter')).click());await W(500);
await ev(()=>{const l=[...document.querySelectorAll('.ff-menu, [data-fo], button')].find(b=>b.innerText?.trim()==='Number of notes'||b.closest?.('[data-fid]'));});
// open the Number of notes field
await ev(()=>{const lab=[...document.querySelectorAll('*')].find(e=>e.children.length===0&&e.textContent.trim()==='Number of notes');const box=lab.parentElement.querySelector('button')||lab.closest('div').nextElementSibling;box.click()});await W(400);
log('panel opts:',await ev(()=>[...document.querySelectorAll('.ff-menu label')].map(l=>l.innerText.trim()).join(' | ')));await shot('q1_panel');
await ev(()=>[...document.querySelectorAll('.ff-menu label')].find(l=>l.innerText.trim()==='No notes').click());await W(400);
log('rows after No notes:',await ev(()=>document.querySelectorAll('#page tbody tr').length),'chip:',await ev(()=>document.querySelector('#page .fchips')?.innerText.replace(/\s+/g,' ')));
await p.keyboard.press('Escape');await W(300);
// column popover
await ev(()=>{const b=[...document.querySelectorAll('#page th [data-act=colFilt]')].find(b=>/Notes/.test(b.getAttribute('aria-label')));b.click()});await W(400);
log('col opts:',await ev(()=>[...document.querySelectorAll('.pop2 [data-ncpick]')].map(i=>i.dataset.ncpick+(i.checked?'✓':'')).join(' | ')));await shot('q1_col');
await ev(()=>{const i=[...document.querySelectorAll('.pop2 [data-ncpick]')].find(i=>i.dataset.ncpick==='1 note');i.click()});await W(400);
log('rows after +1 note:',await ev(()=>document.querySelectorAll('#page tbody tr').length),await ev(()=>[...document.querySelectorAll('#page tbody td')].filter(t=>/note/.test(t.innerText)).slice(0,6).map(t=>t.innerText.trim()).join(',')));
};
