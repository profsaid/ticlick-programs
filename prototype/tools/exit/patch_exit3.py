import sys
P='/home/claude/ticlick-programs/prototype/index.html'
h=open(P,encoding='utf-8').read()
def rep(old,new,cnt=1):
    global h
    c=h.count(old)
    if c!=cnt: sys.exit(f'COUNT {c}!={cnt}: {old[:90]!r}')
    h=h.replace(old,new)
# bigToast: own icon (svg), tone and bar colour (8 Dec, notes 7 + 10)
rep("""t.innerHTML=`<span class="tst-i ${o.danger?'dng':''}">${o.icon==='archive'?ARCH_ICO:ic(o.icon||'tickCircle',20,o.danger?'#E02424':'#0E9F6E')}</span>""",
    """t.innerHTML=`<span class="tst-i ${o.danger?'dng':''} ${o.tone?'tn-'+o.tone:''}">${o.svg||(o.icon==='archive'?ARCH_ICO:ic(o.icon||'tickCircle',20,o.danger?'#E02424':'#0E9F6E'))}</span>""")
rep("""<span class="tst-bar" style="animation-duration:${ms}ms"></span>`;""","""<span class="tst-bar" style="animation-duration:${ms}ms${o.bar?';background:'+o.bar:''}"></span>`;""")
rep("""if(s!=='Active'&&s===pstCur()&&!x&&rb()==='tracker')return '';""","""if(s!=='Active'&&(s===pstCur()||pstCur()==='Archived')&&!x&&rb()==='tracker')return '';""")
# bell cycles every 1 s (Saeed 14:23)
rep("setInterval(bellTick,3000);","setInterval(bellTick,1000); /* 8 Dec 14:23: every 1 s */")
blk=open('/home/claude/exs/exit_block3.js',encoding='utf-8').read()
rep("\nshowLoader(1200);\n</script>\n</body>","\n"+blk+"\nshowLoader(1200);\n</script>\n</body>")
open(P,'w',encoding='utf-8').write(h)
print('ok')
