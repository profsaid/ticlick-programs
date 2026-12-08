/* ===================================================================================
   7 Dec 2026 · Exit feature — participant status per program (Saeed 21:52, 22:30–22:39)
   Active → Mark as complete / Mark as exit (reason → sub-reason, Other = typed).
   Completed → Archive. Exited → Archive or Delete. "Move back to active" undoes a status set by mistake.
   Withdrawal request from the Student Portal → the admin accepts (exit · Withdrawn) or rejects.
   Status tag with chevron + helper text: side profile, full profile, Tracker column; row and profile 3-dots.
   Sample data: who exited / completed / requested is generated (paxExitSeed).
   =================================================================================== */
VX.logout='M8.90 7.55C9.21 3.95 11.06 2.48 15.11 2.48H15.24C19.71 2.48 21.5 4.27 21.5 8.74V15.27C21.5 19.74 19.71 21.53 15.24 21.53H15.11C11.09 21.53 9.24 20.08 8.91 16.54|M15 12H3.62|M5.85 8.65L2.5 12L5.85 15.35';
VX['rotate-left']='M9.11 5.08C9.98 4.82 10.94 4.65 12 4.65C16.79 4.65 20.67 8.53 20.67 13.32C20.67 18.11 16.79 21.99 12 21.99C7.21 21.99 3.33 18.11 3.33 13.32C3.33 11.54 3.87 9.88 4.79 8.5|M7.87 5.32L10.76 2|M7.87 5.32L11.24 7.78';
VX['tick-circle']='M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z|M7.75 12L10.58 14.83L16.25 9.17';
VX['archive-box']='M19.5 10.22V19C19.5 21 19 22 16.5 22H7.5C5 22 4.5 21 4.5 19V10.22|M5 2H19C21 2 22 3 22 5V7C22 9 21 10 19 10H5C3 10 2 9 2 7V5C2 3 3 2 5 2Z|M10.18 14H13.82';
VX['archive-out']='M19.5 10.22V19C19.5 21 19 22 16.5 22H7.5C5 22 4.5 21 4.5 19V10.22|M5 2H19C21 2 22 3 22 5V7C22 9 21 10 19 10H5C3 10 2 9 2 7V5C2 3 3 2 5 2Z|M12 18V13.5|M9.8 15.4L12 13.2L14.2 15.4';
VX['trash-x']='M21 5.98C17.67 5.65 14.32 5.48 10.98 5.48C9 5.48 7.02 5.58 5.04 5.78L3 5.98|M8.5 4.97L8.72 3.66C8.88 2.71 9 2 10.69 2H13.31C15 2 15.13 2.75 15.28 3.67L15.5 4.97|M18.85 9.14L18.2 19.21C18.09 20.78 18 22 15.21 22H8.79C6 22 5.91 20.78 5.8 19.21L5.15 9.14|M10.33 16.5H13.66|M9.5 12.5H14.5';
VX['message-q']='M8.5 19H8C4 19 2 18 2 13V8C2 4 4 2 8 2H16C20 2 22 4 22 8V13C22 17 20 19 16 19H15.5C15.19 19 14.89 19.15 14.7 19.4L13.2 21.4C12.54 22.28 11.46 22.28 10.8 21.4L9.3 19.4C9.14 19.18 8.77 19 8.5 19Z|M12 11.3V11.09C12 10.41 12.42 10.05 12.84 9.76C13.25 9.48 13.66 9.12 13.66 8.46C13.66 7.54 12.92 6.8 12 6.8C11.08 6.8 10.34 7.54 10.34 8.46|M11.995 13.75H12.004';

