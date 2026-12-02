module.exports=async({p,W,ev,clk,shot,log,tab})=>{
 await tab('Appointments');
 const cnt=()=>ev(()=>({pop:document.querySelectorAll('.popover,.pop2').length,modal:!!document.querySelector('#layer .modal'),toast:[...document.querySelectorAll('.tst-b,.tst-s')].map(x=>x.textContent.trim().slice(0,40)).join('|')}));
 await clk('[data-act=apptKebab]');log('kebab',JSON.stringify(await cnt()));await ev(()=>closePop());
 await clk('[data-act=apptAct]');log('act',JSON.stringify(await cnt()));
 await clk('[data-act=apptQuick]');log('quick',JSON.stringify(await cnt()));
 await tab('Programs Interested');await clk('[data-act=pgSize]');log('pgsize',JSON.stringify(await cnt()));await ev(()=>closePop());
 await clk('[data-act=goLeads]');log('back route',await ev(()=>route));
 await ev(()=>{location.hash='#lead'});await W(900);
 await clk('[data-act=leadDD][data-k=source]');log('source dd',JSON.stringify(await cnt()));await ev(()=>closePop());
 await clk('[data-act=leadDD][data-k=eng]');log('eng dd',JSON.stringify(await cnt()));await ev(()=>closePop());
 await clk('[data-act=leadStatusDD]');log('status dd',JSON.stringify(await cnt()));await ev(()=>closePop());
 await clk('[data-act=leadEnroll]');log('enroll',JSON.stringify(await cnt()));await ev(()=>closePop());
 await clk('[data-act=leadProfArch]');log('archive',JSON.stringify(await cnt()));
 await clk('[data-act=leadProfArch]');
 log('copy name-phone-email',await ev(()=>{document.querySelector('#page .cp-btn').click();return [...document.querySelectorAll('.tst-b,.tst-s')].map(x=>x.textContent.trim()).join('|')}));
 log('fc phone click',await ev(()=>{const c=document.querySelector('.card [data-act=cpTxt],[data-act=fcCopy]');return c?c.dataset.act:'none'}));
};
