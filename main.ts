import{readFileSync as R,readdirSync as D,writeFileSync as W}from'fs'
let I=process.env.MAKEFUN_INPUT_DIR||'/input',O=process.env.MAKEFUN_OUTPUT_DIR||'/output'
let f=D(I)[0],r=R(I+'/'+f,'utf8').split('\n')
r.pop()
let k=s=>s.split('\t')[1].replace(/\d+/g,m=>m.replace(/^0+/,'').padStart(99,'0'))
r.sort((a,b)=>(k(a)>k(b))-(k(a)<k(b)))
W(O+'/'+f.replace('.in','.out'),r.join('\n')+'\n')
