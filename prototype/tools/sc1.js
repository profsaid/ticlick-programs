module.exports=async({p,W,ev,clk,shot,log,tab})=>{
 await shot('lp_app');
 log('edit btn',await ev(()=>document.querySelectorAll('[data-act=lpEditSec]').length));
 await clk('[data-act=lpEditSec][data-k=main]');await shot('lp_edit');
 log('fc cells in edit',await ev(()=>document.querySelectorAll('.lp-edit .fc').length));
 await clk('[data-act=lpEditSec][data-k=main]');
 await tab('Programs Interested');await shot('lp_progs');
 await tab('Appointments');await shot('lp_appts');
 await tab('Tasks');await shot('lp_notes');
 await tab('Activity Logs');await shot('lp_log');
};
