p='/home/claude/ex/v2/index.html'
s=open(p,encoding='utf-8').read()
a=s.index("function docCell(r,d,admin){")
b=s.index("const docSt=(r,d,admin)")
new='''/* 2 Dec: document cells are icon-only — tick approved, x rejected, clock pending, bell notified, dashed dash not uploaded. Hover = status tooltip, click = the same details pop-up as before. */
const DOC_ICO={'Approved':['bg-green-100','#057A55','tick'],'Pending':['bg-yellow-100','#8E4B10','clock'],'Rejected':['bg-red-100','#E02424','x'],'Notified':['bg-blue-100','#1A56DB','bell'],'Not uploaded':['border border-dashed border-grey-300 bg-white','#968CAA','dash'],'Sent':['bg-blue-100','#1A56DB','bell'],'Opened':['bg-primary-100','#5B31AA','eye'],'Downloaded':['bg-teal-100','#036672','tick'],'Visible':['bg-green-100','#057A55','eye'],'Internal':['bg-grey-100','#4B4063','lock']};
const docIcoG=(k,c)=>k==='bell'?`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 8-3 8h18s-3-1-3-8M10.3 20a2 2 0 0 0 3.4 0"/></svg>`:k==='dash'?`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 8h6"/></svg>`:docGlyph(k,c).replace(/width="12" height="12"/,'width="16" height="16"');
function docCell(r,d,admin){const v=r.docs[d]||(r.docs[d]={s:'Not uploaded'});let s=v.s;if(s==='Not sent')s='Not uploaded';if(!admin&&s==='Not uploaded'&&v.rem)s='Notified';
 const A=`data-act="docInfo" data-id="${r.id}" data-d="${esc(d)}" data-adm="${admin?1:0}" aria-haspopup="dialog" aria-expanded="false"`;
 const [bg,c,g]=DOC_ICO[s]||['bg-grey-100','#6D5E88','dash'];const tip=s==='Rejected'&&v.why?`Rejected · ${v.why}`:s==='Approved'&&v.at?`Approved · ${v.at}`:s;
 return `<button type="button" class="doc-ico ${bg}" ${A} data-tip="${esc(tip)}" aria-label="${esc(d)}: ${esc(s)}. Show details">${docIcoG(g,c)}</button>`}
'''
s=s[:a]+new+s[b:]
s=s.replace("  .doc-cell{display:inline-flex;","  .doc-ico{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:999px;transition:box-shadow 120ms}.doc-ico:hover{box-shadow:0 0 0 2px #DED6EE}.doc-ico:focus-visible{outline:2px solid #5B31AA;outline-offset:2px}\n  .doc-cell{display:inline-flex;",1)
# tracker step columns that are documents -> same cell as the Documents tab
old="const stepCol=(s,i)=>({k:'st'+i,label:s,w:150,r:r=>{"
assert s.count(old)==1
s=s.replace(old,"const STEP_DOC={'Passport copy':'Passport','Photo':'Photo'};\nconst stepCol=(s,i)=>STEP_DOC[s]?({k:'st'+i,label:STEP_DOC[s],w:150,fv:r=>docSt(r,STEP_DOC[s],0),r:r=>docCell(r,STEP_DOC[s],0)}):({k:'st'+i,label:s,w:150,r:r=>{")
s=s.replace("return done?`<span class=\"inline-flex items-center gap-1 text-green-500 text-sm\">${ic('tickCircle',16,'#0E9F6E')}Done</span>`:dash}});","return done?`<span class=\"inline-flex items-center gap-1 text-green-500 text-sm\">${ic('tickCircle',16,'#0E9F6E')}Done</span>`:dash}});",1)
open(p,'w',encoding='utf-8').write(s);print('ok')
