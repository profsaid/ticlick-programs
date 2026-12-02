p='/home/claude/ex/v2/index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,('count',s.count(a),a[:80])
    s=s.replace(a,b)
# ---------- helpers inserted before stepCol def
helpers=r'''/* 2 Dec: Placement column (Tracker) — one state per participant. Sample data: the 3 selected placements come from the host list below. GAP: real placements come from the placement flow. */
const PL_HOSTS=[['Six Flags','Orlando'],['Hilton Resort','Sandusky'],['Yellowstone Park','Jackson'],['Cedar Point','Anaheim'],['Disney World','Austin']];
const PL_CLS={'Unassigned':'bg-grey-100 text-grey-700','Searching or selecting':'bg-blue-100 text-blue-700','Waiting approval':'bg-yellow-100 text-yellow-800','Approved':'bg-green-100 text-green-700','Rejected':'bg-red-100 text-red-600'};
const PL_ITEM={'Pending':['bg-yellow-100 text-yellow-800','Pending'],'Rejected':['bg-red-100 text-red-600','Rejected'],'Approved':['bg-green-100 text-green-700','Approved']};
function plView(r){if(r.plx)return r.plx;const i=idN(r),H=n=>PL_HOSTS[(i+n)%PL_HOSTS.length];
 if(!r.pl)return i%3===2?{state:'Searching or selecting'}:{state:'Unassigned'};
 if(r.pl.status==='Approved')return{state:'Approved',items:[{host:r.pl.host,city:r.pl.city,st:'Approved'}]};
 if(r.pl.status==='Pending')return{state:'Waiting approval',items:[0,1,2].map(n=>({host:H(n)[0],city:H(n)[1],st:'Pending'}))};
 return{state:'Rejected',items:[0,1,2].map(n=>({host:H(n)[0],city:H(n)[1],st:'Rejected'}))}}
const plState=r=>plView(r).state;
function plCell(r){const v=plView(r),st=v.state,chip=t=>`<span class="pill !h-7 ${PL_CLS[st]}">${esc(t)}</span>`;
 if(st==='Approved')return `<div class="leading-tight flex flex-col gap-1 items-start">${chip('Approved (1 Placement)')}<span class="sub2">${ic('pin',14,'#827599')}<span class="cell">${esc(v.items[0].city)}</span></span></div>`;
 if(st==='Rejected')return chip('Rejected (all were rejected)');
 if(st==='Waiting approval')return `<div class="flex flex-col gap-1 items-start">${chip('Waiting approval')}${v.items.map(x=>`<span class="inline-flex items-center gap-1.5 text-xs text-grey-800"><span class="w-1.5 h-1.5 rounded-full ${x.st==='Rejected'?'bg-red-600':x.st==='Approved'?'bg-green-500':'bg-yellow-500'}" aria-hidden="true"></span>${esc(x.city)} · ${esc(x.host)} <span class="text-grey-500">${esc(x.st)}</span></span>`).join('')}</div>`;
 return chip(st)}
/* Invoice column: amount text, colour carries the state — no chip */
function invAmt(r){const i=idN(r),tot=1000+(i%4)*500;const paid=r.invoice==='Paid'?tot:r.invoice==='Partially Paid'?Math.round(tot*(.3+(i%3)*.2)/100)*100:0;return{tot,paid}}
const $$m=n=>'$'+n.toLocaleString('en-US');
function invCell(r){const {tot,paid}=invAmt(r),st=r.invoice;
 if(!st)return dash;
 const [cls,txt,tip]=st==='Paid'?['text-green-700',`Paid ${$$m(tot)}`,'Fully paid']:st==='Partially Paid'?['text-secondary-1100',`Paid ${$$m(paid)} of ${$$m(tot)}`,`Remaining ${$$m(tot-paid)}`]:['text-red-600',`Unpaid ${$$m(tot)}`,`Nothing paid yet · ${$$m(tot)} due`];
 return `<span class="inline-flex items-center text-sm font-medium ${cls}" data-tip="${esc(tip)}" tabindex="0">${esc(txt)}</span>`}
/* Start / End date: the date the participant actually travels. Orange = waiting for admin, green = approved, red = rejected (reason required). */
function dateSt(r,k){r.dst=r.dst||{};if(!r.dst[k]){const h=(idN(r)+(k==='end'?1:0))%5;r.dst[k]=h===0?{s:'Approved'}:h===1?{s:'Rejected',why:'Dates clash with the host company season'}:{s:'Waiting'}}return r.dst[k]}
const DT_CLS={Waiting:'bg-yellow-100 text-yellow-800',Approved:'bg-green-100 text-green-700',Rejected:'bg-red-100 text-red-600'};
function dateCell(r,k){const d=dateSt(r,k),v=r[k];if(!v||v==='—')return dash;const lab={Waiting:'Waiting admin approval',Approved:'Approved',Rejected:'Rejected'+(d.why?' · '+d.why:'')}[d.s];
 return `<button type="button" class="pill !h-7 ${DT_CLS[d.s]} ${d.s==='Waiting'?'hover:ring-2 hover:ring-yellow-300':''}" data-act="dateAct" data-id="${r.id}" data-dk="${k}" data-tip="${esc(lab)}" aria-haspopup="menu" aria-label="${k==='start'?'Start':'End'} date ${esc(v)}: ${esc(lab)}">${esc(v)}</button>`}
function dateReject(r,k){const prev={...dateSt(r,k)};let why='';const nm=k==='start'?'Start date':'End date';
 const draw=err=>{modal({title:`Reject ${nm.toLowerCase()}?`,focus:0,body:`<div class="flex flex-col gap-3"><div class="text-sm text-grey-700">${esc(r.name)} asked to travel on <b>${esc(r[k])}</b>. Tell them why it can’t work.</div><label class="flex flex-col gap-1.5 text-sm font-medium text-grey-900">Reason <span class="text-red-600 -mt-1">*</span><textarea class="w-full rounded-xl border ${err?'border-red-600':'border-primary-200'} px-3 py-2 text-sm font-normal" rows="3" data-dtwhy placeholder="Why is this date rejected?" aria-label="Reason">${esc(why)}</textarea></label>${err?'<div class="text-xs text-red-600" role="alert">Write a reason to reject the date.</div>':''}</div>`,
  actions:[{label:'Cancel'},{label:'Reject date',cls:'btn-p !bg-red-600 hover:!bg-red-800',fn:()=>{why=$('#layer [data-dtwhy]')?.value.trim()||'';if(!why){draw(1);return}r.dst[k]={s:'Rejected',why};closeModal();render();toast(`${nm} rejected`,{undo:()=>{r.dst[k]=prev;render()}})}}]})};draw()}
'''
rep("const STEP_DOC={'Passport copy':'Passport','Photo':'Photo'};",helpers+"const STEP_DOC={'Passport copy':'Passport','Photo':'Photo'};")
# ---------- tracker columns
a=s.index("  lc('stage','Stage',r=>stageCell(r,k),220),lc('reached','Reached at',r=>tx(r.reached),140),{k:'screen'")
b=s.index("  ...STEPS[st].map(stepCol)",a)
newcols="""  lc('stage','Stage',r=>stageCell(r,k),220),lc('reached','Reached at',r=>tx(r.reached),140),{k:'n',label:tA('Notes'),w:120,r:noteC},lc('sponsor','Sponsor',r=>tx(r.sponsor),130),lc('enrolled','Enrolled date',r=>tx(r.enrolled),140),lc('nnum','N Number',r=>tx(r.nnum||('N00'+(4412000+idN(r)*37))),150),
  {k:'l',label:tA('Labels'),w:170,r:lblC},{k:'invoice',label:tA('Invoice'),sort:1,w:190,fv:r=>r.invoice,r:invCell},{k:'start',label:tA('Start date'),sort:1,w:200,dv:r=>r.start,r:r=>dateCell(r,'start')},{k:'end',label:tA('End date'),sort:1,w:200,dv:r=>r.end,r:r=>dateCell(r,'end')},{k:'plc',label:tA('Placement'),w:260,fv:plState,r:plCell},lc('visa','Visa status',r=>visaC(r.visa),150),lc('upd','Last update',updC,200),
"""
s=s[:a]+newcols+s[b:]
# ---------- handler dateAct + paxMore
rep(" subNav:(t)=>{"," dateAct:(t)=>{const r=docRec(t.dataset.id),k=t.dataset.dk;if(!r)return;const d=dateSt(r,k);if(d.s!=='Waiting'){toast(d.s==='Rejected'?'Rejected: '+(d.why||'no reason'):'Date approved');return}\n  openMenu(t,[{label:'Approve',icon:'tickCircle'},{label:'Reject',icon:'close',danger:1}],v=>{if(v==='Approve'){const prev={...d};r.dst[k]={s:'Approved'};render();toast((k==='start'?'Start':'End')+' date approved',{undo:()=>{r.dst[k]=prev;render()}})}else dateReject(r,k)})},\n paxMore:(t)=>{const ids=[...S.sel.ceTrack];openMenu(t,[{label:'Assign placements',icon:'building'}],()=>assignPlacements(ids))},\n subNav:(t)=>{")
rep("const docRec=id=>PAX.find(x=>x.id===id)||S.T.saApps?.find(x=>x.id===id);","""const docRec=id=>PAX.find(x=>x.id===id)||S.T.saApps?.find(x=>x.id===id);
function assignPlacements(ids){const L=ids.map(id=>PAX.find(x=>x.id===id)).filter(Boolean),ok=L.filter(r=>!['Waiting approval','Approved'].includes(plState(r))),skip=L.length-ok.length;
 if(!ok.length){toast('No placements assigned · everyone selected already has one waiting or approved');return}
 const prev=ok.map(r=>r.plx);ok.forEach(r=>{const i=idN(r);r.plx={state:'Waiting approval',items:[0,1,2].map(n=>({host:PL_HOSTS[(i+n)%5][0],city:PL_HOSTS[(i+n)%5][1],st:'Pending'}))}});render();
 bigToast(`Placements assigned to ${ok.length} participant${ok.length===1?'':'s'}${skip?` · ${skip} skipped (already waiting approval or approved)`:''}`,()=>{ok.forEach((r,i)=>{if(prev[i])r.plx=prev[i];else delete r.plx});render()})}""")
