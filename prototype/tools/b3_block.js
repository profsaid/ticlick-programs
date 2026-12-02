/* ===== 2 Dec, batch 3 — table cells: Placement (w, ae), Invoice (y), Actual start & end date (z) ===== */
/* Placements on offer — the "View Placements" list (company + city from Host Companies). Sample data. */
const PL_LIST=[{id:'PLC1',pos:'Food & Beverage Associate',host:'Cedar Point',city:'Sandusky'},{id:'PLC2',pos:'Lifeguard',host:'Six Flags',city:'Jackson'},{id:'PLC3',pos:'Housekeeping',host:'Hyatt Resort',city:'Orlando'},{id:'PLC4',pos:'Camp Counselor',host:'Camp Pinewood',city:'Lake Placid'}];
const PL_HOSTS=PL_LIST.map(p=>[p.host,p.city]);
const PL_CLS2={'Unassigned':'bg-grey-100 text-grey-700','Selecting':'bg-blue-100 text-blue-700','Waiting approval':'bg-yellow-100 text-yellow-800','Approved':'bg-green-100 text-green-700','Rejected':'bg-red-100 text-red-600'};
const PL_DOT={Pending:'bg-yellow-500',Approved:'bg-green-500',Rejected:'bg-red-600'};
/* one placement model per participant (r.plx): state + the placements assigned or chosen */
function plView(r){if(r.plx)return r.plx;const i=idN(r),P=n=>PL_LIST[(i+n)%PL_LIST.length];let v;
 if(!r.pl)v=i%3===2?{state:'Selecting',assigned:[0,1,2,3].map(n=>P(n).id)}:{state:'Unassigned'};
 else if(r.pl.status==='Approved'){const p=P(0);v={state:'Approved',items:[{...p,st:'Approved'}]}}
 else if(r.pl.status==='Pending')v={state:'Waiting approval',items:[0,1,2].map(n=>({...P(n),st:n===1&&i%2?'Rejected':'Pending'}))};
 else v={state:'Rejected',items:[0,1,2].map(n=>({...P(n),st:'Rejected'}))};
 return r.plx=v}
const plState=r=>plView(r).state;
function plCell(r){const v=plView(r),st=v.state;
 const chip=(t,act,tip)=>act?`<button type="button" class="pill !h-7 ${PL_CLS2[st]} hover:ring-2 hover:ring-primary-200" data-act="${act}" data-id="${r.id}" aria-haspopup="${act==='plAssign1'?'dialog':'menu'}" aria-expanded="false" data-tip="${esc(tip)}">${esc(t)}</button>`:`<span class="pill !h-7 ${PL_CLS2[st]}" data-tip="${esc(tip)}" tabindex="0">${esc(t)}</span>`;
 if(st==='Unassigned')return chip('Unassigned','plAssign1','Assign placements so the participant can choose');
 if(st==='Selecting'){const n=(v.assigned||[]).length;return `<div class="leading-tight flex flex-col gap-1 items-start min-w-0">${chip('Selecting',null,'The participant is choosing their 3 preferred placements')}${n?`<span class="sub2"><span class="cell">${n} placement${n>1?'s':''} assigned</span></span>`:''}</div>`}
 if(st==='Approved'){const x=v.items[0];return `<div class="leading-tight flex flex-col gap-1 items-start min-w-0">${chip('Approved (1 Placement)',null,`${x.pos} · ${x.host}`)}<span class="sub2 max-w-full">${ic('pin',14,'#827599')}<span class="cell">${esc(x.city)}</span></span></div>`}
 if(st==='Rejected')return chip('Rejected (all were rejected)','plReopen','All 3 placements were rejected — assign new ones');
 return `<div class="flex flex-col gap-1 items-start min-w-0 w-full">${chip('Waiting approval',null,'The participant chose 3 placements — approve one')}${v.items.map((x,j)=>`<button type="button" class="pl-line" data-act="plItem" data-id="${r.id}" data-j="${j}" aria-haspopup="menu" aria-expanded="false" ${x.st==='Pending'?'':'disabled'} data-tip="${esc(`${x.pos} · ${x.host}, ${x.city} — ${x.st}`)}"><span class="w-1.5 h-1.5 rounded-full shrink-0 ${PL_DOT[x.st]}" aria-hidden="true"></span><span class="truncate min-w-0">${esc(x.city)} · ${esc(x.host)}</span><span class="shrink-0 ${x.st==='Rejected'?'text-red-600':'text-grey-500'}">${esc(x.st)}</span></button>`).join('')}</div>`}
