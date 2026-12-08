/* ===================================================================================
   8 Dec 2026 · Saeed 14:22–14:49 ("موافق نفذ") — notes 1–11
   1–3 side profile header: hidden chevrons take no space (slide in on hover), status tag balanced, 6 px rhythm
   4   bell cycles every 1 s
   5   Completed / Exited / Archived look clickable: border + icon, selected = solid colour
   7,10 animated icon + sound: Mark as complete (tick draws, rising two-note chime), Mark as exit (exit icon,
        arrow goes out, soft falling two notes), Move back to active (arrow turns, one note); toasts use the
        same icons; archive / delete toasts silent. Reduced motion: no animation (sound stays).
   8   exit dialog: no rebuild on each choice — in-place update, sub-reasons slide open, arrow keys, focus moves
   9   exit dialog: note field padding + height, text direction follows the language, errors next to the cause
   11  Archived = a third tab (grey) after Exited; the "Show archived" link under the table is removed
   =================================================================================== */
function pstIn(r){const s=pstOf(r),cur=pstCur();if(cur==='Archived')return !!r.arch&&s!=='Active';return s===cur&&(s==='Active'||!r.arch)}
function pstArchLink(){return ''}
function pstTabs(key){const P=S.T[key].filter(r=>r.program===S.ce.prog&&paxFilter(r)),cur=pstCur();
 const n=s=>s==='Archived'?P.filter(r=>r.arch&&pstOf(r)!=='Active').length:P.filter(r=>pstOf(r)===s&&!r.arch).length;
 const T=[['Completed','is-g','tick-circle'],['Exited','is-r','logout'],['Archived','is-n','archive-box']];
 return `<span class="pst-div" aria-hidden="true"></span>${T.map(([s,c,i])=>`<button type="button" role="tab" aria-selected="${cur===s}" data-tico="0" class="pst-chip ${c}${cur===s?' on':''}" data-act="pstView" data-v="${s}">${vx(i,16,'currentColor')}<span>${s}</span>${tabN(n(s))}</button>`).join('')}`}
function pstOpts(r,o={}){const s=pstOf(r),L=[];
 const back={id:'back',icon:'rotate-left',c:'#584777',label:'Move back to active',help:'If the status was set by mistake. The participant goes back to the same stage.'};
 if(s==='Active'){L.push({id:'complete',icon:'tick-circle',c:'#0E9F6E',label:'Mark as complete',help:'The program finished. You can archive the record later.'},{id:'exit',icon:'logout',c:'#E02424',tone:'r',label:'Mark as exit',help:'The participant left the program. You’ll pick a reason.'});return L}
 if(o.table&&r.arch){L.push({id:'unarch',icon:'archive-out',c:'#584777',label:'Unarchive',help:''});if(s==='Exited')L.push({id:'del',icon:'trash-x',c:'#E02424',tone:'r',label:'Delete',help:''});return L}
 L.push(back);if(o.table){L.push({id:'arch',icon:'archive-box',c:'#584777',label:'Archive',help:''});if(s==='Exited')L.push({id:'del',icon:'trash-x',c:'#E02424',tone:'r',label:'Delete',help:''})}
 return L}

/* ---- sound (Web Audio, no file) */
let PST_AC=null;
function pstSnd(k){try{const C=PST_AC||(PST_AC=new (window.AudioContext||window.webkitAudioContext)());if(C.state==='suspended')C.resume();const t0=C.currentTime+.01;
 const Q={open:[[880,0,.08,.035]],exitOpen:[[392,0,.1,.035]],complete:[[523.25,0,.16,.06],[783.99,.12,.26,.06]],exit:[[440,0,.18,.05],[329.63,.14,.3,.05]],back:[[587.33,0,.2,.05]]}[k]||[];
 Q.forEach(([f,t,d,v])=>{const o=C.createOscillator(),g=C.createGain();o.type=k.startsWith('exit')?'triangle':'sine';o.frequency.setValueAtTime(f,t0+t);g.gain.setValueAtTime(0,t0+t);g.gain.linearRampToValueAtTime(v,t0+t+.012);g.gain.exponentialRampToValueAtTime(.0001,t0+t+d);o.connect(g);g.connect(C.destination);o.start(t0+t);o.stop(t0+t+d+.03)})}catch(e){}}

