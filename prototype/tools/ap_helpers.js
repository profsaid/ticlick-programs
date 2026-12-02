/* ---- Appointments helpers: per-lead list, shared dialog (Add / Reschedule) */
const apList=()=>rb()==='lead'?lpApList(leadRec()):S.profile.appts;
const apSetList=l=>{if(rb()==='lead')LP(leadRec()).appts=l;else S.profile.appts=l};
const apLog=h=>{if(rb()==='lead')lpLog(leadRec(),h)};
const lpApList=R=>{const o=LP(R);return o.appts||(o.appts=S.profile.appts.slice(0,3).map(a=>({...a})))};
const AP_MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sept','Oct','Nov','Dec'];
function apptDlg(a){const add=!a,iso=a?(a.iso||lpApIso(a)):uaAdd(3),t24=a?.t24||'11:30',loc=a?.loc||'meet';
 modal({title:add?'Add Appointment':'Reschedule appointment',body:`<div class="flex gap-3"><div class="fl flex-1"><label for="apd">Date</label><input id="apd" type="date" value="${iso}"></div><div class="fl flex-1"><label for="apt">Time</label><input id="apt" type="time" value="${t24}"></div></div>
  <div class="fl mt-4"><label for="apl">Type</label><select id="apl"><option value="meet" ${loc==='meet'?'selected':''}>Online · Google Meeting</option><option value="pin" ${loc==='pin'?'selected':''}>In person</option></select></div>
  <div class="fl mt-4" id="apaw" ${loc==='pin'?'':'hidden'}><label for="apa">Address</label><input id="apa" value="${a&&a.loc==='pin'?esc(a.locText):''}" placeholder="Egypt, Cairo"></div>
  <div role="alert" class="text-xs text-red-600 mt-2 min-h-[16px]" data-aperr></div>`,
  actions:[{label:'Cancel'},{label:add?'Add':'Save',cls:'btn-p',fn:()=>{const err=m=>{const e=$('#layer .modal [data-aperr]');if(e)e.textContent=m;throw 'keep'};
   const d=$('#apd').value,t=$('#apt').value,lc=$('#apl').value,ad=($('#apa').value||'').trim();
   if(!d||!t)err('Pick a date and a time.');if(lc==='pin'&&!ad)err('Enter the address for an in-person appointment.');
   const [y,m,dd]=d.split('-').map(Number),[h,mi]=t.split(':').map(Number),time=`${h%12||12}:${String(mi).padStart(2,'0')} ${h<12?'AM':'PM'}, Time Zone (Cairo)`;
   const f={day:dd,mon:AP_MON[m-1],iso:d,t24:t,time,loc:lc,locText:lc==='meet'?'Google Meeting':ad,status:'Pending Schedule',action:lc==='meet'?'Join Meeting':'Go Location'};
   if(add)apSetList([...apList(),{id:uid(),role:'',company:'',...f}]);else Object.assign(a,f);
   apLog((add?'scheduled an appointment on ':'rescheduled an appointment to ')+'<b class="font-medium">'+esc(fcFmtDate(d))+'</b>');render();toast(add?'Appointment added':'Rescheduled')}}]});
 const sel=$('#apl');if(sel)sel.addEventListener('change',()=>{const w=$('#apaw');if(w)w.hidden=sel.value!=='pin'})}
