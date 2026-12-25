import fs from 'fs'; import {readStl,bbox} from './base/tools/hdbones/stl.mjs'; import {load} from './dec.mjs';
const D=(process.env.BP3D||'.')+'/assets/BodyParts3D_data/'; const {meta,deq}=await load((process.env.BASE||'base'));
const L=fs.readFileSync(D+'parts_list_e.txt','utf8').split('\n').slice(1).map(l=>l.split('\t')).filter(x=>x[1]);
const byName=new Map(); L.forEach(([id,n])=>{ const k=n.trim().toLowerCase(); if(!byName.has(k)) byName.set(k,[]); byName.get(k).push(id); });
let out=[],miss=[],tot=0,cur=0; const E=[];
for(const p of meta.parts){ if(p[2]!=='mus') continue; const ids=(byName.get(p[1].toLowerCase())||[]).filter(id=>fs.existsSync(D+'stl/'+id+'.stl')); if(!ids.length){miss.push(p[1]+':'+p[6]/3);continue;}
 const P=readStl(D+'stl/'+ids[0]+'.stl'), [m,x]=bbox(P); tot+=P.length/9; cur+=p[6]/3; out.push([p[1],ids[0],P.length/9,p[6]/3]);
 const a=[9,9,9],b=[-9,-9,-9]; for(let k=0;k<p[4]*3;k++){const v=deq(p[3]*3+k,k%3),c=k%3; if(v<a[c])a[c]=v; if(v>b[c])b[c]=v;}
 // app x = X/1000, y=Z/1000, z=-Y/1000
 E.push([p[1],...[(m[0]/1000-a[0]),(x[0]/1000-b[0]),(m[2]/1000-a[1]),(x[2]/1000-b[1]),(-x[1]/1000-a[2]),(-m[1]/1000-b[2])].map(v=>(v*1000).toFixed(1))]); }
console.log(out.length,'tot',tot,'cur',cur,'miss',miss.length,miss.join(', ')); E.forEach((e,i)=>i%9==0&&console.log(e.join(' '))); fs.writeFileSync('mm.json',JSON.stringify(out));
