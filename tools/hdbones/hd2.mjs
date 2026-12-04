// Build HD bones: weld + simplify BodyParts3D 3.0 STL, align (affine ICP) to the app's coarse bone, save hd.json-ish binary
import fs from 'fs'; import {load} from './dec.mjs'; import {readStl} from './stl.mjs'; import {MeshoptSimplifier} from './node_modules/meshoptimizer/index.js';
await MeshoptSimplifier.ready;
const D='/home/user/kevin-mattheus-moerman/bodyparts3d/assets/BodyParts3D_data/stl/';
const {meta,qp,qi,deq}=await load(); const M=JSON.parse(fs.readFileSync('match.json')); M.push(['Intervertebral disk',['FMA13509'],0,0]);
const K=+process.argv[2]||4, FR=+process.argv[3]||0.2, ONLY=process.argv[4]?new RegExp(process.argv[4],'i'):null;
function weld(P){ const map=new Map(), pos=[], idx=new Uint32Array(P.length/3); for(let i=0;i<P.length/3;i++){ const k=Math.round(P[3*i]*200)+','+Math.round(P[3*i+1]*200)+','+Math.round(P[3*i+2]*200); let j=map.get(k); if(j==null){ j=pos.length/3; map.set(k,j); pos.push(P[3*i],P[3*i+1],P[3*i+2]); } idx[i]=j; }
 // drop degenerate
 const t=[]; for(let i=0;i<idx.length;i+=3){ const a=idx[i],b=idx[i+1],c=idx[i+2]; if(a!==b&&b!==c&&a!==c) t.push(a,b,c); } return {pos:new Float32Array(pos), idx:new Uint32Array(t)}; }
function solve(A,b){ const n=b.length; for(let i=0;i<n;i++){ let m=i; for(let r=i+1;r<n;r++) if(Math.abs(A[r][i])>Math.abs(A[m][i])) m=r; [A[i],A[m]]=[A[m],A[i]]; [b[i],b[m]]=[b[m],b[i]]; for(let r=i+1;r<n;r++){ const f=A[r][i]/A[i][i]; for(let c=i;c<n;c++) A[r][c]-=f*A[i][c]; b[r]-=f*b[i]; } } const x=new Array(n).fill(0); for(let i=n-1;i>=0;i--){ let s=b[i]; for(let c=i+1;c<n;c++) s-=A[i][c]*x[c]; x[i]=s/A[i][i]; } return x; }
function samples(V,I,step){ const out=[]; for(let k=0;k<I.length;k+=3){ const a=I[k],b=I[k+1],c=I[k+2]; const A=[V[3*a],V[3*a+1],V[3*a+2]],B=[V[3*b],V[3*b+1],V[3*b+2]],C=[V[3*c],V[3*c+1],V[3*c+2]];
  const ar=Math.hypot(...[0,1,2].map(i=>((B[(i+1)%3]-A[(i+1)%3])*(C[(i+2)%3]-A[(i+2)%3])-(B[(i+2)%3]-A[(i+2)%3])*(C[(i+1)%3]-A[(i+1)%3]))))/2; const n=Math.max(1,Math.round(ar/(step*step)));
  for(let s=0;s<n;s++){ let u=Math.random(),v=Math.random(); if(u+v>1){u=1-u;v=1-v;} out.push(A[0]+u*(B[0]-A[0])+v*(C[0]-A[0]),A[1]+u*(B[1]-A[1])+v*(C[1]-A[1]),A[2]+u*(B[2]-A[2])+v*(C[2]-A[2])); } } return new Float32Array(out); }
function grid(P,cs){ const g=new Map(); for(let i=0;i<P.length/3;i++){ const k=Math.floor(P[3*i]/cs)+','+Math.floor(P[3*i+1]/cs)+','+Math.floor(P[3*i+2]/cs); if(!g.has(k)) g.set(k,[]); g.get(k).push(i); }
 return (x,y,z)=>{ const gx=Math.floor(x/cs),gy=Math.floor(y/cs),gz=Math.floor(z/cs); let best=-1,bd=1e9; for(let r=0;r<4&&best<0||r<2;r++){ for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)for(let k=-r;k<=r;k++){ if(Math.max(Math.abs(i),Math.abs(j),Math.abs(k))!==r) continue; const L=g.get((gx+i)+','+(gy+j)+','+(gz+k)); if(L) for(const q of L){ const d=(P[3*q]-x)**2+(P[3*q+1]-y)**2+(P[3*q+2]-z)**2; if(d<bd){bd=d;best=q;} } } if(r>=8) break; } return [best,Math.sqrt(bd)]; }; }
