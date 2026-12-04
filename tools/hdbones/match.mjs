import fs from 'fs'; const D='/home/user/kevin-mattheus-moerman/bodyparts3d/assets/BodyParts3D_data/';
const meta=JSON.parse(fs.readFileSync('/home/user/anatomy3d/anatomy.json'));
const L=fs.readFileSync(D+'parts_list_e.txt','utf8').split('\n').slice(1).map(l=>l.split('\t')).filter(x=>x[1]);
const byName=new Map(); L.forEach(([id,n])=>{ const k=n.trim().toLowerCase(); if(!byName.has(k)) byName.set(k,[]); byName.get(k).push(id); });
let tot=0,cur=0,miss=[],out=[];
for(const p of meta.parts){ if(p[2]!=='bone') continue; const k=p[1].toLowerCase(); const ids=(byName.get(k)||[]).filter(id=>fs.existsSync(D+'stl/'+id+'.stl'));
 if(!ids.length){ miss.push(p[1]); continue; } const sz=fs.statSync(D+'stl/'+ids[0]+'.stl').size; const t=(sz-84)/50; tot+=t; cur+=p[6]/3; out.push([p[1],ids,t,p[6]/3]); }
console.log('matched',out.length,'stl tris',tot,'cur',cur); console.log('MISSING',miss);
fs.writeFileSync('match.json',JSON.stringify(out));