/* ---- animated icons (modal + toast) */
const PST_ICP={g:['M12 22C17.5 22 22 17.5 22 12C22 6.5 17.5 2 12 2C6.5 2 2 6.5 2 12C2 17.5 6.5 22 12 22Z','M7.75 12L10.58 14.83L16.25 9.17'],r:VX.logout.split('|'),p:VX['rotate-left'].split('|'),n:VX['archive-box'].split('|'),no:VX['archive-out'].split('|'),d:VX['trash-x'].split('|')};
const PST_ICC={g:'#0E9F6E',r:'#E02424',p:'#5B31AA',n:'#584777',no:'#584777',d:'#E02424'};
function pstSvg(k,sz){return `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="${PST_ICC[k]}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${PST_ICP[k].map((d,i)=>`<path d="${d}" pathLength="1" style="--d:${80+i*110}ms"/>`).join('')}</svg>`}
function pstMI(k){return `<div class="pst-mi is-${k}" aria-hidden="true">${pstSvg(k,28)}</div>`}
const PST_TOAST={complete:{svg:pstSvg('g',20),tone:'g',bar:'#0E9F6E'},exit:{svg:pstSvg('r',20),tone:'r',bar:'#E02424'},back:{svg:pstSvg('p',20),tone:'p'},arch:{svg:pstSvg('n',20),tone:'n',bar:'#827599'},unarch:{svg:pstSvg('no',20),tone:'n',bar:'#827599'},del:{svg:pstSvg('d',20),tone:'r',bar:'#E02424'}};

function pstSave(r,fn,msg,o={}){const undo=snapS();fn();r.done=r.pstat==='Completed'?r.done:null;render();if(S.pv?.open)pvRender();
 bigToast(msg,()=>{undo();render();if(S.pv?.open)pvRender()},o)}
/* confirm → icon animation + sound → close → save */
function pstConfirmThen(k,snd,go){const L=$('#layer');L.querySelectorAll('[data-act=modalBtn]').forEach(b=>b.disabled=true);L.querySelector('.pst-mi')?.classList.add('done');pstSnd(snd);setTimeout(()=>{closeModal();go()},RM()?60:560);throw 'keep'}
function pstDo(id,r){const nm=esc(r.name),pg=esc(r.program||'this program');
 if(id==='complete'){modal({title:'Mark as complete?',body:`${pstMI('g')}<p><b class="font-medium text-grey-1000">${nm}</b> finished <b class="font-medium text-grey-1000">${pg}</b>. The record moves to the Completed tab. You can archive it later.</p>`,actions:[{label:'Cancel'},{label:'Mark as complete',cls:'btn-p',fn:()=>pstConfirmThen('g','complete',()=>pstSave(r,()=>{r.pstat='Completed';r.done={at:pstToday(),by:ADMIN_NAME};r.wreq=null},'Marked as complete',{sub:`${r.name} · ${r.program}`,...PST_TOAST.complete}))}]});pstSnd('open');return}
 if(id==='exit')return pstExit(r);
 if(id==='wAccept')return pstExit(r,{reason:'withdrawn',sub:'Student asked to withdraw',note:'Request from the Student Portal: “'+r.wreq.why+'”',req:1});
 if(id==='wReject')return pstSave(r,()=>{r.wreq=null},'Withdrawal request rejected',{sub:`${r.name} stays active in ${r.program}`});
 if(id==='back'){const was=pstOf(r)==='Exited'?'Exited · '+exitTxt(r):'Completed';modal({title:'Move back to active?',body:`${pstMI('p')}<p><b class="font-medium text-grey-1000">${nm}</b> goes back to <b class="font-medium text-grey-1000">Active</b> in ${pg}, in the same stage (${esc(r.stage||'—')}).</p><p class="mt-3 rounded-xl bg-grey-50 border border-primary-200 px-3 py-2 text-grey-700">Now: ${esc(was)}${r.arch?' · Archived':''}</p>`,actions:[{label:'Cancel'},{label:'Move back to active',cls:'btn-p',fn:()=>pstConfirmThen('p','back',()=>pstSave(r,()=>{r.pstat='Active';r.exit=null;r.done=null;r.arch=false},'Moved back to active',{sub:`${r.name} · ${r.program}`,...PST_TOAST.back}))}]});pstSnd('open');return}
 if(id==='arch')return pstSave(r,()=>{r.arch=true},'Archived',{sub:`${r.name} is in the Archived tab now.`,...PST_TOAST.arch});
 if(id==='unarch')return pstSave(r,()=>{r.arch=false},'Unarchived',{sub:`${r.name} is back in the ${pstOf(r)} tab`,...PST_TOAST.unarch});
 if(id==='del')return modal({title:'Delete this program record?',body:`<p><b class="font-medium text-grey-1000">${nm}</b>’s record in ${pg} is removed for good. Other programs are not affected.</p>`,actions:[{label:'Cancel'},{label:'Delete',cls:'btn-p !bg-red-600 hover:!bg-red-800',fn:()=>{if(S.pv?.open===r.id){S.pv.open=null;pvRender()}pstSave(r,()=>{const i=PAX.indexOf(r);if(i>=0)PAX.splice(i,1);Object.values(S.sel).forEach(x=>x?.delete?.(r.id))},'Record deleted',{danger:1,sub:`${r.name} · ${r.program}`,...PST_TOAST.del})}}]})}

