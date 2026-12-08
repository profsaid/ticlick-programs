import sys
P='/home/claude/ticlick-programs/prototype/index.html'
h=open(P,encoding='utf-8').read()
def rep(old,new,cnt=1):
    global h
    c=h.count(old)
    if c!=cnt: sys.exit(f'COUNT {c}!={cnt}: {old[:90]!r}')
    h=h.replace(old,new)

# 1) Tracker: status bar removed — Completed / Exited become tinted tabs after the stage tabs (Saeed 8 Dec 13:59, option A)
rep("""`<div class="card mt-6 overflow-hidden">${key==='ceTrack'?pstBar(key):''}${key==='ceTrack'&&pstCur()==='Active'?`<div class="tabrow" role="tablist">${tabs.map(([t,c])=>`<button role="tab" aria-selected="${!S.cf.stg?.size&&S.ceStg[key]===t}" class="${!S.cf.stg?.size&&S.ceStg[key]===t?'on':''}" data-act="paxTab" data-k="${key}" data-v="${t}">${tA(t)}${tabN(c)}</button>`).join('')}</div>`:''}""",
    """`<div class="card mt-6 overflow-hidden">${key==='ceTrack'?`<div class="tabrow" role="tablist">${tabs.map(([t,c])=>{const on=pstCur()==='Active'&&!S.cf.stg?.size&&S.ceStg[key]===t;return `<button role="tab" aria-selected="${on}" class="${on?'on':''}" data-act="paxTab" data-k="${key}" data-v="${t}">${tA(t)}${tabN(c)}</button>`}).join('')}${pstTabs(key)}</div>`:''}""")
rep("""  ${table(key,cols,rows,'clickable')}</div></div>`}`}""",
    """  ${table(key,cols,rows,'clickable')}</div>${key==='ceTrack'?pstArchLink(key):''}</div>`}`}""")
rep("""<div class="card mt-6 overflow-hidden flex flex-col kb-card">${pstBar(key)}${bar}""","""<div class="card mt-6 overflow-hidden flex flex-col kb-card">${bar}""")

# 2) Header: the separate Tasks icon is removed — tasks live in the bell now (Saeed 8 Dec 14:00)
rep("""        <button data-act="toast" data-msg="Tasks — not part of this flow" class="w-12 h-12 flex items-center justify-center rounded-2xl border border-primary-200 hover:bg-primary-50" aria-label="Tasks" data-icon="navTask"></button>\n""","")
rep("""<button data-act="notif" aria-haspopup="dialog" aria-expanded="false" class="w-12 h-12 flex items-center justify-center rounded-2xl border border-primary-200 hover:bg-primary-50" aria-label="Notifications" data-icon="navBell"></button>""",
    """<button data-act="notif" aria-haspopup="dialog" aria-expanded="false" class="bell-cy w-12 h-12 flex items-center justify-center rounded-2xl border border-primary-200 hover:bg-primary-50" aria-label="Notifications" data-icon="navBell"></button>""")
# bell icon: the cycling bell paints itself (open / focus state kept)
rep("""const sync=()=>{const v=b.getAttribute('aria-expanded')==='true'||b.matches(':focus-visible');if(v===on)return;on=v;b.innerHTML=v?BELL_ON:SHELL_ICONS.navBell};""",
    """const sync=()=>{const v=b.getAttribute('aria-expanded')==='true'||b.matches(':focus-visible');if(v===on)return;on=v;bellPaint(v)};""")

# 3) Notifications panel: tabs Notifications / Tasks / Withdrawals (replace All / Unread)
rep("""const NTF={tab:'all',loaded:false,""","""const NTF={tab:'ntf',loaded:false,""")
rep(""" ['user','Complete your profile','A few more details are needed before you can continue.','12:30 AM','t',1],
 ['prog','New program available','A new opportunity has just been added. Take a look before applications close.','12:30 AM','y',0],
 ['timer','Application deadline approaching','Don’t miss your chance. Submit your application before the deadline.','12:30 AM','y',0],""",
    """ ['user','Complete your profile','A few more details are needed before you can continue.','12:30 AM','t',1],
 ['prog','New program available','A new opportunity has just been added. Take a look before applications close.','12:30 AM','y',1],
 ['timer','Application deadline approaching','Don’t miss your chance. Submit your application before the deadline.','12:30 AM','y',1],""")