function pstOf(r){return r&&r.pstat||'Active'}
function exitR(id){return EXIT_R.find(x=>x.id===id)||EXIT_R[3]}
function exitTxt(r){const e=r&&r.exit;if(!e)return '';const R=exitR(e.reason);return R.text?(e.other||'Other'):R.label+(e.sub?' · '+e.sub:'')}
function pstS(){return S.pst||(S.pst={view:'Active',arch:false})}
function pstCur(){return pstS().view}
function pstIn(r){const s=pstOf(r);return s===pstCur()&&(s==='Active'||pstS().arch||!r.arch)}
function pstToday(){return daysAgo(0)}
function paxExitSeed(L){const BY=['Saeed Gamal','Ahmad Al-Mashaikh','Saad Mohamed'];
 const WHY=['I got a job offer and can’t travel this summer.','My family can’t cover the program fees.','I want to join next year instead.'];
 L.forEach((r,i)=>{const old=r.pstat;r.pstat='Active';r.exit=null;r.done=null;r.arch=false;r.wreq=null;
  if(old==='Withdrawal')r.pstat='Exited',r.exit={reason:'withdrawn',sub:EXIT_R[1].subs[i%3],at:daysAgo(3+i%20),by:BY[i%3]};
  else if(old==='Canceled')r.pstat='Exited',r.exit=i%7===0?{reason:'other',other:'Moved to another agency',at:daysAgo(6+i%9),by:BY[(i+2)%3]}:{reason:'canceled',sub:EXIT_R[0].subs[i%3],at:daysAgo(5+i%15),by:BY[(i+1)%3]};
  else if(r.visa==='Refused'&&i%3===0)r.pstat='Exited',r.exit={reason:'visa',at:daysAgo(2+i%9),by:BY[i%3]};
  else if(r.stage==='Travel'&&i%3===0)r.pstat='Completed',r.done={at:daysAgo(4+i%30),by:BY[i%3]};
  else if(i%421===8)r.wreq={at:daysAgo(1+i%4),why:WHY[i%3]};
  if(r.pstat!=='Active'&&Math.floor(i/EXP.length)%4===1)r.arch=true})}

/* ---- the tag */
function pstTag(r){if(!r)return '';const s=pstOf(r),c={Active:'is-g',Completed:'is-b',Exited:'is-r'}[s];
 return `<button type="button" class="pst-tag ${c}" data-act="pstMenu" data-id="${r.id}" aria-haspopup="menu" aria-expanded="false" aria-label="Participant status: ${esc(s)}${s==='Exited'?', '+esc(exitTxt(r)):''}${r.arch?', archived':''}. Change status" title="Status in ${esc(r.program||'this program')}${s==='Exited'?' · '+esc(exitTxt(r)):''}"><i aria-hidden="true"></i><span>${s}</span>${s==='Exited'?`<span class="pst-r">· ${esc(exitR(r.exit.reason).label)}</span>`:''}${r.arch?`<span class="pst-ar" title="Archived">${vx('archive-box',13)}</span>`:''}${r.wreq&&s==='Active'?'<b class="pst-dot" title="Withdrawal requested"></b>':''}${ic('chevD',14)}</button>`}

/* ---- options by status (helper text under each) */
function pstOpts(r,o={}){const s=pstOf(r),L=[];
 const back={id:'back',icon:'rotate-left',c:'#584777',label:'Move back to active',help:'If the status was set by mistake. The participant goes back to the same stage.'};
 if(s==='Active'){L.push({id:'complete',icon:'tick-circle',c:'#1A56DB',label:'Mark as complete',help:'The program finished. You can archive the record later.'},{id:'exit',icon:'logout',c:'#E02424',tone:'r',label:'Mark as exit',help:'The participant left the program. You’ll pick a reason.'})}
 else{L.push(back);if(o.table){L.push(r.arch?{id:'unarch',icon:'archive-out',c:'#584777',label:'Unarchive',help:'Shows the record in the list again.'}:{id:'arch',icon:'archive-box',c:'#584777',label:'Archive',help:'Hides the record from this list. Its data is kept.'});if(s==='Exited')L.push({id:'del',icon:'trash-x',c:'#E02424',tone:'r',label:'Delete',help:'Removes this program record for good.'})}}
 return L}
