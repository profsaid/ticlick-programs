/* ===== Lead full profile — interactions (30 Nov 2026) =====
   Everything here reuses existing components: fc() inline editors, pxNotes/addNote follow-ups, modal(), openMenu(), undoToast().
   Per-lead state lives on the lead row (R.lp) so it follows the record. */
const LP=r=>r.lp||(r.lp={log:null,tasks:null,edit:{},seen:{},from:'',to:'',date:''});
const lpNow=()=>new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});
function lpLogs(r){const o=LP(r);if(!o.log)o.log=[{on:uaAdd(-10),tm:'2:11 PM',by:'Ahmad Al-Mashaikh',h:'changed the status to <b class="font-medium">Contacted</b>'},{on:uaAdd(-12),tm:'10:05 AM',by:'Ahmad Al-Mashaikh',h:'created this lead'}];return o.log}
function lpLog(r,h){lpLogs(r).unshift({on:uaAdd(0),tm:lpNow(),by:ME,h});r.upd=0}
const lpB=t=>`<b class="font-medium">${esc(t)}</b>`;
/* fc() edits on a lead row feed the log too */
function lpFcLog(r,k,v){if(!r||!S.leads.includes(r)||!FC_DEF[k])return;const val=Array.isArray(v)?v.join(', '):(v&&v[0]&&Array.isArray(v)?'':v);const lab=FC_DEF[k].label;
 if(['phone','wa'].includes(k)){lpLog(r,`updated ${lpB(lab)}`);return}
 lpLog(r,`${val?`changed ${lpB(lab)} to ${lpB(String(val||'—'))}`:`cleared ${lpB(lab)}`}`)}
/* loading skeleton the first time a tab opens for a lead */
const lpSk=()=>`<div class="lp-sk" aria-busy="true" aria-label="Loading"><div class="h"></div>${[0,1,2].map(()=>`<div class="c"><i></i><span><b></b><b></b></span></div>`).join('')}</div>`;
function lpGate(R,tab){const o=LP(R);if(o.seen[tab])return false;setTimeout(()=>{o.seen[tab]=1;if(rb()==='lead'&&leadRec()===R&&S.lead.tab===tab)render()},380);return true}

/* ---- Application tab: sections with inline edit mode (same fc editors as the table) */
function lpSection(R,key,title,defs){const o=LP(R),ed=!!o.edit[key],open=S.lead.open[key]!==false;
 const row=([l,disp,fk])=>`<div class="min-w-0"><div class="text-sm text-grey-600 mb-0.5">${l}</div>${ed&&fk?`<div class="lp-edit">${fc(R,fk)}</div>`:`<div class="text-sm font-medium text-grey-1000">${disp}</div>`}</div>`;
 return `<div class="card !rounded-xl overflow-hidden mb-3"><div class="h-14 px-4 flex items-center justify-between"><span class="text-base font-medium text-grey-1000">${title}</span><div class="flex items-center gap-1">
  ${ed?`<button class="btn btn-p h-9 px-4 !text-sm" data-act="lpEditSec" data-k="${key}">${ic('tickCircle',16,'#fff')}Done</button>`:`<button class="p-1 rounded hover:bg-primary-100" data-act="lpEditSec" data-k="${key}" aria-label="Edit ${esc(title)}" data-tip="Edit">${ic('edit',18,'#584777')}</button>`}
  <button class="p-1 rounded hover:bg-primary-100" data-act="secTog" data-k="${key}" aria-expanded="${open}" aria-label="Toggle section"><span style="display:inline-flex;transition:transform 200ms;transform:rotate(${open?0:180}deg)">${ic('chevU',18)}</span></button></div></div>
  ${open?`<div class="px-4 pb-4 grid ${ed?'grid-cols-2 gap-x-6 gap-y-3':'grid-cols-1 gap-y-3'} fade-in">${defs.map(row).join('')}</div>`:''}</div>`}
