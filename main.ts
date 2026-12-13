f=require('node:fs')
i=f.globSync('/input/*')[0]
f.writeFileSync(i.replace(/in/g,'out'),f.readFileSync(i,'utf8').replace(/^\d+\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))
