module.exports=async({p,W,ev,shot,log,tab})=>{
 await shot('v_app');
 for(const [t,n] of [['Programs Interested','v_prog'],['Appointments','v_appt'],['Documents','v_docs'],['Tasks','v_notes'],['Activity Logs','v_log']]){await tab(t);await shot(n)}
 await tab('Tasks');await ev(()=>document.querySelector('[data-act=nTab][data-v=Tasks]').click());await W(300);await shot('v_tasks');
};
