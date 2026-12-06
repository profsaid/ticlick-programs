module.exports=async T=>{const {ev,W,log,shot,p}=T;
await ev(()=>{location.hash='#leads'});await W(1000);
log('cols:',await ev(()=>[...document.querySelectorAll('#page thead th')].map(t=>t.innerText.trim()).filter(Boolean).join(' | ')));
await ev(()=>[...document.querySelectorAll('#page button')].find(b=>b.innerText.trim()==='Filter').click());await W(500);
log('filter:',await ev(()=>[...document.querySelectorAll('.fp-lbl,.filter-panel label,[data-fp] label')].map(x=>x.innerText.trim()).join(' | ')));
log('filter text has Gender/Nationality/Enrollment:',await ev(()=>{const t=(document.querySelector('[role=dialog],.fpanel,.flt-pop')||document.body).innerText;return /Gender|Nationality|Enrollment status/.test(t)}));
await shot('p7_filter');
};