function pstWho(r){const s=pstOf(r),x=s==='Exited'?r.exit:s==='Completed'?r.done:null;return x?`${s==='Exited'?'Exited · '+esc(exitTxt(r)):'Completed'}<span class="block text-grey-500">${esc(x.at)} · by ${esc(x.by)}${r.arch?' · Archived':''}</span>`:''}
function pstPop(anchor,r,o={}){closePop();anchor.setAttribute('aria-expanded','true');
 const p=document.createElement('div');p.className='popover pst-pop';p.setAttribute('role','menu');p.setAttribute('aria-label','Participant status');
 const L=pstOpts(r,o),s=pstOf(r),xt=o.extra||[];
 p.innerHTML=`<div class="pst-h">Status in <b>${esc(r.program||'this program')}</b> only</div>
  ${s!=='Active'?`<div class="pst-now">${pstWho(r)}</div>`:''}
  ${r.wreq&&s==='Active'?`<div class="pst-req"><div class="flex items-start gap-2">${vx('message-q',18,'#C27803')}<div class="min-w-0"><div class="font-medium text-grey-1000">Withdrawal requested</div><div class="text-xs text-grey-600">From the Student Portal · ${esc(r.wreq.at)}</div><p class="text-xs text-grey-800 mt-1">“${esc(r.wreq.why)}”</p></div></div><div class="flex gap-2 mt-2 pl-[26px]"><button type="button" class="btn btn-p h-8 px-3 !text-xs" data-pk="wAccept">Accept</button><button type="button" class="btn btn-w h-8 px-3 !text-xs" data-pk="wReject">Reject</button></div></div>`:''}
  <div class="pst-l">${L.map(x=>`<button type="button" role="menuitem" class="pst-o ${x.tone==='r'?'is-r':''}" data-pk="${x.id}">${vx(x.icon,20,x.c)}<span class="min-w-0 flex-1"><span class="pst-t">${x.label}</span>${o.table?'':`<span class="pst-d">${x.help}</span>`}</span></button>`).join('')}</div>
  ${xt.length?`<div class="pst-l pst-x">${xt.map((x,i)=>`<button type="button" role="menuitem" class="pst-o" data-px="${i}">${ic(x.icon,18,'#584777')}<span class="pst-t !font-normal">${esc(x.label)}</span></button>`).join('')}</div>`:''}`;
 document.body.appendChild(p);
 const R=anchor.getBoundingClientRect();let left=o.right?R.right-p.offsetWidth:R.left;left=Math.max(8,Math.min(left,innerWidth-p.offsetWidth-8));let top=R.bottom+6;if(top+p.offsetHeight>innerHeight-8)top=Math.max(8,R.top-p.offsetHeight-6);p.style.left=left+'px';p.style.top=top+'px';
 p.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b)return;if(b.dataset.px!=null){closePop();xt[+b.dataset.px].fn();return}closePop();pstDo(b.dataset.pk,r)});
 const items=()=>[...p.querySelectorAll('button')];let hi=-1;
 p.addEventListener('keydown',e=>{const I=items();if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();hi=(hi+(e.key==='ArrowDown'?1:-1)+I.length)%I.length;I[hi].focus()}else if(e.key==='Escape'){closePop();anchor.focus()}else if(e.key==='Tab')closePop()});
 (p.querySelector('.pst-o')||p.querySelector('button'))?.focus({preventScroll:true});hi=items().indexOf(document.activeElement)}

/* ---- change + undo */
function pstSave(r,fn,msg,o={}){const undo=snapS();fn();r.done=r.pstat==='Completed'?r.done:null;render();if(S.pv?.open)pvRender();
 bigToast(msg,()=>{undo();render();if(S.pv?.open)pvRender()},{sub:o.sub,danger:o.danger,icon:o.icon})}
