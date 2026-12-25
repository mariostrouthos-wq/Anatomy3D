// node ao.mjs <dir> <worker> <n> : baked occlusion for muscles+bones → ao_<w>.raw ; node ao.mjs <dir> merge <n>
import fs from 'fs'; import zlib from 'zlib'; import * as THREE from 'three'; import {MeshBVH} from 'three-mesh-bvh'; import {load} from './dec.mjs';
const [,,OUT,W,Ns]=process.argv, N=+Ns; const {meta,qi,deq}=await load(OUT); const nv=meta.nv;
if(W==='merge'){ const ao=fs.readFileSync('ao_pre.raw'); const val=new Float32Array(nv*2); for(let w=0;w<N;w++){ const r=fs.readFileSync(`ao_${w}.raw`); for(let i=0;i<r.length;i++) if(r[i]!==0) val[i]=r[i]-1; }
  for(const p of meta.parts){ if(p[2]==='skin') continue; const [, , ,v0,n,i0,c]=p; const S=new Float32Array(n*2), D=new Float32Array(n); for(let k=0;k<c;k+=3) for(let e=0;e<3;e++){ const a=qi[i0+k+e], b=qi[i0+k+(e+1)%3]; for(const h of [0,1]){ S[2*a+h]+=val[2*(v0+b)+h]; S[2*b+h]+=val[2*(v0+a)+h]; } D[a]++; D[b]++; }
    for(let k=0;k<n;k++) for(const h of [0,1]){ const x=D[k]?0.5*val[2*(v0+k)+h]+0.5*S[2*k+h]/D[k]:val[2*(v0+k)+h]; ao[2*(v0+k)+h]=Math.round(x/100*63)*4+3; } }
  fs.writeFileSync(OUT+'/ao.bin',zlib.gzipSync(ao,{level:9})); console.log('ao',fs.statSync(OUT+'/ao.bin').size); process.exit(); }
const pos=new Float32Array(nv*3); for(let k=0;k<nv*3;k++) pos[k]=deq(k,k%3);
const geo=ps=>{ const idx=[]; for(const p of ps) for(let k=0;k<p[6];k++) idx.push(qi[p[5]+k]+p[3]); const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setIndex(idx); return g; };
const B=meta.parts.filter(p=>p[2]==='bone'), M=meta.parts.filter(p=>p[2]==='mus'||p[2]==='sm'); const bA=new MeshBVH(geo([...B,...M])), bB=new MeshBVH(geo(B)); const R=0.045, NR=24;
const nrm=new Float32Array(nv*3); for(const p of [...B,...M]) for(let k=0;k<p[6];k+=3){ const [a,b,c]=[0,1,2].map(e=>3*(qi[p[5]+k+e]+p[3])); const u=[0,1,2].map(i=>pos[b+i]-pos[a+i]), v=[0,1,2].map(i=>pos[c+i]-pos[a+i]), n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]; for(const q of [a,b,c]) for(let i=0;i<3;i++) nrm[q+i]+=n[i]; }
const dirs=[]; for(let i=0;i<NR;i++){ const u=(i+0.5)/NR, f=i*2.39996323, r=Math.sqrt(u); dirs.push([r*Math.cos(f),r*Math.sin(f),Math.sqrt(1-u)]); }
const out=new Uint8Array(nv*2), ray=new THREE.Ray(), o=ray.origin, d=ray.direction, n=new THREE.Vector3(), a=new THREE.Vector3(), b=new THREE.Vector3(); let cnt=0;
for(const p of [...B,...M]){ const mus=p[2]!=='bone', own=mus?new MeshBVH(geo([p])):null; for(let k=0;k<p[4];k++){ if((cnt++)%N!==+W) continue; const v=p[3]+k; n.set(nrm[3*v],nrm[3*v+1],nrm[3*v+2]); if(n.lengthSq()<1e-20){ out[2*v]=out[2*v+1]=101; continue; } n.normalize(); a.set(Math.abs(n.x)<0.9?1:0,Math.abs(n.x)<0.9?0:1,0).cross(n).normalize(); b.crossVectors(n,a); const off=mus?0.0008:0.0004; o.set(pos[3*v]+n.x*off,pos[3*v+1]+n.y*off,pos[3*v+2]+n.z*off);
  let ha=0,hb=0; for(const [x,y,z] of dirs){ d.set(a.x*x+b.x*y+n.x*z,a.y*x+b.y*y+n.y*z,a.z*x+b.z*y+n.z*z); const h=bB.raycastFirst(ray,THREE.DoubleSide,0,R)||(own&&own.raycastFirst(ray,THREE.DoubleSide,0,R)); if(h){ hb++; if(mus) ha++; } else if(mus&&bA.raycastFirst(ray,THREE.DoubleSide,0,R)) ha++; }
  out[2*v]=1+Math.round(100*(1-(mus?ha:hb)/NR)); out[2*v+1]=1+Math.round(100*(1-hb/NR)); } }
fs.writeFileSync(`ao_${W}.raw`,out);
