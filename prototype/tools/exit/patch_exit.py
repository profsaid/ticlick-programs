import re,sys
P='/home/claude/ticlick-programs/prototype/index.html'
h=open(P,encoding='utf-8').read()
n0=len(h)
def rep(old,new,cnt=1):
    global h
    c=h.count(old)
    if c!=cnt: sys.exit(f'COUNT {c}!={cnt}: {old[:90]!r}')
    h=h.replace(old,new)

# --- data: statuses + reasons (Saeed 7 Dec 21:52)
rep("PAX_ST=['Active','Canceled','Withdrawal']",
    "PAX_ST=['Active','Completed','Exited'] /* 7 Dec (Exit feature): status per program — Active, Completed, Exited with a reason */,EXIT_R=[{id:'canceled',label:'Canceled',help:'Rejected by the placement, the partner or the agency.',subs:['Rejected by the placement','Rejected by the partner','Rejected by the agency']},{id:'withdrawn',label:'Withdrawn',help:'The participant left the program.',subs:['Student asked to withdraw','Stopped responding',\"Didn't pay\"]},{id:'visa',label:'Visa refused',help:'The visa was refused. The participant can’t apply again.',subs:[]},{id:'other',label:'Other',help:'Type the reason.',subs:[],text:true}] /* Saeed 7 Dec 21:52 — sub-reasons = his examples until the final list */")
rep("const PAX=seedPax();PAX.forEach((r,i)=>{r.xdocs=[];",
    "const PAX=seedPax();paxExitSeed(PAX);PAX.forEach((r,i)=>{r.xdocs=[];")

# --- name pill (table, kanban): Completed / Exited · reason / Withdrawal requested / Archived
rep("""const pstatPill=r=>r.pstat!=='Active'?`<span class="pstat ${r.pstat==='Withdrawal'?'is-red':''}" title="Participant status: ${esc(r.pstat)}"><i aria-hidden="true"></i>${esc(r.pstat)}</span>`:'';""",
    """const pstatPill=(r,x='')=>{const s=pstOf(r);if(s==='Active'&&!r.wreq)return '';if(s!=='Active'&&s===pstCur()&&!x&&rb()==='tracker')return ''; /* the Completed / Exited tab already says it */const t=s==='Active'?'Withdrawal requested':s==='Exited'?'Exited · '+exitR(r.exit.reason).label:s;return `<span class="pstat ${s==='Active'?'is-orange':s==='Exited'?'is-red':'is-blue'} ${x}" title="${esc(s==='Exited'?'Exited · '+exitTxt(r):t)}"><i aria-hidden="true"></i>${esc(t)}${r.arch?' · Archived':''}</span>`}; /* 7 Dec: Exit feature */""")
rep("""${r.pstat!=='Active'?`<span class="pstat kbc-pstat ${r.pstat==='Withdrawal'?'is-red':''}" title="Participant status: ${esc(r.pstat)}"><i aria-hidden="true"></i>${esc(r.pstat)}</span>`:''}""",
    """${pstatPill(r,'kbc-pstat')}""")

# --- filter panel: Participant status → Exit reason (status has its own tabs now)
rep("${grp('Participant status','pstat',PAX_ST)}","${grp('Exit reason','pstat',EXIT_R.map(x=>x.label))}")
rep("{id:'pstat',label:'Participant status',vals:PAX_ST,set:S.cf.pstat}","{id:'pstat',label:'Exit reason',vals:EXIT_R.map(x=>x.label),set:S.cf.pstat}")
rep("if(f.pstat.size&&!f.pstat.has(r.pstat))return false;","if(f.pstat.size&&!(r.exit&&f.pstat.has(exitR(r.exit.reason).label)))return false;")