/* ---- Exit dialog: built once, updated in place */
function pstExit(r,pre={}){S.exD={id:r.id,reason:pre.reason||null,sub:pre.sub||null,other:'',note:pre.note||'',req:!!pre.req};exModal();pstSnd('exitOpen')}
function exRead(){const L=$('#layer'),d=S.exD;if(!d)return;const o=L.querySelector('.ex-r.on [data-exo]'),n=L.querySelector('[data-exn]');if(o)d.other=o.value;if(n)d.note=n.value}
function exErr(msg){const L=$('#layer');L.querySelectorAll('.ex-err').forEach(p=>{p.classList.remove('show');p.textContent=''});if(!msg)return;const d=S.exD,p=L.querySelector(`.ex-err[data-for="${d.reason||'none'}"]`);if(p){p.innerHTML=`${ic('info',14,'#E02424')}<span>${esc(msg)}</span>`;requestAnimationFrame(()=>p.classList.add('show'))}}
function exSync(focus){const L=$('#layer'),d=S.exD;
 L.querySelectorAll('.ex-r').forEach(c=>{const on=c.dataset.r===d.reason;c.classList.toggle('on',on);c.querySelector('.ex-rb').setAttribute('aria-checked',on);c.querySelector('.ex-rb').tabIndex=on||(!d.reason&&c===L.querySelector('.ex-r'))?0:-1;const x=c.querySelector('.ex-x');if(on)x.removeAttribute('inert');else x.setAttribute('inert','')});
 L.querySelectorAll('.ex-sub').forEach(b=>{const on=b.dataset.v===d.sub&&b.closest('.ex-r').dataset.r===d.reason;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)});
 if(focus){const c=L.querySelector('.ex-r.on');const t=c&&(c.querySelector('[data-exo]')||c.querySelector('.ex-sub.on')||c.querySelector('.ex-sub'));setTimeout(()=>(t||c?.querySelector('.ex-rb'))?.focus({preventScroll:true}),RM()?0:120)}}
