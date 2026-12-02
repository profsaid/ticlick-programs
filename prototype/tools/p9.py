import re
p='/home/claude/ex/v2/index.html';s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    c=s.count(a);assert c==n,(c,a[:80]);s=s.replace(a,b)

# 1) SA "Schools applications" opens the per-school applications page
rep("'sa/school-applications':pgSaApps,","'sa/school-applications':pgSaSch,")

# 2) SA tracker — same column logic as the CE tracker (no English level / screening interview)
a="  ...(sa?[{k:'schools',label:'Schools',sort:1,r:uaChip},{k:'ccs',label:'Countries',r:r=>flagsC(r.ccs)},{k:'eng',label:'English Level',sort:1,r:r=>fc(r,'eng')},{k:'screen',label:'Screening Interviews',w:190,r:r=>fc(r,'screen')}]"
rep(a,"  ...(sa?[]")
a=" const cols=[{k:'name',label:sa?'Student':'Participant',sort:1,r:nmC},{k:'assigned',label:'Assigned to',sort:1,r:asgC},"
rep(a," if(sa)return saTrackPage(mod,key,stages,progs,cur,act,st,inProg,rows,tip,dc);\n"+a)
s=s.replace("function pgSaTrack(){","""/* 2 Dec: SA tracker follows the CE tracker columns — student contact, assignment, stage, notes, labels, invoice, documents as icons */
function saTrackPage(mod,key,stages,progs,cur,act,st,inProg,rows,tip,dc){rows.forEach(saDocsSeed);
 const nm=r=>`<div class="flex items-center gap-2 min-w-0">${avatar(r.name,32)}<div class="leading-tight min-w-0"><span class="cell text-grey-900 font-medium">${esc(r.name)}</span><span class="sub2"><span class="cell">${esc(r.code)}</span></span></div></div>`;
 const D=d=>({k:'d_'+d,label:d,w:150,fv:r=>docSt(r,d,0),r:r=>(saDocsSeed(r),docCell(r,d,0))});
 const cols=[{k:'name',label:'Student',sort:1,w:240,r:nm},{k:'email',label:'Email',sort:1,w:230,r:r=>fc(r,'email')},{k:'phone',label:'Phone Number',sort:1,w:220,r:r=>fc(r,'phone')},{k:'assigned',label:'Assigned to',sort:1,w:190,r:asgC},{k:'partner',label:'Partner',sort:1,w:190,r:prtC},
  {k:'stage',label:'Stage',sort:1,w:150,r:r=>stgC(r.stage)},{k:'n',label:'Notes',w:120,r:noteC},{k:'enrolled',label:'Enrolled date',sort:1,w:150,r:r=>txtC(r.enrolled)},{k:'l',label:'Labels',w:170,r:lblC},{k:'invoice',label:'Invoice',sort:1,w:190,fv:r=>r.invoice,r:invCell},
  {k:'schools',label:'Schools',sort:1,w:150,r:uaChip},{k:'ccs',label:'Countries',w:140,r:r=>flagsC(r.ccs)},
  {k:'appt',label:'Appointments',sort:1,w:160,r:r=>{const a=['pending','confirmed','declined','none'][r.id.slice(-1)%4];return `<span class="tip" data-tip="${tip[a]}" style="color:${dc[a]}">16 June 2026</span>`}},
  D('Passport'),D('Photo'),{k:'act',label:'Actions',w:110,r:r=>actions(r.id,'openPart')}];
 const tabs=stages.map(s=>[s,S.T[key].filter(r=>inProg(r)&&r.stage===s).length]);
 return `<div class="p-6 pb-8 tbl-page">${crumbHead(mod,'Tracker',progs,cur,act,key)}
  <div class="card mt-6 overflow-hidden"><div class="tabrow">${tabs.map(([t,n])=>`<button class="${st.stg===t?'on':''}" data-act="trkStage" data-k="sa" data-v="${esc(t)}" role="tab" aria-selected="${st.stg===t}">${esc(t)}${tabN(n)}</button>`).join('')}</div>
  ${toolbar(key,{addLabel:'Add Participants',addAct:'addPart',searchPh:'Search in students'}).replace(/<div class="ml-auto flex items-center gap-3 shrink-0">[\\s\\S]*<\\/div><\\/div>$/,`<div class="ml-auto flex items-center gap-3 shrink-0"><button class="iconbtn" data-act="colSet" data-k="${key}" aria-label="Table settings" title="Table settings">${vx('row-horizontal',22)}</button></div></div>`)}${table(key,cols,rows,'clickable')}</div></div>`}
function pgSaTrack(){""",1)

