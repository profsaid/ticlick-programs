import sys
p='/home/claude/ex/v2/index.html'
s=open(p,encoding='utf-8').read()
def rep(a,b,cnt=1):
    global s
    n=s.count(a)
    if n!=cnt: print('COUNT',n,'for',a[:90]); sys.exit(1)
    s=s.replace(a,b)
exec(open(sys.argv[1]).read())
open(p,'w',encoding='utf-8').write(s); print('saved')
