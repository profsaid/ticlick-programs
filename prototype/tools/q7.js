module.exports=async T=>{const {ev,W,log}=T;await ev(()=>{location.hash='#tracker'});await W(1000);
log(await ev(()=>filterFields('ceTrack').map(f=>f.id+'='+f.label+'('+(f.vals?f.vals.length:f.type||'')+')').join(' | ')));
log(await ev(()=>S.ceStg.ceTrack+' steps:'+JSON.stringify(STEPS[S.ceStg.ceTrack])+' all:'+JSON.stringify(STEPS)));
log(await ev(()=>COLS.ceTrack.map(c=>c.k+':'+c.label).join(', ')));
};
