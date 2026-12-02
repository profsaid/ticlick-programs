p='/home/claude/ex/v2/index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,('count',s.count(a),a[:70])
    s=s.replace(a,b)
# reject reasons -> textbox, Needs translation, DS checkbox
rep("const QUICK=['Blurry or unreadable','Expired','Wrong document','Incomplete','Name does not match'];","const QUICK=['Blurry or unreadable','Expired','Wrong document','Incomplete','Name does not match','Needs translation'];const qParts=t=>String(t||'').split(/;\\s*/).map(x=>x.trim()).filter(Boolean);")
rep("${QUICK.map(q=>`<button class=\"dv-chip ${st.quick===q?'on':''}\" data-dvq=\"${esc(q)}\">${esc(q)}</button>`).join('')}","${QUICK.map(q=>{const on=qParts(st.why).includes(q);return `<button type=\"button\" class=\"dv-chip ${on?'on':''}\" aria-pressed=\"${on}\" data-dvq=\"${esc(q)}\">${esc(q)}</button>`}).join('')}")
rep("placeholder=\"Add details for ${esc(first)} (optional)\" aria-label=\"Reason\">","placeholder=\"Pick a reason above or write one for ${esc(first)}\" aria-label=\"Reason\">")
rep("<input type=\"checkbox\" data-dvn ${st.notify?'checked':''}>Notify ${esc(first)} to upload a new file","<input type=\"checkbox\" class=\"ck\" data-dvn ${st.notify?'checked':''}>Notify ${esc(first)} to upload a new file")
rep("const why=[st.quick,st.why.trim()].filter(Boolean).join(' — ');if(!why)","const why=st.why.trim();if(!why)")
rep("if(q){st.quick=st.quick===q.dataset.dvq?null:q.dataset.dvq;st.why=host.querySelector('[data-dvwhy]').value;draw();return}","if(q){st.why=host.querySelector('[data-dvwhy]').value;const L=qParts(st.why),x=q.dataset.dvq,i=L.indexOf(x);i>=0?L.splice(i,1):L.push(x);st.why=L.join('; ');draw();host.querySelector('[data-dvwhy]')?.focus();return}")
# notes panel: remove search + author filter
a=s.index("  ${big&&L.length?`<div class=\"px-4 pt-4 flex gap-2\"><div class=\"flex-1 h-9")
b=s.index("\n",a)
s=s[:a]+s[b+1:]
rep("const draw=()=>{const L=r.notes,F=L.map((n,i)=>[n,i]).filter(([n])=>(!q||n.t.toLowerCase().includes(q))&&(!by||n.by===by)),shown","const draw=()=>{const L=r.notes,F=L.map((n,i)=>[n,i]),shown")
# admin/partner badge
rep("<b class=\"font-medium text-grey-900\">${esc(n.by)}</b><span class=\"text-grey-500\">· ${esc(n.at||fcFmtDate(n.on))}${n.edited?' · Edited':''}</span>","<b class=\"font-medium text-grey-900\">${esc(n.by)}</b>${n.sys?'':noteRole(n)}<span class=\"text-grey-500\">· ${esc(n.at||fcFmtDate(n.on))}${n.edited?' · Edited':''}</span>")
rep("const ME='Mohamed Saeed';","const ME='Mohamed Saeed';const PARTNER_BY=['Ehab Mutaweaa'];const isPartnerNote=n=>n.role?n.role==='partner':PARTNER_BY.includes(n.by);\nconst noteRole=n=>isPartnerNote(n)?`<span class=\"inline-flex items-center gap-1 h-5 px-1.5 rounded-md bg-secondary-100 text-secondary-1100 text-[11px] font-medium\" data-tip=\"Written by the partner — read only\">${ic('building',11)}Partner</span>`:`<span class=\"inline-flex items-center gap-1 h-5 px-1.5 rounded-md bg-primary-100 text-primary-1000 text-[11px] font-medium\" data-tip=\"Written by an admin\">${ic('profile',11)}Admin</span>`;")
# partner notes read-only: hide kebab
rep("${n.sys?'':`<button class=\"nmore ml-auto","${n.sys||isPartnerNote(n)?'':`<button class=\"nmore ml-auto")
open(p,'w',encoding='utf-8').write(s);print('ok')