function plDecide(r,j,ok){const v=plView(r),prev=JSON.parse(JSON.stringify(v)),x=v.items[j];
 if(ok)r.plx={state:'Approved',items:[{...x,st:'Approved'}]};
 else{x.st='Rejected';if(v.items.every(y=>y.st==='Rejected'))v.state='Rejected'}
 r.upd=0;r.updWhat=ok?`Placement approved · ${x.host}`:`Placement rejected · ${x.host}`;render();if(S.pv?.open)pvRender();
 undoToast(ok?`${x.host} approved for ${r.name}`:r.plx.state==='Rejected'?`All 3 placements rejected for ${r.name}`:`${x.host} rejected for ${r.name}`,()=>{r.plx=prev;render();if(S.pv?.open)pvRender()})}
/* Assign placements — one dialog for bulk (More) and for one participant (Unassigned / Rejected cell) */
function plAssignDlg(ids){const L=ids.map(id=>findRow(id).row).filter(Boolean),ok=L.filter(r=>!['Waiting approval','Approved'].includes(plState(r))),skip=L.length-ok.length;
 if(!ok.length){toast('Nothing to assign · everyone selected is waiting approval or already approved');return}
 const sel=new Set();let q='';
 const one=L.length===1,who=one?esc(L[0].name):`${ok.length} participant${ok.length===1?'':'s'}`;
 const list=()=>PL_LIST.filter(p=>!q||(p.pos+' '+p.host+' '+p.city).toLowerCase().includes(q)).map(p=>`<label class="flex items-center gap-3 px-3 py-2.5 rounded-xl border ${sel.has(p.id)?'border-primary-1000 bg-primary-50':'border-primary-200 hover:bg-primary-50'} cursor-pointer"><input type="checkbox" class="ck" data-plc="${p.id}" ${sel.has(p.id)?'checked':''}><span class="min-w-0 flex-1"><span class="block text-sm font-medium text-grey-1000 truncate">${esc(p.pos)}</span><span class="block text-xs text-grey-600 truncate">${esc(p.host)} · ${esc(p.city)}</span></span></label>`).join('')||`<div class="py-6 text-center text-sm text-grey-500">No placements match</div>`;
 const sync=()=>{const b=$$('#layer .modal button.btn').pop();if(b){b.disabled=!sel.size;b.classList.toggle('opacity-50',!sel.size);b.textContent=sel.size?`Assign ${sel.size} placement${sel.size>1?'s':''}`:'Assign placements'}};
 modal({title:'Assign placements',wide:1,focus:0,body:`<div class="flex flex-col gap-3"><div class="text-sm text-grey-700">Choose the placements ${who} can pick from. They then choose their 3 preferred ones.</div>${skip?uaNote(`${skip} selected participant${skip>1?'s are':' is'} skipped — already waiting approval or approved.`):''}
  <div class="flex items-center gap-2 h-10 rounded-xl border border-primary-200 bg-app-input px-3 focus-within:border-primary-1000">${ic('search',16,'#584777')}<input data-plq class="flex-1 min-w-0 bg-transparent border-0 p-0 text-sm focus:ring-0 outline-none" placeholder="Search placements…" aria-label="Search placements"></div>
  <div class="flex flex-col gap-2 max-h-[300px] overflow-y-auto" data-pll>${list()}</div></div>`,
  actions:[{label:'Cancel'},{label:'Assign placements',cls:'btn-p',fn:()=>{if(!sel.size)throw 'keep';const ids2=[...sel],prev=ok.map(r=>r.plx);ok.forEach(r=>{r.plx={state:'Selecting',assigned:ids2};r.upd=0;r.updWhat='Placements assigned'});S.sel.ceTrack?.clear?.();S.sel.cePlace?.clear?.();render();
   bigToast(`${ids2.length} placement${ids2.length>1?'s':''} assigned to ${ok.length} participant${ok.length===1?'':'s'}${skip?` · ${skip} skipped`:''}`,()=>{ok.forEach((r,i)=>{r.plx=prev[i]});render()})}}]});
 const ly=$('#layer');sync();
 ly.querySelector('[data-plq]').addEventListener('input',e=>{q=e.target.value.trim().toLowerCase();ly.querySelector('[data-pll]').innerHTML=list()});
 ly.querySelector('[data-pll]').addEventListener('change',e=>{const c=e.target.closest('[data-plc]');if(!c)return;c.checked?sel.add(c.dataset.plc):sel.delete(c.dataset.plc);ly.querySelector('[data-pll]').innerHTML=list();sync()})}
const assignPlacements=ids=>plAssignDlg(ids);