function pstDo(id,r){const nm=esc(r.name),pg=esc(r.program||'this program');
 if(id==='complete')return modal({title:'Mark as complete?',body:`<p><b class="font-medium text-grey-1000">${nm}</b> finished <b class="font-medium text-grey-1000">${pg}</b>. The record moves to the Completed tab. You can archive it later.</p>`,actions:[{label:'Cancel'},{label:'Mark as complete',cls:'btn-p',fn:()=>pstSave(r,()=>{r.pstat='Completed';r.done={at:pstToday(),by:ADMIN_NAME};r.wreq=null},'Marked as complete',{sub:`${r.name} · ${r.program}`})}]});
 if(id==='exit')return pstExit(r);
 if(id==='wAccept')return pstExit(r,{reason:'withdrawn',sub:'Student asked to withdraw',note:'Request from the Student Portal: “'+r.wreq.why+'”',req:1});
 if(id==='wReject')return pstSave(r,()=>{r.wreq=null},'Withdrawal request rejected',{sub:`${r.name} stays active in ${r.program}`});
 if(id==='back'){const was=pstOf(r)==='Exited'?'Exited · '+exitTxt(r):'Completed';return modal({title:'Move back to active?',body:`<p><b class="font-medium text-grey-1000">${nm}</b> goes back to <b class="font-medium text-grey-1000">Active</b> in ${pg}, in the same stage (${esc(r.stage||'—')}).</p><p class="mt-3 rounded-xl bg-grey-50 border border-primary-200 px-3 py-2 text-grey-700">Now: ${esc(was)}${r.arch?' · Archived':''}</p>`,actions:[{label:'Cancel'},{label:'Move back to active',cls:'btn-p',fn:()=>pstSave(r,()=>{r.pstat='Active';r.exit=null;r.done=null;r.arch=false},'Moved back to active',{sub:`${r.name} · ${r.program}`})}]})}
 if(id==='arch')return pstSave(r,()=>{r.arch=true},'Archived',{icon:'archive',sub:`${r.name} is hidden from this list. Turn on “Show archived” to see it.`});
 if(id==='unarch')return pstSave(r,()=>{r.arch=false},'Unarchived',{sub:`${r.name} is back in the list`});
 if(id==='del')return modal({title:'Delete this program record?',body:`<p><b class="font-medium text-grey-1000">${nm}</b>’s record in ${pg} is removed for good. Other programs are not affected.</p>`,actions:[{label:'Cancel'},{label:'Delete',cls:'btn-p !bg-red-600 hover:!bg-red-800',fn:()=>{if(S.pv?.open===r.id){S.pv.open=null;pvRender()}pstSave(r,()=>{const i=PAX.indexOf(r);if(i>=0)PAX.splice(i,1);Object.values(S.sel).forEach(x=>x?.delete?.(r.id))},'Record deleted',{danger:1,sub:`${r.name} · ${r.program}`})}}]})}

