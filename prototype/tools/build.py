import re,subprocess,sys,os
src='/home/claude/ex/v2/index.html'; out=sys.argv[1] if len(sys.argv)>1 else '/home/claude/ex/v2/build.html'
h=open(src,encoding='utf-8').read()
m=re.search(r'<script>\s*tailwind\.config\s*=\s*(\{.*?\});\s*</script>',h,re.S)
cfg=m.group(1)
open('tailwind.config.js','w').write("module.exports = Object.assign("+cfg+",{content:['/home/claude/ex/v2/index.html']});\n")
open('in.css','w').write('@tailwind base;\n@tailwind components;\n@tailwind utilities;\n')
subprocess.run(['node_modules/.bin/tailwindcss','-c','tailwind.config.js','-i','in.css','-o','tw.css','--minify'],check=True,capture_output=True)
css=open('node_modules/flowbite/dist/flowbite.min.css').read()+'\n'+open('tw.css').read()
h=h.replace('<script src="https://cdn.tailwindcss.com"></script>','',1)
h=h.replace('<link href="https://cdn.jsdelivr.net/npm/flowbite@2.5.2/dist/flowbite.min.css" rel="stylesheet">','<style id="tw-inline">'+css.replace('</','<\\/')+'</style>',1)
h=h.replace(m.group(0),'',1)
open(out,'w',encoding='utf-8').write(h)
print('ok',len(h))
