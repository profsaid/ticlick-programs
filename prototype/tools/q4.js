module.exports=async T=>{const {ev,W,log,shot}=T;await ev(()=>{location.hash='#documents'});await W(1000);
const f=await ev(()=>{const f=filterFields('ceDocs')[0];return f.id+':'+f.label+':'+(f.vals||[]).join(',')});log(f);
await ev(()=>{const f=filterFields('ceDocs')[0];f.set.add(f.vals[1]);render()});await W(300);
log(await ev(()=>{const a=filterFields('ceDocs')[0];const v=[...a.set][0];const cells=[...document.querySelectorAll('#page tbody tr')].map(tr=>tr.children[4]?.innerText.trim());return v+' rows '+cells.length+' all match '+cells.every(c=>c.includes(v.split(' ')[0]))}),await ev(()=>document.querySelector('#page .fchips')?.innerText.replace(/\s+/g,' ')));await shot('q4');};
