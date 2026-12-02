module.exports=async({p,W,ev,clk,shot,log,tab})=>{
 const toastTxt=()=>ev(()=>[...document.querySelectorAll('.tst-b,.tst-s')].map(x=>x.textContent.trim().slice(0,70)).join(' | '));
 const rows=()=>ev(()=>[...document.querySelectorAll('#page tbody tr')].length);
 // programs
 await tab('Programs Interested');log('prog rows',await rows());
 await clk('[data-act=lpProgDel]');log('removed:',await toastTxt(),'rows',await rows(),'empty state:',await ev(()=>/No interested programs/.test(document.body.innerText)));
 await shot('lp_progs_empty');
 await ev(()=>document.querySelector('.tst-b [data-act],.tst-b button')?.click());await W(300);log('undo -> rows',await rows());
 await clk('[data-act=lpProgAdd]');log('add menu:',await ev(()=>[...document.querySelectorAll('.ddm button')].map(x=>x.textContent.trim()).slice(0,4).join(',')));
 await ev(()=>[...document.querySelectorAll('.ddm button')].find(b=>/WT USA/.test(b.textContent))?.click());await W(300);log('after add rows',await rows(),await toastTxt());
 await clk('[data-act=lpProgExport]');log('export:',await toastTxt());
 // sort
 await clk('[data-act=sort]');log('sort ok');
 // appointments
 await tab('Appointments');log('appt cards',await ev(()=>document.querySelectorAll('[data-aid]').length),await ev(()=>[...document.querySelectorAll('[data-act=apTab]')].map(b=>b.textContent.trim()).join('|')));
 await clk('[data-act=apTab][data-v=Past]');log('past cards',await ev(()=>document.querySelectorAll('[data-aid]').length));
 await clk('[data-act=lpRange]');await p.fill('#layer [data-lpf]','2026-09-22');await p.fill('#layer [data-lpt2]','2026-09-23');await ev(()=>[...document.querySelectorAll('#layer .btn-p')].pop().click());await W(300);
 log('range chip:',await ev(()=>document.querySelector('[data-act=lpRange]').textContent.trim()),'cards',await ev(()=>document.querySelectorAll('[data-aid]').length));
 await clk('[data-act=lpRangeClear]');log('cleared cards',await ev(()=>document.querySelectorAll('[data-aid]').length));
 await shot('lp_appts2');
 // notes
 await tab('Tasks');
 await clk('[data-act=lpNoteAdd]');await ev(()=>[...document.querySelectorAll('#layer .btn-p')].pop().click());await W(200);log('note validation:',await ev(()=>document.querySelector('#layer [data-lperr]').textContent));
 await ev(()=>{document.querySelector('#layer [data-ned]').innerText='Call back about the visa'});
 await p.fill('#layer [data-ndate=lpn]','2026-12-05');await p.selectOption('#layer [data-nch=lpn]','WhatsApp');
 await ev(()=>[...document.querySelectorAll('#layer .btn-p')].pop().click());await W(300);
 log('note saved:',await toastTxt(),'cards',await ev(()=>document.querySelectorAll('.card.p-4.fade-in').length));
 await shot('lp_notes2');
 await clk('[data-act=lpNoteMenu]');log('note menu:',await ev(()=>[...document.querySelectorAll('.ddm button')].map(x=>x.textContent.trim()).join(',')));
 await ev(()=>[...document.querySelectorAll('.ddm button')].find(b=>/^Edit/.test(b.textContent.trim()))?.click());await W(200);
 await p.fill('#layer [data-lpne]','Call back about the visa interview');await ev(()=>[...document.querySelectorAll('#layer .btn-p')].pop().click());await W(300);log('edit:',await toastTxt());
 await clk('[data-act=lpFuDone]');log('fu done:',await toastTxt());
 await clk('[data-act=lpNoteMenu]');await ev(()=>[...document.querySelectorAll('.ddm button')].find(b=>/Delete/.test(b.textContent))?.click());await W(300);log('delete note:',await toastTxt());
 // tasks
 await clk('[data-act=nTab][data-v=Tasks]');log('tasks',await ev(()=>document.querySelectorAll('[data-act=lpTaskTog]').length));
 await clk('[data-act=lpTaskAdd]');await ev(()=>[...document.querySelectorAll('#layer .btn-p')].pop().click());await W(200);log('task validation:',await ev(()=>document.querySelector('#layer [data-lperr]').textContent));
 await p.fill('#layer [data-lpt]','Prepare the contract');await ev(()=>[...document.querySelectorAll('#layer .btn-p')].pop().click());await W(300);log('task add:',await toastTxt(),await ev(()=>document.querySelectorAll('[data-act=lpTaskTog]').length));
 await clk('[data-act=lpTaskTog]');log('task toggle:',await toastTxt());
 await clk('[data-act=lpTaskDel]');log('task del:',await toastTxt());
 await shot('lp_tasks2');
 // activity
 await tab('Activity Logs');log('log entries',await ev(()=>document.querySelectorAll('#page .card.fade-in').length));
 await shot('lp_log2');
 await clk('[data-act=lpDate]');await p.fill('#layer [data-lpdv]','2026-11-20');await ev(()=>[...document.querySelectorAll('#layer .btn-p')].pop().click());await W(300);
 log('filtered entries',await ev(()=>document.querySelectorAll('#page .card.fade-in').length),await ev(()=>document.querySelector('[data-act=lpDate]').textContent.trim()));
 await clk('[data-act=lpDate]');await p.fill('#layer [data-lpdv]','2026-01-01');await ev(()=>[...document.querySelectorAll('#layer .btn-p')].pop().click());await W(300);log('empty filter:',await ev(()=>/No activity on this date/.test(document.body.innerText)));
 await clk('[data-act=lpDateClear]');log('clear -> entries',await ev(()=>document.querySelectorAll('#page .card.fade-in').length));
 // archive + delete
 await clk('[data-act=leadProfArch]');log('archive:',await toastTxt());await clk('[data-act=leadProfArch]');
 await clk('[data-act=lpKebab]');await ev(()=>[...document.querySelectorAll('.ddm button')].find(b=>/Delete lead/.test(b.textContent))?.click());await W(300);log('delete dlg:',await ev(()=>document.querySelector('#layer .modal h3')?.textContent));
 const before=await ev(()=>S.leads.length);await ev(()=>[...document.querySelectorAll('#layer .btn-p')].pop().click());await W(500);
 log('after delete leads',before,'->',await ev(()=>S.leads.length),'route',await ev(()=>route),await toastTxt());
 await ev(()=>document.querySelector('.tst-b button')?.click());await W(300);log('undo delete leads',await ev(()=>S.leads.length));
};
