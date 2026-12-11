f=require('fs')
i=f.readdirSync(d='/input/')[0]
f.writeFileSync(`/output/${i.slice(0,-2)}out`,f.readFileSync(d+i,'utf8').replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))