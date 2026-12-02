p='/home/claude/ex/v2/index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,('count',s.count(a),a[:80])
    s=s.replace(a,b)
rep("function filterFields(key){if(FSPEC_MANUAL.has(key))return xfFields(key);const pax=","""/* 2 Dec: participant tables use the order Saeed gave; whatever isn't listed follows (the stage-dependent ones). */
const PAX_ORD={
 ceTrack:{ids:['x:assigned','x:c_partner','sp','place','x:lbl','pay','visa','x:d_enrolled','x:d_reached','x:d_upd'],drop:['ready','doc','pstat','x:c_src','x:c_eng','x:d_screen','x:d_start'],lbl:{'x:assigned':'Assignee','x:c_partner':'Partner','sp':'Sponsor','place':'Placement Status','pay':'Invoice','visa':'Visa status','x:lbl':'Label','x:d_enrolled':'Enrolled date','x:d_reached':'Reached at','x:d_upd':'Last update'}},
 cePlace:{ids:['x:assigned','x:c_stage','place','gender','x:c_eng','visa','x:lbl','sp','host','x:c_partner','x:d_ps','x:d_pe'],drop:['doc','pay','pstat','x:c_pls','x:d_enrolled'],lbl:{'x:assigned':'Assignee','x:c_stage':'Stage','place':'Placement Status','gender':'Gender','x:c_eng':'English Level','visa':'Visa Status','x:lbl':'Labels','sp':'Sponsor','host':'Host Company','x:c_partner':'Partners','x:d_ps':'Participants Start Date','x:d_pe':'Participants End Date'}},
 ceDocs:{ids:['doc','x:c_stage','place','pay','visa','x:c_d_Passport','x:c_d_Photo','x:c_d_CV','x:c_d_Bank Statement','x:c_d_Medical Certificate','x:d_upd'],drop:['pstat'],lbl:{'doc':'Documents','x:c_stage':'Stages','place':'Placement Status','pay':'Payment Status','visa':'Visa Status','x:d_upd':'Last update'}}};
function filterFields(key){const out=filterFields0(key),O=PAX_ORD[key];if(!O)return out;
 if(!out.some(f=>f.id==='sp'))out.push({id:'sp',label:'Sponsor',vals:['CIEE','Intrax','InterExchange'],set:S.cf.sp},{id:'host',label:'Host Company',vals:PL_HOSTS.map(h=>h[0]),set:S.cf.host},{id:'gender',label:'Gender',vals:['Male','Female'],set:S.cf.gender});
 const by=new Map(out.map(f=>[f.id,f])),first=O.ids.map(i=>by.get(i)).filter(Boolean),rest=out.filter(f=>!O.ids.includes(f.id)&&!O.drop.includes(f.id)&&!['sp','host','gender'].includes(f.id));
 return [...first,...rest].map(f=>O.lbl[f.id]?{...f,label:O.lbl[f.id]}:f)}
function filterFields0(key){if(FSPEC_MANUAL.has(key))return xfFields(key);const pax=""")
rep("S.cf={chips:new Set(),visa:new Set(),pstat:new Set(),pay:new Set(),place:new Set(),doc:new Set(),ready:new Set()};","S.cf={chips:new Set(),visa:new Set(),pstat:new Set(),pay:new Set(),place:new Set(),doc:new Set(),ready:new Set(),sp:new Set(),host:new Set(),gender:new Set()};")
rep("if(f.pay.size&&!f.pay.has(r.invoice))return false;","if(f.pay.size&&!f.pay.has(r.invoice))return false;if(f.sp.size&&!f.sp.has(r.sponsor))return false;if(f.host.size&&!f.host.has(r.pl?.host||plView(r).items?.[0]?.host))return false;if(f.gender.size&&!f.gender.has(r.gender||fcSeed(r).gender))return false;")
rep("+f.pay.size+f.place.size+f.doc.size};","+f.pay.size+f.place.size+f.doc.size+f.sp.size+f.host.size+f.gender.size};")
open(p,'w',encoding='utf-8').write(s);print('ok')
