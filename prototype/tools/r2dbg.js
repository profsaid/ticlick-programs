module.exports=async T=>{const {ev,W,log}=T;
await ev(()=>{location.hash='#leads'});await W(1000);
const id=await ev(()=>{const r=S.leads.find(r=>!r.archived&&fcGet(r,'screen')&&!r.si?.type);return r.id});
log(await ev(id=>{const r=S.leads.find(x=>x.id===id);const f=findRow(id).row;return JSON.stringify({prog:fcGet(r,'prog'),li:leadInt(r),same:f===r,fprog:f&&fcGet(f,'prog')})},id));
};
