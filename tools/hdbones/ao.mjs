import fs from 'fs'; import zlib from 'zlib'; import * as THREE from 'three'; import {MeshBVH} from 'three-mesh-bvh';
import {MeshoptDecoder} from './node_modules/three/examples/jsm/libs/meshopt_decoder.module.js';
const OUT=process.argv[2]; const meta=JSON.parse(fs.readFileSync(OUT+'/anatomy.json')); const raw=zlib.gunzipSync(fs.readFileSync(OUT+'/anatomy.bin'));
const nv=meta.nv,n3=nv*3,sh=meta.sh,qp=new Uint16Array(n3); for(let a=0;a<3;a++){ let q=0; for(let i=0;i<nv;i++){ const z=raw[a*nv+i]|raw[n3+a*nv+i]<<8; q+=(z>>>1)^-(z&1); qp[i*3+a]=q<<sh; } }
await MeshoptDecoder.ready; const qi=new Uint16Array(meta.ni); MeshoptDecoder.decodeIndexBuffer(new Uint8Array(qi.buffer),meta.ni,2,raw.subarray(2*n3,2*n3+meta.il));
const pos=new Float32Array(n3); for(let k=0;k<n3;k++){ const a=k%3; pos[k]=meta.B0[a]+qp[k]/65535*(meta.B1[a]-meta.B0[a]); }
function geoOf(types){ const idx=[]; for(const p of meta.parts){ if(!types.includes(p[2])) continue; for(let k=0;k<p[6];k++) idx.push(qi[p[5]+k]+p[3]); } const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.BufferAttribute(pos,3)); g.setIndex(idx); return g; }
const gAll=geoOf(['bone','mus']), gB=geoOf(['bone']); const bAll=new MeshBVH(gAll), bB=new MeshBVH(gB);
gB.computeVertexNormals(); const N=gB.attributes.normal.array;
const ao=new Uint8Array(fs.readFileSync(OUT+'/ao_pre.raw')); const R=0.045, NR=24;
const dirs=[]; for(let i=0;i<NR;i++){ const u=(i+0.5)/NR, phi=i*2.39996323; const r=Math.sqrt(u); dirs.push([r*Math.cos(phi),r*Math.sin(phi),Math.sqrt(1-u)]); }
const ray=new THREE.Ray(), o=new THREE.Vector3(), d=new THREE.Vector3(), n=new THREE.Vector3(), t1=new THREE.Vector3(), t2=new THREE.Vector3();
const oldAo=zlib.gunzipSync(fs.readFileSync('/home/user/anatomy3d/ao.bin'));
let cnt=0, t0=Date.now();
for(const p of meta.parts){ if(p[2]!=='bone') continue; for(let k=0;k<p[4];k++){ const v=p[3]+k; n.set(N[3*v],N[3*v+1],N[3*v+2]); if(n.lengthSq()<1e-8) continue; n.normalize();
   t1.set(Math.abs(n.x)<0.9?1:0,Math.abs(n.x)<0.9?0:1,0).cross(n).normalize(); t2.crossVectors(n,t1); o.set(pos[3*v],pos[3*v+1],pos[3*v+2]).addScaledVector(n,0.0004);
   let ha=0,hb=0; for(const [x,y,z] of dirs){ d.copy(t1).multiplyScalar(x).addScaledVector(t2,y).addScaledVector(n,z); ray.set(o,d);
     const h1=bAll.raycastFirst(ray,THREE.DoubleSide,0,R); if(h1) ha++; const h2=bB.raycastFirst(ray,THREE.DoubleSide,0,R); if(h2) hb++; }
   const q=x=>Math.round((1-x/NR)*63)*4+3; ao[v*2]=q(hb); ao[v*2+1]=q(hb); cnt++; } }
console.log('baked',cnt,'s',(Date.now()-t0)/1000);
fs.writeFileSync(OUT+'/ao.bin',zlib.gzipSync(ao,{level:9})); console.log('ao size',fs.statSync(OUT+'/ao.bin').size);
// compare old stats for bones vs new
const m=(A,ty,ch,M)=>{ let s=0,c=0; for(const p of M.parts) if(p[2]===ty) for(let k=0;k<p[4];k++){ s+=A[(p[3]+k)*2+ch]; c++; } return (s/c).toFixed(1); };
const OM=JSON.parse(fs.readFileSync('/home/user/anatomy3d/anatomy.json')); console.log('old bone',m(oldAo,'bone',0,OM),m(oldAo,'bone',1,OM),'new',m(ao,'bone',0,meta),m(ao,'bone',1,meta));