# bulk bar More
rep("Reminder sent to ${sel} participants (prototype)\">${ic('bell',18,'#FD8100')}Send Reminder</button><button class=\"btn btn-w h-10 px-4\" data-act=\"bulkExport\" data-k=\"${key}\">${ic('export',18,'#FD8100')}Export selected</button><button class=\"btn h-10 px-3 text-grey-600 hover:text-primary-1000\" data-act=\"clearSel\"","Reminder sent to ${sel} participants (prototype)\">${ic('bell',18,'#FD8100')}Send Reminder</button><button class=\"btn btn-w h-10 px-4\" data-act=\"bulkExport\" data-k=\"${key}\">${ic('export',18,'#FD8100')}Export selected</button>${key==='ceTrack'?`<button class=\"iconbtn !w-10 !h-10 border border-primary-200 rounded-xl bg-white\" data-act=\"paxMore\" aria-haspopup=\"menu\" aria-expanded=\"false\" aria-label=\"More actions\" data-tip=\"More\">${kebab(18)}</button>`:''}<button class=\"btn h-10 px-3 text-grey-600 hover:text-primary-1000\" data-act=\"clearSel\"")
# ---------- paxFilter: new placement states, doc vals
rep("if(f.place.size&&!f.place.has(r.pl?r.pl.status:'No placement'))return false;","if(f.place.size&&!f.place.has(plState(r)))return false;")
rep("if(f.doc.size&&![...f.doc].some(v=>v==='Any rejected'?DOCS_P.some(d=>r.docs[d].s==='Rejected'):v==='Any pending'?DOCS_P.some(d=>r.docs[d].s==='Pending'):v==='Any not uploaded'?DOCS_P.some(d=>r.docs[d].s==='Not uploaded'):r.docs[v.replace(' missing','')]?.s!=='Approved'))return false;","if(f.doc.size&&![...f.doc].some(v=>v==='Any Rejected'?DOCS_P.some(d=>r.docs[d].s==='Rejected'):v==='Any Pending'?DOCS_P.some(d=>r.docs[d].s==='Pending'):v==='Any not uploaded'?DOCS_P.some(d=>r.docs[d].s==='Not uploaded'):v==='All Approved'?DOCS_P.every(d=>r.docs[d].s==='Approved'):r.docs[v.replace(' missing','')]?.s!=='Approved'))return false;")
# cfPanel (older panel) values
s=s.replace("['Passport missing','Photo missing','Any rejected','Any pending','Any not uploaded']","DOCS_P.map(d=>d+' missing').concat(['Any Pending','Any Rejected','All Approved','Any not uploaded'])")
s=s.replace("['Approved','Pending','Others','No placement']","['Unassigned','Searching or selecting','Waiting approval','Approved','Rejected']")
# ---------- ceDocs last update column
rep("...DOCS_A.map(d=>({k:'a_'+d,label:hd(d,1),w:150,fv:r=>docSt(r,d,1),r:r=>docCell(r,d,1)})),{k:'act',label:tA('Actions'),w:140,r:r=>actPax(r.id)}];\n const legend=``;","...DOCS_A.map(d=>({k:'a_'+d,label:hd(d,1),w:150,fv:r=>docSt(r,d,1),r:r=>docCell(r,d,1)})),lc('upd','Last update',updC,200),{k:'act',label:tA('Actions'),w:140,r:r=>actPax(r.id)}];\n const legend=``;")
open(p,'w',encoding='utf-8').write(s);print('ok')