function exModal(){const d=S.exD,r=findRow(d.id).row;if(!r)return;
 const body=`${pstMI('r')}<p class="text-grey-700">${esc(r.name)} · ${esc(r.program)}. Only this program changes.</p>
  <p class="ex-err ex-err-top" data-for="none" role="alert"></p>
  <div class="flex flex-col gap-2 mt-4" role="radiogroup" aria-label="Exit reason" data-exg>${EXIT_R.map(R=>`<div class="ex-r" data-r="${R.id}"><button type="button" role="radio" aria-checked="false" class="ex-rb" data-act="exR" data-v="${R.id}"><span class="ex-dot" aria-hidden="true"></span><span class="min-w-0 text-left"><span class="block text-sm font-medium text-grey-1000">${R.label}</span><span class="block text-xs text-grey-600 mt-0.5">${R.help}</span></span></button>
   <div class="ex-x" inert><div class="ex-xi">${R.subs.length?`<div class="ex-subs" role="radiogroup" aria-label="${R.label}: what happened">${R.subs.map(s=>`<button type="button" role="radio" aria-checked="false" class="ex-sub" data-act="exS" data-v="${esc(s)}">${ic('tickCircle',14,'currentColor')}<span>${esc(s)}</span></button>`).join('')}</div>`:''}${R.text?`<div class="ex-ot"><input class="ex-in" data-exo dir="auto" maxlength="120" placeholder="Type the reason" aria-label="Reason" value="${esc(d.other)}"></div>`:''}<p class="ex-err" data-for="${R.id}" role="alert"></p></div></div></div>`).join('')}</div>
  <label class="block mt-4 text-sm font-medium text-grey-800">Note <span class="font-normal text-grey-500">(optional)</span><textarea data-exn rows="3" dir="auto" class="ex-in ex-ta mt-1.5" placeholder="Anything the team should know">${esc(d.note)}</textarea></label>`;
 modal({wide:1,title:d.req?'Accept withdrawal request':'Mark as exit',body,actions:[{label:'Cancel',fn:()=>{S.exD=null}},{label:'Mark as exit',cls:'btn-p !bg-red-600 hover:!bg-red-800',fn:()=>{exRead();const R=d.reason&&exitR(d.reason);
   const err=!R?'Pick a reason.':R.subs.length&&!d.sub?'Pick what happened.':R.text&&!d.other.trim()?'Type the reason.':'';
   if(err){exErr(err);const L=$('#layer');(!R?L.querySelector('.ex-rb'):R.text?L.querySelector('.ex-r.on [data-exo]'):L.querySelector('.ex-r.on .ex-sub'))?.focus();throw 'keep'}
   const e={reason:R.id,sub:R.subs.length?d.sub:null,other:R.text?d.other.trim():'',note:d.note.trim(),at:pstToday(),by:ADMIN_NAME};S.exD=null;
   pstConfirmThen('r','exit',()=>pstSave(r,()=>{r.pstat='Exited';r.exit=e;r.wreq=null},'Marked as exit',{sub:`${r.name} · ${exitTxt({exit:e})}`,...PST_TOAST.exit}))}}]});
 const L=$('#layer');exSync(false);if(d.reason)exSync(true);else L.querySelector('.ex-rb')?.focus({preventScroll:true});
 const g=L.querySelector('[data-exg]');g.addEventListener('keydown',e=>{const b=e.target.closest('.ex-rb');if(!b||!['ArrowDown','ArrowUp','ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const B=[...g.querySelectorAll('.ex-rb')],i=B.indexOf(b),n=B[(i+(e.key==='ArrowDown'||e.key==='ArrowRight'?1:-1)+B.length)%B.length];n.focus();n.click()});
 L.querySelectorAll('.ex-subs').forEach(sg=>sg.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key))return;e.preventDefault();const B=[...sg.querySelectorAll('.ex-sub')],i=B.indexOf(e.target.closest('.ex-sub')),n=B[(i+(e.key==='ArrowRight'||e.key==='ArrowDown'?1:-1)+B.length)%B.length];n.focus();n.click()}))}
Object.assign(H,{
 exR:(t)=>{exRead();const d=S.exD;if(!d)return;if(d.reason!==t.dataset.v){d.reason=t.dataset.v;d.sub=null}exErr('');exSync(true)},
 exS:(t)=>{const d=S.exD;if(!d)return;d.sub=t.dataset.v;exErr('');exSync(false)}
});