/* Invoice column: amount text, colour carries the state — no chip; "+" records a payment */
function invAmt(r){if(r.total!=null)return{tot:r.total,paid:r.paid!=null?r.paid:(r.invoice==='Paid'?r.total:0)};const i=idN(r),tot=1000+(i%4)*500;const paid=r.invoice==='Paid'?tot:r.invoice==='Partially Paid'?Math.round(tot*(.3+(i%3)*.2)/100)*100:0;return{tot,paid}}
const $$m=n=>'$'+n.toLocaleString('en-US');
function invCell(r){const {tot,paid}=invAmt(r),st=r.invoice;
 const add=`<button type="button" class="inv-add" data-act="payAdd" data-id="${r.id}" aria-haspopup="dialog" aria-label="Add a payment for ${esc(r.name)}" data-tip="Add payment">${ic('plus',14)}</button>`;
 if(!st)return add;
 const [cls,txt,tip]=st==='Paid'||paid>=tot?['text-green-700',`Paid ${$$m(tot)}`,'Fully paid']:paid>0?['text-secondary-1100',`Paid ${$$m(paid)} of ${$$m(tot)}`,`Partially paid · ${$$m(tot-paid)} remaining`]:['text-red-600',`Unpaid ${$$m(tot)}`,`Unpaid · ${$$m(tot)} due`];
 return `<span class="inline-flex items-center gap-2 min-w-0"><span class="text-sm font-medium truncate ${cls}" data-tip="${esc(tip)}" tabindex="0">${esc(txt)}</span>${paid<tot?add:''}</span>`}
function payDlg(r){const {tot,paid}=invAmt(r),left=tot-paid;let err='';
 const draw=()=>{modal({title:'Add payment',wide:1,focus:0,body:`<div class="flex flex-col gap-4">${uaNote(`${esc(r.name)} · paid ${$$m(paid)} of ${$$m(tot)} · <b>${$$m(left)} remaining</b>`)}
  ${uaGrid(uaF('Amount ($) <span class="text-red-600">*</span>',uaIn('number',left||'',`data-uf="amt" min="1" max="${left}" step="1" aria-required="true" ${err?'aria-invalid="true"':''}`)),uaF('Paid on',uaIn('date',uaAdd(0),'data-uf="pon"')))}
  ${err?`<div class="text-xs text-red-600 -mt-2" role="alert">${esc(err)}</div>`:''}
  ${uaF('Method',uaOpts('pm',['Bank transfer','Card','Cash','Other']))}${uaF('Note (optional)','<textarea class="w-full rounded-xl border border-primary-200 px-3 py-2 text-sm font-normal" rows="2" data-uf="pnote" placeholder="e.g. second installment"></textarea>')}</div>`,
  actions:[{label:'Cancel'},{label:'Save payment',cls:'btn-p',fn:()=>{const a=+uaVal('amt');if(!(a>0)){err='Enter an amount above $0';draw();throw 'keep'}if(a>left){err=`The amount is more than the ${$$m(left)} remaining`;draw();throw 'keep'}
   const prev={paid:r.paid,total:r.total,invoice:r.invoice,upd:r.upd,updWhat:r.updWhat};r.total=tot;r.paid=paid+a;r.invoice=r.paid>=tot?'Paid':'Partially Paid';r.upd=0;r.updWhat='Payment recorded';render();if(S.pv?.open)pvRender();
   undoToast(`${$$m(a)} recorded for ${r.name}`,()=>{Object.assign(r,prev);render();if(S.pv?.open)pvRender()})}}]})};draw()}

/* Actual start & end date: set by the participant, one decision for the pair. Orange = waiting, green = approved, red = rejected (reason required). */
function dateSt(r){const d=r.dst&&r.dst.s?r.dst:null;if(d)return d;const h=Math.floor(idN(r)/10)%7;return r.dst=h<2?{s:'Approved'}:h===2?{s:'Rejected',why:'Dates clash with the host company season'}:{s:'Waiting'}}
const DT_CLS={Waiting:'bg-yellow-100 text-yellow-800',Approved:'bg-green-100 text-green-700',Rejected:'bg-red-100 text-red-600'};
const DT_LAB={Waiting:'Waiting for your approval',Approved:'Approved',Rejected:'Rejected'};
function dateCell(r,k){const d=dateSt(r),v=r[k];if(!v||v==='—')return dash;const lab=DT_LAB[d.s]+(d.s==='Rejected'&&d.why?' · '+d.why:'');
 return `<button type="button" class="pill !h-7 ${DT_CLS[d.s]} hover:ring-2 ${d.s==='Waiting'?'hover:ring-yellow-300':d.s==='Approved'?'hover:ring-green-200':'hover:ring-red-200'}" data-act="dateAct" data-id="${r.id}" data-dk="${k}" data-tip="${esc(lab)}" aria-haspopup="dialog" aria-expanded="false" aria-label="${k==='start'?'Start':'End'} date ${esc(v)}: ${esc(lab)}">${esc(v)}</button>`}