rep(""" const list=NTF.tab==='unread'?NTF.items.filter(i=>i.un):NTF.items;""",""" if(NTF.tab==='tasks')return bellTasksHtml();if(NTF.tab==='wd')return bellWdHtml();
 const list=NTF.items;""")
rep("""<div class="ntf-r"><div class="ntf-tabs" role="tablist">${[['all','All'],['unread','Unread']].map(([v,l])=>`<button type="button" role="tab" class="ntf-tab${NTF.tab===v?' on':''}" data-ntf="tab" data-v="${v}" aria-selected="${NTF.tab===v}">${l}</button>`).join('')}</div>
 <button type="button" class="ntf-m" data-ntf="all" ${un?'':'disabled'}>${NTF_TICK}<span>Mark all as read</span></button></div>""",
    """<div class="ntf-r"><div class="ntf-tabs" role="tablist">${BELL_TABS().map(x=>`<button type="button" role="tab" class="ntf-tab bt-${x.k}${NTF.tab===x.k?' on':''}" data-tico="0" data-ntf="tab" data-v="${x.k}" aria-selected="${NTF.tab===x.k}">${x.l}${x.n?`<span class="bt-n">${x.n}</span>`:''}</button>`).join('')}</div></div>""")
rep("""<div class="ntf-h"><h2>Notifications</h2><button type="button" class="ntf-x" ""","""<div class="ntf-h"><h2>Notifications</h2>${NTF.tab==='ntf'?`<button type="button" class="ntf-m ml-auto mr-1" data-ntf="all" ${un?'':'disabled'} aria-label="Mark all as read" title="Mark all as read">${NTF_TICK}</button>`:''}<button type="button" class="ntf-x" """)
rep("""  if(a==='close'){closePop();anchor.focus()}""","""  if(a==='close'){closePop();anchor.focus()}
  else if(a==='task'){closePop();location.hash='#tasks'}
  else if(a==='wdOpen'||a==='wdAcc'||a==='wdRej'){const r=PAX.find(x=>x.id===b.dataset.id);closePop();if(!r)return;if(a==='wdOpen'){location.hash='#profile/'+r.id;return}pstDo(a==='wdAcc'?'wAccept':'wReject',r);setTimeout(bellPaint,0)}""")
rep("""function ntfOpen(anchor){
 if($('.ntf')){closePop();return}""","""function ntfOpen(anchor){
 if($('.ntf')){closePop();return}
 NTF.tab=BELL.cur||NTF.tab;if(!BELL_TABS().some(x=>x.k===NTF.tab))NTF.tab='ntf';""")

# 4) Side profile header (Saeed 8 Dec 14:02): no program name when the program tags are on top; the stage as plain text
#    (changed only from the Stages section); status / rank / status-tag chevrons only on hover
rep("""  :`<span class="text-secondary-1100 font-medium truncate">${esc(r.program)}</span><span class="text-grey-400">•</span>${EX_STG.includes(r.stage)&&r.steps?`<span class="pv-fc">${fcL(r,'stage')}</span>`:`<span class="pill !h-6 bg-primary-100 text-primary-1000 shrink-0">${esc(r.stage)}</span>`}`;""",
    """  :`${pvTabs()?'':`<span class="text-secondary-1100 font-medium truncate">${esc(r.program)}</span><span class="text-grey-400">•</span>`}<span class="text-grey-600">Current stage</span><span class="font-medium text-grey-1000">${esc(r.stage||'—')}</span>`; /* 8 Dec 14:02: stage is read-only here — changed from the Stages section */""")

blk=open('/home/claude/exs/exit_block2.js',encoding='utf-8').read()
rep("\nshowLoader(1200);\n</script>\n</body>","\n"+blk+"\nshowLoader(1200);\n</script>\n</body>")
open(P,'w',encoding='utf-8').write(h)
print('ok')