/* ---- Exit dialog: reason → sub-reason (Other = typed) + optional note */
function pstExit(r,pre={}){S.exD={id:r.id,reason:pre.reason||null,sub:pre.sub||null,other:'',note:pre.note||'',err:'',req:!!pre.req};exModal()}
function exRead(){const L=$('#layer'),d=S.exD;if(!d)return;const o=L.querySelector('[data-exo]'),n=L.querySelector('[data-exn]');if(o)d.other=o.value;if(n)d.note=n.value}
function exModal(focusSel){const d=S.exD,r=findRow(d.id).row;if(!r)return;
 const body=`<p class="text-grey-700 -mt-1">${esc(r.name)} · ${esc(r.program)}. Only this program changes.</p>
  <div class="flex flex-col gap-2 mt-4" role="radiogroup" aria-label="Exit reason">${EXIT_R.map(R=>{const on=d.reason===R.id;return `<div class="ex-r ${on?'on':''}"><button type="button" role="radio" aria-checked="${on}" class="ex-rb" data-act="exR" data-v="${R.id}"><span class="ex-dot" aria-hidden="true"></span><span class="min-w-0 text-left"><span class="block text-sm font-medium text-grey-1000">${R.label}</span><span class="block text-xs text-grey-600 mt-0.5">${R.help}</span></span></button>
   ${on&&R.subs.length?`<div class="ex-subs" role="radiogroup" aria-label="${R.label}: what happened">${R.subs.map(s=>`<button type="button" role="radio" aria-checked="${d.sub===s}" class="ex-sub ${d.sub===s?'on':''}" data-act="exS" data-v="${esc(s)}">${d.sub===s?ic('tickCircle',14,'#5B31AA'):''}${esc(s)}</button>`).join('')}</div>`:''}
   ${on&&R.text?`<div class="px-3 pb-3 pl-[42px]"><input class="ex-in" data-exo maxlength="120" placeholder="Type the reason" aria-label="Reason" value="${esc(d.other)}"></div>`:''}</div>`}).join('')}</div>
  ${d.err?`<p class="text-xs text-red-600 mt-2 flex items-center gap-1" role="alert">${ic('info',14,'#E02424')}${esc(d.err)}</p>`:''}
  <label class="block mt-4 text-sm font-medium text-grey-800">Note <span class="font-normal text-grey-500">(optional)</span><textarea data-exn rows="2" class="ex-in !h-auto py-2 mt-1.5 resize-none" placeholder="Anything the team should know">${esc(d.note)}</textarea></label>`;
 modal({wide:1,title:d.req?'Accept withdrawal request':'Mark as exit',body,actions:[{label:'Cancel',fn:()=>{S.exD=null}},{label:'Mark as exit',cls:'btn-p !bg-red-600 hover:!bg-red-800',fn:()=>{exRead();const R=d.reason&&exitR(d.reason);
   d.err=!R?'Pick a reason.':R.subs.length&&!d.sub?'Pick what happened.':R.text&&!d.other.trim()?'Type the reason.':'';
   if(d.err){exModal(!R?'[data-act=exR]':R.text?'[data-exo]':'[data-act=exS]');throw 'keep'}
   const e={reason:R.id,sub:R.subs.length?d.sub:null,other:R.text?d.other.trim():'',note:d.note.trim(),at:pstToday(),by:ADMIN_NAME};S.exD=null;
   pstSave(r,()=>{r.pstat='Exited';r.exit=e;r.wreq=null},'Marked as exit',{danger:1,sub:`${r.name} · ${exitTxt({exit:e})}`})}}]});
 const L=$('#layer');(focusSel?L.querySelector(focusSel):L.querySelector('.ex-r.on [data-exo],.ex-r.on .ex-sub,.ex-rb'))?.focus()}

/* ---- Tracker: status tabs + Show archived */
function pstBar(key){const P=S.T[key].filter(r=>r.program===S.ce.prog&&paxFilter(r)),cur=pstCur(),n=s=>P.filter(r=>pstOf(r)===s&&(s==='Active'||!r.arch)).length,na=P.filter(r=>pstOf(r)===cur&&r.arch).length;
 return `<div class="pst-bar"><div class="pst-seg" role="tablist" aria-label="Participant status">${PAX_ST.map(s=>`<button type="button" role="tab" aria-selected="${cur===s}" class="${cur===s?'on':''}" data-tico="0" data-act="pstView" data-v="${s}">${s}${tabN(n(s))}</button>`).join('')}</div>
  ${cur==='Active'?(()=>{const q=P.filter(r=>pstOf(r)==='Active'&&r.wreq);return q.length?`<button type="button" class="pst-qbtn" data-act="pstReqs">${vx('message-q',16,'#C27803')}${q.length} withdrawal request${q.length>1?'s':''}</button>`:''})():`<button type="button" role="switch" aria-checked="${pstS().arch}" class="pst-arch" data-act="pstArch"><span class="pst-sw ${pstS().arch?'on':''}" aria-hidden="true"></span>Show archived <span class="text-grey-500 tnum">${na}</span></button>`}</div>`}

