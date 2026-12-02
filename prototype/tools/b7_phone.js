 }else if(d.t==='phone'){
  /* 2 Dec (j): the country code is a field you can delete and type (+966 …); the flag button still opens the searchable list. Unknown codes save as typed, without a flag. */
  const cur=phParse(v)||[null,''];const GLOBE=`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#827599" stroke-width="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9.25"/><path d="M3 12h18M12 2.75c2.4 2.5 3.6 5.6 3.6 9.25S14.4 18.75 12 21.25M12 2.75C9.6 5.25 8.4 8.35 8.4 12s1.2 6.75 3.6 9.25"/></svg>`;
  const flagOf=c=>(FC_CODES.find(x=>x[0]===c)||[])[1];
  el.innerHTML=`<div class="fc-ph"><button type="button" class="fc-code fc-code-flag" aria-haspopup="listbox" aria-label="Choose a country">${flagOf(cur[0])||GLOBE}${ic('chevD',14)}</button><input class="fc-cc tnum" inputmode="tel" value="${esc(cur[0]||'')}" placeholder="+20" aria-label="Country code" maxlength="5"><input class="fc-in tnum" inputmode="tel" value="${esc(cur[1])}" aria-label="${esc(d.label)}" placeholder="1001234567"></div><div class="fc-codes hidden"><div class="fc-srch !p-1 !pb-1"><input placeholder="Search country or code…" aria-label="Search country or code"></div><div class="fc-cl" role="listbox">${FC_CODES.map(c=>`<button type="button" role="option" data-c="${c[0]}" data-q="${esc((c[2]+' '+c[0]).toLowerCase())}" aria-selected="${c[0]===cur[0]}" class="${c[0]===cur[0]?'on':''}"><span>${c[1]}</span><span class="flex-1 text-left truncate">${c[2]}</span><span class="tnum text-grey-500 text-xs">${c[0]}</span>${c[0]===cur[0]?ic('tickCircle',16,'#5B31AA'):''}</button>`).join('')}<div class="fc-none hidden">No matches</div></div></div>`;
  place(300,true);const inp=el.querySelector('.fc-in'),cc=el.querySelector('.fc-cc'),list=el.querySelector('.fc-codes'),pick=el.querySelector('.fc-code');inp.focus();FCE.textual=true;
  const cq=list.querySelector('.fc-srch input');
  const clrErr=()=>{el.classList.remove('bad');el.querySelector('.fc-err')?.remove();cc.classList.remove('need')};
  const mark=()=>{const c=cc.value.trim();pick.innerHTML=(flagOf(c)||GLOBE)+ic('chevD',14);pick.setAttribute('aria-label',flagOf(c)?'Country code '+c+' — choose another':'Choose a country');list.querySelectorAll('[data-c]').forEach(b=>{const on=b.dataset.c===c;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);b.querySelector('svg')?.remove();if(on)b.insertAdjacentHTML('beforeend',ic('tickCircle',16,'#5B31AA'))})};
  const setCode=c=>{cc.value=c;clrErr();mark()};
  pick.addEventListener('click',()=>{list.classList.toggle('hidden');if(!list.classList.contains('hidden')){cq.value='';cq.dispatchEvent(new Event('input'));cq.focus();list.querySelector('.on')?.scrollIntoView({block:'nearest'})}});
  cq.addEventListener('input',()=>{const t=cq.value.trim().toLowerCase().replace(/^\+/,'');let n=0;list.querySelectorAll('[data-c]').forEach(o=>{const m=!t||o.dataset.q.includes(t);o.hidden=!m;if(m)n++});list.querySelector('.fc-none').classList.toggle('hidden',!!n)});
  cq.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();list.querySelector('[data-c]:not([hidden])')?.click()}else if(e.key==='Escape'){e.stopPropagation();list.classList.add('hidden');inp.focus()}});
  list.querySelectorAll('[data-c]').forEach(o=>o.addEventListener('click',()=>{setCode(o.dataset.c);list.classList.add('hidden');inp.focus()}));
  /* typing the code: digits only after "+", the flag follows a known code */
  cc.addEventListener('input',()=>{clrErr();let x=cc.value.replace(/[^\d+]/g,'');if(x&&!x.startsWith('+'))x='+'+x.replace(/\+/g,'');else x='+'.slice(0,x?1:0)+x.slice(1).replace(/\+/g,'');cc.value=x.slice(0,5);mark()});
  cc.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();inp.focus()}});
  /* a number typed or pasted with + or 00 still moves its code into the code field */
  inp.addEventListener('input',()=>{clrErr();let x=inp.value.replace(/[\s().\-]/g,'');if(x.startsWith('00'))x='+'+x.slice(2);if(!x.startsWith('+'))return;
   const c=[...FC_CODES].sort((a,b)=>b[0].length-a[0].length).find(c=>x.startsWith(c[0]));
   if(c){const rest=x.slice(c[0].length);if(!rest&&x.length<5)return;setCode(c[0]);inp.value=rest}else if(x.length>=5)err('Check the country code')});
  FCE.commit=()=>{let x=inp.value.replace(/[\s().\-]/g,''),code=cc.value.trim();if(!x&&!code){fcSet(r,k,null);return}if(x.startsWith('+')||x.startsWith('00')){err('Check the country code');return false}x=x.replace(/^0+/,'');
   if(!/^\+\d{1,4}$/.test(code)){err(code?'Check the country code':'Enter the country code');cc.classList.add('need');cc.focus();return false}
   if(!/^\d{7,12}$/.test(x)){err('Enter 7–12 digits');return false}fcSet(r,k,[code,x])};keys(inp);keys(cc);