# 3) SA Applications — same column order as CE Applications
a="const cols=[{k:'name',label:'Student',sort:1,w:200,r:nmC},{k:'status'"
i=s.index(a);j=s.index('];',i)
body=s[i+len('const cols=['):j]
parts=[];d=0;cur=''
for ch in body:
    if ch in '{[(':d+=1
    if ch in '}])':d-=1
    if ch==',' and d==0: parts.append(cur);cur='';continue
    cur+=ch
parts.append(cur)
key=lambda x:re.search(r"k:'(\w+)'",x).group(1)
m={key(x):x for x in parts}
assert set(m)=={'name','status','schools','email','phone','program','assigned','partner','n','enrolled','l','nat','act'},m.keys()
prog=[x for x in parts if "k:'program'" in x][0]
order=[m['name'],m['email'],m['phone'],m['assigned'],m['partner'],m['status'],m['schools'],prog,m['n'],m['l'],m['enrolled'],m['nat'],m['act']]
s=s[:i]+'const cols=['+','.join(order)+s[j:]

# 4) SA Documents — Last update, like CE Documents
a="...DOCS_A.map(d=>({k:'a_'+d,label:hd(d,1),w:150,fv:r=>docSt(r,d,1),r:r=>docCell(r,d,1)})),{k:'act',label:'Actions',w:120,r:r=>actDV(r.id,'saOpenReview')}];"
rep(a,"...DOCS_A.map(d=>({k:'a_'+d,label:hd(d,1),w:150,fv:r=>docSt(r,d,1),r:r=>docCell(r,d,1)})),{k:'upd',label:'Last update',sort:1,w:190,dv:r=>saDocUpd(r)?.at,r:r=>{const u=saDocUpd(r);return u?`<div class=\"leading-tight min-w-0\"><span class=\"cell text-grey-900\">${esc(u.at)}</span><span class=\"sub2\"><span class=\"cell\">${esc(u.d)} · ${esc(u.s)}</span></span></div>`:dash}},{k:'act',label:'Actions',w:120,r:r=>actDV(r.id,'saOpenReview')}];")
rep("function pgSaDocs(){","const saDocUpd=r=>{const D=saDocsSeed(r);let b=null;Object.entries(D).forEach(([d,v])=>{if(v.at&&(!b||Date.parse(v.at)>Date.parse(b.at)))b={d,s:v.s,at:v.at}});return b};\nfunction pgSaDocs(){")

# 5) Participant side panel: stage is a dropdown (same as lead status / rank)
a="<span class=\"pill !h-6 bg-primary-100 text-primary-1000 shrink-0\">${esc(r.stage)}</span>`;\n const what="
rep(a,"${EX_STG.includes(r.stage)&&r.steps?`<span class=\"pv-fc\">${fcL(r,'stage')}</span>`:`<span class=\"pill !h-6 bg-primary-100 text-primary-1000 shrink-0\">${esc(r.stage)}</span>`}`;\n const what=")

