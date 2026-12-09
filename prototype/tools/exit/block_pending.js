/* ===================================================================================
   Exit — 9 Dec 19:44 (Saeed): bell Withdrawals = requests of students assigned to me;
   "Show all withdrawals" at the end of the list → Tracker › Exited › Pending (all requests,
   filter by Assignee), opened on the program of the first request.
   Pending = a segmented control in the table toolbar, shown on the Exited tab only.
   =================================================================================== */
function wdAllL(){return PAX.filter(r=>pstOf(r)==='Active'&&r.wreq)}
/* sample data: the requests with no assignee go to the signed-in staff member (ME), so the bell list is not empty */
wdAllL().forEach(r=>{if(!r.assigned)r.assigned=ME});
function bellWd(){return wdAllL().filter(r=>r.assigned===ME)}
function bellWdHtml(){const L=bellWd(),all=wdAllL().length;
 const foot=all?`<button type="button" class="ntf-all" data-ntf="wdAll">Show all withdrawals<span class="ntf-all-n">${all}</span>${vx('arrow-right',16,'currentColor')}</button>`:'';
 if(!L.length)return `<div class="bt-none">No withdrawal requests for students assigned to you</div>${foot}`;
 return '<div class="ntf-g">From the Student Portal · assigned to you</div>'+L.map(r=>`<div class="ntf-c bw-c"><span class="ntf-i" style="background:#FDF2F2">${vx('logout',22,'#E02424')}</span><span class="ntf-b"><button type="button" class="ntf-t text-left hover:underline" data-ntf="wdOpen" data-id="${r.id}">${esc(r.name)}</button><span class="ntf-s">${esc(r.program)} · “${esc(r.wreq.why)}”</span><span class="ntf-d">${esc(r.wreq.at)}</span><span class="flex gap-2 mt-2"><button type="button" class="btn btn-p h-8 px-3 !text-xs" data-ntf="wdAcc" data-id="${r.id}">Accept</button><button type="button" class="btn btn-w h-8 px-3 !text-xs" data-ntf="wdRej" data-id="${r.id}">Reject</button></span></span></div>`).join('')+foot}
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-ntf="wdAll"]');if(!b)return;e.stopPropagation();e.preventDefault();
 const r=bellWd()[0]||wdAllL()[0];closePop();if(r)S.ce.prog=r.program;
 Object.assign(pstS(),{view:'Exited',pend:true});S.kb=false;
 if(location.hash!=='#tracker')location.hash='#tracker';else render();
 setTimeout(()=>document.querySelector('.pst-seg button[aria-pressed="true"]')?.focus({preventScroll:true}),400)},true);

const pstPendOn=()=>pstCur()==='Exited'&&!!pstS().pend;
function pstIn(r){const s=pstOf(r),cur=pstCur();if(cur==='Archived')return !!r.arch&&s!=='Active';
 if(cur==='Exited'&&pstS().pend)return s==='Active'&&!!r.wreq;
 return s===cur&&(s==='Active'||!r.arch)}
const pstProgL=key=>S.T[key].filter(r=>r.program===S.ce.prog&&paxFilter(r));
function pstTabs(key){const P=pstProgL(key),cur=pstCur();
 const n=s=>s==='Archived'?P.filter(r=>r.arch&&pstOf(r)!=='Active').length:P.filter(r=>pstOf(r)===s&&!r.arch).length;
 const q=P.filter(r=>pstOf(r)==='Active'&&r.wreq).length;
 const T=[['Completed','is-g','tick-circle'],['Exited','is-r','logout'],['Archived','is-n','archive-box']];
 return `<span class="pst-div" aria-hidden="true"></span>${T.map(([s,c,i])=>`<button type="button" role="tab" aria-selected="${cur===s}" data-tico="0" class="pst-chip ${c}${cur===s?' on':''}" data-act="pstView" data-v="${s}">${vx(i,16,'currentColor')}<span>${s}</span>${tabN(n(s))}${s==='Exited'&&q?`<span class="pst-q" data-tip="${q} pending withdrawal request${q>1?'s':''}" aria-label="${q} pending">${q}</span>`:''}</button>`).join('')}`}
/* segmented control at the start of the toolbar — Exited tab only */
function pstSeg(key){if(key!=='ceTrack'||pstCur()!=='Exited')return '';const P=pstProgL(key),on=!!pstS().pend;
 const ex=P.filter(r=>pstOf(r)==='Exited'&&!r.arch).length,q=P.filter(r=>pstOf(r)==='Active'&&r.wreq).length;
 const b=(v,l,n,a)=>`<button type="button" class="h-8 px-3 rounded-lg text-sm font-medium inline-flex items-center gap-1.5 ${a?'bg-white text-primary-1000 shadow-sm':'text-grey-700 hover:text-primary-1000'}" data-act="pstPend" data-v="${v}" aria-pressed="${a}">${l}<span class="pst-seg-n${v&&n?' is-q':''}">${n}</span></button>`;
 return `<span class="pst-seg inline-flex p-1 rounded-xl bg-primary-50 border border-primary-100 shrink-0" role="group" aria-label="Exited view">${b(0,'Exited',ex,!on)}${b(1,'Pending',q,on)}</span>`}
{const _v=H.pstView;Object.assign(H,{pstView:t=>{pstS().pend=false;_v(t)},
 pstPend:t=>{pstS().pend=t.dataset.v==='1';if(S.sel?.ceTrack)S.sel.ceTrack.clear?.();render()}})}
/* row 3-dots of a pending request: Accept / Reject first */
{const _o=pstOpts;pstOpts=function(r,o={}){const L=_o(r,o);if(pstOf(r)==='Active'&&r.wreq)L.unshift({id:'wAccept',icon:'tick-circle',c:'#0E9F6E',label:'Accept withdrawal',help:'Opens Mark as exit · Withdrawn.'},{id:'wReject',icon:'close-circle',c:'#E02424',tone:'r',label:'Reject request',help:'The participant stays active.'});return L}}
document.head.insertAdjacentHTML('beforeend',`<style>
.ntf-all{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin-top:8px;padding:10px 12px;border-top:1px solid #EFEAF7;font-size:14px;font-weight:500;color:#5B31AA}
.ntf-all:hover{background:#F7F4FC;text-decoration:underline}.ntf-all:focus-visible{outline:2px solid #5B31AA;outline-offset:-2px}
.ntf-all-n{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#FDE8E8;color:#C81E1E;font-size:11px;display:inline-flex;align-items:center;justify-content:center}
.pst-q{min-width:18px;height:18px;padding:0 5px;border-radius:999px;background:#E02424;color:#fff;font-size:11px;font-weight:600;display:inline-flex;align-items:center;justify-content:center;margin-left:2px}
.pst-seg-n{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:#EDE7F6;color:#584777;font-size:11px;display:inline-flex;align-items:center;justify-content:center}
.pst-seg-n.is-q{background:#FDE8E8;color:#C81E1E}
</style>`);
