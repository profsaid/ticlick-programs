module.exports=async T=>{const {ev,W,log}=T;
await ev(()=>{location.hash='#leads'});await W(900);
const id=await ev(()=>S.leads.find(r=>!r.archived&&leadMajs(r).length>1&&r.progs?.length).id);
await ev(id=>H.pvOpen({dataset:{id}}),id);await W(600);
log(await ev(()=>[...document.querySelectorAll('.pv-drawer [data-card]')].map(c=>c.dataset.card).join(' / ')),'| hidden:',await ev(()=>[...S.pv.hidden].join(',')),'| ord:',await ev(()=>pvOrd().join(',')));
};
