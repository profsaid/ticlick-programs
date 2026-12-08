/* ===================================================================================
   8 Dec 2026 · Saeed 13:59–14:00
   - Tracker: the status bar is gone. Completed (soft green) and Exited (soft red) sit after the stage tabs;
     a stage tab = Active. "Show archived" is a small link under the table (Completed / Exited only).
   - Bell: tabs Notifications (purple) · Tasks (orange) · Withdrawals (red), replacing All / Unread.
     The bell icon cycles every 3 s between the three (bell / tasks / exit icon) with a badge in each colour;
     a part with nothing waiting is skipped. Reduced motion: no cycling, the bell with the total.
     Opening the panel opens the tab that was showing. Withdrawals = requests from every program.
   - The separate Tasks icon in the header is removed.
   =================================================================================== */
function bellTasks(){if(!S.T.tasks){try{pgTasks()}catch(e){}}return (S.T.tasks||[]).filter(t=>t.status!=='Closed')}
function bellWd(){return PAX.filter(r=>pstOf(r)==='Active'&&r.wreq)}
function BELL_TABS(){return [{k:'ntf',l:'Notifications',n:NTF.items.filter(i=>i.un).length},{k:'tasks',l:'Tasks',n:bellTasks().length},{k:'wd',l:'Withdrawals',n:bellWd().length}]}
const BELL={i:0,cur:'ntf'};
const BELL_C={ntf:'#5B31AA',tasks:'#FD8100',wd:'#E02424'};
function bellIcon(k,on){if(k==='tasks')return SHELL_ICONS.navTask;if(k==='wd')return vx('logout',24,'#584777');return on?BELL_ON:SHELL_ICONS.navBell}
function bellPaint(on){const b=document.querySelector('button[data-act="notif"]');if(!b)return;
 if(on==null)on=b.getAttribute('aria-expanded')==='true'||b.matches(':focus-visible');
 const T=BELL_TABS(),act=T.filter(x=>x.n>0),rm=RM();
 const x=rm||!act.length?{k:'ntf',n:T.reduce((a,y)=>a+y.n,0)}:act[BELL.i%act.length];
 BELL.cur=rm?'ntf':x.k;
 b.innerHTML=`<span class="bell-ic">${bellIcon(x.k,on)}</span>${x.n?`<span class="bell-b" style="background:${BELL_C[x.k]}" aria-hidden="true">${x.n>99?'99+':x.n}</span>`:''}`;
 b.setAttribute('aria-label',`Notifications — ${T[0].n} unread, ${T[1].n} open tasks, ${T[2].n} withdrawal requests`)}
function bellTick(){const b=document.querySelector('button[data-act="notif"]');if(!b||RM())return;
 if(b.getAttribute('aria-expanded')==='true'||b.matches(':hover')||b.matches(':focus-visible')){bellPaint();return}
 const ic=b.querySelector('.bell-ic');if(ic)ic.classList.add('out');
 setTimeout(()=>{BELL.i++;bellPaint(false);const n=b.querySelector('.bell-ic');if(n){n.classList.add('out');requestAnimationFrame(()=>requestAnimationFrame(()=>n.classList.remove('out')))}},170)}
setInterval(bellTick,3000);setTimeout(()=>bellPaint(false),0);
function bellTasksHtml(){const L=bellTasks();if(!L.length)return '<div class="bt-none">No open tasks</div>';
 return '<div class="ntf-g">Open tasks</div>'+L.map(t=>`<button type="button" class="ntf-c" data-ntf="task"><span class="ntf-i" style="background:#FFF2E5">${SHELL_ICONS.navTask.replace(/#584777/g,'#FD8100')}</span><span class="ntf-b"><span class="ntf-t">${esc(t.name)}</span><span class="ntf-s">${esc(t.code)} · Due ${esc(t.due)} · ${esc(t.pri)} priority</span><span class="ntf-d${t.status==='Overdue'?' !text-red-600':''}">${esc(t.status)}</span></span></button>`).join('')}
function bellWdHtml(){const L=bellWd();if(!L.length)return '<div class="bt-none">No withdrawal requests</div>';
 return '<div class="ntf-g">From the Student Portal</div>'+L.map(r=>`<div class="ntf-c bw-c"><span class="ntf-i" style="background:#FDF2F2">${vx('logout',22,'#E02424')}</span><span class="ntf-b"><button type="button" class="ntf-t text-left hover:underline" data-ntf="wdOpen" data-id="${r.id}">${esc(r.name)}</button><span class="ntf-s">${esc(r.program)} · “${esc(r.wreq.why)}”</span><span class="ntf-d">${esc(r.wreq.at)}</span><span class="flex gap-2 mt-2"><button type="button" class="btn btn-p h-8 px-3 !text-xs" data-ntf="wdAcc" data-id="${r.id}">Accept</button><button type="button" class="btn btn-w h-8 px-3 !text-xs" data-ntf="wdRej" data-id="${r.id}">Reject</button></span></span></div>`).join('')}

