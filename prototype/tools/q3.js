module.exports=async T=>{const {ev,log}=T;
log(await ev(()=>{const A=S.leads.filter(r=>pxNotes(r).some(n=>n.role==='partner'));return JSON.stringify({n:A.length,arch:A.filter(r=>r.archived).length,scr:A.filter(r=>fcGet(r,'screen')).length,scrAll:S.leads.filter(r=>fcGet(r,'screen')).length,ids:A.slice(0,8).map(r=>r.id)})}));
};
