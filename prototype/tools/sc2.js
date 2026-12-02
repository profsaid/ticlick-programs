module.exports=async({p,W,ev,clk,shot,log,tab})=>{
 const logs=()=>ev(()=>lpLogs(leadRec()).slice(0,6).map(x=>x.h.replace(/<[^>]+>/g,'')));
 const toastTxt=()=>ev(()=>[...document.querySelectorAll('.tst-b,.tst-s')].map(x=>x.textContent.trim().slice(0,60)).join(' | '));
 // stage
 await clk('.pipe-f button:nth-child(6)');log('stage toast:',await toastTxt());
 // labels
 await clk('.fc[data-fc=labels]');log('label editor open:',await ev(()=>!!document.querySelector('.fc-ed,.fcpop,[role=listbox]')));
 await p.keyboard.press('Escape');await W(200);
 // kebab
 await clk('[data-act=lpKebab]');log('kebab items:',await ev(()=>[...document.querySelectorAll('.ddm [role=menuitem],.ddm button')].map(x=>x.textContent.trim()).join(',')));
 await p.keyboard.press('Escape');await W(200);await ev(()=>closePop());
 // channels
 for(const c of ['Email','WhatsApp','Call']){await clk(`[data-act=channel][data-t=${c}]`);log(c,'dialog:',await ev(()=>document.querySelector('#layer .modal h3')?.textContent));
  if(c!=='Call'){await ev(()=>[...document.querySelectorAll('#layer .modal .btn-p')].pop().click());await W(200);log(' validation:',await ev(()=>document.querySelector('#layer [data-lperr]')?.textContent));
   if(c==='Email')await p.fill('#layer [data-lps]','Visa documents');await p.fill('#layer [data-lpm]','Hello there');}
  await ev(()=>[...document.querySelectorAll('#layer .modal .btn-p')].pop().click());await W(250);log(' after send:',await toastTxt(),'| modal closed:',await ev(()=>!document.querySelector('#layer .modal')))}
 // application edit
 await clk('[data-act=lpEditSec][data-k=pers]');await clk('.lp-edit .fc[data-fc=city]');await p.keyboard.type('Cairo');await p.keyboard.press('Enter');await W(300);
 log('city:',await ev(()=>fcGet(leadRec(),'city')),'toast:',await toastTxt());
 await clk('[data-act=lpEditSec][data-k=pers]');
 await clk('[data-act=lpDownload]');log('download toast:',await toastTxt());
 await clk('[data-act=lpAppMore]');log('appmore:',await ev(()=>[...document.querySelectorAll('.ddm button')].map(x=>x.textContent.trim()).join(',')));await ev(()=>closePop());
 log('log after:',JSON.stringify(await logs()));
 await shot('lp_after1');
};