# 6) Payments cards: same amounts and colours as the Invoice column
a="case 'Payments':{const tot=2878,paid=r.invoice==='Paid'?tot:r.invoice==='Partially Paid'?1200:0;return row('Invoice',pill(r.invoice||'Open',r.invoice==='Paid'?'bg-green-100 text-green-700':r.invoice==='Partially Paid'?'bg-yellow-100 text-yellow-800':'bg-grey-100 text-grey-700'))+row('Paid',`$${paid.toLocaleString()} of $${tot.toLocaleString()}`)"
rep(a,"case 'Payments':{const {tot,paid}=invAmt(r);return row('Invoice',invCell(r))+row('Paid',`$${paid.toLocaleString()} of $${tot.toLocaleString()}`)")
a="case 'Payments':{const tot=r.total||2878,paid=r.paid!=null?r.paid:(r.invoice==='Paid'?tot:r.invoice==='Partially Paid'?1200:0),bal=tot-paid,st=paid>=tot?'Paid':paid?'Partially Paid':'Unpaid';"
rep(a,"case 'Payments':{const _ia=invAmt(r),tot=r.total||_ia.tot,paid=r.paid!=null?r.paid:_ia.paid,bal=tot-paid,st=paid>=tot?'Paid':paid?'Partially Paid':'Unpaid';")
a="row('Status',pill(st,st==='Paid'?'bg-green-100 text-green-700':st==='Partially Paid'?'bg-yellow-100 text-yellow-800':'bg-red-100 text-red-600'))"
rep(a,"row('Status',`<span class=\"text-sm font-medium ${st==='Paid'?'text-green-700':st==='Partially Paid'?'text-secondary-1100':'text-red-600'}\">${st}</span>`)")

# 7) Placements card: same placement states as the Placement column; dates coloured by approval
a="row('Status',stC(r.pl.status))+row('Dates',r.pl.start+' – '+r.pl.end)+tail}"
rep(a,"row('Status',plCell(r))+row('Start date',dateCell(r,'start'))+row('End date',dateCell(r,'end'))+tail}")

# 8) Side panel "Last Notes": Admin / Partner badge
a="<span class=\"text-[11px] text-grey-500\">${esc(n.by)} · ${esc(n.at)}</span>${n.fu?fuChip(n.fu):''}"
rep(a,"${n.sys?'':noteRole(n)}<span class=\"text-[11px] text-grey-500\">${esc(n.by)} · ${esc(n.at)}</span>${n.fu?fuChip(n.fu):''}")

# 9) Lead full profile notes: Admin / Partner badge, partner notes read only
a="<span class=\"font-medium text-grey-1000\">${esc(n.by)}</span><span class=\"text-grey-500\">·</span><span class=\"text-grey-600\">${esc(n.at)}${n.edited?' · edited':''}</span><span class=\"ml-auto\">${kb(i)}</span>"
rep(a,"<span class=\"font-medium text-grey-1000\">${esc(n.by)}</span>${n.sys?'':noteRole(n)}<span class=\"text-grey-500\">·</span><span class=\"text-grey-600\">${esc(n.at)}${n.edited?' · edited':''}</span><span class=\"ml-auto\">${isPartnerNote(n)?'':kb(i)}</span>")

# 10) Lead full profile: Enroll never disabled (more than one program), Enrolled shown beside it
a="${L.enrolled?`<span class=\"h-10 px-3 rounded-xl bg-green-100 text-green-500 text-sm font-medium inline-flex items-center gap-2\">${ic('tickCircle',18,'#0E9F6E')}Enrolled</span>`:`<button"
rep(a,"${L.enrolled?`<span class=\"h-10 px-3 rounded-xl bg-green-100 text-green-500 text-sm font-medium inline-flex items-center gap-2\" data-tip=\"Enrolled in ${esc((R.progs||[]).join(', ')||'a program')}\">${ic('tickCircle',18,'#0E9F6E')}Enrolled</span>`:''}${1?`<button")

# 11) Lead full profile: copy name, phone and email (same as the side panel)
a="<button class=\"w-4 h-4 text-grey-600 hover:text-primary-1000\" data-act=\"toast\" data-msg=\"Lead ID copied\" aria-label=\"Copy lead ID\">${vx('copy',16)}</button>`,"
rep(a,"${cpBtn([D.name,D.phone||R.phone,D.email||R.email].filter(x=>x&&x!=='—').join('\\n'),'Name, phone and email')}`,")

