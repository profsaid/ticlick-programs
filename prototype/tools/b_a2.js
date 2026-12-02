module.exports=async T=>{const {ev,W,log,shot}=T;
await ev(()=>{location.hash='#core/creation'});await W(1000);await shot('a_core');
log(await ev(()=>{const b=document.querySelector('[data-act=subMenu]');let e=b,o=[];while(e&&e!==document.body){const cs=getComputedStyle(e);if(cs.display==='none'||cs.visibility==='hidden')o.push(e.tagName+'.'+e.className.slice(0,40)+':'+cs.display);e=e.parentElement}return o.join(' > ')||'visible chain'}));
};
