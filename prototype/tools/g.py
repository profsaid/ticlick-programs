import sys,re
f=open('/home/claude/ex/v2/index.html',encoding='utf-8').read().split('\n')
pat=sys.argv[1]; w=int(sys.argv[2]) if len(sys.argv)>2 else 90; mx=int(sys.argv[3]) if len(sys.argv)>3 else 12
n=0
for i,l in enumerate(f,1):
  if i==752: continue
  for m in re.finditer(pat,l):
    print(f"{i}:{m.start()}: {l[max(0,m.start()-w):m.end()+w]}"); n+=1
    if n>=mx: sys.exit()
