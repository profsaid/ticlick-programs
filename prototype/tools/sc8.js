module.exports=async({p,W,ev,clk,shot,log,tab})=>{
 const err=[];
 await ev(()=>{location.hash='#lead'});await W(900);
 await shot('a_head');
 log('info',await ev(()=>[...document.querySelectorAll('.prof-body')].length+'|'+document.body.innerText.match(/Partner[^\n]*\n?[^\n]*Next Follow Up[^\n]*\n?[^\n]*/)?.[0]?.replace(/\n/g,' ')));
 log('src',await ev(()=>document.querySelector('[data-act=leadDD][data-k=source]').textContent.trim()));
 await tab('Application');await shot('a_app');
 await tab('Programs Interested');await shot('a_prog');
 await tab('Appointments');await shot('a_appt');
 log('who',await ev(()=>document.querySelector('[data-aid]').innerText.split('\n').slice(0,3).join(' | ')));
 // add appointment
 await clk('[data-act=addAppt]');await W(200);await shot('a_add');
 await ev(()=>{document.querySelector('#layer [data-si=date]').value='2026-12-05';document.querySelector('#layer [data-si=time]').value='14:00';document.querySelector('#layer [data-siset=type][data-v=Onsite]').click()});await W(200);
 log('onsite fields',await ev(()=>!!document.querySelector('#layer [data-sidd=country]')));
 await ev(()=>{[...document.querySelectorAll('#layer .modal button')].find(b=>b.textContent.trim()==='Add').click()});await W(200);
 log('err',await ev(()=>[...document.querySelectorAll('#layer [role=alert]')].map(x=>x.textContent).join(' | ')));
 await ev(()=>document.querySelector('#layer [data-sidd=country]').click());await W(150);await ev(()=>[...document.querySelectorAll('.ddm button')].find(b=>b.textContent.trim()==='Egypt').click());await W(150);await ev(()=>document.querySelector('#layer [data-sidd=city]').click());await W(150);await ev(()=>[...document.querySelectorAll('.ddm button')].find(b=>b.textContent.trim()==='Cairo').click());await W(150);await ev(()=>{document.querySelector('#layer [data-si=loc]').value='https://maps.google.com/?q=cairo';[...document.querySelectorAll('#layer .modal button')].find(b=>b.textContent.trim()==='Add').click()});await W(300);
 log('count',await ev(()=>document.querySelector('h2').textContent+' / '+document.querySelectorAll('[data-aid]').length));
 // quick
 await clk('[data-act=apptQuick]');log('quick',await ev(()=>[...document.querySelectorAll('.tst-b,.tst-s')].map(x=>x.textContent.trim()).join('|')));
 // reschedule via kebab
 await clk('[data-act=apptKebab]');await ev(()=>{[...document.querySelectorAll('.popover button,.pop2 button,.popover [role=menuitem]')].find(b=>/Reschedule/.test(b.textContent))?.click()});await W(200);
 log('resched dlg',await ev(()=>document.querySelector('#layer .modal')?.getAttribute('aria-label')));await ev(()=>{[...document.querySelectorAll('#layer .modal button')].find(b=>b.textContent.trim()==='Cancel')?.click()});
 // participant appts unaffected
 await ev(()=>{location.hash='#leads'});await W(500);
 await tab('Activity Logs').catch(()=>{});
 log('errors',JSON.stringify(await ev(()=>window.__errs||[])));
};