function datePop(anchor,r){closePop();anchor.setAttribute('aria-expanded','true');const d=dateSt(r),his=r.gender==='Female'?'her':r.gender==='Male'?'his':'their';let mode='view',why='',err=0;
 const p=document.createElement('div');p.className='pop2 p-4';p.style.width='340px';p.setAttribute('role','dialog');p.setAttribute('aria-label',`${r.name}'s actual start and end date`);
 const draw=()=>{const s=dateSt(r).s;
  p.innerHTML=`<div class="flex items-start justify-between gap-2"><div class="text-sm font-semibold text-grey-1000">${esc(r.name)}'s Actual Start &amp; End Date</div><button class="iconbtn !w-7 !h-7 !rounded-lg shrink-0" data-dpx aria-label="Close">${ic('x',14)}</button></div>
   <p class="text-sm text-grey-700 mt-2">${esc(r.name)} set ${his} program's actual start and end date to be from <b class="text-grey-1000">${esc(r.start)}</b> to <b class="text-grey-1000">${esc(r.end)}</b>.</p>
   ${s!=='Waiting'?`<div class="mt-3 inline-flex items-center gap-1.5 pill !h-7 ${DT_CLS[s]}">${s==='Approved'?ic('tickCircle',14,'#0E9F6E'):ic('x',14)}${s}</div>${s==='Rejected'&&dateSt(r).why?`<div class="mt-2 text-xs text-grey-700"><span class="text-grey-500">Reason:</span> ${esc(dateSt(r).why)}</div>`:''}`
   :mode==='reject'?`<label class="flex flex-col gap-1.5 mt-3 text-sm font-medium text-grey-900">Reason for rejection <span class="sr-only">(required)</span><textarea class="w-full rounded-xl border ${err?'border-red-600':'border-primary-200'} px-3 py-2 text-sm font-normal focus:border-primary-1000 focus:ring-0" rows="3" data-dpwhy placeholder="Why can’t these dates work?" aria-required="true" ${err?'aria-invalid="true"':''}>${esc(why)}</textarea></label>${err?'<div class="text-xs text-red-600 mt-1" role="alert">Write a reason to reject the dates.</div>':''}
    <div class="flex justify-end gap-2 mt-3"><button class="h-9 px-4 rounded-lg border border-primary-200 text-sm font-medium text-grey-900 hover:bg-primary-50" data-dpback>Back</button><button class="h-9 px-4 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm font-medium" data-dprj>Reject dates</button></div>`
   :`<div class="flex justify-end gap-2 mt-4"><button class="h-9 px-4 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 text-sm font-medium" data-dpr>Reject</button><button class="h-9 px-4 rounded-lg bg-green-100 text-green-700 hover:bg-green-200 text-sm font-medium" data-dpa>Approve</button></div>`}`;
  (p.querySelector('[data-dpwhy]')||p.querySelector('[data-dpa]')||p.querySelector('[data-dpx]'))?.focus()};
 const done=(nd,msg)=>{const prev={...r.dst};r.dst=nd;r.upd=0;r.updWhat=msg;p.remove();closePop();render();if(S.pv?.open)pvRender();undoToast(`${msg} · ${r.name}`,()=>{r.dst=prev;render();if(S.pv?.open)pvRender()})};
 draw();document.body.appendChild(p);const b=anchor.getBoundingClientRect();p.style.left=Math.max(8,Math.min(b.left,innerWidth-348))+'px';const top=b.bottom+6;p.style.top=(top+p.offsetHeight>innerHeight-8?Math.max(8,b.top-p.offsetHeight-6):top)+'px';
 p.addEventListener('click',e=>{e.stopPropagation();const t=e.target;
  if(t.closest('[data-dpx]')){p.remove();closePop();anchor.focus();return}
  if(t.closest('[data-dpa]'))return done({s:'Approved'},'Dates approved');
  if(t.closest('[data-dpr]')){mode='reject';return draw()}
  if(t.closest('[data-dpback]')){mode='view';err=0;return draw()}
  if(t.closest('[data-dprj]')){why=p.querySelector('[data-dpwhy]').value.trim();if(!why){err=1;return draw()}return done({s:'Rejected',why},'Dates rejected')}});
 p.addEventListener('input',e=>{if(e.target.matches('[data-dpwhy]'))why=e.target.value});
 p.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();p.remove();closePop();anchor.focus()}})}
