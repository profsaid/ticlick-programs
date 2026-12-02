 apptAct:(t)=>{const a=apList().find(x=>x.id===t.dataset.id);if(!a)return;
   if(a.action==='Join Meeting')toast('Opening Google Meet…');else if(a.action==='Go Location')toast('Opening map: '+a.locText);
   else if(a.action==='Meeting Notes')modal({title:'Meeting Notes',body:`<div class="fl"><label>Notes</label><input id="mn" value="${esc(a.notes||'')}" placeholder="Write notes…"></div>`,actions:[{label:'Cancel'},{label:'Save',cls:'btn-p',fn:()=>{a.notes=$('#mn')?.value;apLog('saved meeting notes');toast('Notes saved')}}]}) /* GAP: notes UI not designed */
   else H.reschedule(a)},
 apptQuick:(t)=>{const a=apList().find(x=>x.id===t.dataset.id);if(!a)return;const em=rb()==='lead'?leadData(leadRec()).email:'Saeed@Microsoft.com';apLog('sent an appointment reminder to '+esc(em));toast('Reminder sent to '+em)}, /* [OUT OF SCOPE – suggestion] the Figma square has no icon/action; mapped to "Send reminder" */
 apptKebab:(t)=>{const a=apList().find(x=>x.id===t.dataset.id);if(!a)return;openMenu(t,[{label:'Reschedule',icon:'calendar'},{label:'Mark as Done',icon:'check'},{label:'Delete',icon:'trash',danger:1}],v=>{
   if(v==='Reschedule')H.reschedule(a);if(v==='Mark as Done'){a.status='Done';a.action='Meeting Notes';apLog('marked an appointment as done');render();toast('Marked as done')}if(v==='Delete')confirmDel('this appointment',()=>{apSetList(apList().filter(x=>x.id!==a.id));apLog('deleted an appointment');render()})},{right:1})}, /* GAP: menu items derived */
 reschedule:(a)=>apptDlg(a),
 addAppt:()=>apptDlg(null),