document.head.insertAdjacentHTML('beforeend',`<style id="exit-css3">
/* 1–2: hidden chevrons take no space; they slide in on hover / focus / open */
.pv-drawer .pv-tags .pv-fc .fc-aff{width:0;min-width:0;overflow:hidden;opacity:0;transition:width .14s ease,opacity .14s ease}
.pv-drawer .pv-tags .pv-fc:hover .fc-aff,.pv-drawer .pv-tags .pv-fc .fc:focus-visible .fc-aff,.pv-drawer .pv-tags .pv-fc .fc[aria-expanded=true] .fc-aff{width:16px;opacity:1}
.pv-drawer .pv-tags{gap:8px}
.pv-drawer .pst-tag{gap:4px;padding:0 10px}.pv-drawer .pst-tag>svg{width:0;opacity:0;margin-left:-4px;transition:width .14s ease,opacity .14s ease,margin .14s ease}
.pv-drawer .pst-tag:hover>svg,.pv-drawer .pst-tag:focus-visible>svg,.pv-drawer .pst-tag[aria-expanded=true]>svg{width:14px;opacity:.8;margin-left:0}
/* 3: one 6 px rhythm under the name */
.pv-drawer [data-pvbody]>.card .cp-row+div{margin-top:0!important}
.pv-drawer [data-pvbody]>.card .pv-tags{margin-top:3px!important}.pv-drawer [data-pvbody]>.card .pv-tags+.pv-tags{margin-top:4px!important}
/* 5: Completed / Exited / Archived tabs look clickable */
.tabrow button.pst-chip{gap:6px;padding:0 12px 0 10px;border:1px solid;cursor:pointer;transition:background .15s,border-color .15s,color .15s}
.tabrow button.pst-chip svg{flex:none}
.tabrow button.pst-chip.is-g{background:#F3FAF7;border-color:#BCF0DA;color:#046C4E!important}.tabrow button.pst-chip.is-g:hover{background:#DEF7EC;border-color:#84E1BC;color:#03543F!important}.tabrow button.pst-chip.is-g.on{background:#0E9F6E;border-color:#0E9F6E;color:#fff!important}
.tabrow button.pst-chip.is-r{background:#FDF2F2;border-color:#FBD5D5;color:#C81E1E!important}.tabrow button.pst-chip.is-r:hover{background:#FDE8E8;border-color:#F8B4B4;color:#9B1C1C!important}.tabrow button.pst-chip.is-r.on{background:#E02424;border-color:#E02424;color:#fff!important}
.tabrow button.pst-chip.is-n{background:#F9F8FA;border-color:#DED6EE;color:#584777!important}.tabrow button.pst-chip.is-n:hover{background:#F3F0F7;border-color:#C9BFDD;color:#433066!important}.tabrow button.pst-chip.is-n.on{background:#584777;border-color:#584777;color:#fff!important}
.tabrow button.pst-chip.on .tab-n{opacity:.9}
.tabrow button.pst-chip:focus-visible{outline:2px solid #5B31AA;outline-offset:2px}
/* 7, 10: animated icons */
.pst-mi{position:relative;width:52px;height:52px;border-radius:9999px;display:flex;align-items:center;justify-content:center;margin:0 auto 16px}
.pst-mi.is-g{background:#F3FAF7;color:#0E9F6E}.pst-mi.is-r{background:#FDF2F2;color:#E02424}.pst-mi.is-p{background:#EFEAF6;color:#5B31AA}
.pst-mi path,.tst-i svg path{stroke-dasharray:1;stroke-dashoffset:1;animation:pstDraw .42s cubic-bezier(.4,0,.2,1) forwards;animation-delay:var(--d,0ms)}
@keyframes pstDraw{to{stroke-dashoffset:0}}
.pst-mi.done{animation:pstPop .42s cubic-bezier(.3,1.4,.5,1)}
.pst-mi.done::after{content:"";position:absolute;inset:0;border-radius:inherit;border:2px solid currentColor;animation:pstRing .55s ease-out forwards}
@keyframes pstPop{0%{transform:scale(1)}45%{transform:scale(1.14)}100%{transform:scale(1)}}
@keyframes pstRing{from{opacity:.55;transform:scale(1)}to{opacity:0;transform:scale(1.7)}}
.pst-mi.is-r.done path:not(:first-child),.tst-i.tn-r svg path:not(:first-child){animation:pstDraw .42s forwards,pstOut .5s .45s ease-in-out}
@keyframes pstOut{0%,100%{transform:translateX(0)}50%{transform:translateX(-3px)}}
.pst-mi.is-p.done svg{animation:pstTurn .5s ease-in-out}@keyframes pstTurn{from{transform:rotate(0)}to{transform:rotate(-360deg)}}
.tst-i.tn-g{background:#F3FAF7}.tst-i.tn-r{background:#FDF2F2}.tst-i.tn-p{background:#EFEAF6}.tst-i.tn-n{background:#F5F3F6}
/* 8–9: exit dialog */
.ex-x{display:grid;grid-template-rows:0fr;transition:grid-template-rows .2s cubic-bezier(.4,0,.2,1)}.ex-r.on .ex-x{grid-template-rows:1fr}
.ex-xi{overflow:hidden;min-height:0}
.ex-subs{padding:0 12px 12px 42px}.ex-ot{padding:0 12px 12px 42px}
.ex-sub svg{display:none}.ex-sub.on svg{display:block}
.ex-rb{transition:background .15s}
.ex-r:not(.on) .ex-rb:hover{background:transparent}.ex-r:not(.on):hover{background:#FBFAFD;border-color:#C9BFDD}
.ex-err{display:flex;align-items:center;gap:6px;font-size:12px;line-height:16px;color:#E02424;max-height:0;opacity:0;overflow:hidden;transition:max-height .18s ease,opacity .18s ease,margin .18s ease;margin:0 12px 0 42px}
.ex-err.show{max-height:24px;opacity:1;margin-bottom:12px}
.ex-err-top{margin:0}.ex-err-top.show{margin:8px 0 0}
.ex-subs+.ex-err.show,.ex-ot+.ex-err.show{margin-top:-4px}
.ex-in.ex-ta{height:auto;min-height:80px;padding:10px 12px;line-height:20px;resize:vertical}
@media (prefers-reduced-motion:reduce){.pst-mi path,.tst-i svg path{animation:none!important;stroke-dashoffset:0}.pst-mi.done,.pst-mi.done::after,.pst-mi.done svg{animation:none!important}.ex-x,.ex-err,.pv-drawer .pv-tags .pv-fc .fc-aff,.pv-drawer .pst-tag>svg{transition:none!important}}
</style>`);