Object.assign(H,{
 pstMenu:(t,e)=>{e?.stopPropagation?.();if(t.getAttribute('aria-expanded')==='true'){closePop();return}const r=findRow(t.dataset.id).row;if(r)pstPop(t,r)},
 pstRow:(t,e)=>{e?.stopPropagation?.();if(t.getAttribute('aria-expanded')==='true'){closePop();return}const r=findRow(t.dataset.id).row;if(r)pstPop(t,r,{table:1,right:1})},
 profKebab:(t)=>{if(t.getAttribute('aria-expanded')==='true'){closePop();return}const R=S.ppId&&findRow(S.ppId).row;const xt=[{label:'Edit participant',icon:'edit',fn:()=>toast('Edit participant — not part of this flow')},{label:'Add label',icon:'note',fn:()=>toast('Add label — not part of this flow')}];
  if(R&&R.pstat)pstPop(t,R,{right:1,extra:xt});else openMenu(t,xt.map(x=>({label:x.label,icon:x.icon})),v=>toast(v+' — not part of this flow'),{right:1})},
 exR:(t)=>{exRead();const d=S.exD;if(d.reason!==t.dataset.v){d.reason=t.dataset.v;d.sub=null}d.err='';exModal()},
 exS:(t)=>{exRead();S.exD.sub=t.dataset.v;S.exD.err='';exModal(`[data-act=exS][data-v="${CSS.escape(t.dataset.v)}"]`)},
 pstView:(t)=>{pstS().view=t.dataset.v;if(t.dataset.v!=='Active'&&S.kb)S.kb=false;render()},
 pstArch:()=>{pstS().arch=!pstS().arch;render()},
 pstReqs:(t)=>{const L=S.T.ceTrack.filter(r=>r.program===S.ce.prog&&pstOf(r)==='Active'&&r.wreq);openMenu(t,L.map(r=>({label:r.name+' · '+r.wreq.at})),(v,i)=>{const r=L[i];S.ceStg.ceTrack=r.stage;render();setTimeout(()=>{const b=document.querySelector(`[data-act=pstMenu][data-id="${r.id}"]`);if(b){b.scrollIntoView({block:'center',inline:'nearest'});pstPop(b,r)}},60)},{fit:1})},
 nfuSet:(t,e)=>{e?.stopPropagation?.();const r=S.ppId&&findRow(S.ppId).row;if(!r)return;const iso=r.nfuIso||'';
  modal({title:'Next follow-up',body:`<label class="block text-sm font-medium text-grey-800">Date<input type="date" data-nfu class="ex-in mt-1.5" value="${iso}"></label>`,focus:0,actions:[...(iso?[{label:'Clear',fn:()=>{const o=[r.nfu,r.nfuIso];r.nfu=r.nfuIso='';render();toast('Follow-up date cleared',{undo:()=>{[r.nfu,r.nfuIso]=o;render()}})}}]:[{label:'Cancel'}]),{label:'Save',cls:'btn-p',fn:()=>{const v=$('#layer [data-nfu]').value;if(!v){$('#layer [data-nfu]').classList.add('!border-red-500');throw 'keep'}const o=[r.nfu,r.nfuIso];r.nfuIso=v;r.nfu=new Date(v+'T00:00').toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});render();toast('Follow-up date saved',{undo:()=>{[r.nfu,r.nfuIso]=o;render()}})}}]})}
});
function nfuView(R){return R&&R.nfu?`<button type="button" class="inline-flex items-center gap-1.5 hover:text-primary-1000" data-act="nfuSet" aria-label="Change next follow-up date">${esc(R.nfu)}${ic('edit',14)}</button>`:`<button type="button" class="text-primary-1000 hover:underline" data-act="nfuSet">Set a date</button>`}

