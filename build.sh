#!/bin/bash
# Assemble le prototype : src.html (structure + design) + app.js (logique) -> index.html
cd "$(dirname "$0")"
python3 -c "
src = open('src.html').read()
js  = open('app.js').read()
out = src.replace('/*__APP_JS__*/', js)
open('index.html','w').write(out)
print('index.html reconstruit :', len(out), 'caracteres')
"