const out=[]; let TOT=0, CUR=0; const rep=[];
for(const [name,ids] of M){ if(ONLY&&!ONLY.test(name)) continue; const p=meta.parts.find(x=>x[1]===name&&x[2]==='bone'); if(!p) continue; const [,, ,pv,pn,pi,pc]=p;
 const AV=new Float32Array(pn*3); for(let k=0;k<pn*3;k++) AV[k]=deq(pv*3+k,k%3); const AI=qi.subarray(pi,pi+pc);
 let w=weld(readStl(D+ids[0]+'.stl')); const st=w.idx.length/3; let tgt=Math.max(pc*2,3*64);
 const [si,cnt]=MeshoptSimplifier.simplify(w.idx,w.pos,3,tgt,/tract|membrane/i.test(name)?3:FR,['Prune','ErrorAbsolute']); const [ci,nvv]=MeshoptSimplifier.compactMesh(si.slice(0,cnt));
 // compact positions
 const used=new Int32Array(w.pos.length/3).fill(-1); let nn=0; const ni=new Uint32Array(si.length); const npos=[]; for(let k=0;k<si.length;k++){ const v=si[k]; if(used[v]<0){ used[v]=nn++; npos.push(w.pos[3*v],w.pos[3*v+1],w.pos[3*v+2]); } ni[k]=used[v]; }
 let V=new Float32Array(npos).map(x=>x/1000); const I=ni;
 // init: bbox per axis; stl axes: x->x, z->y, y->-z ? determine from data: app z (front +) vs stl y (front -)
 const mapAx=(x,y,z)=>[x,z,-y]; for(let i=0;i<V.length;i+=3){ const [a,b,c]=mapAx(V[i],V[i+1],V[i+2]); V[i]=a;V[i+1]=b;V[i+2]=c; }
 const bb=P=>{ const mn=[9,9,9],mx=[-9,-9,-9]; for(let i=0;i<P.length;i+=3) for(let a=0;a<3;a++){ mn[a]=Math.min(mn[a],P[i+a]); mx[a]=Math.max(mx[a],P[i+a]); } return [mn,mx]; };
 const [m0,x0]=bb(V),[m1,x1]=bb(AV); for(let i=0;i<V.length;i+=3) for(let a=0;a<3;a++){ const s=(x1[a]-m1[a])/Math.max(1e-6,x0[a]-m0[a]); V[i+a]=m1[a]+(V[i+a]-m0[a])*s; }
 // ICP affine: new verts -> nearest sample on app coarse surface, plus reverse term
 const S=samples(AV,AI,0.0015), nearA=grid(S,0.004); let rms=0;
 for(let it=0;it<20;it++){ const nearN=grid(V,0.004); const A=Array.from({length:4},()=>new Array(4).fill(0)), B=[[0,0,0,0],[0,0,0,0],[0,0,0,0]]; let e=0,c=0;
  const add=(src,dst)=>{ const h=[src[0],src[1],src[2],1]; for(let r=0;r<4;r++){ for(let q=0;q<4;q++) A[r][q]+=h[r]*h[q]; for(let a=0;a<3;a++) B[a][r]+=h[r]*dst[a]; } };
  const stp=Math.max(1,Math.floor(V.length/3/3000)); for(let i=0;i<V.length/3;i+=stp){ const [q,d]=nearA(V[3*i],V[3*i+1],V[3*i+2]); if(q<0) continue; add([V[3*i],V[3*i+1],V[3*i+2]],[S[3*q],S[3*q+1],S[3*q+2]]); e+=d*d; c++; }
  const st2=Math.max(1,Math.floor(S.length/3/3000)); for(let i=0;i<S.length/3;i+=st2){ const [q,d]=nearN(S[3*i],S[3*i+1],S[3*i+2]); if(q<0) continue; add([V[3*q],V[3*q+1],V[3*q+2]],[S[3*i],S[3*i+1],S[3*i+2]]); }
  for(let r=0;r<4;r++) A[r][r]+=1e-9; const T=[0,1,2].map(a=>solve(A.map(r=>r.slice()),B[a].slice()));
  for(let i=0;i<V.length;i+=3){ const x=V[i],y=V[i+1],z=V[i+2]; for(let a=0;a<3;a++) V[i+a]=T[a][0]*x+T[a][1]*y+T[a][2]*z+T[a][3]; } rms=Math.sqrt(e/c); }
 TOT+=I.length/3; CUR+=pc/3; rep.push([name,pc/3,I.length/3,(rms*1000).toFixed(2)]); out.push({name,V,I,rms});
}
console.log('tris new',TOT,'old',CUR); rep.sort((a,b)=>b[3]-a[3]); console.log(rep.slice(0,25).map(r=>r.join(' ')).join('\n'));
fs.writeFileSync('hd.bin',Buffer.from(JSON.stringify(out.map(o=>({name:o.name,rms:o.rms,V:Array.from(o.V,x=>+x.toFixed(5)),I:Array.from(o.I)})))));
