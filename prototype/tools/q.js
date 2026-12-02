module.exports=async T=>{const {ev,log}=T;
log(await ev(()=>JSON.stringify({p:S.leads.slice(0,12).map(r=>[r.partner,fcGet(r,'partner'),pxNotes(r).length]),withP:S.leads.filter(r=>notePartner(r)).length,withNotesP:S.leads.filter(r=>notePartner(r)&&pxNotes(r).length).length})));
};
