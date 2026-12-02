module.exports=async T=>{const {ev,W,log}=T;
for(const [h,k] of [['#tracker','ceTrack'],['#placements','cePlace'],['#documents','ceDocs'],['#applications','ceApps'],['#sa/tracker','saTrack']]){
await ev(h=>{location.hash=h},h);await W(800);
log(k,await ev(k=>filterFields(k).map(f=>f.id+'='+f.label).join(' | '),k));}
};
