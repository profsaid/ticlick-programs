p='/home/claude/ex/v2/index.html'
s=open(p).read()
def rep(a,b,c=1):
    global s
    assert s.count(a)==c,(s.count(a),a[:70])
    s=s.replace(a,b)
rep('<div class="px-6 pb-4 pt-0"><div class="rounded-xl border border-primary-200 p-4 flex flex-col gap-1">','<div class="px-6 pb-4 ${o.gap?\'pt-4\':\'pt-0\'}"><div class="rounded-xl border border-primary-200 p-4 flex flex-col gap-1">')
rep("source:r.refer||'—',status:r.status","source:leadSrc(r),status:r.status")
rep("openMenu(t,k==='source'?['Facebook Ads','Instagram','Website','WhatsApp','Referral']:['Beginner','Intermediate','Advanced','Upper intermediate'],v=>{if(k==='source')R.refer=v;else fcPut(R,'eng',v);render()},{cur:S.lead[k]})","openMenu(t,k==='source'?LSRC:['Beginner','Intermediate','Advanced','Upper intermediate'],v=>{if(k==='source')R.src=v;else fcPut(R,'eng',v);lpLog(R,(k==='source'?'changed the source to ':'changed the English level to ')+'<b class=\"font-medium\">'+esc(v)+'</b>');render()},{cur:S.lead[k]})")
rep("statusLabel:'Current Status',status:L.status,statusAct:'leadStatusDD',assignedHtml:","gap:1,info:lpInfo(R),statusLabel:'Current Status',status:L.status,statusAct:'leadStatusDD',assignedHtml:")
rep("lpAppts(R,S.profile.appts.slice(0,3))","lpAppts(R,lpApList(R),D)")
rep('<button class="btn btn-o h-11 px-4" data-act="lpDownload">${ic(\'export\',18,\'#5B31AA\')}Download Application</button>','<button class="btn btn-g !bg-grey-100 !text-secondary-1100 h-10 px-4" data-act="lpDownload">Download Application</button>')
rep("{bare:1,key:'profInt'}","{bare:1,key:'profInt',w:[260,150,150,150,180,150]}")
rep("function apptCard(a){","function apptCard(a,who){who=who||{name:'Saeed Gamal',email:'Saeed@Microsoft.com'};")
rep("${avatar('Saeed Gamal',24)}<span class=\"font-medium text-grey-900\">Saeed Gamal</span><span class=\"flex items-center gap-1\">${ic('brief',14,'#6D5E88')}${a.role}</span><span>•</span><span class=\"flex items-center gap-1\">${ic('mail',14,'#6D5E88')}Saeed@Microsoft.com</span><span>•</span><span class=\"flex items-center gap-1\">${ic('building',14,'#6D5E88')}${a.company}</span></div>",
"${avatar(who.name,24)}<span class=\"font-medium text-grey-900\">${esc(who.name)}</span>${a.role?`<span class=\"flex items-center gap-1\">${ic('brief',14,'#6D5E88')}${esc(a.role)}</span><span>•</span>`:''}<span class=\"flex items-center gap-1\">${ic('mail',14,'#6D5E88')}${esc(who.email)}</span>${a.company?`<span>•</span><span class=\"flex items-center gap-1\">${ic('building',14,'#6D5E88')}${esc(a.company)}</span>`:''}</div>")
rep('data-act="apptQuick" data-id="${a.id}" aria-label="Quick action"></button>','data-act="apptQuick" data-id="${a.id}" aria-label="Send reminder" data-tip="Send reminder">${ic(\'mail\',18,\'#5B31AA\')}</button>')
rep('class="w-10 h-10 rounded-xl bg-primary-100 hover:bg-primary-200 transition" data-act="apptQuick"','class="w-10 h-10 rounded-xl bg-primary-100 hover:bg-primary-200 transition flex items-center justify-center" data-act="apptQuick"')
rep("const lpApIso=a=>{","const lpApIso=a=>{if(a.iso)return a.iso;")
rep("function lpAppts(R,list){const o=LP(R)","function lpAppts(R,list,D){D=D||leadData(R);const who={name:D.name,email:D.email},o=LP(R)")
_k=s.index("function lpAppts");_a="shown.map(apptCard).join('')";_i=s.index(_a,_k);s=s[:_i]+"shown.map(a=>apptCard(a,who)).join('')"+s[_i+len(_a):]
rep("  .fl>input,.fl>.fl-box{","  .fl>input,.fl>select,.fl>.fl-box{")
rep("  .fl>input:hover{","  .fl>select{background:#fff}.fl>input:hover,.fl>select:hover{")
rep("  .fl>input:focus,.fl>.fl-box:focus-within{","  .fl>input:focus,.fl>select:focus,.fl>.fl-box:focus-within{")
i=s.index(" apptAct:(t)=>{const a=S.profile.appts.find");j=s.index(" /* wizard nav */")
new=open('/home/claude/ex/tools/ap_handlers.js').read()
s=s[:i]+new+s[j:]
k=s.index("const lpApIso=")
s=s[:k]+open('/home/claude/ex/tools/ap_helpers.js').read()+s[k:]
k=s.index("function lpLogs(r)")
s=s[:k]+open('/home/claude/ex/tools/lp_info.js').read()+s[k:]
open(p,'w').write(s)