function lpApplication(R,D){
 const sec=(l,v)=>[l,v];
 return `<div class="flex items-center justify-between mb-4"><h2 class="text-xl font-medium text-grey-1000">Application</h2><div class="flex items-center gap-2"><button class="btn btn-o h-11 px-4" data-act="lpDownload">${ic('export',18,'#5B31AA')}Download Application</button><button class="iconbtn" data-act="lpAppMore" aria-haspopup="menu" aria-expanded="false" aria-label="More" data-tip="More">${kebab(20)}</button></div></div>
  ${lpSection(R,'main','Main Information',[['Full Name',esc(D.name),'lname'],['Email',cpTxt(D.email,'Email'),'email'],['Phone Number',cpTxt(D.phone,'Phone number'),'phone'],['Whatsapp Number',cpTxt(D.wa,'WhatsApp number'),'wa'],['Date of Birth',esc(D.dob),'age'],['Gender',esc(D.gender),'gender'],['English Level',esc(D.eng),'eng']])}
  ${lpSection(R,'pers','Personal Information',[['Nationality',esc(D.nat),'nat'],['Country of Residence',esc(fcGet(R,'country')||'—'),'country'],['City',esc(fcGet(R,'city')||'—'),'city']])}`}
function lpDownload(R){const D=leadData(R),lines=['Application — '+D.name+' ('+D.code+')','','Main Information',...[['Full Name',D.name],['Email',D.email],['Phone Number',D.phone],['Whatsapp Number',D.wa],['Date of Birth',D.dob],['Gender',D.gender],['English Level',D.eng]].map(([a,b])=>'  '+a+': '+b),'','Personal Information',...[['Nationality',D.nat],['Country of Residence',fcGet(R,'country')||'—'],['City',fcGet(R,'city')||'—']].map(([a,b])=>'  '+a+': '+b)];
 lpSave(D.code+'-application.txt',lines.join('\n'),'text/plain');lpLog(R,'downloaded the application');toast('Application downloaded')}
function lpSave(name,txt,type){try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)}catch(e){}}

/* ---- Programs Interested: derived from the Programs column, so the table and the profile stay in sync */
const lpProgRows=R=>{const all=[...(S.T.progEx||[]),...(S.T.progSa||[])];return [].concat(fcGet(R,'prog')||[]).map(n=>all.find(p=>p.name===n)||{name:n,status:'—',start:'—',deadline:'—',stages:'—',responses:0})};
function lpProgs(R){const rows=lpProgRows(R);
 const bar=`<div class="p-4 flex items-center justify-between gap-3"><h2 class="text-xl font-medium text-grey-1000">Interested Programs <span class="text-base text-grey-600 font-normal">(${rows.length})</span></h2><div class="flex items-center gap-2"><button class="btn btn-w h-10 px-4" data-act="lpProgAdd" aria-haspopup="menu" aria-expanded="false">${ic('plus',16)}Add Program</button><button class="btn btn-w h-10 px-4 !border-secondary-300 ${rows.length?'':'opacity-50 pointer-events-none'}" data-act="lpProgExport" ${rows.length?'':'disabled'}>${ic('export',18,'#FD8100')}Export</button></div></div>`;
 if(!rows.length)return `<div class="card !rounded-xl overflow-hidden">${bar}<div class="border-t border-primary-100">${emptyT('No interested programs yet','Add a program to show what '+esc(R.name.split(' ')[0])+' is interested in.')}<div class="flex justify-center pb-10"><button class="btn btn-p h-10 px-4" data-act="lpProgAdd" aria-haspopup="menu" aria-expanded="false">${ic('plus',16,'#fff')}Add Program</button></div></div></div>`;
 return `<div class="card !rounded-xl overflow-hidden">${bar}${npTbl(['Program','Status','Start Date','End Date','Stages Number','Responses','Actions'],rows.map(r=>[nmC(r),stC(r.status),txtC(r.start),txtC(r.deadline),`<span class="tnum">${r.stages}</span>`,cntC(r.responses,'bg-secondary-100 text-secondary-1100'),`<button class="p-1 rounded hover:bg-red-50" data-act="lpProgDel" data-n="${esc(r.name)}" aria-label="Remove ${esc(r.name)}" data-tip="Remove">${ic('trash',20,'#E02424')}</button>`]),{bare:1,key:'profInt'})}</div>`}
