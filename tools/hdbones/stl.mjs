import fs from 'fs';
export function readStl(f){ const b=fs.readFileSync(f); const n=b.readUInt32LE(80); const P=new Float32Array(n*9); for(let i=0;i<n;i++){ for(let k=0;k<9;k++) P[i*9+k]=b.readFloatLE(84+i*50+12+k*4); } return P; }
export function bbox(P){ const mn=[1e9,1e9,1e9],mx=[-1e9,-1e9,-1e9]; for(let i=0;i<P.length;i+=3) for(let a=0;a<3;a++){ mn[a]=Math.min(mn[a],P[i+a]); mx[a]=Math.max(mx[a],P[i+a]); } return [mn,mx]; }
