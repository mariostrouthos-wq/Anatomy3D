import fs from 'fs'; import zlib from 'zlib'; import * as THREE from 'three'; import {MeshBVH} from 'three-mesh-bvh';
import {MeshoptDecoder} from './node_modules/three/examples/jsm/libs/meshopt_decoder.module.js';
const SRC=process.argv[2]; const meta=JSON.parse(fs.readFileSync(SRC+'/anatomy.json')); const raw=zlib.gunzipSync(fs.readFileSync(SRC+'/anatomy.bin'));
const nv=meta.nv,n3=nv*3,sh=meta.sh,qp=new Uint16Array(n3); for(let a=0;a<3;a++){ let q=0; for(let i=0;i<nv;i++){ const z=raw[a*nv+i]|raw[n3+a*nv+i]<<8; q+=(z>>>1)^-(z&1); qp[i*3+a]=q<<sh; } }
await MeshoptDecoder.ready; const qi=new Uint16Array(meta.ni); MeshoptDecoder.decodeIndexBuffer(new Uint8Array(qi.buffer),meta.ni,2,raw.subarray(2*n3,2*n3+meta.il));
const pos=new Float32Array(n3); for(let k=0;k<n3;k++){ const a=k%3; pos[k]=meta.B0[a]+qp[k]/65535*(meta.B1[a]-meta.B0[a]); }
const isDisc=p=>p[2]==='bone'&&/intervertebral disk/i.test(p[1]);
const vert=p=>p[2]==='bone'&&/(vertebra|^atlas$|^axis$|^sacrum$)/i.test(p[1]);
const idx=[]; for(const p of meta.parts) if(vert(p)) for(let k=0;k<p[6];k++) idx.push(qi[p[5]+k]+p[3]);
const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setIndex(idx); const bvh=new MeshBVH(g);
const NT=96, out={};
const ray=new THREE.Ray();
for(const p of meta.parts){ if(!isDisc(p)) continue; const V=[]; for(let k=0;k<p[4];k++) V.push(new THREE.Vector3(pos[(p[3]+k)*3],pos[(p[3]+k)*3+1],pos[(p[3]+k)*3+2]));
 const c=V.reduce((a,v)=>a.add(v),new THREE.Vector3()).multiplyScalar(1/V.length);
 // PCA
 const C=[[0,0,0],[0,0,0],[0,0,0]]; V.forEach(v=>{ const d=[v.x-c.x,v.y-c.y,v.z-c.z]; for(let i=0;i<3;i++) for(let j=0;j<3;j++) C[i][j]+=d[i]*d[j]; });
 const M=new THREE.Matrix3().set(...C.flat()); // power iteration for smallest: use inverse via shifted
 let n=new THREE.Vector3(0,1,0); const Mi=M.clone().invert(); for(let it=0;it<50;it++){ n.applyMatrix3(Mi).normalize(); } if(n.y<0) n.negate();
 const e1=new THREE.Vector3(1,0,0); e1.addScaledVector(n,-e1.dot(n)).normalize(); const e2=new THREE.Vector3().crossVectors(n,e1);
 // the disc centre: recentre in-plane using outline midpoint
 const R=new Float64Array(NT).fill(0), H0=new Float64Array(NT).fill(0), H1=new Float64Array(NT).fill(0);
 const pl=V.map(v=>{ const d=v.clone().sub(c); return [d.dot(e1),d.dot(e2),d.dot(n)]; });
 for(let t=0;t<NT;t++){ const th=t/NT*2*Math.PI, cx=Math.cos(th), cy=Math.sin(th); let best=0;
   for(const [x,y] of pl){ const r=Math.hypot(x,y); if(r<1e-4) continue; if((x*cx+y*cy)/r>Math.cos(6/180*Math.PI)) best=Math.max(best,x*cx+y*cy); } R[t]=best; }
 // fill zeros and smooth
 for(let t=0;t<NT;t++) if(!R[t]){ let a=1; while(!R[(t+a)%NT]&&a<NT) a++; R[t]=R[(t+a)%NT]; }
 for(let t=0;t<NT;t++) R[t]*=0.95; for(let s=0;s<4;s++){ const r2=R.slice(); for(let t=0;t<NT;t++) R[t]=(r2[(t+NT-1)%NT]+2*r2[t]+r2[(t+1)%NT])/4; }
 const thick=(()=>{ const z=pl.map(q=>q[2]).sort((a,b)=>a-b); return z[Math.floor(z.length*0.97)]-z[Math.floor(z.length*0.03)]; })();
 const RHO=[0,0.3,0.55,0.75,0.88,0.95,1.0]; const top=[],bot=[];
 for(let t=0;t<NT;t++){ const th=t/NT*2*Math.PI, d=e1.clone().multiplyScalar(Math.cos(th)).addScaledVector(e2,Math.sin(th)); top.push([]); bot.push([]);
  for(const rho of RHO){ const r=Math.min(rho,0.93)*R[t]; const o=c.clone().addScaledVector(d,r);
    const hit=dir=>{ ray.set(o,n.clone().multiplyScalar(dir)); const h=bvh.raycastFirst(ray,THREE.DoubleSide); return h&&h.distance<thick*1.6+0.004?h.distance:null; };
    let a=hit(1), b=hit(-1); top[t].push(a); bot[t].push(b); } }
 // fill misses with ring means
 const fix=A=>{ for(let j=0;j<RHO.length;j++){ const vals=A.map(r=>r[j]).filter(x=>x!=null); const m=vals.length?vals.reduce((s,x)=>s+x,0)/vals.length:thick/2; for(let t=0;t<NT;t++) if(A[t][j]==null) A[t][j]=m; }
  for(let s=0;s<3;s++){ const B=A.map(r=>r.slice()); for(let t=0;t<NT;t++) for(let j=0;j<RHO.length;j++) A[t][j]=(B[(t+NT-1)%NT][j]+2*B[t][j]+B[(t+1)%NT][j])/4; } };
 fix(top); fix(bot);
 const ov=0.0004; // a little into the bone so no gap shows
 const P=[], I=[]; const id=(t,j,s)=>{ return ((t%NT)*(RHO.length+5)+j)*1 ; };
 // build vertex grid: for each t: cap top rings j=0..J-1 then side rows k=1..5 then bottom rings j=J-1..0 → profile curve
 const K=6, prof=[]; const J=RHO.length;
 for(let t=0;t<NT;t++){ const th=t/NT*2*Math.PI, d=e1.clone().multiplyScalar(Math.cos(th)).addScaledVector(e2,Math.sin(th)), row=[];
  for(let j=0;j<J;j++){ row.push(c.clone().addScaledVector(d,RHO[j]*R[t]).addScaledVector(n,top[t][j]+ov)); }
  const yt=top[t][J-1]+ov, yb=-(bot[t][J-1]+ov);
  for(let k=1;k<K;k++){ const s=k/K, y=yt+(yb-yt)*s, bul=0.0005*Math.sin(Math.PI*s); row.push(c.clone().addScaledVector(d,R[t]+bul).addScaledVector(n,y)); }
  for(let j=J-1;j>=0;j--){ row.push(c.clone().addScaledVector(d,RHO[j]*R[t]).addScaledVector(n,-(bot[t][j]+ov))); }
  prof.push(row); }
 const L=prof[0].length; prof.forEach(row=>row.forEach(v=>P.push(v.x,v.y,v.z)));
 for(let t=0;t<NT;t++){ const t2=(t+1)%NT; for(let k=0;k<L-1;k++){ const a=t*L+k,b=t2*L+k,c2=t2*L+k+1,d2=t*L+k+1; I.push(a,d2,b, b,d2,c2); } }
 // check winding: outward normal at side should point along d; test one tri
 out[p[1]]={V:P.map(x=>+x.toFixed(5)),I,thick,R:Math.max(...R)};
 console.log(p[1].replace('Intervertebral disk','').padEnd(30),'thick mm',(thick*1000).toFixed(1),'R mm',(Math.max(...R)*1000).toFixed(1),'n',n.toArray().map(x=>x.toFixed(2)).join(','),'tris',I.length/3);
}
fs.writeFileSync('discs.json',JSON.stringify(out));