/* ---- profile tab bar: no scrollbar; arrows when the 12 tabs don't fit (Saeed 22:35), active tab kept in view */
const PTA_SVG=d=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
function ptabsUpd(el){const m=el.scrollWidth-el.clientWidth;el.classList.toggle('can-l',el.scrollLeft>4);el.classList.toggle('can-r',m>4&&el.scrollLeft<m-4)}
function ptabsFix(){document.querySelectorAll('.ptabs-f').forEach(el=>{if(!el.querySelector('.pta')){el.insertAdjacentHTML('afterbegin',`<button type="button" class="pta pta-l" aria-label="Scroll tabs left" tabindex="-1">${PTA_SVG('M15 19.92 8.48 13.4c-.77-.77-.77-2.03 0-2.8L15 4.08')}</button>`);el.insertAdjacentHTML('beforeend',`<button type="button" class="pta pta-r" aria-label="Scroll tabs right" tabindex="-1">${PTA_SVG('M8.91 19.92 15.43 13.4c.77-.77.77-2.03 0-2.8L8.91 4.08')}</button>`);
  el.querySelector('.pta-l').onclick=e=>{e.stopPropagation();el.scrollBy({left:-280,behavior:RM()?'auto':'smooth'})};el.querySelector('.pta-r').onclick=e=>{e.stopPropagation();el.scrollBy({left:280,behavior:RM()?'auto':'smooth'})};el.addEventListener('scroll',()=>ptabsUpd(el),{passive:true})}
  const on=el.querySelector('button.on');if(on){const a=on.offsetLeft-48,b=on.offsetLeft+on.offsetWidth+48;if(a<el.scrollLeft)el.scrollLeft=a;else if(b>el.scrollLeft+el.clientWidth)el.scrollLeft=b-el.clientWidth}ptabsUpd(el)})}
{const _render=render;render=function(){const x=_render.apply(this,arguments);try{ptabsFix()}catch(e){}return x}}
addEventListener('resize',()=>document.querySelectorAll('.ptabs-f').forEach(ptabsUpd));

