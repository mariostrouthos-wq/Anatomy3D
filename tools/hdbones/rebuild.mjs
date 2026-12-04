import fs from 'fs'; import zlib from 'zlib'; import {load} from './dec.mjs'; import {MeshoptEncoder} from './node_modules/meshoptimizer/index.js';
import {MeshoptDecoder} from './node_modules/three/examples/jsm/libs/meshopt_decoder.module.js';
await MeshoptEncoder.ready; const OUT=process.argv[2];
const {meta,qp,qi}=await load(); const HD=new Map(JSON.parse(fs.readFileSync('hd.bin')).map(o=>[o.name,o]));
const DISCS=fs.existsSync('discs.json')?JSON.parse(fs.readFileSync('discs.json')):{};
const aoOld=zlib.gunzipSync(fs.readFileSync('/home/user/anatomy3d/ao.bin'));
const B0=meta.B0,B1=meta.B1, sh=meta.sh, QM=(65535>>sh);
const P=[],I=[],AO=[],parts=[]; let nv=0, ni=0; const bonesRange=[];
for(const p of meta.parts){ const [id,name,type,pv,pn,pi,pc,...rest]=p; const h=type==='bone'?(/disk/i.test(name)?(DISCS[name]?{...DISCS[name],rms:0}:null):HD.get(name)):null;
 if(h&&!(h.rms<0.003)) { console.log('skip (rms)',name,h.rms); }
 if(h&&h.rms<0.003){ const idx=Uint32Array.from(h.I); const [remap,u]=MeshoptEncoder.reorderMesh(idx,true,false); const V=new Float32Array(u*3); for(let o=0;o<remap.length;o++){ const n=remap[o]; if(n===0xffffffff) continue; for(let a=0;a<3;a++) V[n*3+a]=h.V[o*3+a]; }
   for(let k=0;k<u;k++) for(let a=0;a<3;a++) P.push(Math.max(0,Math.min(QM,Math.round((V[k*3+a]-B0[a])/(B1[a]-B0[a])*65535/(1<<sh))))); for(const x of idx) I.push(x);
   for(let k=0;k<u;k++) AO.push(255,255); bonesRange.push([nv,u]); parts.push([id,name,type,nv,u,ni,idx.length,...rest]); nv+=u; ni+=idx.length; }
 else { for(let k=0;k<pn*3;k++) P.push(qp[pv*3+k]>>sh); for(let k=0;k<pc;k++) I.push(qi[pi+k]); for(let k=0;k<pn*2;k++) AO.push(aoOld[pv*2+k]);
   if(type==='bone') bonesRange.push([nv,pn]); parts.push([id,name,type,nv,pn,ni,pc,...rest]); nv+=pn; ni+=pc; } }
// encode positions
const n3=nv*3, raw=new Uint8Array(2*n3); for(let a=0;a<3;a++){ let prev=0; for(let i=0;i<nv;i++){ const q=P[i*3+a], d=q-prev; prev=q; const z=((d<<1)^(d>>31))&0xffff; raw[a*nv+i]=z&255; raw[n3+a*nv+i]=z>>8; } }
const I16=new Uint16Array(I); const enc=MeshoptEncoder.encodeIndexBuffer(new Uint8Array(I16.buffer),ni,2);
const all=new Uint8Array(raw.length+enc.length); all.set(raw); all.set(enc,raw.length);
const nm={...meta,nv,ni,il:enc.length,parts};
fs.mkdirSync(OUT,{recursive:true}); fs.writeFileSync(OUT+'/anatomy.bin',zlib.gzipSync(all,{level:9})); fs.writeFileSync(OUT+'/anatomy.json',JSON.stringify(nm));
fs.writeFileSync(OUT+'/ao_pre.raw',Buffer.from(AO)); fs.writeFileSync(OUT+'/bones.json',JSON.stringify(bonesRange));
// verify round trip with three decoder
await MeshoptDecoder.ready; const qi2=new Uint16Array(ni); MeshoptDecoder.decodeIndexBuffer(new Uint8Array(qi2.buffer),ni,2,enc); let bad=0; for(let k=0;k<ni;k++) if(qi2[k]!==I16[k]) bad++;
console.log('nv',nv,'ni',ni,'bad idx',bad,'bin',fs.statSync(OUT+'/anatomy.bin').size);