/* ---- Tracker: Completed / Exited tabs after the stage tabs */
function pstTabs(key){const P=S.T[key].filter(r=>r.program===S.ce.prog&&paxFilter(r)),cur=pstCur(),n=s=>P.filter(r=>pstOf(r)===s&&!r.arch).length;
 return `<span class="pst-div" aria-hidden="true"></span>${['Completed','Exited'].map(s=>`<button type="button" role="tab" aria-selected="${cur===s}" data-tico="0" class="pst-chip ${s==='Completed'?'is-g':'is-r'}${cur===s?' on':''}" data-act="pstView" data-v="${s}">${s}${tabN(n(s))}</button>`).join('')}`}
function pstArchLink(key){const cur=pstCur();if(cur==='Active')return '';const on=pstS().arch,na=S.T[key].filter(r=>r.program===S.ce.prog&&paxFilter(r)&&pstOf(r)===cur&&r.arch).length;if(!na&&!on)return '';
 return `<div class="mt-3 flex justify-end"><button type="button" class="pst-alink" data-act="pstArch" aria-pressed="${on}">${vx(on?'archive-out':'archive-box',16)}${on?'Hide archived':'Show archived'}<span class="tnum text-grey-500">${na}</span></button></div>`}
{const _pt=H.paxTab;H.paxTab=(t,e)=>{pstS().view='Active';return _pt(t,e)}}

document.head.insertAdjacentHTML('beforeend',`<style id="exit-css2">
.bell-cy{position:relative}.bell-ic{display:inline-flex;transition:opacity .16s ease,transform .16s ease}.bell-ic.out{opacity:0;transform:translateY(-3px) scale(.88)}
.bell-b{position:absolute;top:-7px;right:-7px;min-width:20px;height:20px;padding:0 5px;border-radius:9999px;border:2px solid #fff;color:#fff;font-size:11px;line-height:16px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;transition:background .16s}
.ntf-tabs{gap:4px!important;min-width:0}.ntf-tab{display:inline-flex;align-items:center;gap:5px;padding:0 9px!important;font-size:13px!important}
.bt-n{min-width:18px;height:18px;padding:0 5px;line-height:18px!important;border-radius:9999px;font-size:12px;line-height:20px;text-align:center}
.bt-ntf .bt-n{background:#EFEAF6;color:#5B31AA}.ntf-tab.bt-ntf.on{background:#EFEAF6;border-color:#DED6EE;color:#5B31AA}.bt-ntf.on .bt-n{background:#5B31AA;color:#fff}
.bt-tasks .bt-n{background:#FFF2E5;color:#AA5600}.ntf-tab.bt-tasks.on{background:#FFF2E5;border-color:#FED9B2;color:#AA5600}.bt-tasks.on .bt-n{background:#FD8100;color:#fff}
.bt-wd .bt-n{background:#FDF2F2;color:#C81E1E}.ntf-tab.bt-wd.on{background:#FDF2F2;border-color:#FBD5D5;color:#C81E1E}.bt-wd.on .bt-n{background:#E02424;color:#fff}
.ntf-m{width:40px;justify-content:center;padding:0!important}
.bt-none{padding:48px 16px;text-align:center;font-size:14px;color:#827599}
.bw-c .btn{width:auto}
.tabrow .pst-div{width:1px;height:24px;background:#DED6EE;align-self:center;flex:none}
.tabrow button.pst-chip{height:36px;align-self:center;padding:0 12px;border-radius:9999px;font-size:14px;border:1px solid transparent;transition:background .15s,border-color .15s}
.tabrow .pst-chip:after{display:none!important}.tabrow .pst-chip .tab-n{color:inherit;opacity:.8}
.tabrow button.pst-chip.is-g{background:#F3FAF7;color:#046C4E!important}.tabrow button.pst-chip.is-g:hover{background:#DEF7EC;color:#03543F!important}.tabrow button.pst-chip.is-g.on{background:#DEF7EC;border-color:#84E1BC;color:#03543F!important}
.tabrow button.pst-chip.is-r{background:#FDF2F2;color:#C81E1E!important}.tabrow button.pst-chip.is-r:hover{background:#FDE8E8;color:#9B1C1C!important}.tabrow button.pst-chip.is-r.on{background:#FDE8E8;border-color:#F8B4B4;color:#9B1C1C!important}
.pv-drawer .pv-tags .pv-fc .fc-aff{opacity:0;transition:opacity .12s}.pv-drawer .pv-tags .pv-fc:hover .fc-aff,.pv-drawer .pv-tags .pv-fc .fc:focus-visible .fc-aff,.pv-drawer .pv-tags .pv-fc .fc[aria-expanded=true] .fc-aff{opacity:1}
.pv-drawer .pst-tag>svg{opacity:0;transition:opacity .12s}.pv-drawer .pst-tag:hover>svg,.pv-drawer .pst-tag:focus-visible>svg,.pv-drawer .pst-tag[aria-expanded=true]>svg{opacity:.8}
.pst-alink{display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 10px;border-radius:8px;font-size:13px;color:#584777}.pst-alink:hover{background:#F7F5FB;color:#5B31AA}
</style>`);