# 12) Lead full profile › Programs Interested: enrolled programs are locked
a="`<button class=\"p-1 rounded hover:bg-red-50\" data-act=\"lpProgDel\" data-n=\"${esc(r.name)}\" aria-label=\"Remove ${esc(r.name)}\" data-tip=\"Remove\">${ic('trash',20,'#E02424')}</button>`"
rep(a,"(R.progs||[]).includes(r.name)?`<span class=\"pill !h-7 bg-green-100 text-green-700 gap-1\" data-tip=\"Enrolled — can’t be removed\">${ic('tickCircle',14,'#0E9F6E')}Enrolled</span>`:"+a)

# 13) Lead full profile: Majors Interested tab (same list as the side panel)
rep("const tabs=[['Application','app'],['Programs Interested','layers'],['Appointments','calendar']","const tabs=[['Application','app'],['Programs Interested','layers'],['Majors Interested','book'],['Appointments','calendar']")
rep(" }else if(L.tab==='Appointments')body=lpAppts("," }else if(L.tab==='Majors Interested'){\n  body=lpMajs(R);\n }else if(L.tab==='Appointments')body=lpAppts(")
rep("function lpProgSet(R,","""function lpMajs(R){const L=leadMajs(R).map(majOf).filter(Boolean);
 const bar=`<div class="p-4 flex items-center justify-between gap-3"><h2 class="text-xl font-medium text-grey-1000">Majors Interested <span class="text-base text-grey-600 font-normal">(${L.length})</span></h2><button class="btn btn-w h-10 px-4" data-act="pvMajAdd" data-id="${R.id}" aria-haspopup="menu" aria-expanded="false">${ic('plus',16)}Add Major</button></div>`;
 if(!L.length)return `<div class="card !rounded-xl overflow-hidden">${bar}<div class="border-t border-primary-100">${emptyT('No majors yet','Add the majors '+esc(R.name.split(' ')[0])+' is interested in.')}</div></div>`;
 return `<div class="card !rounded-xl overflow-hidden">${bar}${npTbl(['Major','School','Country','Level','Next intake','Actions'],L.map(m=>[`<span class="cell text-grey-900 font-medium">${esc(m.name)}</span>`,txtC(m.school),txtC((SA_DATA.c||{})[m.cc]||m.cc),txtC(m.level),txtC(m.intake),`<button class="p-1 rounded hover:bg-red-50" data-act="pvMajDel" data-id="${R.id}" data-m="${m.id}" aria-label="Remove ${esc(m.name)}" data-tip="Remove">${ic('trash',20,'#E02424')}</button>`]),{bare:1,key:'profMaj',w:[240,240,140,120,140]})}</div>`}
function lpProgSet(R,""")

# 14) Bulk "More" (assign placements) on Placements too
rep("${key==='ceTrack'?`<button class=\"iconbtn !w-10 !h-10 border border-primary-200 rounded-xl bg-white\" data-act=\"paxMore\"","${key==='ceTrack'||key==='cePlace'?`<button class=\"iconbtn !w-10 !h-10 border border-primary-200 rounded-xl bg-white\" data-act=\"paxMore\" data-k=\"${key}\"")
rep("paxMore:(t)=>{const ids=[...S.sel.ceTrack];","paxMore:(t)=>{const ids=[...S.sel[t.dataset.k||'ceTrack']];")
# Placements page: status column uses the same placement states
rep("lc('pls','Status',r=>r.pl?stC(r.pl.status):`<span class=\"text-sm text-grey-600\">${tA('No placement')}</span>`,140)","{k:'pls',label:tA('Status'),w:260,fv:plState,r:plCell}")
open(p,'w',encoding='utf-8').write(s);print('ok')