# --- tracker rows: status tabs (Active / Completed / Exited); stage tabs only for Active
rep("""const paxRows=(key)=>{const pre=r=>r.program===S.ce.prog&&(key!=='ceTrack'||(S.cf.stg?.size?S.cf.stg.has(r.stage):r.stage===S.ceStg[key]))&&paxFilter(r);""",
    """const paxRows=(key)=>{const pre=r=>r.program===S.ce.prog&&(key!=='ceTrack'||(pstIn(r)&&(pstCur()!=='Active'||(S.cf.stg?.size?S.cf.stg.has(r.stage):r.stage===S.ceStg[key]))))&&paxFilter(r); /* 7 Dec: status tabs on the Tracker */""")
rep("""function kbBoard(key){const q=(S.q[key]||'').toLowerCase().trim();const all=S.T[key].filter(r=>r.program===S.ce.prog&&paxFilter(r)&&""",
    """function kbBoard(key){const q=(S.q[key]||'').toLowerCase().trim();const all=S.T[key].filter(r=>r.program===S.ce.prog&&pstOf(r)==='Active'&&paxFilter(r)&&""")
rep(""" const inProg=S.T[key].filter(r=>r.program===S.ce.prog&&paxFilter(r));""",
    """ const inProg=S.T[key].filter(r=>r.program===S.ce.prog&&(key!=='ceTrack'||pstOf(r)==='Active')&&paxFilter(r));""")
rep("""`<div class="card mt-6 overflow-hidden">${key==='ceTrack'?`<div class="tabrow" role="tablist">""",
    """`<div class="card mt-6 overflow-hidden">${key==='ceTrack'?pstBar(key):''}${key==='ceTrack'&&pstCur()==='Active'?`<div class="tabrow" role="tablist">""")
rep("""  ${key==='ceTrack'&&S.kb?`<div class="card mt-6 overflow-hidden flex flex-col kb-card">${bar}${kbBoard(key)}</div></div>`""",
    """  ${key==='ceTrack'&&S.kb?`<div class="card mt-6 overflow-hidden flex flex-col kb-card">${pstBar(key)}${bar}${kbBoard(key)}</div></div>`""")
# status column on the Tracker
rep("""  lc('stage','Stage',r=>stageCell(r,k),220),lc('reached','Reached at',r=>tx(r.reached),140),""",
    """  lc('stage','Stage',r=>stageCell(r,k),220),{k:'pst',label:tA('Participant status'),sort:1,w:240,fv:r=>pstOf(r)+(r.exit?' · '+exitR(r.exit.reason).label:''),r:r=>pstTag(r)} /* 7 Dec: Exit feature */,lc('reached','Reached at',r=>tx(r.reached),140),""")
# row actions: eye + 3 dots (status actions); Delete moved into the Exited 3-dots
old_act=re.search(r'<button data-act="rowDel" data-id="\$\{id\}" class="p-1 rounded hover:bg-red-100" aria-lab[^`]*?</button>',h[h.index('const actPax=id=>'):h.index('const actPax=id=>')+3000]).group(0)
i0=h.index('const actPax=id=>');i1=h.index('\n',i0);seg=h[i0:i1]
assert seg.count(old_act)==1
h=h[:i0]+seg.replace(old_act,'''<button data-act="pstRow" data-id="${id}" class="p-1 rounded hover:bg-primary-100 text-grey-800" aria-label="More actions" title="More actions" aria-haspopup="menu" aria-expanded="false">${kebab(20)}</button>''')+h[i1:]

# --- side profile header: the status tag with chevron
rep("""${k==='pax'?pstatPill(r):''}""","""${k==='pax'?pstTag(r):''}""")

# --- full profile: tag after the program, Next Follow Up, live tab list
rep("""${esc(S.progName)}${vx('arrow-square-down',16)}</button>`,""",
    """${esc(S.progName)}${vx('arrow-square-down',16)}</button>${R&&R.pstat?`<span class="w-px h-5 bg-primary-200 mx-1" aria-hidden="true"></span>${pstTag(R)}`:''}`,""")
