import fs from 'fs'; import zlib from 'zlib'; import {MeshoptDecoder} from './node_modules/three/examples/jsm/libs/meshopt_decoder.module.js';
export async function load(R=(process.env.BASE||'base')){ const meta=JSON.parse(fs.readFileSync(R+'/anatomy.json')); const raw=zlib.gunzipSync(fs.readFileSync(R+'/anatomy.bin'));
 const nv=meta.nv,n3=nv*3,sh=meta.sh,qp=new Uint16Array(n3); for(let a=0;a<3;a++){ let q=0; for(let i=0;i<nv;i++){ const z=raw[a*nv+i]|raw[n3+a*nv+i]<<8; q+=(z>>>1)^-(z&1); qp[i*3+a]=q<<sh; } }
 await MeshoptDecoder.ready; const qi=new Uint16Array(meta.ni); MeshoptDecoder.decodeIndexBuffer(new Uint8Array(qi.buffer),meta.ni,2,raw.subarray(2*n3,2*n3+meta.il));
 const deq=(k,a)=>meta.B0[a]+qp[k]/65535*(meta.B1[a]-meta.B0[a]); return {meta,qp,qi,deq}; }