document.head.insertAdjacentHTML('beforeend',`<style id="exit-css">
.pstat.is-blue{color:#1A56DB}.pstat.is-orange{color:#C27803}
.pst-tag{display:inline-flex;align-items:center;gap:4px;height:28px;max-width:100%;padding:0 6px 0 10px;border-radius:9999px;border:1px solid;font-size:12px;line-height:16px;font-weight:500;white-space:nowrap;vertical-align:middle;transition:background .15s,border-color .15s}
.pst-tag>i{width:6px;height:6px;border-radius:9999px;background:currentColor;flex:none}.pst-tag svg{flex:none;opacity:.8}
.pst-tag.is-g{background:#F3FAF7;border-color:#BCF0DA;color:#046C4E}.pst-tag.is-g:hover{background:#DEF7EC}
.pst-tag.is-b{background:#EBF5FF;border-color:#C3DDFD;color:#1A56DB}.pst-tag.is-b:hover{background:#E1EFFE}
.pst-tag.is-r{background:#FDF2F2;border-color:#FBD5D5;color:#C81E1E}.pst-tag.is-r:hover{background:#FDE8E8}
.pst-tag[aria-expanded=true]{box-shadow:0 0 0 3px rgba(91,49,170,.12)}
.pst-r{font-weight:400;opacity:.9;overflow:hidden;text-overflow:ellipsis;min-width:0}.pst-ar{display:inline-flex;align-items:center;margin-left:2px;padding-left:5px;border-left:1px solid currentColor;opacity:.75;flex:none}
.pst-dot{width:8px;height:8px;border-radius:9999px;background:#FD8100;flex:none;margin-left:2px}
.pst-pop{width:320px;padding:0;overflow:hidden}
.pst-h{padding:12px 16px 10px;font-size:12px;line-height:16px;color:#827599}.pst-h b{font-weight:500;color:#433066}
.pst-now{margin:0 12px 8px;padding:8px 10px;border-radius:10px;background:#F9F8FA;font-size:12px;line-height:18px;color:#433066}
.pst-req{margin:0 12px 10px;padding:10px;border-radius:10px;background:#FDFDEA;border:1px solid #FCE96A;font-size:13px}
.pst-l{border-top:1px solid #DED6EE}.pst-x{background:#fff}
.pst-pop .pst-o{display:flex;align-items:flex-start;gap:12px;width:100%;height:auto;padding:12px 16px;border-radius:0;text-align:left;background:#fff;color:inherit;transition:background .12s}
.pst-pop .pst-req .btn{width:auto;height:32px;padding:0 12px;border-radius:8px;justify-content:center}.pst-pop .pst-req .btn-p{color:#fff}.pst-pop .pst-req .btn-p:hover{background:#4A2690;color:#fff}
.pst-pop .pst-o+.pst-o{border-top:1px solid #EFEAF6}
.pst-pop .pst-o:hover,.pst-pop .pst-o:focus-visible{background:#F7F5FB;color:inherit;outline:0}.pst-pop .pst-o.is-r:hover,.pst-pop .pst-o.is-r:focus-visible{background:#FDF2F2}
.pst-o svg{margin-top:1px}.pst-t{display:block;font-size:14px;line-height:20px;font-weight:500;color:#2E1955}.pst-o.is-r .pst-t{color:#C81E1E}
.pst-d{display:block;margin-top:2px;font-size:12px;line-height:18px;color:#827599}
.pst-bar{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid #DED6EE;flex-wrap:wrap}
.pst-seg{display:inline-flex;padding:4px;gap:2px;border-radius:12px;background:#F7F5FB;border:1px solid #EFEAF6}
.pst-seg button{height:32px;padding:0 12px;border-radius:8px;font-size:14px;font-weight:500;color:#584777;display:inline-flex;align-items:center;gap:6px;transition:background .15s,color .15s}
.pst-seg button:hover{color:#2E1955}.pst-seg button.on{background:#fff;color:#5B31AA;box-shadow:0 1px 2px rgba(46,25,85,.08)}
.pst-arch{margin-left:auto;display:inline-flex;align-items:center;gap:8px;height:32px;padding:0 4px;font-size:14px;color:#433066}
.pst-sw{width:32px;height:18px;border-radius:9999px;background:#C0BACC;position:relative;transition:background .15s;flex:none}.pst-sw::after{content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:9999px;background:#fff;transition:transform .15s}
.pst-sw.on{background:#5B31AA}.pst-sw.on::after{transform:translateX(14px)}
.pst-qbtn{margin-left:auto;display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:9999px;background:#FDFDEA;border:1px solid #FCE96A;font-size:13px;font-weight:500;color:#8E4B10}.pst-qbtn:hover{background:#FDF6B2}
.ex-r{border:1px solid #DED6EE;border-radius:12px;background:#fff;transition:border-color .15s,background .15s}.ex-r.on{border-color:#5B31AA;background:#FBFAFD}
.ex-rb{display:flex;align-items:flex-start;gap:12px;width:100%;padding:12px;border-radius:12px}.ex-r:not(.on) .ex-rb:hover{background:#F9F8FA}
.ex-dot{width:18px;height:18px;border-radius:9999px;border:1.5px solid #C0BACC;flex:none;margin-top:1px;position:relative;background:#fff}
.ex-r.on .ex-dot{border-color:#5B31AA}.ex-r.on .ex-dot::after{content:"";position:absolute;inset:3px;border-radius:9999px;background:#5B31AA}
.ex-subs{display:flex;flex-wrap:wrap;gap:8px;padding:0 12px 12px 42px}
.ex-sub{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border-radius:9999px;border:1px solid #DED6EE;background:#fff;font-size:13px;color:#584777;transition:background .15s,border-color .15s}
.ex-sub:hover{background:#F7F5FB}.ex-sub.on{border-color:#5B31AA;background:#EFEAF6;color:#5B31AA;font-weight:500}
.ex-in{display:block;width:100%;height:44px;padding:0 12px;border-radius:12px;border:1px solid #DED6EE;background:#FBFAFD;font-size:14px;color:#433066;outline:0}.ex-in:focus{border-color:#5B31AA;box-shadow:0 0 0 3px rgba(91,49,170,.12)}
.ptabs-f .pta{position:sticky;z-index:2;flex:none;display:flex;visibility:hidden;align-items:center;justify-content:center;width:44px;padding:0;margin:0;border:0;color:#584777}
.ptabs-f .pta:hover{color:#5B31AA}.ptabs-f .pta-l{left:-24px;margin-left:-24px;background:linear-gradient(90deg,#fff 55%,rgba(255,255,255,0))}.ptabs-f .pta-r{right:-24px;margin-right:-24px;margin-left:auto;background:linear-gradient(270deg,#fff 55%,rgba(255,255,255,0))}
.ptabs-f.can-l .pta-l,.ptabs-f.can-r .pta-r{visibility:visible}
</style>`);