rep("""['user','Assigned to',PA?asgAv(PA):'Unassigned'],['building','Partner',PP||'—'],['idcard','Visa Result',PV],['calendar','Start & End Date',PD]];""",
    """['user','Assigned to',PA?asgAv(PA):'Unassigned'],['building','Partner',PP||'—'],['calendar','Next Follow Up',nfuView(R)],['calendar','Start & End Date',PD]]; /* 7 Dec: Next Follow Up as live (replaces Visa Result) */""")
rep("""const EX_PTABS=[['Application','app'],['Resume','cv'],['Stages','layers'],['Placements','brief'],['Appointments','calendar'],['Documents','doc'],['Tasks','task'],['Activity Logs','activity'],['Payments','card'],['Visa Info','idcard'],['Flight Info','airplane']];""",
    """const EX_PTABS=[['Application','app'],['Documents','doc'],['Resume','cv'],['Stages','layers'],['Placements','brief'],['Appointments','calendar'],['Payments','card'],['Visa Info','idcard'],['Flights info','airplane'],['Notes & Tasks','task'],['Activity Logs','activity'],['Main Info','user']]; /* 7 Dec: the live system's tabs, in its order */""")
rep("""  if(!isSA()&&!EX_PTABS.some(t=>t[0]===p.tab))p.tab='Application';""",
    """  if(p.tab==='Tasks'&&!isSA())p.tab='Notes & Tasks';if(p.tab==='Flight Info')p.tab='Flights info';
  if(!isSA()&&!EX_PTABS.some(t=>t[0]===p.tab))p.tab='Application';""")
rep(""" case 'Flight Info':return `<h2 class="text-base font-medium text-grey-900">Flight Info</h2>""",
    """ case 'Main Info':{const R=(S.ppId&&(findRow(S.ppId).row||docRec(S.ppId)))||{};return appSection(S.lead,'pmain2','Main Information',[['Full Name',esc(R.name||'—')],['Email',cpTxt(R.email||'—','Email')],['Phone Number',cpTxt(R.phone||'—','Phone number')],['Whatsapp Number',cpTxt(R.phone||'—','WhatsApp number')],['Date of Birth','12 Dec 1991'],['Gender',esc(R.gender||'—')],['English Level',esc(R.eng&&R.eng!=='—'?R.eng:'—')]])}
 case 'Flight Info':case 'Flights info':return `<h2 class="text-base font-medium text-grey-900">Flights info</h2>""")
rep(""" case 'Tasks':return notesTasks(st);
 case 'Activity Logs':return actLogs('application');
 }""",""" case 'Tasks':case 'Notes & Tasks':return notesTasks(st);
 case 'Activity Logs':return actLogs('application');
 }""")
rep("'Flights info':'airplane','Flight Info':'airplane',","'Flights info':'airplane','Flight Info':'airplane','Main Info':'profile',")

# --- application statuses: Withdraw and Archive removed (7 Dec 22:32)
rep("const APP_STS=['In progress','Under Review','Return','Submit to partner','Pending approval','Approve','Withdraw','Archive'];",
    "const APP_STS=['In progress','Under Review','Return','Submit to partner','Pending approval','Approve']; /* 7 Dec 22:32: Withdraw and Archive removed — leaving a program is the Exit status */")
rep("if(!r[f])r[f]=APP_STS[(appN(r)*3+Math.floor(appN(r)/8))%8];","if(!r[f])r[f]=APP_STS[(appN(r)*3+Math.floor(appN(r)/8))%APP_STS.length];")
rep("r.status=i%11===0&&r.pending?'Pending approval':APP_STS[(i*3+Math.floor(i/8))%8]","r.status=i%11===0&&r.pending?'Pending approval':APP_STS[(i*3+Math.floor(i/8))%APP_STS.length]")

# --- the feature block
blk=open('/home/claude/exs/exit_block.js',encoding='utf-8').read()
rep("showLoader(1200);\n</script>\n</body>",blk+"\nshowLoader(1200);\n</script>\n</body>")
open(P,'w',encoding='utf-8').write(h)
print('ok',n0,len(h))
