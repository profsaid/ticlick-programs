function lpInfo(R){const fu=pxNotes(R).filter(n=>n.fu&&!n.fu.done).map(n=>n.fu.date).sort()[0],lg=lpLogs(R)[0];
 const it=(i,l,v)=>`<div class="flex items-center gap-2 text-sm text-grey-600">${ic(i,16,'#6D5E88')}<span>${l}</span><span class="font-medium text-grey-900">${v}</span></div>`;
 return `<div class="flex items-center gap-x-8 gap-y-2 flex-wrap mt-4 px-1">${it('building','Partner','<span class="lp-edit">'+fc(R,'partner')+'</span>')}${it('calendar','Next Follow Up',fu?esc(fcFmtDate(fu)):'—')}${it('activity','Last Update',lg?esc(fcFmtDate(lg.on)+', '+lg.tm):'—')}</div>`}