function lpProgSet(R,names,msg,log,undoNames){const prev=[].concat(fcGet(R,'prog')||[]);fcPut(R,'prog',names);lpLog(R,log);render();undoToast(msg,()=>{fcPut(R,'prog',prev);lpLog(R,'undid the last programs change');render()})}

/* ---- Appointments: Upcoming / Past by status, plus a date range */
const lpApIso=a=>{const m=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'].findIndex(x=>String(a.mon).startsWith(x));return new Date(2026,m<0?0:m,a.day).toLocaleDateString('en-CA')};
const lpApPast=a=>['Done','Declined Schedule','No Show'].includes(a.status);
function lpAppts(R,list){const o=LP(R),st=R===leadRec()?(S.lead.ap||(S.lead.ap={apTab:'Upcoming'})):{},rng=o.from||o.to;
 const inR=a=>{const d=lpApIso(a);return (!o.from||d>=o.from)&&(!o.to||d<=o.to)};
 const up=list.filter(a=>!lpApPast(a)),pa=list.filter(lpApPast),cur=st.apTab==='Past'?pa:up,shown=cur.filter(inR);
 const seg=[['Upcoming',up],['Past',pa]].map(([t,l])=>`<button class="h-9 px-4 rounded-full text-sm transition ${st.apTab===t?'bg-primary-100 text-primary-1000 font-medium':'bg-white border border-primary-200 text-grey-700 hover:bg-primary-50'}" data-act="apTab" data-v="${t}" aria-pressed="${st.apTab===t}">${t} (${l.filter(inR).length})</button>`).join('');
 const fmt=d=>d?fcFmtDate(d):'Any';
 const chip=`<button class="h-9 px-4 rounded-full text-sm border inline-flex items-center gap-1.5 hover:bg-primary-50 ${rng?'bg-primary-100 border-primary-100 text-primary-1000 font-medium':'bg-white border-primary-200 text-primary-1000'}" data-act="lpRange">${ic('calendar',16,'#5B31AA')}${rng?`${fmt(o.from)} – ${fmt(o.to)}`:'Date Range'}${rng?'':ic('chevD',14)}</button>${rng?`<button class="w-9 h-9 rounded-full border border-primary-200 bg-white hover:bg-primary-50 inline-flex items-center justify-center" data-act="lpRangeClear" aria-label="Clear date range" data-tip="Clear date range">${ic('x',14,'#584777')}</button>`:''}`;
 return `<div class="flex items-center justify-between"><h2 class="text-xl font-medium text-grey-1000">Appointments (${list.length})</h2><button class="btn btn-g !bg-grey-100 !text-secondary-1100 h-11 px-4" data-act="addAppt">Add Appointment</button></div>
  <div class="flex items-center gap-2 mt-4">${seg}<span class="w-px h-6 bg-primary-200 mx-1"></span>${chip}</div>
  <div class="flex flex-col gap-4 mt-4">${shown.length?shown.map(apptCard).join(''):`<div class="card py-14 flex flex-col items-center gap-2 text-center"><div class="w-14 h-14 rounded-full bg-primary-100 flex items-center justify-center">${ic('calendar',24,'#5B31AA')}</div><div class="font-semibold text-grey-1000">No ${esc((st.apTab||'Upcoming').toLowerCase())} meeting found!</div>${rng?`<div class="text-sm text-grey-600">Nothing in the selected date range.</div><button class="btn btn-w h-9 px-4 mt-1 !text-sm" data-act="lpRangeClear">Clear date range</button>`:`<button class="btn btn-p h-9 px-4 mt-1 !text-sm" data-act="addAppt">${ic('plus',16,'#fff')}Add Appointment</button>`}</div>`}</div>`}

/* ---- Notes & Tasks tab */
const lpTasks=R=>{const o=LP(R);return o.tasks||(o.tasks=[{id:'t1',t:'Send the visa checklist',due:'2026-11-26',by:'Ahmad Al-Mashaikh',done:false},{id:'t2',t:'Collect the signed contract',due:'2026-11-22',by:'Ahmad Al-Mashaikh',done:true,at:'22 Nov'}])};
function lpNotes(R){const st=S.lead,notes=pxNotes(R),tasks=lpTasks(R),nt=st.ntab==='Tasks'?'Tasks':'Notes';
 const seg=[['Notes',notes.length],['Tasks',tasks.filter(t=>!t.done).length]].map(([t,n])=>`<button class="h-9 px-4 rounded-full text-sm transition ${nt===t?'bg-primary-100 text-primary-1000 font-medium':'bg-white border border-primary-200 text-grey-700 hover:bg-primary-50'}" data-act="nTab" data-v="${t}" aria-pressed="${nt===t}">${t}<span class="ml-1.5 text-xs ${nt===t?'text-primary-1000':'text-grey-500'}">${n}</span></button>`).join('');
 const kb=(i)=>`<button class="iconbtn !w-8 !h-8" data-act="lpNoteMenu" data-i="${i}" aria-haspopup="menu" aria-expanded="false" aria-label="Note actions">${kebab(18)}</button>`;
 const nl=notes.map((n,i)=>`<div class="card !rounded-xl p-4 fade-in"><div class="flex items-center gap-2 text-sm">${avatar(n.by,28)}<span class="font-medium text-grey-1000">${esc(n.by)}</span><span class="text-grey-500">·</span><span class="text-grey-600">${esc(n.at)}${n.edited?' · edited':''}</span><span class="ml-auto">${kb(i)}</span></div><p class="text-sm text-grey-900 mt-2 whitespace-pre-line">${esc(n.t)}</p>${n.fu?`<div class="flex items-center gap-2 mt-3">${n.fu.done?`<span class="pill !h-6 !px-2 !text-[11px] bg-green-100 text-green-700">Follow-up done</span>`:`${fuChip(n.fu)}<button class="btn btn-w h-8 px-3 !text-xs" data-act="lpFuDone" data-i="${i}">${ic('tickCircle',14,'#0E9F6E')}Mark done</button>`}</div>`:''}</div>`).join('');
 const tl=[...tasks].sort((a,b)=>a.done-b.done||(a.due<b.due?-1:1)).map(t=>{const over=!t.done&&t.due<uaAdd(0);return `<div class="card !rounded-xl p-4 flex items-center gap-3 fade-in"><input type="checkbox" class="ck" ${t.done?'checked':''} aria-label="${t.done?'Reopen':'Mark done'}: ${esc(t.t)}" data-act="lpTaskTog" data-id="${t.id}"><div class="flex-1 min-w-0"><div class="text-sm font-medium truncate ${t.done?'text-grey-500 line-through':'text-grey-1000'}" data-tip="${esc(t.t)}">${esc(t.t)}</div><div class="text-xs text-grey-600">${t.done?`Resolved by ${esc(t.by)}${t.at?' · '+esc(t.at):''}`:`Due ${esc(fcFmtDate(t.due))}`}</div></div>${over?`<span class="pill !h-6 !px-2 !text-[11px] bg-red-100 text-red-600">Overdue</span>`:''}${avatar(t.by,24)}<button class="iconbtn !w-8 !h-8" data-act="lpTaskDel" data-id="${t.id}" aria-label="Delete task" data-tip="Delete">${ic('trash',16,'#E02424')}</button></div>`}).join('');
 const empty=nt==='Notes'?emptyT('No notes yet','Add a note, with an optional follow-up date.'):emptyT('No tasks yet','Add a task for this lead.');
 const has=nt==='Notes'?notes.length:tasks.length;
 return `<div class="flex items-center gap-2 mb-4">${seg}<button class="btn btn-p h-9 px-4 ml-auto !text-sm" data-act="${nt==='Notes'?'lpNoteAdd':'lpTaskAdd'}">${ic('plus',16,'#fff')}Add ${nt==='Notes'?'note':'task'}</button></div><div class="flex flex-col gap-3">${has?(nt==='Notes'?nl:tl):`<div class="card !rounded-xl">${empty}</div>`}</div>`}
function lpNoteDlg(R,i){const edit=i!=null,n=edit?pxNotes(R)[i]:null;let err='';
 modal({title:edit?'Edit note':'Add note',wide:1,body:edit?`<textarea class="inp !h-32 py-2" data-lpne aria-label="Note">${esc(n.t)}</textarea><div role="alert" class="text-xs text-red-600 mt-1 min-h-[16px]" data-lperr></div>`:`${noteComposer('lpn')}<div role="alert" class="text-xs text-red-600 mt-1 min-h-[16px]" data-lperr></div>`,
  actions:[{label:'Cancel'},{label:edit?'Save':'Add note',cls:'btn-p',fn:()=>{const m=$('#layer .modal');let t,d,c;if(edit)t=m.querySelector('[data-lpne]').value.trim();else({t,d,c}=readComposer(m,'lpn'));
   if(!t){m.querySelector('[data-lperr]').textContent='Write a note first';throw 'keep'}
   if(edit){const prev=n.t;n.t=t;n.edited=true;lpLog(R,'edited a note');render();undoToast('Note updated',()=>{n.t=prev;render()},'Undo');return}
   if(c&&!d){m.querySelector('[data-lperr]').textContent='Pick a follow-up date for the channel';throw 'keep'}
   const x=addNote(R,t,d,c);lpLog(R,d?`added a note with a follow-up on ${lpB(fcFmtDate(d))}`:'added a note');S.lead.ntab='Notes';render();toast(d?'Note saved · follow-up scheduled':'Note saved',{undo:()=>{const k=R.notes.indexOf(x);if(k>=0)R.notes.splice(k,1);if(x.fu?.row)S.T.follow=S.T.follow.filter(f=>f.id!==x.fu.row);render()}})}}]});
 setTimeout(()=>{const f=$('#layer .modal [data-lpne],#layer .modal [data-ned]');f?.focus()},30)}
function lpTaskDlg(R){const opts=fcOpts(FC_DEF.assigned);
 modal({title:'Add task',wide:1,body:`<div class="flex flex-col gap-3"><div><label class="text-sm font-medium text-grey-900 mb-1.5 block" for="lpt">Task <span class="text-red-600">*</span></label><input id="lpt" class="inp" data-lpt maxlength="80" placeholder="e.g. Send the visa checklist"></div>
  <div class="grid grid-cols-2 gap-3"><label class="text-sm font-medium text-grey-900">Due date <span class="text-red-600">*</span><input type="date" class="inp mt-1.5" data-lpd min="${uaAdd(0)}" value="${uaAdd(1)}"></label><label class="text-sm font-medium text-grey-900">Assigned to<select class="inp mt-1.5" data-lpa>${opts.map(o=>`<option ${o===ME?'selected':''}>${esc(o)}</option>`).join('')}</select></label></div>
  <div role="alert" class="text-xs text-red-600 min-h-[16px]" data-lperr></div></div>`,
  actions:[{label:'Cancel'},{label:'Add task',cls:'btn-p',fn:()=>{const m=$('#layer .modal'),t=m.querySelector('[data-lpt]').value.trim(),d=m.querySelector('[data-lpd]').value,by=m.querySelector('[data-lpa]').value;
   if(!t){m.querySelector('[data-lperr]').textContent='Enter a task name';throw 'keep'}if(!d){m.querySelector('[data-lperr]').textContent='Pick a due date';throw 'keep'}
   const x={id:'t'+Date.now(),t,due:d,by,done:false};lpTasks(R).unshift(x);lpLog(R,`added the task ${lpB(t)}`);S.lead.ntab='Tasks';render();toast('Task added',{undo:()=>{const a=lpTasks(R);a.splice(a.indexOf(x),1);render()}})}}]});
 setTimeout(()=>$('#layer .modal [data-lpt]')?.focus(),30)}

/* ---- Activity Logs */
function lpActLogs(R){const o=LP(R),L=lpLogs(R),list=o.date?L.filter(x=>x.on===o.date):L;
 const T0=uaAdd(0),T1=uaAdd(-1),W=uaAdd(-6),M=uaAdd(-29);const g=x=>x.on===T0?'Today':x.on===T1?'Yesterday':x.on>=W?'Earlier this week':x.on>=M?'Earlier this month':'Older';
 const groups=['Today','Yesterday','Earlier this week','Earlier this month','Older'].map(k=>[k,list.filter(x=>g(x)===k)]).filter(a=>a[1].length);
 const head=`<div class="flex items-center justify-between mb-4 gap-3"><h2 class="text-xl font-medium text-grey-1000">Activity Logs</h2><div class="flex items-center gap-2">${o.date?`<button class="w-10 h-10 rounded-xl border border-primary-200 bg-white hover:bg-primary-50 inline-flex items-center justify-center" data-act="lpDateClear" aria-label="Clear date" data-tip="Clear date">${ic('x',16,'#584777')}</button>`:''}<button class="btn ${o.date?'btn-p':'btn-w'} h-10 px-4" data-act="lpDate">${ic('calendar',18,o.date?'#fff':'#584777')}${o.date?esc(fcFmtDate(o.date)):'Select date'}</button></div></div>`;
 if(!groups.length)return head+`<div class="card !rounded-xl">${emptyT(o.date?'No activity on this date':'No activity yet',o.date?'Pick another date or clear the filter.':'Changes to this lead will show up here.')}</div>`;
 return head+groups.map(([k,a])=>`<div class="mb-4"><div class="text-sm font-semibold text-grey-700 mb-2">${k}</div><div class="flex flex-col gap-2">${a.map(x=>`<div class="card !rounded-xl p-4 text-sm text-grey-900 flex items-center gap-2 fade-in">${avatar(x.by,24)}<b class="font-medium">${esc(x.by)}</b> ${x.h}<span class="ml-auto text-grey-500 text-xs shrink-0">${esc(fcFmtDate(x.on))} · ${esc(x.tm)}</span></div>`).join('')}</div></div>`).join('')}

/* ---- Contact channels */
function lpChannel(kind){const R=leadRec(),D=leadData(R),first=D.name.split(' ')[0];
 if(kind==='Call'){let out='Answered';return modal({title:'Call '+D.name,wide:1,body:`<div class="flex flex-col gap-3"><div class="rounded-xl border border-primary-200 p-3 flex items-center gap-3"><span class="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">${ic('phone',20,'#0E9F6E',2)}</span><div class="flex-1 min-w-0"><div class="text-xs text-grey-600">Phone number</div><div class="text-base font-medium text-grey-1000">${esc(D.phone)}</div></div><button class="btn btn-w h-9 px-3 !text-sm" data-lpcopy>${ic('copy',16)}Copy</button></div>
   <label class="text-sm font-medium text-grey-900">Call outcome<select class="inp mt-1.5" data-lpo>${['Answered','No answer','Busy','Wrong number'].map(o=>`<option>${o}</option>`).join('')}</select></label>
   <label class="text-sm font-medium text-grey-900">Call note <span class="text-grey-500 font-normal">(optional)</span><textarea class="inp !h-24 py-2 mt-1.5" data-lpn placeholder="What did you talk about?"></textarea></label></div>`,
   actions:[{label:'Cancel'},{label:'Log call',cls:'btn-p',fn:()=>{const m=$('#layer .modal'),o=m.querySelector('[data-lpo]').value,n=m.querySelector('[data-lpn]').value.trim();lpLog(R,`logged a call: ${lpB(o)}`);if(n)addNote(R,n);render();toast('Call logged')}}]}),setTimeout(()=>{$('#layer .modal [data-lpcopy]')?.addEventListener('click',()=>{try{navigator.clipboard.writeText(D.phone)}catch(e){}toast('Phone number copied')})},30)}
 const mail=kind==='Email';
 modal({title:(mail?'Email ':'WhatsApp message to ')+D.name,wide:1,body:`<div class="flex flex-col gap-3"><div class="text-xs text-grey-600">To</div><div class="rounded-xl bg-grey-50 px-3 py-2 text-sm text-grey-900 -mt-2">${esc(mail?D.email:D.wa)}</div>
  ${mail?`<label class="text-sm font-medium text-grey-900">Subject <span class="text-red-600">*</span><input class="inp mt-1.5" data-lps maxlength="120" placeholder="Subject"></label>`:''}
  <label class="text-sm font-medium text-grey-900">Message <span class="text-red-600">*</span><textarea class="inp !h-32 py-2 mt-1.5" data-lpm placeholder="Hi ${esc(first)}, …"></textarea></label><div role="alert" class="text-xs text-red-600 min-h-[16px]" data-lperr></div></div>`,
  actions:[{label:'Cancel'},{label:'Send',cls:'btn-p',fn:()=>{const m=$('#layer .modal'),s=m.querySelector('[data-lps]')?.value.trim(),t=m.querySelector('[data-lpm]').value.trim(),e=m.querySelector('[data-lperr]');
   if(mail&&!s){e.textContent='Enter a subject';throw 'keep'}if(!t){e.textContent='Write a message';throw 'keep'}
   lpLog(R,mail?`sent an email: ${lpB(s)}`:'sent a WhatsApp message');render();toast((mail?'Email':'WhatsApp message')+' sent to '+first)}}]});
 setTimeout(()=>$('#layer .modal [data-lps],#layer .modal [data-lpm]')?.focus(),30)}

/* ---- Delete lead */
function lpDelete(R){modal({title:'Delete this lead?',body:`<p class="text-sm text-grey-800"><b>${esc(R.name)}</b> (${esc(R.code||'')}) will be moved to Trash and removed from Leads. You can undo it right after.</p>`,
 actions:[{label:'Cancel'},{label:'Delete',cls:'btn-p !bg-red-600 hover:!bg-red-700',fn:()=>{const prev=S.leads;S.leads=prev.filter(x=>x!==R);navigate('leads');undoToast('1 record moved to Trash',()=>{S.leads=prev;render()})}}]})}

Object.assign(H,{
 lpEditSec:(t)=>{const R=leadRec(),o=LP(R);o.edit[t.dataset.k]=!o.edit[t.dataset.k];if(o.edit[t.dataset.k])S.lead.open[t.dataset.k]=true;render()},
 lpAppMore:(t)=>{const R=leadRec(),o=LP(R),ed=o.edit.main||o.edit.pers;openMenu(t,[{label:ed?'Finish editing':'Edit all sections',icon:'edit'},{label:'Expand all sections',icon:'chevD'},{label:'Collapse all sections',icon:'chevU'}],v=>{if(/Edit|Finish/.test(v)){o.edit.main=o.edit.pers=!ed;S.lead.open.main=S.lead.open.pers=true}else S.lead.open.main=S.lead.open.pers=/Expand/.test(v);render()},{right:1})},
 lpDownload:()=>lpDownload(leadRec()),
 lpProgAdd:(t)=>{const R=leadRec(),have=[].concat(fcGet(R,'prog')||[]),opts=PROG_OPTS().filter(n=>!have.includes(n));
  if(!opts.length)return toast('All programs are already added');
  openMenu(t,opts,v=>lpProgSet(R,[...have,v],`${v} added to interested programs`,`added ${lpB(v)} to interested programs`),{search:1})},
 lpProgDel:(t)=>{const R=leadRec(),n=t.dataset.n,have=[].concat(fcGet(R,'prog')||[]);lpProgSet(R,have.filter(x=>x!==n),`${n} removed from interested programs`,`removed ${lpB(n)} from interested programs`)},
 lpProgExport:()=>{const R=leadRec(),rows=lpProgRows(R),q=v=>'"'+String(v??'').replace(/"/g,'""')+'"';lpSave(R.code+'-interested-programs.csv',['Program,Status,Start Date,End Date,Stages Number,Responses',...rows.map(r=>[r.name,r.status,r.start,r.deadline,r.stages,r.responses].map(q).join(','))].join('\n'),'text/csv');toast('Export downloaded')},
 lpRange:(t)=>{const R=leadRec(),o=LP(R);modal({title:'Date range',wide:1,body:`<div class="grid grid-cols-2 gap-3"><label class="text-sm font-medium text-grey-900">From<input type="date" class="inp mt-1.5" data-lpf value="${o.from}"></label><label class="text-sm font-medium text-grey-900">To<input type="date" class="inp mt-1.5" data-lpt2 value="${o.to}"></label></div><div role="alert" class="text-xs text-red-600 mt-2 min-h-[16px]" data-lperr></div>`,
  actions:[{label:'Cancel'},{label:'Apply',cls:'btn-p',fn:()=>{const m=$('#layer .modal'),f=m.querySelector('[data-lpf]').value,e=m.querySelector('[data-lpt2]').value;if(f&&e&&f>e){m.querySelector('[data-lperr]').textContent='“From” must be before “To”';throw 'keep'}o.from=f;o.to=e;render()}}]})},
 lpRangeClear:()=>{const o=LP(leadRec());o.from=o.to='';render()},
 lpNoteAdd:()=>lpNoteDlg(leadRec()),
 lpNoteMenu:(t)=>{const R=leadRec(),i=+t.dataset.i,n=pxNotes(R)[i],own=n.by===ME;openMenu(t,[...(own?[{label:'Edit',icon:'edit'}]:[]),{label:'Delete',icon:'trash',danger:1}],v=>{
  if(v==='Edit')return lpNoteDlg(R,i);
  const arr=pxNotes(R),k=arr.indexOf(n);arr.splice(k,1);lpLog(R,'deleted a note');render();undoToast('Note deleted',()=>{arr.splice(k,0,n);render()})},{right:1})},
 lpFuDone:(t)=>{const R=leadRec(),n=pxNotes(R)[+t.dataset.i];doneFu(R,n);lpLog(R,'marked a follow-up as done');render();toast('Follow-up marked as done',{undo:()=>{n.fu.done=false;const f=n.fu.row&&S.T.follow.find(x=>x.id===n.fu.row);if(f){f.resolved=false;f.fstat=fuStat(n.fu)}render()}})},
 lpTaskAdd:()=>lpTaskDlg(leadRec()),
 lpTaskTog:(t)=>{const R=leadRec(),x=lpTasks(R).find(a=>a.id===t.dataset.id);if(!x)return;x.done=!x.done;x.at=x.done?'Today':'';lpLog(R,`${x.done?'completed':'reopened'} the task ${lpB(x.t)}`);render();toast(x.done?'Task completed':'Task reopened',{undo:()=>{x.done=!x.done;render()}})},
 lpTaskDel:(t)=>{const R=leadRec(),a=lpTasks(R),i=a.findIndex(x=>x.id===t.dataset.id),x=a[i];if(!x)return;a.splice(i,1);lpLog(R,`deleted the task ${lpB(x.t)}`);render();undoToast('Task deleted',()=>{a.splice(i,0,x);render()})},
 lpDate:()=>{const R=leadRec(),o=LP(R);modal({title:'Select date',wide:1,body:`<label class="text-sm font-medium text-grey-900">Show activity on<input type="date" class="inp mt-1.5" data-lpdv max="${uaAdd(0)}" value="${o.date}"></label>`,actions:[{label:'Cancel'},{label:'Apply',cls:'btn-p',fn:()=>{o.date=$('#layer .modal [data-lpdv]').value;render()}}]})},
 lpDateClear:()=>{LP(leadRec()).date='';render()},
 lpLabelAdd:()=>{const c=document.querySelector('.fc[data-fc="labels"]');if(c)fcOpen(c)},
 lpKebab:(t)=>{const R=leadRec();openMenu(t,[{label:'Edit lead info',icon:'edit'},{label:'Add label',icon:'note'},{label:'Delete lead',icon:'trash',danger:1}],v=>{
  if(v==='Edit lead info'){const o=LP(R);o.edit.main=o.edit.pers=true;S.lead.tab='Application';S.lead.open.main=S.lead.open.pers=true;render()}
  else if(v==='Add label')setTimeout(()=>H.lpLabelAdd(),30);else lpDelete(R)},{right:1})}
});
