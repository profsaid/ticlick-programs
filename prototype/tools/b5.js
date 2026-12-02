module.exports=async T=>{const {ev,W,log,shot,p}=T;
const go=async h=>{await ev(h=>{location.hash='#'+h},h);await W(1000)};
const btn=async l=>{await ev(l=>[...document.querySelectorAll('#layer .modal button.btn')].find(b=>b.textContent.trim()===l).click(),l);await W(400)};
const err=()=>ev(()=>[...document.querySelectorAll('#layer [role=alert]')].map(x=>x.textContent).join(' | '));
await go('leads');
const id=await ev(()=>S.leads.find(r=>!r.archived&&!fcGet(r,'screen')).id);
await ev(id=>H.pvOpen({dataset:{id}}),id);await W(600);
await ev(()=>document.querySelector('.pv-drawer [data-act=siSched]').click());await W(500);await shot('b5_online');
log('dlg count in code:',await ev(()=>typeof apptDlg+' '+typeof siDlg));
await btn('Schedule');log('online empty errors:',await err());await shot('b5_online_err');
// switch to onsite
await ev(()=>document.querySelector('#layer [data-siset=type][data-v=Onsite]').click());await W(300);
await p.fill('#layer [data-si=title]','Screening interview');
await btn('Schedule');log('onsite errors:',await err());await shot('b5_onsite_err');
log('title kept after switch:',await ev(()=>document.querySelector('#layer [data-si=title]').value));
// city before country
await ev(()=>document.querySelector('#layer [data-sidd=city]').click());await W(300);log('city first:',await err());
await ev(()=>document.querySelector('#layer [data-sidd=country]').click());await W(300);await shot('b5_country_menu');
await ev(()=>[...document.querySelectorAll('.ddm button')].find(b=>b.textContent.trim()==='Germany').click());await W(300);
await ev(()=>document.querySelector('#layer [data-sidd=city]').click());await W(300);
log('cities:',await ev(()=>[...document.querySelectorAll('.ddm button')].map(b=>b.textContent.trim()).join(', ')));
await ev(()=>[...document.querySelectorAll('.ddm button')].find(b=>b.textContent.trim()==='Berlin').click());await W(300);
await p.fill('#layer [data-si=date]','2026-12-10');await p.fill('#layer [data-si=time]','14:00');await p.fill('#layer [data-si=loc]','https://maps.google.com/?q=berlin');
await ev(()=>document.querySelector('#layer [data-sidd=tz]').click());await W(300);await ev(()=>[...document.querySelectorAll('.ddm button')].find(b=>/Berlin/.test(b.textContent)).click());await W(300);
await shot('b5_onsite_filled');
await btn('Schedule');
log('saved si:',await ev(id=>JSON.stringify(S.leads.find(x=>x.id===id).si),id));
await ev(()=>document.querySelector('.pv-drawer [data-card="Screening interview"]').scrollIntoView());await W(200);
log('card:',await ev(()=>document.querySelector('.pv-drawer [data-card="Screening interview"]').innerText.replace(/\n+/g,' | ')));await shot('b5_card');
// reschedule keeps values
await ev(()=>document.querySelector('.pv-drawer [data-act=siSched]').click());await W(400);
log('reschedule prefilled:',await ev(()=>[...document.querySelectorAll('#layer [data-sidd]')].map(b=>b.textContent.trim()).join(' / ')));await btn('Cancel');
await ev(()=>H.pvClose());await W(300);
// lead profile appointments use the same dialog
await go('lead');await T.tab('Appointments');
const n0=await ev(()=>apList().length);
await ev(()=>document.querySelector('#page [data-act=addAppt]').click());await W(400);await shot('b5_lp_add');
log('lp dialog:',await ev(()=>document.querySelector('#layer .modal').getAttribute('aria-label')+' | has type seg:'+!!document.querySelector('#layer [data-siset=type]')+' | has interviewer:'+!!document.querySelector('#layer [data-siview]')));
await p.fill('#layer [data-si=link]','https://meet.google.com/xyz');await btn('Add');
log('lp added',n0,'->',await ev(()=>apList().length),await ev(()=>JSON.stringify(apList().slice(-1)[0]).slice(0,260)));
await ev(()=>document.querySelector('#page [data-act=apptKebab]').click());await W(300);await ev(()=>[...document.querySelectorAll('.ddm button')].find(b=>/Reschedule/.test(b.textContent)).click());await W(400);
log('lp reschedule title:',await ev(()=>document.querySelector('#layer .modal')?.getAttribute('aria-label')),await ev(()=>document.querySelector('#layer [data-si=date]')?.value));await shot('b5_lp_res');
};
