p='/home/claude/ex/v2/index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,('count',s.count(a),a[:70])
    s=s.replace(a,b)
rep("subs:[['apps','Applications','applications'],['place','Placements','placements'],['docs','Documents','documents'],['track','Tracker','tracker']]}","subs:[['track','Tracker','tracker'],['docs','Documents','documents'],['place','Placements','placements'],['apps','Applications','applications']]}")
rep("subs:[['apps','Applications','sa/applications'], /* Documents (sa/documents) built 29 Nov, hidden from the menu for now */['track','Tracker','sa/tracker']]}","subs:[['track','Tracker','sa/tracker'],['docs','Documents','sa/documents'],['sch','Schools applications','sa/school-applications'],['apps','Applications','sa/applications']]}")
# menuActive: school-applications -> sch
rep("if(sa&&b==='school-applications')return['sa','apps'];","if(sa&&b==='school-applications')return['sa','sch'];")
# title chevrons
rep("+(PAGE_TB&&!$('#page>.tbl-page')?'':PAGE_TB?","+(g&&GROUPS[g]&&GROUPS[g].subs.length>1&&sub&&b!=='profile'&&!b.startsWith('create')?(()=>{const L=GROUPS[g].subs,i=L.findIndex(x=>x[0]===sub),pv=L[i-1],nx=L[i+1];const bt=(d,t,ic0)=>`<button type=\"button\" class=\"iconbtn !w-7 !h-7 !rounded-lg\" data-act=\"subNav\" data-g=\"${g}\" data-d=\"${d}\" ${t?`aria-label=\"${d<0?'Previous':'Next'} tab: ${esc(t[1])}\" data-tip=\"${d<0?'Previous':'Next'}: ${esc(t[1])}\"`:`disabled aria-label=\"${d<0?'No previous tab':'No next tab'}\"`}>${ic(ic0,16)}</button>`;return `<span class=\"subnav items-center gap-0.5 shrink-0 ml-1\" role=\"group\" aria-label=\"Switch tab\">${bt(-1,pv,'chevU')}${bt(1,nx,'chevD')}</span>`})():'')\n  +(PAGE_TB&&!$('#page>.tbl-page')?'':PAGE_TB?")
rep("  body.menu-collapsed .sub-wrap{display:none}","  body.menu-collapsed .sub-wrap{display:none}\n  .subnav{display:none}body.menu-collapsed .subnav{display:inline-flex}.subnav .iconbtn:disabled{opacity:.35;cursor:not-allowed}")
open(p,'w',encoding='utf-8').write(s);print('ok')
