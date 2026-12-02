import re
p='/home/claude/ex/v2/index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    assert n>=1,('missing',a[:80])
    if cnt==1: assert n==1,('multi',n,a[:80])
    s=s.replace(a,b)
# (e) openMenu: search when >5 options
rep("/* unified dropdown: search when there are more than 6 options, tick on the current one */\n  const srch=items.filter(x=>!x.group).length>6;","/* unified dropdown: search when there are more than 5 options, tick on the current one */\n  const srch=items.filter(x=>!x.group).length>5;")
rep("`<div class=\"ddm-s\"><input placeholder=\"Search…\" aria-label=\"Search options\"></div>`","`<div class=\"ddm-s\"><input placeholder=\"${esc(o.field?'Search '+String(o.field).toLowerCase()+'…':'Search…')}\" aria-label=\"Search options\"></div>`")
# (e) filter panel: search when >5 incl None
rep("const srch=!date&&!radio&&!dup&&f.vals&&f.vals.length>7;","const srch=!date&&!radio&&!dup&&f.vals&&f.vals.length>5;")
# (d) filter panel footer: Select all when nothing selected
rep("const clr=(date&&f.cur)||(!radio&&!date&&f.set.size)?`<div class=\"ff-foot\"><button type=\"button\" data-fclrf=\"${f.id}\">Clear Selection</button></div>`:'';",
"const clr=(date&&f.cur)||(!radio&&!date&&f.set.size)?`<div class=\"ff-foot\"><button type=\"button\" data-fclrf=\"${f.id}\">Clear Selection</button></div>`:(!radio&&!date&&f.vals&&f.vals.length?`<div class=\"ff-foot\"><button type=\"button\" data-fall=\"${f.id}\">Select all</button></div>`:'');")
rep("const cf=t.closest('[data-fclrf]');if(cf){","const fa=t.closest('[data-fall]');if(fa){const f=filterFields(key).find(x=>x.id===fa.dataset.fall);if(f&&f.set){f.vals.forEach(v=>f.set.add(v))}PG[key]=1;render();redraw();return}\n   const cf=t.closest('[data-fclrf]');if(cf){")
# (d,e) colFiltPop
rep("p.innerHTML=`<div class=\"px-1 pb-2\"><div class=\"h-9 px-2.5 rounded-lg border border-primary-200 bg-app-input flex items-center gap-2 focus-within:border-primary-1000\">${ic('search',14,'#827599')}<input data-cq class=\"flex-1 min-w-0 bg-transparent border-0 p-0 text-sm outline-none focus:ring-0\" placeholder=\"Search\" aria-label=\"Search values\"></div></div>",
"const lbl0=String(c.label).replace(/<[^>]+>/g,'');const showQ=vals.length+(none?1:0)>5;\n p.innerHTML=(showQ?`<div class=\"px-1 pb-2\"><div class=\"h-9 px-2.5 rounded-lg border border-primary-200 bg-app-input flex items-center gap-2 focus-within:border-primary-1000\">${ic('search',14,'#827599')}<input data-cq class=\"flex-1 min-w-0 bg-transparent border-0 p-0 text-sm outline-none focus:ring-0\" placeholder=\"Search ${esc(lbl0.toLowerCase())}…\" aria-label=\"Search ${esc(lbl0)}\"></div></div>`:'')+`")
rep("<button class=\"text-xs font-medium text-grey-600 hover:text-primary-1000\" data-cclr>Clear Selection</button><span class=\"text-[11px] text-grey-500\" data-cn>${set.size?set.size+' selected':''}</span></div>`;\n draw('');",
"<button class=\"text-xs font-medium text-grey-600 hover:text-primary-1000\" data-cclr>${set.size?'Clear Selection':'Select all'}</button><span class=\"text-[11px] text-grey-500\" data-cn>${set.size?set.size+' selected':''}</span></div>`;\n draw('');")
rep("p.querySelector('[data-cq]').focus();\n p.querySelector('[data-cq]').addEventListener('input',e=>draw(e.target.value.toLowerCase()));\n p.addEventListener('click',e=>{e.stopPropagation();if(e.target.closest('[data-cclr]')){set.clear();PG[key]=1;render();closePop()}});",
"p.querySelector('[data-cq]')?.focus();\n p.querySelector('[data-cq]')?.addEventListener('input',e=>draw(e.target.value.toLowerCase()));\n const sync=()=>{p.querySelector('[data-cn]').textContent=set.size?set.size+' selected':'';p.querySelector('[data-cclr]').textContent=set.size?'Clear Selection':'Select all'};\n p.addEventListener('click',e=>{e.stopPropagation();if(e.target.closest('[data-cclr]')){if(set.size){set.clear();PG[key]=1;render();closePop()}else{vals.forEach(([v])=>set.add(v));PG[key]=1;render();draw(p.querySelector('[data-cq]')?.value.toLowerCase()||'');sync();const a=$(`#page [data-act=colFilt][data-k=\"${key}\"][data-c=\"${ck}\"]`);if(a)a.setAttribute('aria-expanded','true')}}});")
rep("p.querySelector('[data-cn]').textContent=set.size?set.size+' selected':'';PG[key]=1;render();const a=$(`#page [data-act=colFilt]","sync();PG[key]=1;render();const a=$(`#page [data-act=colFilt]")
# fc inline editor: search only if >5 options
rep("${d.nos?'':`<div class=\"fc-srch\">","${(d.nos||opts.length<=5)?'':`<div class=\"fc-srch\">")
open(p,'w',encoding='utf-8').write(s)
print('ok')
