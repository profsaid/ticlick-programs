"""Offline build of the prototype for testing: inline Tailwind + Flowbite CSS + Poppins, drop Clarity.
Usage: python3 build.py <src index.html> <out html>   (run from this folder)"""
import re, subprocess, sys, base64, os
src, out = sys.argv[1], sys.argv[2]
h = open(src, encoding='utf-8').read()
m = re.search(r'<script>\s*tailwind\.config\s*=\s*(\{.*?\});\s*</script>', h, re.S)
cfg = m.group(1)
open('tailwind.config.js', 'w').write("module.exports = Object.assign(" + cfg + ",{content:['" + os.path.abspath(src) + "']});\n")
open('in.css', 'w').write('@tailwind base;\n@tailwind components;\n@tailwind utilities;\n')
subprocess.run(['node_modules/.bin/tailwindcss', '-c', 'tailwind.config.js', '-i', 'in.css', '-o', 'tw.css', '--minify'], check=True, capture_output=True)
fonts = ''
for w, st in [(400, 'normal'), (500, 'normal'), (600, 'normal'), (400, 'italic')]:
    b = base64.b64encode(open(f'node_modules/@fontsource/poppins/files/poppins-latin-{w}-{st}.woff2', 'rb').read()).decode()
    fonts += f"@font-face{{font-family:'Poppins';font-style:{st};font-weight:{w};src:url(data:font/woff2;base64,{b}) format('woff2')}}\n"
css = fonts + open('node_modules/flowbite/dist/flowbite.min.css').read() + '\n' + open('tw.css').read()
n0 = len(h)
h = h.replace('<script src="https://cdn.tailwindcss.com"></script>', '', 1)
h = h.replace('<link href="https://cdn.jsdelivr.net/npm/flowbite@2.5.2/dist/flowbite.min.css" rel="stylesheet">', '<style id="tw-inline">' + css.replace('</', '<\\/') + '</style>', 1)
h = h.replace(m.group(0), '', 1)
h = re.sub(r'<link[^>]*fonts\.googleapis\.com[^>]*>', '', h)
h = re.sub(r'<script type="text/javascript">\s*\(function\(c,l,a,r,i,t,y\).*?</script>', '', h, flags=re.S)
open(out, 'w', encoding='utf-8').write(h)
print('ok', n0, '->', len(h), 'clarity left:', 'clarity.ms' in h, 'cdn left:', 'cdn.tailwindcss' in h)
