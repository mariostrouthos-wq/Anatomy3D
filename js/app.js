import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {CSS2DRenderer, CSS2DObject} from 'three/addons/renderers/CSS2DRenderer.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
import {computeBoundsTree, acceleratedRaycast} from 'three-mesh-bvh';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
THREE.BufferGeometry.prototype.computeBoundsTree=computeBoundsTree;
THREE.Mesh.prototype.raycast=acceleratedRaycast;

const {D, IDS, byId, REG, GR} = window.RD;
const viewerEl=document.getElementById('viewer'), loadEl=document.getElementById('load'), tipEl=document.getElementById('tip');
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const HEX={cerv:'#36bdbb', brach:'#6d9df0', thor:'#a688e6', lumb:'#e6a546', sacr:'#ec6d95', cocc:'#c2aa9e'};
const deg=Math.PI/180;
const v3=a=>new THREE.Vector3(a[0],a[1],a[2]);

/* ================= 0. Φόρτωση του ανατομικού μοντέλου (BodyParts3D) ================= */
loadEl.textContent=tx('ld1');
const BOOT_URL={q:location.search,h:window.__deep||location.hash}; // όπως άνοιξε η σελίδα (το # αλλάζει μόλις διαλεχτεί η πρώτη ρίζα)
// Σε κάθε αλλαγή του μοντέλου αλλάζει και το όνομα των αρχείων (anatomy2 → anatomy3 …, μαζί με το ao): ο παλιός service worker θα έδινε αλλιώς παλιά δεδομένα στον νέο κώδικα.
const META=await (await fetch('anatomy2.json')).json();
async function fetchProgress(url,label){ const r=await fetch(url); if(!r.ok) throw new Error(url+' '+r.status); const tot=+r.headers.get('content-length')||0; if(!r.body||!tot||!label) return new Uint8Array(await r.arrayBuffer());
  const rd=r.body.getReader(), parts=[]; let got=0; for(;;){ const {done,value}=await rd.read(); if(done) break; parts.push(value); got+=value.length; loadEl.textContent=label+' '+Math.min(99,Math.round(got/tot*100))+'%'; }
  return new Uint8Array(await new Blob(parts).arrayBuffer()); }
// το .bin· όπου δεν σερβίρεται δυαδικό αρχείο (π.χ. στο claude.ai), το ίδιο σε base64 (.bin.txt)
async function fetchBin(name,label){ let b=null; try{ b=await fetchProgress(name+'.bin',label); }catch(e){}
  if(b&&b[0]===0x1f&&b[1]===0x8b) return b; const t=new TextDecoder().decode(await fetchProgress(name+'.bin.txt',label)); return Uint8Array.from(atob(t.replace(/\s/g,'')),c=>c.charCodeAt(0)); }
// <name>.bin = gzip( διαφορές θέσεων (χαμηλά bytes, μετά υψηλά, ανά άξονα) + δείκτες τριγώνων σε κωδικοποίηση meshoptimizer )
async function unpack(meta,bin){ const raw=new Uint8Array(await new Response(new Blob([bin]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  const nv=meta.nv, n3=nv*3, sh=meta.sh, qp=new Uint16Array(n3);
  for(let a=0;a<3;a++){ let q=0; for(let i=0;i<nv;i++){ const z=raw[a*nv+i]|raw[n3+a*nv+i]<<8; q+=(z>>>1)^-(z&1); qp[i*3+a]=q<<sh; } }
  await MeshoptDecoder.ready; const qi=new Uint16Array(meta.ni); MeshoptDecoder.decodeIndexBuffer(new Uint8Array(qi.buffer),meta.ni,2,raw.subarray(2*n3,2*n3+meta.il));
  return {qp,qi}; }
const {qp:QP,qi:QI}=await unpack(META,await fetchBin('anatomy2',tx('ld2')));
loadEl.textContent=tx('ld3');
await new Promise(r=>setTimeout(r,30));
const deq=(k,a)=>META.B0[a]+QP[k]/65535*(META.B1[a]-META.B0[a]);

/* ================= 1. Περιοχές σώματος (για δερμοτόμια και αρθρώσεις) ================= */
// Σύστημα του μοντέλου: μέτρα, y προς τα πάνω (πέλματα στο 0), z προς τα εμπρός. Οι συντεταγμένες είναι για x>0 και καθρεφτίζονται.
const ARM={S:[0.159,1.388,-0.015], E:[0.21,1.124,-0.031], W:[0.262,0.891,0.016]};
const LEG={H:[0.1,0.889,-0.024], K:[0.075,0.462,-0.024], A:[0.069,0.082,-0.025]};
const PR=[];
const E=(part,c,r)=>PR.push({t:0,part,cx:c[0],cy:c[1],cz:c[2],rx:r[0],ry:r[1],rz:r[2]});
const Cc=(part,a,b,r1,r2)=>{ const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2]; PR.push({t:1,part,ax:a[0],ay:a[1],az:a[2],bx,by,bz,il2:1/(bx*bx+by*by+bz*bz),r1,r2}); };
E('head',[0,1.625,-0.01],[0.078,0.095,0.1]); E('jaw',[0,1.54,0.03],[0.052,0.045,0.05]);
Cc('neck',[0,1.43,-0.035],[0,1.53,-0.02],0.055,0.05); Cc('girdle',[0,1.4,-0.03],[0.15,1.4,-0.03],0.06,0.05);
E('chest',[0,1.28,-0.01],[0.15,0.15,0.125]); E('pec',[0.07,1.31,0.07],[0.07,0.06,0.05]);
E('abd',[0,1.09,0.0],[0.14,0.15,0.105]); E('pelvis',[0,0.93,-0.02],[0.16,0.1,0.11]); E('butt',[0.065,0.86,-0.08],[0.075,0.08,0.06]);
E('delt',[0.165,1.37,-0.02],[0.055,0.07,0.055]); Cc('uarm',ARM.S,ARM.E,0.045,0.035); Cc('farm',ARM.E,ARM.W,0.037,0.025);
E('palm',[0.262,0.835,0.03],[0.035,0.045,0.02]); E('fing',[0.258,0.765,0.065],[0.035,0.04,0.028]); Cc('thumb',[0.29,0.86,0.04],[0.318,0.8,0.066],0.012,0.009);
Cc('thigh',LEG.H,LEG.K,0.085,0.052); Cc('leg',LEG.K,LEG.A,0.05,0.03); E('calf',[0.08,0.33,-0.05],[0.045,0.11,0.045]);
E('foot',[0.095,0.03,0.035],[0.042,0.03,0.11]); E('heel',[0.073,0.04,-0.055],[0.03,0.04,0.03]);
let PART='';
function nearestPart(x,y,z){ x=Math.abs(x); let bd=1e9, best='';
  for(const p of PR){ let di;
    if(p.t===0){ const px=(x-p.cx)/p.rx,py=(y-p.cy)/p.ry,pz=(z-p.cz)/p.rz, k0=Math.sqrt(px*px+py*py+pz*pz), qx=px/p.rx,qy=py/p.ry,qz=pz/p.rz, k1=Math.sqrt(qx*qx+qy*qy+qz*qz);
      di=k1>1e-9?k0*(k0-1)/k1:-Math.min(p.rx,p.ry,p.rz); }
    else { const px=x-p.ax,py=y-p.ay,pz=z-p.az; let t=(px*p.bx+py*p.by+pz*p.bz)*p.il2; t=t<0?0:t>1?1:t;
      const dx=px-p.bx*t,dy=py-p.by*t,dz=pz-p.bz*t; di=Math.sqrt(dx*dx+dy*dy+dz*dz)-(p.r1+(p.r2-p.r1)*t); }
    if(di<bd){bd=di; best=p.part;} }
  PART=best; return best; }
function segParam(p,a,b){ const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2];
  let t=((p[0]-a[0])*bx+(p[1]-a[1])*by+(p[2]-a[2])*bz)/(bx*bx+by*by+bz*bz); t=Math.max(0,Math.min(1,t));
  return {t, phi:Math.atan2(p[2]-(a[2]+bz*t), p[0]-(a[0]+bx*t))}; } // phi: 0 πλάγια, +90° εμπρός, ±180° έσω, −90° πίσω
const BANDS=[['T2',1.375],['T3',1.345],['T4',1.315],['T5',1.285],['T6',1.255],['T7',1.21],['T8',1.165],['T9',1.115],['T10',1.065],['T11',1.015],['T12',0.96]];
function dermOf(x,y,z,part){
  const P=[x,y,z];
  switch(part){
    case 'head': case 'jaw':
      if(z<-0.02 && y<1.69) return 'C2';
      if(y<1.565 && z<0.035 && x>0.035) return 'C2';
      return null; // πρόσωπο: τρίδυμο νεύρο
    case 'neck': return (z<-0.045 && y<1.465) ? 'C4' : 'C3';
    case 'delt': return y>1.405 ? 'C4' : 'C5';
    case 'uarm': { const {t,phi}=segParam(P,ARM.S,ARM.E); if(t<0.08&&y>1.4) return 'C4'; if(Math.cos(phi)>-0.1) return 'C5'; return t<0.45?'T2':'T1'; }
    case 'farm': { const {t,phi}=segParam(P,ARM.E,ARM.W); if(phi>-115*deg&&phi<-65*deg) return 'C7'; if(Math.cos(phi)>0) return 'C6'; return t<0.35?'T1':'C8'; }
    case 'thumb': return 'C6';
    case 'palm': case 'fing': { const dx=x-0.262; return dx>0.012?'C6':dx>-0.012?'C7':'C8'; }
    case 'thigh': { const {t,phi}=segParam(P,LEG.H,LEG.K); if(phi<-40*deg&&phi>-140*deg) return 'S2'; const s=t+0.15*Math.cos(phi); return s<0.15?'L1':s<0.55?'L2':'L3'; }
    case 'leg': case 'calf': { const {t,phi}=segParam(P,LEG.K,LEG.A); if(t<0.06&&Math.cos(phi)<0.3) return 'L3'; if(phi<-90*deg) return 'S2'; if(phi<-35*deg) return 'S1'; return Math.cos(phi)<-0.15?'L4':'L5'; }
    case 'foot': case 'heel': { const ax=0.073+(z+0.06)*0.205, dx=x-ax;
      if(part==='heel'||z<-0.03) return 'S1'; if(dx>0.02||(dx>0.005&&y<0.012)) return 'S1'; if(dx<-0.02&&z<0.05) return 'L4'; return 'L5'; }
  }
  if(part==='girdle'&&x>0.12&&y>1.38) return 'C4';
  if(x<0.1&&z>-0.01&&y>1.41) return 'C3';
  const zn=Math.max(-1,Math.min(1,(z+0.01)/0.12)), back=(1-zn)/2, yp=y-0.07*back;
  if(yp>1.39) return 'C4';
  if(back>0.6&&y<0.965){ const da=Math.hypot(x,y-0.8,z+0.075);
    if(Math.hypot(x,y-0.85,z+0.105)<0.018) return 'Co1';
    if(da<0.02) return 'S5'; if(da<0.04) return 'S4'; if(da<0.075) return 'S3';
    if(y>0.93) return 'L1'; if(y>0.89) return 'L2'; return 'S2'; }
  if(back<=0.6){ const yb=0.9+0.4*x; if(y<yb&&yp<0.985){ if(x<0.045&&y<0.875) return 'S3'; return 'L1'; } }
  let best='T12', bd=1e9; for(const [id,c] of BANDS){ const dd=Math.abs(yp-c); if(dd<bd){bd=dd; best=id;} } return best;
}
const KEY={C2:[0.025,1.64,-0.11],C3:[0.07,1.42,0.03],C4:[0.16,1.425,-0.01],C5:[0.235,1.135,0.0],C6:[0.305,0.835,0.05],C7:[0.27,0.76,0.06],C8:[0.226,0.775,0.06],
  T1:[0.185,1.12,-0.01],T2:[0.14,1.35,-0.02],T3:[0.085,1.345,0.13],T4:[0.085,1.315,0.13],T5:[0.085,1.285,0.13],T6:[0.02,1.255,0.13],T7:[0.085,1.21,0.13],
  T8:[0.085,1.165,0.13],T9:[0.085,1.115,0.13],T10:[0.015,1.065,0.12],T11:[0.085,1.015,0.12],T12:[0.08,0.94,0.09],L1:[0.08,0.84,0.07],L2:[0.1,0.68,0.06],
  L3:[0.045,0.47,-0.02],L4:[0.05,0.085,-0.02],L5:[0.09,0.04,0.07],S1:[0.1,0.03,-0.06],S2:[0.075,0.47,-0.07],S3:[0.06,0.8,-0.09],S4:[0.02,0.8,-0.08],S5:[0.012,0.8,-0.075]};

/* ================= 2. Σκηνή ================= */
const renderer=new THREE.WebGLRenderer({antialias:true, alpha:true, stencil:true});
const COARSE=matchMedia('(pointer:coarse)').matches; renderer.setPixelRatio(Math.min(devicePixelRatio,COARSE?1.6:2)); renderer.toneMapping=THREE.ACESFilmicToneMapping;
// απαλές σκιές από το κύριο φως μόνο σε υπολογιστή (στο κινητό κοστίζουν σε ταχύτητα)
const SHADOWS=!COARSE; if(SHADOWS){ renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; } renderer.toneMappingExposure=0.95;
viewerEl.prepend(renderer.domElement);
const labelR=new CSS2DRenderer({element:document.getElementById('labels')});
const scene=new THREE.Scene();
scene.environment=new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(),0.04).texture;
scene.add(new THREE.HemisphereLight(0xdfe8f5,0x1a2230,0.3));
const keyL=new THREE.DirectionalLight(0xfff4e8,2.8); keyL.position.set(1.2,2.4,2.0); scene.add(keyL);
scene.add(keyL.target);
if(SHADOWS){ keyL.castShadow=true; keyL.target.position.set(0,0.9,0); const sc=keyL.shadow.camera; sc.left=-0.75; sc.right=0.75; sc.top=0.95; sc.bottom=-0.95; sc.near=1.5; sc.far=5.5;
  keyL.shadow.mapSize.set(2048,2048); keyL.shadow.bias=-0.0004; keyL.shadow.normalBias=0.004; keyL.shadow.radius=4; }
const rimL=new THREE.DirectionalLight(0xb9cdf5,1.1); rimL.position.set(-1.5,1.6,-2.2); scene.add(rimL);
// Τα φώτα ακολουθούν την κάμερα (όπως σε φωτογράφιση ανατομικού παρασκευάσματος): το κύριο φως έρχεται πάντα από πάνω-δεξιά
// της κάμερας και το φως περιγράμματος από πίσω, οπότε το σώμα φωτίζεται σωστά από οποιαδήποτε πλευρά κι αν το κοιτάμε.
scene.add(rimL.target); const KEYD=new THREE.Vector3(0.42,0.72,0.55).normalize(), RIMD=new THREE.Vector3(-0.55,0.45,-0.7).normalize(), _ld=new THREE.Vector3();
function lightsFollow(){ const t=controls.target; _ld.copy(KEYD).applyQuaternion(camera.quaternion); keyL.position.copy(t).addScaledVector(_ld,3.2); keyL.target.position.copy(t);
  _ld.copy(RIMD).applyQuaternion(camera.quaternion); rimL.position.copy(t).addScaledVector(_ld,3.2); rimL.target.position.copy(t); keyL.target.updateMatrixWorld(); rimL.target.updateMatrixWorld(); }
const camera=new THREE.PerspectiveCamera(32,1,0.01,30);
const controls=new OrbitControls(camera,renderer.domElement);
controls.enableDamping=true; controls.dampingFactor=0.09; controls.minDistance=0.15; controls.maxDistance=5.5;
controls.target.set(0,0.9,0); camera.position.set(0.3,1.1,3.1);
const ground=new THREE.Mesh(new THREE.CircleGeometry(0.6,64),new THREE.MeshBasicMaterial({color:0x6d9df0,transparent:true,opacity:0.07}));
ground.rotation.x=-Math.PI/2; ground.position.y=-0.002; scene.add(ground);
const G={skin:new THREE.Group(), bone:new THREE.Group(), mus:new THREE.Group(), nerve:new THREE.Group(), path:new THREE.Group(), lab:new THREE.Group()};
Object.values(G).forEach(g=>scene.add(g));
const tube=(pts,r,mat,seg=48)=>new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>p.isVector3?p:v3(p))),seg,r,10,false),mat);
function blob(c,r,mat){ const m=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),mat); m.position.set(c[0],c[1],c[2]); m.scale.set(r[0],r[1],r[2]); return m; }

/* ================= 3. Γεωμετρίες BodyParts3D ================= */
const SPLIT=[[/^Set of lumbricals of (right|left) hand$/,['First lumbrical of # hand','Second lumbrical of # hand','Third lumbrical of # hand','Fourth lumbrical of # hand']],
 [/^Set of palmar interossei of (right|left) hand$/,['First palmar interosseous of # hand','Second palmar interosseous of # hand','Third palmar interosseous of # hand']],
 [/^Set of dorsal interossei of (right|left) hand$/,['First dorsal interosseous of # hand','Second dorsal interosseous of # hand','Third dorsal interosseous of # hand','Fourth dorsal interosseous of # hand']]];
const baseName=n=>{ n=n.replace(/\b(right|left)\b ?/gi,'').trim(); return n.charAt(0).toUpperCase()+n.slice(1); };
function buildGroup(g, extra){
  const parts=META.parts.filter(p=>p[2]===g);
  // Το BodyParts3D έχει μόνο τον αριστερό μακρύ τραχήλου: ο δεξιός φτιάχνεται κατοπτρικά (x → −x), στο τέλος της λίστας για να μένει σωστή η αντιστοίχιση του ao2.bin
  if(g==='mus') parts.filter(p=>/ of left longus colli$/i.test(p[1])).forEach(p=>parts.push([p[0]+'m',p[1].replace(/\bleft\b/i,'right'),p[2],p[3],p[4],p[5],p[6],META.parts.indexOf(p)]));
  // Οι «ομάδες» του BodyParts3D (σκωληκοειδείς, μεσόστεοι χεριού) χωρίζονται σε ξεχωριστούς μύες: συνεκτικά κομμάτια του πλέγματος,
  // τα N μεγαλύτερα γίνονται οι μύες (ταξινόμηση από την κερκιδική προς την ωλένια πλευρά = |x| από μεγάλο σε μικρό), τα μικρά πάνε στο πλησιέστερο.
  // Οι κορυφές μένουν στο ίδιο μπλοκ (με νέα σειρά, perm), ώστε να ταιριάζει το ao2.bin.
  if(g==='mus') for(let q=parts.length-1;q>=0;q--){ const p=parts[q], sp=SPLIT.find(s=>s[0].test(p[1])); if(!sp) continue; const [,names]=sp, [id,name,,pv,pn,pi,pc]=p, N=names.length;
    const par=new Int32Array(pn).map((_,i)=>i), f=x=>{ while(par[x]!==x){ par[x]=par[par[x]]; x=par[x]; } return x; }, un=(a,b)=>{ a=f(a); b=f(b); if(a!==b) par[b]=a; };
    for(let k=0;k<pc;k+=3){ un(QI[pi+k],QI[pi+k+1]); un(QI[pi+k],QI[pi+k+2]); }
    const key=new Map(); for(let k=0;k<pn;k++){ const s=[0,1,2].map(a=>QP[(pv+k)*3+a]).join(); if(key.has(s)) un(key.get(s),k); else key.set(s,k); }
    const cm=new Map(); for(let k=0;k<pn;k++){ const r=f(k); if(!cm.has(r)) cm.set(r,{v:[],c:[0,0,0]}); const o=cm.get(r); o.v.push(k); for(let a=0;a<3;a++) o.c[a]+=deq((pv+k)*3+a,a); }
    const cs=[...cm.values()]; cs.forEach(o=>o.c=o.c.map(x=>x/o.v.length)); cs.sort((a,b)=>b.v.length-a.v.length);
    const seeds=cs.slice(0,N).sort((a,b)=>Math.abs(b.c[0])-Math.abs(a.c[0])), grp=seeds.map(s=>[s]);
    cs.slice(N).forEach(o=>{ let bi=0, bd=1e9; seeds.forEach((s,i)=>{ const d=Math.hypot(...s.c.map((x,a)=>x-o.c[a])); if(d<bd){ bd=d; bi=i; } }); grp[bi].push(o); });
    const side=/\bright\b/i.test(name)?'right':'left', ents=grp.map((gs,i)=>{ const perm=gs.flatMap(o=>o.v), loc=new Map(perm.map((v,j)=>[v,j])), tris=[];
      for(let k=0;k<pc;k+=3){ const a=QI[pi+k]; if(loc.has(a)) tris.push(loc.get(a),loc.get(QI[pi+k+1]),loc.get(QI[pi+k+2])); }
      return [id+'_'+(i+1),names[i].replace('#',side),'mus',pv,perm.length,pi,tris.length,undefined,{perm,tris,src:META.parts.indexOf(p)}]; });
    parts.splice(q,1,...ents); }
  let nv=0, ni=0; parts.forEach(p=>{nv+=p[4]; ni+=p[6];});
  if(extra) extra.forEach(e=>{ nv+=e.pos.length/3; ni+=e.idx.length; });
  const pos=new Float32Array(nv*3), idx=new Uint32Array(ni), info=[]; let vo=0, io=0;
  for(const p of parts){ const [id,name,,pv,pn,pi,pc,mir,S]=p, M=mir!=null; let cx=0,cy=0,cz=0;
    for(let k=0;k<pn;k++) for(let a=0;a<3;a++){ let v=deq((pv+(S?S.perm[k]:k))*3+a,a); if(M&&a===0) v=-v; pos[(vo+k)*3+a]=v; if(a===0)cx+=v; else if(a===1)cy+=v; else cz+=v; }
    if(S) for(let k=0;k<pc;k++) idx[io+k]=S.tris[k]+vo;
    else for(let k=0;k<pc;k++) idx[io+k]=QI[pi+(M?k+[0,1,-1][k%3]:k)]+vo; // κατοπτρισμός: αντίστροφη φορά τριγώνων
    info.push({id,name,v0:vo,vn:pn,i0:io,in:pc,c:new THREE.Vector3(cx/pn,cy/pn,cz/pn),mir:M?mir:undefined,src:S?S.src:(M?undefined:META.parts.indexOf(p)),perm:S&&S.perm}); vo+=pn; io+=pc; }
  if(extra) for(const e of extra){ const n=e.pos.length/3; pos.set(e.pos,vo*3); for(let k=0;k<e.idx.length;k++) idx[io+k]=e.idx[k]+vo;
    let cx=0,cy=0,cz=0; for(let k=0;k<n;k++){cx+=e.pos[3*k];cy+=e.pos[3*k+1];cz+=e.pos[3*k+2];}
    info.push({id:'sch',name:e.name,sch:e,src:e.src,v0:vo,vn:n,i0:io,in:e.idx.length,c:new THREE.Vector3(cx/n,cy/n,cz/n)}); vo+=n; io+=e.idx.length; }
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.BufferAttribute(pos,3)); geo.setIndex(new THREE.BufferAttribute(idx,1));
  geo.computeVertexNormals(); return {geo,info}; }
// σχηματικοί μύες που λείπουν από το BodyParts3D
function spindleGeo(a,b,r,flat,out){
  const A=v3(a),B=v3(b),L=A.distanceTo(B),prof=[]; const r0=r*0.4,r2=r*0.3;
  for(let i=0;i<=16;i++){ const t=i/16; prof.push(new THREE.Vector2(Math.max(0.0006,r0*(1-t)+r2*t+(r-(r0+r2)/2)*Math.sin(Math.PI*t)),t*L)); }
  prof[0].x=0.0004; prof[16].x=0.0004;
  const g=new THREE.LatheGeometry(prof,16).toNonIndexed(); const y=B.clone().sub(A).normalize(), z=v3(out).normalize(); z.addScaledVector(y,-z.dot(y)).normalize();
  const x=new THREE.Vector3().crossVectors(y,z); g.applyMatrix4(new THREE.Matrix4().makeBasis(x,y,z.multiplyScalar(flat)).setPosition(A));
  const p=g.attributes.position.array; return {pos:p, idx:Array.from({length:p.length/3},(_,i)=>i), A, B}; }
const SK=buildGroup('skin'), BN=buildGroup('bone'), BNG=BN.geo;
// Πλατιοί σχηματικοί μύες: αντί για «άτρακτο», ένα φύλλο που ακολουθεί το δέρμα από μέσα (προβολή περιγράμματος πάνω στο δέρμα).
// [προβολή, περίγραμμα ή δακτύλιος (δεξιά πλευρά), βάθος κάτω από το δέρμα, μέγιστο πάχος, πλάτος λέπτυνσης στις άκρες, βήμα πλέγματος, τένοντας(u,v)]
// front: (x,y) με ακτίνες από εμπρός · back: (x,y) από πίσω · side: (z,y) από το πλάι · top: (x,z) από πάνω. Μονάδες: μέτρα.
// Ορθός κοιλιακός: πλάθεται πάνω στην πραγματική επιφάνεια του έξω λοξού και του θώρακα (σαν να έχει ανοιχτεί η θήκη του), όχι κάτω από το δέρμα.
// Επιστρέφει προβολή (u=|x|, v=y, πλευρά) → {p,n} για το patchGeo· off: απόσταση από την επιφάνεια.
const partGeo=re=>{ const pos=[], idx=[]; for(const p of META.parts){ if(!re.test(p[1])) continue; const o=pos.length/3; for(let k=0;k<p[4]*3;k++) pos.push(deq(p[3]*3+k,k%3)); for(let k=0;k<p[6];k++) idx.push(QI[p[5]+k]+o); }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setIndex(idx); g.computeBoundsTree(); return g; };
function frontWall(off){ const cache={}, st=0.004, V0=0.88, nv=106, nu=32; let geo=null; return (u,v,sg)=>(cache[sg]||(cache[sg]=build(sg)))(u,v);
  function build(sg){ geo=geo||partGeo(/external oblique$|\brib$|costal cartilage|xiphoid|body of sternum/i); const ray=new THREE.Ray(), N=nu*nv; let a=new Float32Array(N).fill(NaN);
    for(let j=0;j<nv;j++) for(let i=0;i<nu;i++){ ray.set(new THREE.Vector3(sg*i*st,V0+j*st,0.3),new THREE.Vector3(0,0,-1)); const h=geo.boundsTree.raycastFirst(ray,THREE.DoubleSide); if(h&&h.distance<0.27) a[j*nu+i]=0.3-h.distance; }
    // κενά: πρώτα από τον πλησιέστερο γείτονα στην ίδια σειρά, μετά διάχυση
    const raw=a.slice(), bad=[]; let mean=0,cn=0; for(const x of a) if(x===x){ mean+=x; cn++; } mean/=cn||1;
    for(let k=0;k<N;k++){ if(raw[k]===raw[k]) continue; const i=k%nu, j=k-i; let v=mean; for(let r=1;r<nu;r++){ const l=i-r>=0?raw[j+i-r]:NaN, q=i+r<nu?raw[j+i+r]:NaN; if(l===l){ v=l; break; } if(q===q){ v=q; break; } } a[k]=v; bad.push(k); }
    const nb=k=>{ const i=k%nu, j=k/nu|0; return [i?k-1:k+1,i<nu-1?k+1:k,j?k-nu:k,j<nv-1?k+nu:k]; };
    for(let r=0;r<120;r++) for(const k of bad){ const q=nb(k); a[k]=(a[q[0]]+a[q[1]]+a[q[2]]+a[q[3]])/4; }
    { const o=a.slice(); for(let k=0;k<N;k++){ const q=nb(k); a[k]=Math.max(o[k],o[q[0]],o[q[1]],o[q[2]],o[q[3]]); } }
    for(let r=0;r<4;r++){ const o=a.slice(); for(let k=0;k<N;k++){ const q=nb(k); a[k]=o[k]*0.4+(o[q[0]]+o[q[1]]+o[q[2]]+o[q[3]])*0.15; } }
    const at=(u,v)=>{ const p=Math.max(0,Math.min(nu-1.001,Math.abs(u)/st)), q=Math.max(0,Math.min(nv-1.001,(v-V0)/st)), i=p|0, j=q|0, x=p-i, y=q-j, k=j*nu+i; return (a[k]*(1-x)+a[k+1]*x)*(1-y)+(a[k+nu]*(1-x)+a[k+nu+1]*x)*y; };
    return (u,v)=>{ const e=0.002, n=new THREE.Vector3(-sg*(at(u+e,v)-at(u-e,v))/(2*e),-(at(u,v+e)-at(u,v-e))/(2*e),1).normalize(); return {p:new THREE.Vector3(sg*u,v,at(u,v)).addScaledVector(n,off),n}; }; } }
// κατεύθυνση ινών (du,dv): front u=|x|, cyl u = γωνία γύρω από τον κορμό (0 = μέση γραμμή εμπρός) × ακτίνα WR
const WZ=-0.01, WR=0.13, wallFib={'Ορθός κοιλιακός':['front',0,1],'Έσω λοξός κοιλιακός':['cyl',-0.72,0.69],'Εγκάρσιος κοιλιακός':['cyl',1,0]}, wallA=(x,z)=>Math.atan2(Math.abs(x),z-WZ)*180/Math.PI;
const RECI=[1.062,1.126,1.188], reci=(u,v)=>{ let m=0; RECI.forEach((y,k)=>{ const c=y+0.0022*Math.sin(u*210+k*2.1)+0.0012*Math.sin(u*520+k), e=Math.exp(-(((v-c)/0.0030)**2))*(k===0?sst(0.075,0.05,u):1); m=Math.max(m,e); }); return m; };
const PATCH={
 'Ορθός κοιλιακός':[frontWall(0.0012),[[-0.0004,0.895],[0.022,0.9],[0.036,0.94],[0.052,1.0],[0.066,1.08],[0.074,1.16],[0.078,1.225],[0.07,1.249],[0.05,1.252],[0.03,1.247],[0.016,1.24],[0.008,1.236],[-0.0004,1.235]],0,(u,v)=>0.0042*(1-0.6*reci(u,v))*sst(0.004,0.018,u),0.012,0.003,(u,v)=>Math.max(reci(u,v)*0.95,sst(0.0085,0.0055,u),sst(0.918,0.900,v))],
 'Στερνικός (παραλλαγή)':['front',[[0.019,1.347],[0.025,1.347],[0.037,1.29],[0.043,1.243],[0.039,1.229],[0.031,1.234],[0.026,1.29]],0.0008,0.002,0.006,0.003,null],
};
function polySD(P,u,v){ let d=1e9, ins=false; for(let i=0,j=P.length-1;i<P.length;j=i++){ const [ax,ay]=P[j],[bx,by]=P[i];
    if(((ay>v)!==(by>v))&&(u<(bx-ax)*(v-ay)/(by-ay)+ax)) ins=!ins;
    const ex=bx-ax, ey=by-ay, t=Math.max(0,Math.min(1,((u-ax)*ex+(v-ay)*ey)/(ex*ex+ey*ey))); d=Math.min(d,Math.hypot(u-ax-ex*t,v-ay-ey*t)); }
  return ins?d:-d; } // θετικό μέσα: απόσταση από το περίγραμμα
function ringSD(R,u,v){ const e=(r)=>{ const x=(u-R.c[0])/r[0], y=(v-R.c[1])/r[1], k=Math.hypot(x,y); return (k-1)*Math.min(r[0],r[1]); }; let d=Math.min(-e(R.o),e(R.i)); if(R.half) d=Math.min(d,u+0.0005); return d; }
function patchGeo(def,sg){ const [proj,shape,depth,thick,taper,st,tendF]=def, onBone=typeof depth==='number'&&depth<0, dep=typeof depth==='function'?depth:()=>depth, G_=onBone?BNG:SK.geo, bvh=G_.boundsTree||(G_.computeBoundsTree(),G_.boundsTree);
  const sd=Array.isArray(shape)?(u,v)=>polySD(shape,u,v):(u,v)=>ringSD(shape,u,v);
  const pts=Array.isArray(shape)?shape:[[shape.c[0]-shape.o[0],shape.c[1]-shape.o[1]],[shape.c[0]+shape.o[0],shape.c[1]+shape.o[1]]];
  let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9; pts.forEach(([u,v])=>{ u0=Math.min(u0,u); u1=Math.max(u1,u); v0=Math.min(v0,v); v1=Math.max(v1,v); }); if(!Array.isArray(shape)&&shape.half) u0=0;
  const nu=Math.ceil((u1-u0)/st)+1, nv=Math.ceil((v1-v0)/st)+1, ray=new THREE.Ray(), nA=new THREE.Vector3(), nB=new THREE.Vector3(), nC=new THREE.Vector3(), pA=new THREE.Vector3(), pB=new THREE.Vector3(), pC=new THREE.Vector3(), nrm=new THREE.Vector3();
  const SP=G_.attributes.position, SN=G_.attributes.normal;
  const top=[], bot=[], tnd=[], id=new Int32Array(nu*nv).fill(-1);
  for(let j=0;j<nv;j++) for(let i=0;i<nu;i++){ let u=u0+i*st, v=v0+j*st, d=sd(u,v); if(d<-st*1.5) continue;
    if(d<0){ for(let it=0;it<3&&d<0;it++){ const e=1e-4, gu=(sd(u+e,v)-sd(u-e,v))/(2*e), gv=(sd(u,v+e)-sd(u,v-e))/(2*e), g=Math.hypot(gu,gv)||1; u-=gu/g*d; v-=gv/g*d; d=sd(u,v); } d=0; } // οι κορυφές έξω από το περίγραμμα πάνε πάνω του: λεία άκρη
    let h; if(typeof proj==='function'){ const q=proj(u,v,sg); if(!q) continue; h={point:q.p}; nrm.copy(q.n); ray.direction.copy(q.n).negate(); } else {
    if(proj==='front') ray.set(new THREE.Vector3(sg*u,v,1),new THREE.Vector3(0,0,-1)); else if(proj==='back') ray.set(new THREE.Vector3(sg*u,v,-1),new THREE.Vector3(0,0,1));
    else if(proj==='side') ray.set(new THREE.Vector3(sg*1,v,u),new THREE.Vector3(-sg,0,0)); else ray.set(new THREE.Vector3(sg*u,0.12,v),new THREE.Vector3(0,-1,0));
    h=bvh.raycastFirst(ray,THREE.DoubleSide); if(!h) continue; const f=h.face;
    [[pA,nA,f.a],[pB,nB,f.b],[pC,nC,f.c]].forEach(([p,n,k])=>{ p.fromBufferAttribute(SP,k); n.fromBufferAttribute(SN,k); });
    THREE.Triangle.getInterpolation(h.point,pA,pB,pC,nA,nB,nC,nrm); nrm.normalize(); if(nrm.dot(ray.direction)>0) nrm.negate(); }
    const w=Math.max(0,Math.min(1,d/taper)), th=(typeof thick==='function'?thick(u,v):thick)*(0.12+0.88*w*w*(3-2*w));
    id[j*nu+i]=top.length; const dp=dep(u,v); if(onBone){ top.push(h.point.clone().addScaledVector(nrm,-dp+th)); bot.push(h.point.clone().addScaledVector(nrm,-dp)); } else { top.push(h.point.clone().addScaledVector(nrm,-dp)); bot.push(h.point.clone().addScaledVector(nrm,-dp-th)); } tnd.push(tendF?Math.max(0,Math.min(1,tendF(u,v))):0); }
  const cin=(i,j)=>i>=0&&j>=0&&i<nu-1&&j<nv-1&&[id[j*nu+i],id[j*nu+i+1],id[(j+1)*nu+i],id[(j+1)*nu+i+1]].every(x=>x>=0)&&sd(u0+(i+0.5)*st,v0+(j+0.5)*st)>-st*0.75;
  const n=top.length, pos=new Float32Array(n*6), idx=[], tend=new Float32Array(n*2);
  for(let k=0;k<n;k++){ pos.set(top[k].toArray(),3*k); pos.set(bot[k].toArray(),3*(n+k)); tend[k]=tend[n+k]=tnd[k]; }
  // σωστή φορά τριγώνων: η πάνω όψη κοιτάζει προς τα έξω (αντίθετα από την ακτίνα)
  const tri=(a,b,c)=>idx.push(a,b,c);
  for(let j=0;j<nv-1;j++) for(let i=0;i<nu-1;i++){ if(!cin(i,j)) continue; const a=id[j*nu+i], b=id[j*nu+i+1], c=id[(j+1)*nu+i], d=id[(j+1)*nu+i+1];
    tri(a,b,d); tri(a,d,c); tri(n+a,n+d,n+b); tri(n+a,n+c,n+d);
    // τοιχώματα στα όρια
    if(!cin(i,j-1)) { tri(a,n+a,n+b); tri(a,n+b,b); } if(!cin(i,j+1)) { tri(c,n+d,n+c); tri(c,d,n+d); }
    if(!cin(i-1,j)) { tri(a,n+c,n+a); tri(a,c,n+c); } if(!cin(i+1,j)) { tri(b,n+b,n+d); tri(b,n+d,d); } }
  if(idx.length<60) return null;
  { const a=idx[0],b=idx[1],c=idx[2], A=top[a], e1=top[b].clone().sub(A), e2=top[c].clone().sub(A); if(e1.cross(e2).dot(ray.direction)>0) for(let k=0;k<idx.length;k+=3){ const t=idx[k+1]; idx[k+1]=idx[k+2]; idx[k+2]=t; } }
  // μη αναφερόμενες κορυφές δεν πειράζουν· άκρα για συμβατότητα
  const C=new THREE.Vector3(); top.forEach(p=>C.add(p)); C.multiplyScalar(1/n);
  return {pos, idx, A:C.clone(), B:C.clone(), tend, patch:true}; }
// Πραγματικά πλέγματα του BodyParts3D 3.0 για μύες που παλιότερα ήταν σχηματικοί (τύπος 'sm' στο anatomy2.json, όνομα «μυς|πλευρά»), με τους τένοντές τους (x,y,z)→0–1
const RTEND={ // πλατύς: οσφυονωτιαία απονεύρωση και ο τένοντας προς το βραχιόνιο
 'Πλατύς ραχιαίος':(x,y,z)=>Math.max(sst(0.012,-0.012,x-(y>1.2?0.016:0.016+Math.min(1,(1.2-y)/0.225)*0.085)),sst(0.166,0.174,x)),
 'Έσω λοξός κοιλιακός':(x,y,z)=>sst(50,40,wallA(x,z)), 'Εγκάρσιος κοιλιακός':(x,y,z)=>Math.max(sst(46,36,wallA(x,z)+14*(1-Math.cos((y-1.07)*9))),sst(118,128,wallA(x,z))),
 'Βραχύς εκτείνων τους δακτύλους (ποδιού)':(x,y,z)=>sst(0.066,0.080,z)};
function realGeo(name,sg){ const p=META.parts.find(q=>q[2]==='sm'&&q[1]===name+'|'+sg); if(!p) return null; const [, , ,pv,pn,pi,pc]=p, pos=new Float32Array(pn*3), T=RTEND[name], tend=T?new Float32Array(pn):null, C=new THREE.Vector3();
  for(let k=0;k<pn;k++){ const x=deq((pv+k)*3,0), y=deq((pv+k)*3+1,1), z=deq((pv+k)*3+2,2); pos[3*k]=x; pos[3*k+1]=y; pos[3*k+2]=z; C.x+=x/pn; C.y+=y/pn; C.z+=z/pn; if(T) tend[k]=T(Math.abs(x),y,z); }
  return {pos, idx:QI.subarray(pi,pi+pc), A:C, B:C.clone(), tend, patch:true, src:META.parts.indexOf(p)}; }
// Κυκλικοί μύες γύρω από σωλήνα (π.χ. έσω σφιγκτήρας του πρωκτού): μισός παχύς δακτύλιος για κάθε πλευρά, από το P0 στο P1
function halfTube(sg,P0,P1,ri,ro,seg=10,ns=8){ const A=v3(P0),B=v3(P1),ax=B.clone().sub(A),L=ax.length(); ax.normalize(); const ex=new THREE.Vector3(1,0,0).addScaledVector(ax,-ax.x).normalize(), ey=new THREE.Vector3().crossVectors(ax,ex);
  const pos=[], idx=[], vi=(i,j,k)=>(i*(ns+1)+j)*2+k;
  for(let i=0;i<=seg;i++){ const t=i/seg, c=A.clone().addScaledVector(ax,t*L), sh=Math.sin(Math.PI*Math.min(1,Math.max(0,t*1.15)))**0.35;
    for(let j=0;j<=ns;j++){ const a=-Math.PI/2+Math.PI*j/ns, d=ex.clone().multiplyScalar(sg*Math.cos(a)).addScaledVector(ey,Math.sin(a));
      for(const r of [ri,ri+(ro-ri)*Math.max(0.15,sh)]) pos.push(...c.clone().addScaledVector(d,r).toArray()); } }
  const q=(a,b,c,d)=>idx.push(a,b,c,a,c,d);
  for(let i=0;i<seg;i++) for(let j=0;j<ns;j++){ q(vi(i,j,1),vi(i+1,j,1),vi(i+1,j+1,1),vi(i,j+1,1)); q(vi(i,j,0),vi(i,j+1,0),vi(i+1,j+1,0),vi(i+1,j,0)); }
  for(let i=0;i<seg;i++) for(const j of [0,ns]) (j?q:(a,b,c,d)=>q(d,c,b,a))(vi(i,j,0),vi(i+1,j,0),vi(i+1,j,1),vi(i,j,1));
  for(const i of [0,seg]) for(let j=0;j<ns;j++) (i?q:(a,b,c,d)=>q(d,c,b,a))(vi(i,j,0),vi(i,j,1),vi(i,j+1,1),vi(i,j+1,0));
  if(sg<0) for(let k=0;k<idx.length;k+=3){ const t=idx[k+1]; idx[k+1]=idx[k+2]; idx[k+2]=t; }
  return {pos:new Float32Array(pos), idx, A, B, patch:true}; }
// Τένοντας κατάφυσης για τα φύλλα (π.χ. πλατύς ραχιαίος): πεπλατυσμένη ταινία κατά μήκος καμπύλης (δεξιά πλευρά, x→sg·x).
// Πλάτος κατά τον άξονα y (κατακόρυφο), πάχος κάθετα. Επιστρέφει {pos,idx,tend} για να ενωθεί με το φύλλο.
function ribbonGeo(sg,P,w,t,seg=24,ns=10){ const C=new THREE.CatmullRomCurve3(P.map(q=>new THREE.Vector3(sg*q[0],q[1],q[2]))), pos=[], idx=[];
  for(let i=0;i<=seg;i++){ const u=i/seg, c=C.getPointAt(u), T=C.getTangentAt(u), W=new THREE.Vector3(0,1,0).addScaledVector(T,-T.y).normalize(), N=new THREE.Vector3().crossVectors(T,W).normalize(), ww=w*(1-0.35*Math.sin(Math.PI*u));
    for(let j=0;j<ns;j++){ const a=2*Math.PI*j/ns; pos.push(...c.clone().addScaledVector(W,ww/2*Math.cos(a)).addScaledVector(N,t/2*Math.sin(a)).toArray()); } }
  for(let i=0;i<seg;i++) for(let j=0;j<ns;j++){ const a=i*ns+j, b=i*ns+(j+1)%ns, c=a+ns, d=b+ns; idx.push(a,c,d,a,d,b); }
  const n=pos.length/3, cap=(i,f)=>{ const ci=pos.length/3, c=C.getPointAt(i/seg); pos.push(...c.toArray()); for(let j=0;j<ns;j++){ const a=i*ns+j, b=i*ns+(j+1)%ns; f?idx.push(ci,a,b):idx.push(ci,b,a); } };
  cap(0,true); cap(seg,false);
  if(sg<0) for(let k=0;k<idx.length;k+=3){ const q=idx[k+1]; idx[k+1]=idx[k+2]; idx[k+2]=q; }
  return {pos:new Float32Array(pos), idx, tend:new Float32Array(pos.length/3).fill(1)}; }
// Ο πλατύς ραχιαίος περνά κάτω και μπροστά από τον μείζονα στρογγύλο και καταφύεται στο έδαφος της αύλακας του δικεφάλου (βραχιόνιο).
const TUBE={'Έσω σφιγκτήρας του πρωκτού':[[0,0.838,-0.0745],[0,0.868,-0.0665],0.0045,0.0085]};
// Μύες σε διαδοχικά μεσοδιαστήματα: μία άτρακτος σε κάθε ζεύγος σημείων (εγκάρσιες αποφύσεις Θ10–Ο1), ενωμένες σε έναν μυ.
const SEGS={'Μεσεγκάρσιοι θώρακα':[[[0.032,1.2114,-0.0708],[0.025,1.1895,-0.0615],[0.0207,1.1578,-0.053],[0.032,1.127,-0.0427]],0.0032,0.6]};
function segGeo(sg,P,r,flat){ const s=P.slice(1).map((q,i)=>spindleGeo([sg*P[i][0],P[i][1],P[i][2]],[sg*q[0],q[1],q[2]],r,flat,[0,0,-1])), pos=new Float32Array(s.reduce((n,g)=>n+g.pos.length,0)); let o=0;
  for(const g of s){ pos.set(g.pos,o); o+=g.pos.length; } return {pos, idx:Array.from({length:o/3},(_,i)=>i), A:s[0].A, B:s[s.length-1].B}; }
// Λεπτοί μύες που ακολουθούν καμπύλη επιφάνεια: ταινία [σημεία, πλάτος, πάχος].
const RIBN={'Εγκάρσιος του αυχένα (παραλλαγή)':[[[0.0037,1.598,-0.1159],[0.0188,1.5965,-0.115],[0.0355,1.594,-0.1065],[0.0488,1.591,-0.0938],[0.0598,1.588,-0.0795],[0.067,1.586,-0.055]],0.009,0.0018]};
/* ---------- Πρόσωπο: οι μύες πλάθονται πάνω στο κρανίο ----------
   Κυλινδρικός χάρτης του κεφαλιού (γωνία θ από μπροστά προς το αυτί, ύψος y): ακτίνα του οστού και του δέρματος, με γεμισμένα τα ανοίγματα
   (κόγχες, στόμα, βλέφαρα) και λεία επιφάνεια. Κάθε μυς είναι λείο φύλλο ανάμεσά τους: f=0 πάνω στο οστό, f=1 κάτω από το δέρμα. */
const HM={}, HM_Y0=1.484, HM_DY=0.003, HM_NY=78, HM_DT=2.5*Math.PI/180, HM_NT=73;
function headMap(sg){ if(HM[sg]) return HM[sg]; const ray=new THREE.Ray(), D=new THREE.Vector3(), N=HM_NT*HM_NY;
  const cast=(g,lo)=>{ const b=g.boundsTree||(g.computeBoundsTree(),g.boundsTree), a=new Float32Array(N).fill(NaN);
    for(let j=0;j<HM_NY;j++) for(let i=0;i<HM_NT;i++){ const t=i*HM_DT, y=HM_Y0+j*HM_DY; D.set(sg*Math.sin(t),0,Math.cos(t)); ray.set(new THREE.Vector3(D.x*0.3,y,D.z*0.3),D.clone().negate());
      const h=b.raycastFirst(ray,THREE.DoubleSide); if(h&&h.distance<0.3-lo) a[j*HM_NT+i]=0.3-h.distance; } return a; };
  // κενά: τα γεμίζουν οι γείτονές τους· μετά λείανση
  const fill=(a,it,ref)=>{ const bad=[]; let n=0,s=0; for(const x of a) if(x===x){ n++; s+=x; } for(let k=0;k<N;k++) if(a[k]!==a[k]){ bad.push(k); a[k]=ref?ref[k]-0.006:s/n; }
    const nb=k=>{ const i=k%HM_NT, j=(k-i)/HM_NT; return [i?k-1:k+1,i<HM_NT-1?k+1:k-1,j?k-HM_NT:k,j<HM_NY-1?k+HM_NT:k]; };
    for(let r=0;r<160;r++) for(const k of bad){ const q=nb(k); a[k]=(a[q[0]]+a[q[1]]+a[q[2]]+a[q[3]])/4; }
    for(let r=0;r<it;r++){ const c=a.slice(); for(let k=0;k<N;k++){ const q=nb(k); a[k]=c[k]*0.4+(c[q[0]]+c[q[1]]+c[q[2]]+c[q[3]])*0.15; } } return a; };
  const s0=cast(SK.geo,0.03), s=fill(s0.slice(),2), b=cast(BNG,0.02); for(let k=0;k<N;k++) if(b[k]===b[k]&&s[k]-b[k]>0.015) b[k]=NaN; const raw=b.slice(); fill(b,2,s);
  for(let k=0;k<N;k++){ for(const n of [k,k-1,k+1,k-HM_NT,k+HM_NT]) if(raw[n]===raw[n]&&raw[n]-b[k]<0.004) b[k]=Math.max(b[k],raw[n]-(n===k?0:0.0004)); s[k]=Math.max(s[k],b[k]+0.0028); } // το οστό δεν περνά ποτέ μέσα από τον μυ
  // κροταφική γραμμή: μικρές προεξοχές ανάμεσα στα σημεία του πλέγματος (δεύτερη δειγματοληψία στα κέντρα των κελιών)
  for(let j=38;j<70;j++) for(let i=1;i<48;i++){ const t=(i+0.5)*HM_DT; D.set(sg*Math.sin(t),0,Math.cos(t)); ray.set(new THREE.Vector3(D.x*0.3,HM_Y0+(j+0.5)*HM_DY,D.z*0.3),D.clone().negate()); const h=BNG.boundsTree.raycastFirst(ray,THREE.DoubleSide);
    if(h) for(const k of [j*HM_NT+i,j*HM_NT+i+1,(j+1)*HM_NT+i,(j+1)*HM_NT+i+1]){ const r=0.3-h.distance; if(r-b[k]<0.004) b[k]=Math.max(b[k],r); s[k]=Math.max(s[k],b[k]+0.0028); } }
  const at=(a,t,y)=>{ const u=Math.max(0,Math.min(HM_NT-1.001,Math.abs(t)/HM_DT)), v=Math.max(0,Math.min(HM_NY-1.001,(y-HM_Y0)/HM_DY)), i=u|0, j=v|0, p=u-i, q=v-j, k=j*HM_NT+i;
    return (a[k]*(1-p)+a[k+1]*p)*(1-q)+(a[k+HM_NT]*(1-p)+a[k+HM_NT+1]*p)*q; };
  // χάρτης επιφάνειας (διπλή ανάλυση): ό,τι έχει ήδη πλαστεί. Κάθε επόμενος μυς απλώνεται πάνω του αντί να τον κόβει
  const TT=HM_NT*2-1, TY=HM_NY*2-1, tp=new Float32Array(TT*TY), tb=new Float32Array(TT*TY); for(let j=0;j<TY;j++) for(let i=0;i<TT;i++) tp[j*TT+i]=at(b,i*HM_DT/2,HM_Y0+j*HM_DY/2);
  const eye=new THREE.Vector3(...EYE), M={ s0, tp,
    top(t,y){ const u=Math.max(0,Math.min(TT-1.001,t/HM_DT*2)), v=Math.max(0,Math.min(TY-1.001,(y-HM_Y0)/HM_DY*2)), i=u|0, j=v|0, p=u-i, q=v-j, k=j*TT+i; return at(b,t,y)+(tb[k]*(1-p)+tb[k+1]*p)*(1-q)+(tb[k+TT]*(1-p)+tb[k+TT+1]*p)*q; },
    // R: μέση επιφάνεια του νέου φύλλου, h: τοπικό πάχος
    over(t,y,R,h,w=1){ return R+w*Math.max(0,Math.min(0.006,M.top(t,y)+0.0002+0.3*h-R)); },
    add(L){ for(const [t,y,r] of L){ const a=Math.round(Math.abs(t)/HM_DT*2), c=Math.round((y-HM_Y0)/HM_DY*2); if(a>=0&&a<TT&&c>=0&&c<TY) tp[c*TT+a]=Math.max(tp[c*TT+a],r); }
      // λείο υπόστρωμα για τους επόμενους: το πάχος πάνω από το οστό, απλωμένο κατά ένα κελί και λειασμένο
      for(let k=0;k<tb.length;k++) tb[k]=tp[k]-at(b,(k%TT)*HM_DT/2,HM_Y0+((k/TT)|0)*HM_DY/2);
      for(let n=0;n<5;n++){ const c=tb.slice(); for(let j=0;j<TY;j++) for(let i=0;i<TT;i++){ let m=0, w=0; for(let y=-1;y<=1;y++) for(let x=-1;x<=1;x++){ const v=c[Math.max(0,Math.min(TY-1,j+y))*TT+Math.min(TT-1,Math.abs(i+x))]; m=Math.max(m,v); w+=v; } tb[j*TT+i]=n?w/9:m; } } },
    r(t,y,f){ const B=at(b,t,y)+0.0006, S=at(s,t,y)-0.0012; let r=B+f*(S-B);
      // πάνω από τον βολβό του ματιού (τα βλέφαρα τον σκεπάζουν)
      D.set(Math.sin(t),0,Math.cos(t)); const dy=y-eye.y, c=D.x*eye.x+D.z*eye.z, d2=eye.x*eye.x+eye.z*eye.z-c*c+dy*dy, R=EYER+0.0014, e=d2<R*R?c+Math.sqrt(R*R-d2):c-3*(Math.sqrt(d2)-R); if(e>r-0.02) r=0.5*(r+e+Math.sqrt((r-e)*(r-e)+9e-6)); return r; },
    p(t,y,r){ return new THREE.Vector3(sg*r*Math.sin(t),y,r*Math.cos(t)); },
    th(x,y){ if(x>=1) return x*Math.PI/180; let t=0; for(let i=0;i<12;i++) t=Math.asin(Math.min(0.99,x/at(s,t,y))); return t; } };
  return HM[sg]=M; }
const EYE=[0.0300,1.5962,0.0508], EYER=0.0129; // κέντρο και ακτίνα του βολβού (σκληρός χιτώνας του μοντέλου)
const crv=(L,t)=>{ const n=L.length-1; if(n<1) return L[0]; const x=t*n, i=Math.min(n-1,x|0), u=x-i, a=L[Math.max(0,i-1)], b=L[i], c=L[i+1], d=L[Math.min(n,i+2)]; return b+0.5*u*(c-a+u*(2*a-5*b+4*c-d+u*(3*(b-c)+d-a))); };
// κλειστό φύλλο: διατομή-φακός (παχύ στη μέση, μηδέν στις άκρες) από συνάρτηση at(u, s∈[-1,1], h∈[-1,1]) → σημείο
function lensGeo(sg,nu,ns,at,ring,flat,lay){ const pos=[], idx=[], m=2*ns; for(let i=0;i<=nu;i++) for(let k=0;k<m;k++){ const a=Math.PI*k/ns; pos.push(...at(i/nu,Math.cos(a),Math.sin(a)).toArray()); }
  const q=(a,b,c,d)=>sg>0?idx.push(a,c,b,b,c,d):idx.push(a,b,c,b,d,c);
  for(let i=0;i<nu;i++) for(let k=0;k<m;k++){ const k1=(k+1)%m; q(i*m+k,i*m+k1,(i+1)*m+k,(i+1)*m+k1); }
  if(!ring&&!flat) for(const i of [0,nu]){ const o=i*m; for(let k=0;k<ns-1;k++){ const a=o+k, b=o+k+1, c=o+(m-k)%m, d=o+m-k-1; i?q(a,b,c,d):q(b,a,d,c); } }
  // φορά τριγώνων προς τα έξω (θετικός όγκος)
  { let V=0; const p=k=>[pos[3*k],pos[3*k+1]-1.6,pos[3*k+2]]; for(let k=0;k<idx.length;k+=3){ const [a,b,c]=[p(idx[k]),p(idx[k+1]),p(idx[k+2])]; V+=a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0]); }
    if(flat){ const v=k=>new THREE.Vector3(...p(k)), [a,b,c]=[idx[3*ns],idx[3*ns+1],idx[3*ns+2]].map(v), n=b.clone().sub(a).cross(c.clone().sub(a)); V=n.x*a.x+n.z*a.z; } // ανοιχτό στη μέση γραμμή: φορά από την πάνω όψη
    if(V<0) for(let k=0;k<idx.length;k+=3){ const t=idx[k+1]; idx[k+1]=idx[k+2]; idx[k+2]=t; } }
  const C=new THREE.Vector3(); for(let k=0;k<pos.length;k+=3) C.add(new THREE.Vector3(pos[k],pos[k+1],pos[k+2])); C.multiplyScalar(3/pos.length);
  const out={pos:new Float32Array(pos), idx, A:C.clone(), B:C, patch:true}; if(!lay) return out;
  // lay(u,s) → [θέση εγκάρσια στις ίνες, κατά μήκος (m), τένοντας 0–1, απόσταση από την άκρη 0–1]. Κάθετες μόνο από την πάνω όψη: χωρίς σκούρο περίγραμμα στις άκρες
  const n=pos.length/3, nb=(nu+1)*m, fco=new Float32Array(3*n), tend=new Float32Array(n), edg=new Uint8Array(n).fill(255), nrm=new Float32Array(3*n), fd=new Float32Array(3*n), P=k=>new THREE.Vector3(pos[3*k],pos[3*k+1],pos[3*k+2]);
  for(let v=0;v<n;v++){ const b=v<nb?v:(v-nb<m?v-nb:nu*m+v-nb-m), i=(b/m)|0, k=b%m, kt=k<=ns?k:m-k, L=lay(i/nu,Math.cos(Math.PI*k/ns)); fco[3*v]=L[0]; fco[3*v+2]=L[1]; tend[v]=L[2]; edg[v]=Math.round(255*Math.max(0,Math.min(1,L[3])));
    const Q=a=>{ if(ring) return P((a+nu)%nu*m+kt); if(!flat) return P(Math.max(0,Math.min(nu,a))*m+kt); const o=a<0?-a:a>nu?2*nu-a:a, z=P(o*m+kt); if(o!==a) z.x=-z.x; return z; }, k0=Math.max(0,kt-2), k1=Math.min(ns,kt+2), f=Q(i+2).sub(Q(i-2)), N=f.clone().cross(P(i*m+k1).sub(P(i*m+k0))).normalize();
    if(N.x*pos[3*v]+N.z*pos[3*v+2]<0) N.negate(); if(flat&&(i===0||i===nu)) N.setX(0).normalize(); if(k>ns) N.negate(); f.normalize(); if(flat&&sg<0) f.negate(); nrm.set(N.toArray(),3*v); fd.set(f.toArray(),3*v); }
  return Object.assign(out,{fco,tend,edg,nrm,fd}); }
const sst=(a,b,x)=>{ x=Math.max(0,Math.min(1,(x-a)/(b-a))); return x*x*(3-2*x); };
// [σημεία του άξονα (x σε μέτρα ή γωνία σε μοίρες, y), πλάτη, βάθη f, πάχος, εκτός κουίζ, μόνο κατά βάθος f (δεν απλώνεται στους από κάτω)]
const FACE={ // ορόσημα του μοντέλου: βλεφαρική σχισμή y 1.597, στοματική σχισμή y 1.535, κάτω χείλος της γνάθου y 1.505, ζυγωματικό τόξο y 1.58
 'Μετωπιαίος':[[[20.5,1.607],[23,1.655],[30,1.704]],[0.056,0.060,0.050],[0.5,0.42,0.42],0.0020],
 'Κροταφίτης':[[[82,1.682],[77,1.642],[66,1.602],[59,1.572]],[0.082,0.080,0.046,0.018],[0.2,0.25,0.3,0.2],0.0042],
 'Μασητήρας':[[[56,1.585],[65,1.551],[75,1.511]],[0.036,0.039,0.031],[0.3,0.65,0.75],0.0080],
 'Κροταφοβρεγματικός':[[[82,1.626],[78,1.652],[73,1.683]],[0.010,0.024,0.034],[0.4,0.4,0.4],0.0013,1],
 'Ινιακός':[[[154,1.597],[153,1.622],[156,1.660]],[0.050,0.062,0.058],[0.45,0.6,0.5],0.0024,1],
 'Πρόσθιος ωτιαίος':[[[68,1.612],[78,1.606],[89,1.601]],[0.015,0.011,0.006],[0.4,0.4,0.6],0.0014,1],
 'Άνω ωτιαίος':[[[102,1.664],[99,1.637],[96,1.609]],[0.044,0.027,0.010],[0.4,0.4,0.6],0.0013,1],
 'Οπίσθιος ωτιαίος':[[[127,1.590],[106,1.588]],[0.010,0.008],[0.6,0.9],0.0016,1],
 'Μείζων ζυγωματικός':[[[0.054,1.573],[0.042,1.556],[0.0225,1.5360]],[0.012,0.011,0.008],[0.4,0.75,0.85],0.0034,1],
 'Ελάσσων ζυγωματικός':[[[0.041,1.578],[0.031,1.563],[0.0195,1.541]],[0.010,0.009,0.007],[0.4,0.7,0.8],0.0024,1],
 'Ανελκτήρας του άνω χείλους':[[[0.027,1.580],[0.0225,1.565],[0.0170,1.541]],[0.019,0.015,0.011],[0.5,0.68,0.8],0.0024,1],
 'Ανελκτήρας του άνω χείλους και του πτερυγίου της ρινός':[[[0.0120,1.590],[0.0155,1.573],[0.0158,1.544]],[0.005,0.007,0.008],[0.6,0.9,0.95],0.0018,1],
 'Ανελκτήρας της γωνίας του στόματος':[[[0.0245,1.569],[0.0236,1.5365]],[0.014,0.008],[0.2,0.3],0.0022,1],
 'Βυκανητής':[[[60,1.546],[37,1.542],[0.0240,1.536]],[0.032,0.028,0.013],[0.45,0.5,0.6],0.0026,1],
 'Γελαστήριος':[[[57,1.532],[37,1.534],[0.0225,1.5353]],[0.016,0.011,0.007],[0.95,0.95,0.9],0.0014,1],
 'Καταστολέας της γωνίας του στόματος':[[[0.0270,1.507],[0.0292,1.521],[0.0235,1.5352]],[0.023,0.014,0.008],[0.1,0.7,0.8],0.0024,1],
 'Καταστολέας του κάτω χείλους':[[[0.0165,1.506],[0.0140,1.516],[0.0120,1.524]],[0.018,0.018,0.014],[0.1,0.5,0.35],0.0022,1],
 'Γενειακός':[[[0.0050,1.521],[0.0060,1.505]],[0.008,0.012],[0.35,0.75],0.0030,1],
 'Ρινικός':null, // δες nasalisGeo
 'Καταστολέας του ρινικού διαφράγματος':[[[0.0035,1.547],[0.0022,1.558]],[0.004,0.003],[0.3,0.5],0.0016,1],
 'Πυραμοειδής της ρινός':[[[0.0042,1.592],[0.0050,1.606],[0.0062,1.624]],[0.007,0.009,0.012],[0.6,0.7,0.55],0.0016,1],
 'Επισκύνιος':[[[0.0090,1.611],[0.0200,1.616],[0.0320,1.620]],[0.008,0.007,0.005],[0.15,0.25,0.35],0.0024,1],
 'Καταστολέας του φρυδιού':[[[0.0100,1.5965],[0.0112,1.606],[0.0135,1.619]],[0.0035,0.0055,0.007],[0.4,0.5,0.6],0.0016,1],
 'Εγκάρσιος του γενείου (παραλλαγή)':[[[0.0260,1.5095],[0.0130,1.5045],[0.0008,1.5025]],[0.007,0.006,0.005],[0.6,0.45,0.4],0.0014,1]};
// φύλλο πάνω στο κρανίο: mid(u,s) → [θ, y, ακτίνα της μέσης επιφάνειας, πάχος]· η ακτίνα λειαίνεται στο πλέγμα (χωρίς ρυτίδες από το οστό και τους μύες από κάτω)
function sheetGeo(sg,nu,ns,mid,lay,{ring,flat,free}={}){ const M=headMap(sg), w=ns+1, G=[]; for(let i=0;i<=nu;i++) for(let k=0;k<=ns;k++) G.push(mid(i/nu,Math.cos(Math.PI*k/ns)));
  const R0=G.map(g=>g[2]); let R=R0.slice(); for(let q=0;q<14;q++){ const c=R; R=c.map((x,j)=>{ const i=(j/w)|0, k=j%w, at=(a,b)=>c[(ring?(a+nu)%nu:Math.max(0,Math.min(nu,a)))*w+Math.max(0,Math.min(ns,b))]; return Math.max(R0[j],(x+at(i-1,k)+at(i+1,k)+at(i,k-1)+at(i,k+1))/5); }); } // μεμβράνη πάνω σε εμπόδιο: γεμίζει τις εσοχές, δεν βυθίζεται ποτέ
  G.forEach((g,j)=>{ g[2]=R[j]; });
  if(!free){ const L=[]; for(let i=0;i<nu;i++) for(let k=0;k<ns;k++) for(let a=0;a<1;a+=0.2) for(let b=0;b<1;b+=0.2){ const q=[0,0,0]; [[0,0,(1-a)*(1-b)],[1,0,a*(1-b)],[0,1,(1-a)*b],[1,1,a*b]].forEach(([x,y,f])=>{ const g=G[(i+x)*w+k+y]; q[0]+=g[0]*f; q[1]+=g[1]*f; q[2]+=(g[2]+0.35*g[3])*f; }); L.push(q); } M.add(L); }
  return lensGeo(sg,nu,ns,(u,s,h)=>{ const g=G[Math.round(u*nu)*w+Math.round(Math.acos(Math.max(-1,Math.min(1,s)))/Math.PI*ns)]; return M.p(g[0],g[1],g[2]+g[3]*(h>0?0.35:-0.65)*(Math.abs(h)>1e-6?1:0)); },ring,flat,lay); }
function faceGeo([P,W,F,th,noQz,flt],sg,free,ten){ const M=headMap(sg), Z=P[P.length-1], mod=Math.hypot(Z[0]-0.0235,Z[1]-1.536)<0.005, // άκρο στον κόμβο της γωνίας του στόματος: εκεί οι ίνες μπλέκονται, δεν στοιβάζονται
    T=P.map(q=>M.th(q[0],q[1])), Y=P.map(q=>q[1]), re=u=>0.35*u+0.65*(1-Math.cos(Math.PI*u))/2;
  const mid=(u0_,s)=>{ const u=re(u0_), t=crv(T,u), y=crv(Y,u), f=crv(F,u), R=M.r(t,y,f), e=0.01, u0=Math.max(0,u-e), u1=Math.min(1,u+e), dx=(crv(T,u1)-crv(T,u0))*R, dy=crv(Y,u1)-crv(Y,u0), L=Math.hypot(dx,dy)||1;
    const w=crv(W,u)/2*s, t2=Math.max(0.002,t-dy/L*w/R), y2=y+dx/L*w, k=th*Math.pow(1-s*s,0.75)*(0.04+0.96*sst(0,0.28,Math.min(u,1-u))), R2=M.r(t2,y2,f);
    return [t2,y2,free||flt?R2:M.over(t2,y2,R2,k,mod?sst(0,0.3,1-u):1),k]; };
  let len=0; for(let i=0;i<24;i++) len+=Math.hypot((crv(T,(i+1)/24)-crv(T,i/24))*M.r(crv(T,i/24),crv(Y,i/24),0.5),crv(Y,(i+1)/24)-crv(Y,i/24)); const wm=Math.max(...W), [t0,t1]=ten||[0.12,0];
  // άκρα: στρογγυλεμένα (η απόσταση από το τέλος μικραίνει προς τα πλάγια) και σβήνουν μέσα στο οστό
  const lay=(u0_,s)=>{ const u=re(u0_), w=crv(W,u)/2, rd=wm*0.16*s*s*s*s, e0=u*len-rd, e1=(1-u)*len-rd, fe=Math.min(0.0110,len*0.32); return [s*wm/2*2.4,u*len,Math.max(t0?1-sst(0,t0*1.25,u):0,t1?1-sst(0,t1*1.25,1-u):0),Math.min((1-Math.abs(s))*w/Math.min(0.0035,wm*0.13),e0/fe,mod?1:e1/fe)]; };
  return Object.assign(sheetGeo(sg,28,10,mid,lay,{free}),{noQz:!!noQz}); }
// τενόντιο μέρος στην αρχή και στο τέλος (κλάσμα του μήκους)· τα υπόλοιπα έχουν μια μικρή λευκή πρόσφυση στην αρχή
const FTEN={'Μασητήρας':[0.42,0.12],'Κροταφίτης':[0.10,0.42],'Μετωπιαίος':[0,0.20],'Ινιακός':[0.22,0.42],'Κροταφοβρεγματικός':[0.02,0.42],'Πρόσθιος ωτιαίος':[0.35,0.2],'Άνω ωτιαίος':[0.35,0.12],'Οπίσθιος ωτιαίος':[0.2,0.2],'Πυραμοειδής της ρινός':[0.36,0.02],'Ρινικός':[0.08,0.40],'Γελαστήριος':[0.20,0],'Βυκανητής':[0.12,0],'Καταστολέας του φρυδιού':[0.15,0.02],'Επισκύνιος':[0.15,0.02],'Γενειακός':[0.02,0.02],'Καταστολέας του κάτω χείλους':[0.05,0],'Καταστολέας της γωνίας του στόματος':[0.08,0]};
// Σφιγκτήρες: δαχτυλίδι από το εσωτερικό άνοιγμα ως το εξωτερικό όριο (βλέφαρα· μισό δαχτυλίδι ανά πλευρά στο στόμα)
const FRING={
 'Σφιγκτήρας των βλεφάρων':{c:[0.0302,1.5962],i:[0.0125,0.0044],o:[0.0290,0.0225,0.0215,0.0205],f:[0.72,0.88],th:0.0020},
 'Σφιγκτήρας του στόματος':{c:[0,1.5350],i:[0.0205,0.0009],o:[0.0290,0.0290,0.0170,0.0160],f:[0.72,0.55],th:0.0017,half:1}};
function ringGeo({c,i,o,f,th,half},sg){ const M=headMap(sg), tc=M.th(c[0],c[1]), Rc=M.r(tc,c[1],0.8);
  const mid=(u,s)=>{ const a=half?Math.PI*(u-0.5):2*Math.PI*u, ca=Math.cos(a), sa=Math.sin(a), q=(1-s)/2, x=(ca>0?o[0]:o[1])*ca, y=(sa>0?o[2]:o[3])*sa;
    const X=i[0]*ca+(x-i[0]*ca)*q, Yy=i[1]*sa*(1-0.25*ca*ca)+(y-i[1]*sa)*q, t=half?X/Rc-0.003*Math.pow(1-ca,8):Math.max(0,tc+X/Rc), yy=c[1]+Yy, k=th*(s>0?1-s*s*s*s:Math.pow(1-s*s,1.3));
    return [t,yy,M.over(t,yy,M.r(t,yy,f[0]+(f[1]-f[0])*q),k),k]; };
  // ίνες: τόξα που ανοίγουν ελαφρά προς τα έξω (όχι τέλειοι κύκλοι)· άσπρος μόνο ο έσω βλεφαρικός σύνδεσμος
  const lay=(u,s)=>{ const q=(1-s)/2, a=half?Math.PI*(u-0.5):2*Math.PI*u, ca=Math.cos(a), sa=Math.sin(a), w=half?0.0155:0.0165; return [(q+0.16*(half?ca*ca:Math.abs(sa))+0.05*Math.sin(3*a))*w*2.4,(half?0.07*Math.abs(sa):0.10*Math.abs(((u+0.5)%1)-0.5))*3.2,half?0:0.42*sst(-0.90,-1,ca)*sst(0.7,0.1,q),(1-q)*w/(half?0.0052:0.0048)]; };
  return sheetGeo(sg,half?30:56,10,mid,lay,{ring:!half,flat:half}); }
// από το βάθος προς την επιφάνεια: με αυτή τη σειρά απλώνεται ο ένας μυς πάνω στον άλλο
const FORD=['Κροταφίτης','Βυκανητής','Μασητήρας','Ανελκτήρας της γωνίας του στόματος','Γενειακός','Καταστολέας του ρινικού διαφράγματος','Επισκύνιος','Μετωπιαίος','Ινιακός','Ρινικός','Καταστολέας του κάτω χείλους','Ανελκτήρας του άνω χείλους','Ανελκτήρας του άνω χείλους και του πτερυγίου της ρινός','Ελάσσων ζυγωματικός','Μείζων ζυγωματικός','Εγκάρσιος του γενείου (παραλλαγή)','Καταστολέας της γωνίας του στόματος','Γελαστήριος','Σφιγκτήρας του στόματος','Καταστολέας του φρυδιού','Πυραμοειδής της ρινός','Σφιγκτήρας των βλεφάρων','Κροταφοβρεγματικός','Πρόσθιος ωτιαίος','Άνω ωτιαίος','Οπίσθιος ωτιαίος'];
// μύτη: επιφάνεια λίγο κάτω από το δέρμα (με τα ρουθούνια), μπαίνει πρώτη στον χάρτη ώστε οι μύες της μύτης να απλώνονται πάνω στον χόνδρο
const NOSE=(()=>{ const na=50, ne=46, C=[0,1.566,0.082], ray=new THREE.Ray(), d=new THREE.Vector3(), bv=SK.geo.boundsTree||(headMap(1),SK.geo.boundsTree), D=[], P=[], A=[], K=[], I=[], w=na+1;
  for(let j=0;j<=ne;j++) for(let i=0;i<=na;i++){ const a=(i/na*2-1)*1.45, e=-1.0+j/ne*2.1; d.set(Math.cos(e)*Math.sin(a),Math.sin(e),Math.cos(e)*Math.cos(a)); ray.set(new THREE.Vector3(C[0]+d.x*0.036,C[1]+d.y*0.036,C[2]+d.z*0.036),d.clone().negate()); const h=bv.raycastFirst(ray,THREE.DoubleSide); D.push(h?Math.max(0.002,0.036-h.distance):0.004); }
  let S=D; for(let q=0;q<3;q++){ const c=S; S=c.map((x,k)=>{ const i=k%w, j=(k/w)|0, g=(a,b)=>c[Math.max(0,Math.min(ne,b))*w+Math.max(0,Math.min(na,a))]; return (2*x+g(i-1,j)+g(i+1,j)+g(i,j-1)+g(i,j+1))/6; }); }
  const hw=y=>crv([0.0162,0.0180,0.0172,0.0146,0.0108],Math.max(0,Math.min(1,(y-1.554)/0.038)));
  for(let j=0;j<=ne;j++) for(let i=0;i<=na;i++){ const k=j*w+i, a=(i/na*2-1)*1.45, e=-1.0+j/ne*2.1, R=Math.max(0.001,S[k]-0.0014), x=R*Math.cos(e)*Math.sin(a), y=C[1]+R*Math.sin(e), z=C[2]+R*Math.cos(e)*Math.cos(a);
    P.push([x,y,z]); A.push(sst(1.0,0.74,Math.abs(x)/hw(y))*sst(1.5945,1.586,y)*sst(1.5540,1.5575,y)*sst(0.0845,0.0880,z+0.35*Math.max(0,y-1.566))); K.push(S[k]);
    if(i<na&&j<ne) I.push(k,k+1,k+w,k+1,k+w+1,k+w); }
  // σημείο πάνω στον χόνδρο: a γωνία προς το πλάι, e προς τα πάνω (rad), o απόσταση προς τα έξω
  const at=(sg,a,e,o)=>{ const u=Math.max(0,Math.min(na-0.001,(a/1.45+1)/2*na)), v=Math.max(0,Math.min(ne-0.001,(e+1.0)/2.1*ne)), i=u|0, j=v|0, p=u-i, q=v-j, k=j*w+i, R=(S[k]*(1-p)+S[k+1]*p)*(1-q)+(S[k+w]*(1-p)+S[k+w+1]*p)*q-0.0014+o; return new THREE.Vector3(sg*R*Math.cos(e)*Math.sin(a),C[1]+R*Math.sin(e),C[2]+R*Math.cos(e)*Math.cos(a)); };
  return {P,A,I,K,na,ne,at}; })();
// ρινικός μυς: απλώνεται πάνω στον χόνδρο, από την άνω γνάθο ως την απονεύρωση στη ράχη της μύτης
function nasalisGeo(sg){ const Q=[[1.28,-0.30],[0.88,0.12],[0.05,0.52]], W=[0.36,0.54,0.50], len=0.026, w=0.009; return Object.assign(lensGeo(sg,24,8,(u,s,h)=>{ const a=crv(Q.map(q=>q[0]),u), e=crv(Q.map(q=>q[1]),u), da=crv(Q.map(q=>q[0]),Math.min(1,u+0.02))-crv(Q.map(q=>q[0]),Math.max(0,u-0.02)), de=crv(Q.map(q=>q[1]),Math.min(1,u+0.02))-crv(Q.map(q=>q[1]),Math.max(0,u-0.02)), L=Math.hypot(da,de), k=crv(W,u)/2*s, th=0.0012*Math.pow(1-s*s,0.75)*(0.1+0.9*sst(0,0.25,Math.min(u,1-u)));
    return NOSE.at(sg,Math.max(0,a-de/L*k),e+da/L*k,0.0006+th*(h>0?0.6:-0.4)*(Math.abs(h)>1e-6?1:0)); },false,false,(u,s)=>[s*w*1.2,u*len,Math.max(1-sst(0,0.12,u),1-sst(0,0.5,1-u)),Math.min((1-Math.abs(s))*w/2/0.0022,u*len/0.005,(1-u)*len/0.003+0.25)]),{noQz:true}); }
const FGEO={}; for(const n of FORD) for(const sg of [1,-1]) FGEO[n+sg]=n==='Ρινικός'?nasalisGeo(sg):FACE[n]?faceGeo(FACE[n],sg,false,FTEN[n]):ringGeo(FRING[n],sg);
// το δέρμα του προσώπου περνά πάντα λίγο πάνω από τους μύες (μετατόπιση έως λίγα χιλιοστά, λεία)
{ const TT=HM_NT*2-1, pa=SK.geo.attributes.position, dm={};
  for(const sg of [1,-1]){ const M=headMap(sg); let d=new Float32Array(HM_NT*HM_NY); const nb=(a,j,i,w)=>{ let r=w?0:-1,n=0; for(let y=-1;y<=1;y++) for(let x=-1;x<=1;x++){ const v=a[Math.max(0,Math.min(HM_NY-1,j+y))*HM_NT+Math.max(0,Math.min(HM_NT-1,Math.abs(i+x)))]; if(w){ r+=v; n++; } else r=Math.max(r,v); } return w?r/n:r; };
    const map=w=>{ const a=d.slice(); for(let j=0;j<HM_NY;j++) for(let i=0;i<HM_NT;i++) d[j*HM_NT+i]=nb(a,j,i,w); };
    for(let j=0;j<HM_NY;j++) for(let i=0;i<HM_NT;i++){ const k=j*HM_NT+i, s=M.s0[k]; if(s!==s) continue; let T=0; for(let y=-1;y<=1;y++) for(let x=-1;x<=1;x++){ const J=2*j+y, I=Math.abs(2*i+x); if(J>=0&&J<HM_NY*2-1&&I<TT) T=Math.max(T,M.tp[J*TT+I]); } d[k]=Math.max(0,Math.min(0.006,T+0.0015-s)); }
    map(0); map(1); map(1); dm[sg]=d; }
  for(let v=0;v<pa.count;v++){ const x=pa.getX(v), y=pa.getY(v), z=pa.getZ(v); if(y<HM_Y0+HM_DY||y>HM_Y0+(HM_NY-2)*HM_DY) continue; const sg=x>=0?1:-1, r=Math.hypot(x,z), u=Math.atan2(Math.abs(x),z)/HM_DT, w=(y-HM_Y0)/HM_DY, i=Math.min(HM_NT-2,u|0), j=w|0, p=u-i, q=w-j, k=j*HM_NT+i, bl=a=>(a[k]*(1-p)+a[k+1]*p)*(1-q)+(a[k+HM_NT]*(1-p)+a[k+HM_NT+1]*p)*q;
    const s=bl(headMap(sg).s0); if(s===s&&r<s-0.004) continue; const e=bl(dm[sg]); if(e>1e-5) pa.setXYZ(v,x*(1+e/r),y,z*(1+e/r)); }
  pa.needsUpdate=true; if(SK.geo.boundsTree) SK.geo.boundsTree.refit(); }
// Πτερύγιο του αυτιού: λείο ανάγλυφο (έλικα, ανθέλικα, κόγχη, τράγος, λοβίο) στη θέση του μοντέλου. (φ από μπροστά προς τα πάνω, ρ από το κέντρο) → σημείο
function earAt(sg,ph,ro,off){ const c=Math.cos(ph), s=Math.sin(ph), egg=1-0.2*Math.max(0,-s), rz=(c>0?0.0155:0.0200)*egg, ry=s>0?0.0270:0.0265, z=-0.0125+ro*rz*c, y=1.5865+ro*ry*s, bump=(x,m,w)=>Math.exp(-(((x-m)/w)**2));
  const back=sst(-0.2,-0.75,c)*0+sst(0.35,-0.5,c), up=sst(-0.75,-0.1,s), rim=Math.max(up*sst(1.05,0.6,c-0.35*s),back*up);
  let h=0.0034*rim*bump(ro,0.93,0.075)-0.0010*rim*bump(ro,0.78,0.07)+0.0028*Math.max(back,up*0.5)*sst(-0.98,-0.6,s)*bump(ro,0.62,0.10)-0.0075*(1-sst(0.15,0.55,ro)); // έλικα, αύλακα, ανθέλικα, κόγχη
  h+=0.0040*bump(ph,-0.12,0.42)*bump(ro,0.60,0.16)+0.0026*bump(ph,-1.75,0.35)*bump(ro,0.58,0.12)+0.0022*bump(ph,0.25,0.22)*sst(0.25,0.5,ro)*sst(1,0.8,ro); // τράγος, αντιτράγος, σκέλος της έλικας
  return new THREE.Vector3(sg*(0.0705+0.0125*(0.0035-z)/0.036+h+off),y,z); }
const EARM={ // [φ (μοίρες), ρ] αρχή → τέλος, πλάτος, όψη (−1: κρανιακή)
 'Μείζων μυς της έλικας':[[20,0.90],[78,0.93],0.0034,1],'Ελάσσων μυς της έλικας':[[20,0.84],[10,0.36],0.0026,1],'Τραγικός':[[-36,0.64],[12,0.64],0.0036,1],'Αντιτραγικός':[[-78,0.58],[-140,0.66],0.0030,1],
 'Πυραμοειδής του πτερυγίου (παραλλαγή)':[[9,0.68],[27,0.88],0.0024,1],'Μυς της τελικής εντομής του πτερυγίου (παραλλαγή)':[[-48,0.62],[-66,0.74],0.0026,1],'Εγκάρσιος μυς του πτερυγίου':[[165,0.48],[168,0.86],0.0110,-1],'Λοξός μυς του πτερυγίου':[[108,0.52],[104,0.84],0.0060,-1]};
function earMus([a,b,w,side],sg){ const R=Math.PI/180; return Object.assign(lensGeo(sg,12,5,(u,s,h)=>{ const ph=(a[0]+(b[0]-a[0])*u)*R, ro=a[1]+(b[1]-a[1])*u, r=0.02, dx=(b[0]-a[0])*R*ro*r, dy=(b[1]-a[1])*r, L=Math.hypot(dx,dy), q=w/2*s*(0.4+0.6*sst(0,0.3,Math.min(u,1-u))), k=(1-s*s*s*s)*sst(-0.1,0.25,Math.min(u,1-u));
    return earAt(sg,ph-dy/L*q/(ro*r),ro+dx/L*q/r,side>0?0.0001+0.0003*(1+Math.sign(Math.round(h*1e6)))*k:-0.0024-0.0006*(1-Math.sign(Math.round(h*1e6)))*k); },false,false,(u,s)=>[s*w*1.6,u*0.02,0.75*(1-sst(0,0.45,Math.min(u,1-u))),Math.min((1-Math.abs(s))*1.15,Math.min(u,1-u)/0.36)]),{noQz:true,nrm:null}); }
const schem=[]; SCHEM.forEach(([name,rs,nerve,act,anim,a,b,r,flat,out])=>[1,-1].forEach(sg=>{
  const real=realGeo(name,sg); if(real) real.real=true; const s=real||(TUBE[name]&&halfTube(sg,...TUBE[name]))||(PATCH[name]&&patchGeo(PATCH[name],sg))||FGEO[name+sg]||(EARM[name]&&earMus(EARM[name],sg))||(SEGS[name]&&segGeo(sg,...SEGS[name]))||(RIBN[name]&&Object.assign(ribbonGeo(sg,...RIBN[name]),{patch:true,noQz:true,tend:null}))||spindleGeo([sg*a[0],a[1],a[2]],[sg*b[0],b[1],b[2]],r,flat,[sg*out[0],out[1],out[2]]); s.name=name; s.meta=[name,rs,nerve,act,anim]; s.sg=sg; schem.push(s); }));
const MU=buildGroup('mus',schem);
// οι σχηματικοί μύες μένουν κάτω από το δέρμα (ακτίνα από τον άξονα του μυός προς κάθε κορυφή)
{ if(!SK.geo.boundsTree) SK.geo.computeBoundsTree(); const bvh=SK.geo.boundsTree, mp=MU.geo.attributes.position;
  const q=new THREE.Vector3(), c=new THREE.Vector3(), ab=new THREE.Vector3(), ray=new THREE.Ray();
  const px=new THREE.Ray(), inside=pt=>{ px.set(pt,new THREE.Vector3(1,0.013,0.007).normalize()); return bvh.raycast(px,THREE.DoubleSide).length%2===1; };
  // οι νέοι βαθιοί σχηματικοί μύες (γλώσσα, πύελος, πόδι, παραλλαγές) έχουν τοποθετηθεί με το χέρι πάνω στα οστά: δεν μετακινούνται
  const NOPUSH=/^\dος ραχιαίος μεσόστεος \(ποδιού\)|\(παραλλαγή\)$|μυς της γλώσσας$|^Συμπιεστής της ουρήθρας|^Ουρηθροκολπικός|^Αρθρικός του γόνατος|^Κρεμαστήρας|^Μεσεγκάρσιοι θώρακα/;
  for(const p of MU.info){ if(!p.sch||p.sch.patch||NOPUSH.test(p.sch.name)) continue; const {A,B}=p.sch; ab.subVectors(B,A); const L2=ab.lengthSq();
    for(let v=p.v0;v<p.v0+p.vn;v++){ q.fromBufferAttribute(mp,v); const t=Math.min(0.97,Math.max(0.03,q.clone().sub(A).dot(ab)/L2)); c.copy(A).addScaledVector(ab,t); if(!inside(c)){ if(Math.abs(c.x)>0.2) continue; c.set(0,q.y,q.y>1.5?-0.01:0); }
      const L=q.distanceTo(c); if(L<1e-5) continue; ray.set(c,q.clone().sub(c).divideScalar(L)); const h=bvh.raycastFirst(ray,THREE.DoubleSide);
      const off=q.y>1.5?0.004:0.012; if(h&&h.distance<L+off) mp.setXYZ(v,...c.clone().addScaledVector(ray.direction,Math.max(0.0005,h.distance-off)).toArray()); } }
  MU.geo.computeVertexNormals();
  // όπου ο μασητήρας ή το πλάτυσμα βγαίνει από το δέρμα, το δέρμα ανασηκώνεται λείο από πάνω του
  { const pa=SK.geo.attributes.position, up=[], a=new THREE.Vector3(), W=[];
    for(const p of MU.info){ const top=/^(Άνω ωτιαίος|Κροταφοβρεγματικός|Κροταφίτης|Μετωπιαίος|Ινιακός)$/.test(p.name); if(!top&&!/platysma/i.test(p.name)&&p.name!=='Μασητήρας') continue; for(let v=p.v0;v<p.v0+p.vn;v++){ q.fromBufferAttribute(mp,v); if(q.y<(top?1.622:1.37)) continue; a.set(q.x,0,q.z+0.005).normalize(); // ακτινικά, από έξω προς τα μέσα: η εξωτερική επιφάνεια του δέρματος
        ray.set(c.copy(q).addScaledVector(a,0.12),a.clone().negate()); const h=bvh.raycastFirst(ray,THREE.DoubleSide); if(!h) continue; const d=h.distance-0.12; if(d>-0.0012&&d<0.012) up.push([h.point.x,h.point.y,h.point.z,d+0.0014,a.x,a.y,a.z]); } }
    for(let v=0;v<pa.count;v++){ q.fromBufferAttribute(pa,v); if(q.y<1.36||q.y>1.71) continue; let e=0, u0=null; for(const u of up){ const d=(q.x-u[0])**2+(q.y-u[1])**2+(q.z-u[2])**2; if(d>9e-4) continue; const w=u[3]*Math.exp(-Math.max(0,d-4e-5)/1.2e-4); if(w>e){ e=w; u0=u; } } if(e>5e-5) W.push([v,e,u0]); }
    for(const [v,e,u] of W) pa.setXYZ(v,pa.getX(v)+u[4]*e,pa.getY(v)+u[5]*e,pa.getZ(v)+u[6]*e);
    pa.needsUpdate=true; bvh.refit(); } }
loadEl.textContent=tx('ld4'); await new Promise(r=>setTimeout(r,20));

/* ================= 4. Σπονδυλική στήλη από τους πραγματικούς σπονδύλους ================= */
const VB=[["C1",1.5418,1.5595,-0.0124,0.016],["C2",1.524,1.5449,-0.0135,0.016],["C3",1.5083,1.5239,-0.0122,0.016],["C4",1.4931,1.5091,-0.0109,0.016],["C5",1.4756,1.4961,-0.0092,0.016],["C6",1.4602,1.4789,-0.0083,0.016],["C7",1.4443,1.4637,-0.01,0.016],["T1",1.4253,1.455,-0.0131,0.022],["T2",1.4047,1.4385,-0.0173,0.022],["T3",1.3835,1.4104,-0.0233,0.022],["T4",1.3616,1.3866,-0.0304,0.022],["T5",1.3385,1.3608,-0.034,0.022],["T6",1.314,1.335,-0.0348,0.022],["T7",1.287,1.3101,-0.033,0.022],["T8",1.2609,1.285,-0.028,0.022],["T9",1.235,1.26,-0.0223,0.022],["T10",1.2063,1.234,-0.0159,0.022],["T11",1.1783,1.2074,-0.0075,0.022],["T12",1.1494,1.1797,0.0014,0.022],["L1",1.1178,1.1501,0.0095,0.03],["L2",1.0872,1.1179,0.0147,0.03],["L3",1.051,1.0828,0.0154,0.03],["L4",1.0168,1.0523,0.0104,0.03],["L5",0.9827,1.0213,-0.0009,0.03]];
const LV=VB.map(([id,bb,bt,zf,dep],i)=>{ const k=id[0]; return {id,kind:k,top:i?(bt+VB[i-1][1])/2:1.565,bot:i<VB.length-1?(bb+VB[i+1][2])/2:0.976,z:zf-dep/2,r:dep/2,cr:{C:0.0085,T:0.0072,L:0.0085}[k]}; });
const lvBy=Object.fromEntries(LV.map(l=>[l.id,l]));
const SACF=[[0.976,-0.03],[0.965,-0.04],[0.95,-0.058],[0.925,-0.08],[0.9,-0.083],[0.878,-0.083],[0.86,-0.08]]; // πρόσθια επιφάνεια ιερού
const sacFront=y=>{ for(let i=0;i<SACF.length-1;i++){ const [y0,z0]=SACF[i],[y1,z1]=SACF[i+1]; if(y<=y0&&y>=y1) return z0+(z1-z0)*(y0-y)/(y0-y1); } return y>SACF[0][0]?SACF[0][1]:SACF[SACF.length-1][1]; };
const SPC=new THREE.CatmullRomCurve3([v3([0,1.6,-0.02]),...LV.map(l=>v3([0,(l.top+l.bot)/2,l.z])),v3([0,0.955,-0.05]),v3([0,0.92,-0.075]),v3([0,0.87,-0.08])]);
const SPS=SPC.getPoints(500);
function spineAt(y){ let a=SPS[0],b=SPS[1]; for(let i=0;i<SPS.length-1;i++){ if(SPS[i].y>=y&&SPS[i+1].y<=y){a=SPS[i];b=SPS[i+1];break;} }
  const t=(a.y-y)/((a.y-b.y)||1); return {z:a.z+(b.z-a.z)*t}; }
const canalZ=y=>{ if(y<0.976) return sacFront(y)-0.016; const lv=LV.find(l=>y<=l.top+1e-6&&y>=l.bot-1e-6)||(y>1.5?LV[0]:LV[LV.length-1]); return spineAt(y).z-lv.r-lv.cr*0.9; };

/* ---------- 4α. Νωτιαίος μυελός και ρίζες ---------- */
const nerveM=new THREE.MeshStandardMaterial({color:0xf1cf78, roughness:0.45, emissive:0x3a2a00, emissiveIntensity:0.3});
const cordM=new THREE.MeshStandardMaterial({color:0xf4d58a, roughness:0.4, emissive:0x3a2a00, emissiveIntensity:0.25});
const CONUS=lvBy.L1.bot, CTOP=1.595;
{ const pts=[]; for(let y=CTOP;y>=CONUS;y-=0.008) pts.push(new THREE.Vector3(0,y,y>1.565?canalZ(1.565)+(y-1.565)*0.3:canalZ(y)));
  const curve=new THREE.CatmullRomCurve3(pts), geo=new THREE.TubeGeometry(curve,180,1,14,false), p=geo.attributes.position;
  const yc=(lvBy.C5.top+lvBy.C6.bot)/2, yl=lvBy.T12.top;
  const rad=y=>{ let r=0.0052; r+=0.0016*Math.exp(-(((y-yc)/0.045)**2)); r+=0.0012*Math.exp(-(((y-yl)/0.03)**2)); if(y<CONUS+0.035) r*=Math.max(0.25,(y-CONUS)/0.035); if(y>1.565) r=0.0072; return r; };
  const ptsF=curve.getSpacedPoints(180);
  for(let i=0;i<p.count;i++){ const c=ptsF[Math.min(Math.floor(i/15),180)], r=rad(c.y); p.setXYZ(i,c.x+(p.getX(i)-c.x)*r,c.y+(p.getY(i)-c.y)*r,c.z+(p.getZ(i)-c.z)*r); }
  p.needsUpdate=true; geo.computeVertexNormals(); { const m=new THREE.Mesh(geo,cordM); m.userData.cord=1; G.nerve.add(m); }
  G.nerve.add(tube([[0,CONUS,canalZ(CONUS)],[0,1.0,canalZ(1.0)],[0,0.95,canalZ(0.95)],[0,0.88,canalZ(0.88)]],0.0008,cordM,24)); }
const SACY={S1:0.962,S2:0.942,S3:0.92,S4:0.9,S5:0.88,Co1:0.866};
function foramenY(id){ const p=id.match(/^[A-Za-z]+/)[0], n=+id.replace(/^[A-Za-z]+/,'');
  if(p==='C') return n===8?lvBy.C7.bot:lvBy['C'+n].top-0.003; if(p==='T'||p==='L') return lvBy[id].bot+0.005; return SACY[id]; }
function segY(id){ const i=IDS.indexOf(id), lerp=(a,b,t)=>a+(b-a)*t;
  if(i<8) return lerp(1.56,lvBy.T1.top,i/8); if(i<20) return lerp(lvBy.T1.top,lvBy.T10.top,(i-8)/12);
  if(i<25) return lerp(lvBy.T10.top,lvBy.T12.bot,(i-20)/5); return lerp(lvBy.T12.bot,CONUS+0.006,(i-25)/6); }
const ROOT={};
D.forEach(d=>{ const yf=foramenY(d.id), ys=segY(d.id), sz=canalZ(ys), lv=LV.find(l=>yf<=l.top+0.01&&yf>=l.bot-0.01), sac=yf<0.976;
  const fz=sac?sacFront(yf)+0.002:spineAt(yf).z-lv.r*0.7, fx=sac?0.026:lv.r+0.012;
  ROOT[d.id]={yf,fx,fz,sac}; const meshes=[];
  [-1,1].forEach(sg=>{ const pts=[[sg*0.004,ys,sz]];
    if(ys-yf>0.03){ pts.push([sg*0.0055,ys-0.012,canalZ(ys-0.012)]); pts.push([sg*0.006,(ys+yf)/2,canalZ((ys+yf)/2)]); }
    pts.push([sg*0.0065,yf+0.006,canalZ(yf+0.006)]); pts.push([sg*fx,yf,fz]); pts.push([sg*(fx+0.022),yf-0.006,fz+(sac?0.012:0.008)]);
    if(sg>0) ROOT[d.id].pts=pts.map(p=>p.slice());
    const m=tube(pts,0.0015,nerveM,36); m.userData.root=d.id; G.nerve.add(m); meshes.push(m);
    const gang=blob([sg*(fx-0.002),yf,fz],[0.0032,0.0026,0.0026],nerveM); gang.userData.root=d.id; G.nerve.add(gang); meshes.push(gang); });
  ROOT[d.id].meshes=meshes; });

/* ================= 5. Αρθρώσεις και «δέρμα» κίνησης ================= */
const JD=[['root',null,[0,0.95,-0.03]],['trunk','root',[0,1.067,-0.01]],['neck','trunk',[0,1.45,-0.03]],['head','neck',[0,1.55,-0.03]],['dia','trunk',[0,1.2,-0.02]],['pel','root',[0,0.85,-0.05]]];
[['R',1],['L',-1]].forEach(([s,sg])=>{ JD.push(['sh'+s,'trunk',[sg*0.159,1.388,-0.015]],['el'+s,'sh'+s,[sg*0.21,1.124,-0.031]],['wr'+s,'el'+s,[sg*0.262,0.891,0.016]],
  ['fi'+s,'wr'+s,[sg*0.262,0.8,0.03]],['th'+s,'wr'+s,[sg*0.285,0.87,0.04]],['hip'+s,'root',[sg*0.1,0.889,-0.024]],['kn'+s,'hip'+s,[sg*0.075,0.462,-0.024]],['an'+s,'kn'+s,[sg*0.069,0.082,-0.025]]); });
// αστράγαλος: ακολουθεί το πόδι στη ραχιαία/πελματιαία κάμψη, μένει στην κνήμη στην αναστροφή/ανάσπαση (υπαστραγαλική)
[['R',1],['L',-1]].forEach(([s,sg])=>JD.push(['ta'+s,'kn'+s,[sg*0.069,0.082,-0.025]]));
// βοηθητικές αρθρώσεις, πάντα τελευταίες: κλείδα (cl), ωμοπλάτη (sc), κερκίδα (elr) και τρία ενδιάμεσα σκαλιά στροφής του πήχη (el1–el3), επιγονατίδα (pt)
const FAP=[0.232,1.107,-0.029], FAU=[0.239,0.891,0.013], CLP=[0.018,1.395,0.036], ACP=[0.147,1.43,-0.031], PTP=[0.083,0.443,0.01];
const IAP=[0.082,1.28,-0.103], SAP=[0.07,1.405,-0.077]; // κάτω και άνω γωνία της ωμοπλάτης: μετακινούνται μαζί της χωρίς να στρέφονται, για τους μύες του έσω χείλους
[['R',1],['L',-1]].forEach(([s,sg])=>{ const m=p=>[sg*p[0],p[1],p[2]]; JD.push(['cl'+s,'trunk',m(CLP)],['sc'+s,'trunk',m(ACP)],['pt'+s,'kn'+s,m(PTP)],['ia'+s,'trunk',m(IAP)],['sa'+s,'trunk',m(SAP)]); ['el1','el2','el3','elr'].forEach(n=>JD.push([n+s,'el'+s,m(FAP)])); });
// κορμός: οι οσφυϊκοί σπόνδυλοι ένας ένας και η θωρακική μοίρα ανά δύο· το «trunk» είναι το πάνω μέρος του θώρακα (Θ2), το «root» η λεκάνη
[['l5',1.01],['l4',1.038],['l3',1.067],['l2',1.094],['l1',1.121],['t12',1.152],['t10',1.207],['t8',1.262],['t6',1.322],['t4',1.378]].forEach(([n,y])=>JD.push([n,'root',[0,y,-0.02]]));
// δάκτυλα: πραγματικές αρθρώσεις (ΜΚΦ, εγγύς και άπω ΦΦ, του αντίχειρα ΜΚΦ και ΦΦ, του μεγάλου δακτύλου του ποδιού ΜΤΦ). DGT: [όνομα, γονιός, βάση του μετακαρπίου, αρθρώσεις…, άκρη], θέσεις από τα οστά του μοντέλου
const DGT=[['g2','fi',[0.2698,0.8583,0.025],[0.2895,0.801,0.0382],[0.2979,0.7658,0.0535],[0.3063,0.7525,0.0715],[0.3088,0.7415,0.085]],
 ['g3','fi',[0.2596,0.8579,0.0186],[0.2643,0.8015,0.0388],[0.272,0.764,0.0607],[0.2763,0.742,0.0786],[0.2779,0.7335,0.0934]],
 ['g4','fi',[0.249,0.8571,0.0217],[0.2489,0.806,0.038],[0.2479,0.7697,0.0587],[0.2505,0.7494,0.0788],[0.2508,0.7444,0.0933]],
 ['g5','fi',[0.2398,0.8591,0.0253],[0.229,0.8134,0.041],[0.2263,0.7826,0.0568],[0.2214,0.7683,0.0698],[0.2218,0.7564,0.0807]],
 ['g1','th',[0.2784,0.8696,0.0288],[0.3056,0.8442,0.0497],[0.3138,0.8176,0.061],[0.3217,0.7997,0.0708]],
 ['ht','an',[0.0811,0.05,0.0427],[0.092,0.0175,0.0885],[0.1205,0.0125,0.1335]]];
DGT.forEach(([n,p,,...J])=>['R','L'].forEach(s=>J.slice(0,-1).forEach((q,i)=>JD.push([n+(i+1)+s,i?n+i+s:p+s,[s==='R'?q[0]:-q[0],q[1],q[2]]]))));
const AUXB=/^(dia|pel|l[1-5]|t(12|10|8|6|4)|(ta|cl|sc|pt|ia|sa|el[123r]|g[1-5][123]|ht1)[RL])$/;
const BONE={}, BL=[];
JD.forEach(([n,p,w])=>{ const b=new THREE.Bone(); b.name=n; b.userData.w=v3(w); if(p){ BONE[p].add(b); b.position.copy(b.userData.w).sub(BONE[p].userData.w); } else { b.position.copy(b.userData.w); scene.add(b); }
  b.userData.rest=b.position.clone(); BONE[n]=b; BL.push(b); });
{ const d=BONE.dia, t=BONE.t10; t.add(d); d.position.copy(d.userData.w).sub(t.userData.w); d.userData.rest.copy(d.position); } // το διάφραγμα ακολουθεί τα κάτω πλευρά
scene.updateMatrixWorld(true); BL.forEach(b=>{ b.userData.inv=b.matrixWorld.clone().invert(); });
const BI=Object.fromEntries(BL.map((b,i)=>[b.name,i]));
const PSEG={head:'head',jaw:'head',neck:'neck',chest:'trunk',pec:'trunk',girdle:'trunk',pelvis:'root',butt:'root',delt:'sh',uarm:'sh',farm:'el',palm:'wr',thumb:'th',fing:'fi',thigh:'hip',leg:'kn',calf:'kn',foot:'an',heel:'an'};
function segOf(x,y,z){ nearestPart(x,y,z); let s=PART==='abd'?(y>1.067?'trunk':'root'):PSEG[PART]; if(s==='neck'&&y>1.55) s='head'; if(s==='head'&&y<1.45) s='neck';
  if(['trunk','root','neck','head'].includes(s)) return s; return s+(x>=0?'R':'L'); }
const RB={sh:0.035,el:0.035,wr:0.025,fi:0.015,th:0.012,hip:0.06,kn:0.04,an:0.03,trunk:0.06,neck:0.035,head:0.03};
const _P=new THREE.Vector3(), _U=new THREE.Vector3();
function blendW(child){ const c=BONE[child], par=c.parent, ch=c.children.find(x=>x.isBone&&!AUXB.test(x.name));
  if(ch) _U.copy(ch.userData.w).sub(c.userData.w).normalize(); else _U.copy(c.userData.w).sub(par.userData.w).normalize();
  if(child.startsWith('an')) _U.set(0,-1,0);
  const d=_P.clone().sub(c.userData.w).dot(_U), rb=RB[child.replace(/[RL]$/,'')]||0.03; return Math.min(1,Math.max(0,0.5+d/(2*rb))); }
// Απόσταση από οστά σε αραιό πλέγμα (αριστερή πλευρά του σώματος· η δεξιά με |x|)
function boneDist(re,lo,hi,h){ const P=BN.geo.attributes.position, n=lo.map((a,k)=>Math.ceil((hi[k]-a)/h)+1), D=new Float32Array(n[0]*n[1]*n[2]), Q=[];
  BN.info.forEach(p=>{ if(p.c.x>0&&re.test(p.name)) for(let v=p.v0;v<p.v0+p.vn;v+=p.vn>1500?2:1) Q.push(P.getX(v),P.getY(v),P.getZ(v)); });
  for(let k=0,o=0;k<n[2];k++) for(let j=0;j<n[1];j++) for(let i=0;i<n[0];i++,o++){ const x=lo[0]+i*h, y=lo[1]+j*h, z=lo[2]+k*h; let b=1; for(let q=0;q<Q.length;q+=3){ const d=(Q[q]-x)**2+(Q[q+1]-y)**2+(Q[q+2]-z)**2; if(d<b) b=d; } D[o]=Math.sqrt(b); }
  return (x,y,z)=>{ const c=[Math.abs(x),y,z].map((v,k)=>(v-lo[k])/h); if(c.some((v,k)=>v<0||v>=n[k]-1)) return 1; const f=c.map(Math.floor), t=c.map((v,k)=>v-f[k]); let s=0;
    for(let q=0;q<8;q++){ const a=q&1, b=q>>1&1, d=q>>2; s+=(a?t[0]:1-t[0])*(b?t[1]:1-t[1])*(d?t[2]:1-t[2])*D[f[0]+a+n[0]*(f[1]+b+n[1]*(f[2]+d))]; } return s; }; }
let dRAD=null, dULN=null, dSCA=null, dCLA=null; // ορίζονται μόλις δεθούν τα οστά
const sm01=(a,b,x)=>{ const t=Math.min(1,Math.max(0,(x-a)/(b-a))); return t*t*(3-2*t); };
// πόσο ακολουθεί ένα σημείο του πήχη τη στροφή της κερκίδας: 0 στην ωλένη και ψηλά στον αγκώνα, 1 στην κερκίδα και στον καρπό
function faTwist(x,y,z){ const a=dRAD(x,y,z), b=dULN(x,y,z), f=sm01(0.12,0.88,b/(a+b+1e-6))*sm01(1.115,1.05,y), d=sm01(0.955,0.9,y); return f+(1-f)*d; }
// μοιράζει το βάρος του πήχη στα σκαλιά της στροφής και (scap) το βάρος του κορμού σε ωμοπλάτη και κλείδα
function auxW(geo,v,scap){ const si=geo.attributes.skinIndex, sw=geo.attributes.skinWeight, W=new Map(); const pa=geo.attributes.position, x=pa.getX(v), y=pa.getY(v), z=pa.getZ(v), sd=x>=0?'R':'L'; let ch=false; const add=(b,w)=>{ if(w>0.001) W.set(b,(W.get(b)||0)+w); };
  for(let k=0;k<4;k++){ const w=sw.getComponent(v,k); if(!(w>0)) continue; const j=si.getComponent(v,k), n=BL[j].name;
    if(n==='elR'||n==='elL'){ const f=faTwist(x,y,z)*4, i=Math.min(3,Math.floor(f)), u=f-i, N=['el','el1','el2','el3','elr']; add(BI[N[i]+sd],w*(1-u)); add(BI[N[i+1]+sd],w*u); ch=true; }
    else if(scap&&n==='trunk'){ const a=dSCA(x,y,z), c=dCLA(x,y,z), g=1-sm01(0.004,0.045,Math.min(a,c)), h=c/(a+c+1e-6); if(g>0) ch=true; add(j,w*(1-g)); add(BI['sc'+sd],w*g*h); add(BI['cl'+sd],w*g*(1-h)); }
    else add(j,w); }
  if(!ch) return; const L=[...W.entries()].sort((a,b)=>b[1]-a[1]).slice(0,4), T=L.reduce((q,e)=>q+e[1],0); for(let k=0;k<4;k++){ si.setComponent(v,k,L[k]?L[k][0]:0); sw.setComponent(v,k,L[k]?L[k][1]/T:0); } }
function weigh(geo, fixed, noScap){ // fixed(v) -> όνομα άρθρωσης για άκαμπτη σύνδεση, αλλιώς ομαλή
  const pa=geo.attributes.position, n=pa.count, si=new Uint16Array(n*4), sw=new Float32Array(n*4);
  for(let v=0;v<n;v++){ _P.fromBufferAttribute(pa,v); const f=fixed&&fixed(v);
    if(f){ si[4*v]=BI[f]; sw[4*v]=1; continue; }
    let s=segOf(_P.x,_P.y,_P.z), w1=1, s2=s; const b=BONE[s];
    if(s!=='root'&&b.parent&&b.parent.isBone){ const wc=blendW(s); if(wc<1){ w1=wc; s2=b.parent.name; } }
    if(w1===1){ let best=null, bd=1e9; b.children.forEach(c=>{ if(!c.isBone||AUXB.test(c.name)) return; const dd=_P.distanceTo(c.userData.w); if(dd<bd){bd=dd;best=c;} });
      if(best&&!/^(th|fi)/.test(best.name)&&!(/^(sh|hip)/.test(best.name)&&bd>(best.name.startsWith('sh')?0.06:0.085))){ const wc=blendW(best.name); if(wc>0){ s2=s; s=best.name; w1=wc; } } }
    si[4*v]=BI[s]; sw[4*v]=w1; si[4*v+1]=BI[s2]; sw[4*v+1]=s2===s?0:1-w1; }
  geo.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4)); geo.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));
  if(dRAD) for(let v=0;v<n;v++) auxW(geo,v,!noScap&&!(fixed&&fixed(v))); }
// Απλώνει ομαλά τα βάρη των αρθρώσεων πάνω στο πλέγμα (κορυφές v0…v0+vn, τρίγωνα t). ends: οι δύο άκρες μένουν όπως είναι
function smoothW(geo,v0,vn,t,ends,hold){ const mp=geo.attributes.position, msi=geo.attributes.skinIndex, msw=geo.attributes.skinWeight, q=new THREE.Vector3();
  // ενιαία σημεία (οι κορυφές διπλασιάζονται στις ραφές) και γείτονες
  const id=new Int32Array(vn), M=new Map(), P=[]; for(let i=0;i<vn;i++){ const v=v0+i, k=Math.round(mp.getX(v)*5e3)+','+Math.round(mp.getY(v)*5e3)+','+Math.round(mp.getZ(v)*5e3); let j=M.get(k); if(j===undefined){ j=P.length; M.set(k,j); P.push(v); } id[i]=j; }
  const S=[]; for(const v of P) for(let k=0;k<4;k++) if(msw.getComponent(v,k)>0){ const b=msi.getComponent(v,k); if(!S.includes(b)) S.push(b); }
  const n=P.length, m=S.length; if(m<2) return; const nb=Array.from({length:n},()=>new Set()); for(let i=0;i<t.length;i+=3){ const a=id[t[i]-v0], b=id[t[i+1]-v0], c=id[t[i+2]-v0]; nb[a].add(b).add(c); nb[b].add(a).add(c); nb[c].add(a).add(b); }
  const NBR=nb.map((e,i)=>{ e.delete(i); return [...e]; }), W=new Float32Array(n*m); P.forEach((v,i)=>{ for(let k=0;k<4;k++){ const w=msw.getComponent(v,k); if(w>0) W[i*m+S.indexOf(msi.getComponent(v,k))]+=w; } });
  let pin=null; if(ends){ const far=f=>{ let b=0, bd=-1; P.forEach(v=>{ const d=q.fromBufferAttribute(mp,v).distanceToSquared(f); if(d>bd){ bd=d; b=v; } }); return new THREE.Vector3().fromBufferAttribute(mp,b); };
    const C=new THREE.Vector3(); P.forEach(v=>C.add(q.fromBufferAttribute(mp,v))); C.multiplyScalar(1/n); const A=far(C), B=far(A), pr=Math.min(0.013,A.distanceTo(B)*0.2); pin=P.map(v=>{ q.fromBufferAttribute(mp,v); return (hold&&hold.has(v))||Math.min(q.distanceTo(A),q.distanceTo(B))<pr; }); }
  // κομμάτι του πλέγματος που δεν ενώνεται με καμία πρόσφυση: κρατά κοντά του τα αρχικά βάρη, αλλιώς παίρνει έναν μέσο όρο και αιωρείται
  let W0=null; const lam=new Float32Array(n); if(pin){ const seen=new Uint8Array(n); for(let i=0;i<n;i++){ if(seen[i]) continue; const C=[i]; seen[i]=1; let pp=0; for(let h=0;h<C.length;h++){ if(pin[C[h]]) pp++; for(const u of NBR[C[h]]) if(!seen[u]){ seen[u]=1; C.push(u); } } if(!pp){ W0=W0||W.slice(); for(const u of C) lam[u]=0.05; } } }
  for(let it=0;it<70;it++){ let mx=0; for(let k=0;k<n;k++){ const i=it&1?n-1-k:k, L=NBR[i], c=L.length; if(!c||(pin&&pin[i])) continue; for(let s=0;s<m;s++){ let a=0; for(let e=0;e<c;e++) a+=W[L[e]*m+s]; a=(lam[i]?(a/c+lam[i]*W0[i*m+s])/(1+lam[i]):a/c)-W[i*m+s]; const d=Math.abs(a); if(d>mx) mx=d; W[i*m+s]+=0.7*a; } } if(mx<0.012) break; }
  for(let i=0;i<vn;i++){ const v=v0+i, o=id[i]*m, L=S.map((b,s)=>[b,W[o+s]]).sort((x,y)=>y[1]-x[1]).slice(0,4), T=L.reduce((a,e)=>a+e[1],0)||1; for(let k=0;k<4;k++){ msi.setComponent(v,k,L[k]?L[k][0]:0); msw.setComponent(v,k,L[k]?L[k][1]/T:0); } } }
const skeleton=new THREE.Skeleton(BL);
// οστά: κάθε οστό άκαμπτα σε μία άρθρωση
{ const vseg=new Array(BN.geo.attributes.position.count);
  BN.info.forEach(p=>{ let s=segOf(p.c.x,p.c.y,p.c.z); const sd=p.c.x>=0?'R':'L'; if(/patella/i.test(p.name)) s='kn'+sd; if(/\btalus\b/i.test(p.name)) s='ta'+sd;
    // όλα τα οστά του καρπού κινούνται με το χέρι· οι Θ1–Θ2 μένουν με τα πλευρά τους
    if(/\b(scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate)\b/i.test(p.name)) s='wr'+sd;
    if(/\b(first|second) thoracic vertebra$/i.test(p.name)) s='trunk';
    if(/(left|right) scapula$/i.test(p.name)) s='sc'+sd; if(/(left|right) clavicle$/i.test(p.name)) s='cl'+sd; if(/(left|right) radius$/i.test(p.name)) s='elr'+sd; if(/patella$/i.test(p.name)) s='pt'+sd;
    for(let k=0;k<p.vn;k++) vseg[p.v0+k]=s; });
  weigh(BN.geo,v=>vseg[v]);
  dRAD=boneDist(/left radius$/i,[0.16,0.86,-0.09],[0.31,1.15,0.07],0.007); dULN=boneDist(/left ulna$/i,[0.16,0.86,-0.09],[0.31,1.15,0.07],0.007); dSCA=boneDist(/left scapula$/i,[0,1.2,-0.16],[0.24,1.5,0.1],0.008); dCLA=boneDist(/left clavicle$/i,[0,1.2,-0.16],[0.24,1.5,0.1],0.008);
  // τένοντες που στο μοντέλο ανήκουν στα «οστά»: κάθε άκρη ακολουθεί το οστό της. [κανόνας, [ύψος, άρθρωση]… από κάτω προς τα πάνω· ανάμεσα, ομαλή μετάβαση]
  const pa=BN.geo.attributes.position, si=BN.geo.attributes.skinIndex, sw=BN.geo.attributes.skinWeight;
  // μεσόστεος υμένας του πήχη: τεντωμένος ανάμεσα στα δύο οστά
  BN.info.forEach(p=>{ if(!/interosseous membrane of (left|right) forearm/i.test(p.name)) return; const sd=p.c.x>=0?'R':'L'; for(let v=p.v0;v<p.v0+p.vn;v++){ const x=pa.getX(v), y=pa.getY(v), z=pa.getZ(v), a=dRAD(x,y,z), b=dULN(x,y,z), u=sm01(0.1,0.9,b/(a+b)); si.setXYZW(v,BI['el'+sd],BI['elr'+sd],0,0); sw.setXYZW(v,1-u,u,0,0); } });
  [[/calcaneal tendon/i,[[0.062,'an'],[0.115,'kn']]],[/iliotibial tract/i,[[0.415,'kn'],[0.475,'hip'],[0.86,'hip'],[0.975,'root']]]].forEach(([re,L])=>BN.info.forEach(p=>{ if(!re.test(p.name)) return; const sd=p.c.x>=0?'R':'L', b=n=>BI[n==='root'?n:n+sd];
    for(let v=p.v0;v<p.v0+p.vn;v++){ const y=pa.getY(v); let i=0; while(i<L.length-2&&y>L[i+1][0]) i++; let u=Math.min(1,Math.max(0,(y-L[i][0])/(L[i+1][0]-L[i][0]))); u=u*u*(3-2*u);
      si.setXYZW(v,b(L[i][1]),b(L[i+1][1]),0,0); sw.setXYZW(v,1-u,u,0,0); } })); }
// μύες: ομαλή σύνδεση· το διάφραγμα και το πυελικό έδαφος σε δικές τους «αρθρώσεις»
{ const vfix=new Array(MU.geo.attributes.position.count);
  MU.info.forEach(p=>{ const f=/diaphragm/i.test(p.name)?'dia':/coccygeus|puborectalis|anal sphincter|perineal/i.test(p.name)?'pel':null; if(f) for(let k=0;k<p.vn;k++) vfix[p.v0+k]=f; });
  weigh(MU.geo,v=>vfix[v],true); }
// Αφού δεθούν όλα, ό,τι ακολουθεί τον κορμό μοιράζεται στους σπονδύλους του ανάλογα με το ύψος. TLV: επίπεδα του κορμού [άρθρωση, ύψος]. Στα πλάγια η κίνηση αρχίζει πάνω από τη λαγόνια ακρολοφία
const TLV=[['root',0.982],['l5',1.01],['l4',1.038],['l3',1.067],['l2',1.094],['l1',1.121],['t12',1.152],['t10',1.207],['t8',1.262],['t6',1.322],['t4',1.378],['trunk',1.42]];
function trunkAt(x,y){ const k=0.063*sm01(0.045,0.095,Math.abs(x)), Y=i=>TLV[i][1]+k*Math.max(0,1-(TLV[i][1]-0.982)/0.225); if(y<=Y(0)) return ['root','root',0]; let i=0; while(i<TLV.length-1&&y>Y(i+1)) i++; return i>=TLV.length-1?['trunk','trunk',0]:[TLV[i][0],TLV[i+1][0],(y-Y(i))/(Y(i+1)-Y(i))]; }
const TVN=/^(\w+) (thoracic|lumbar) vertebra$/i, PELV=/hip bone|sacrum|coccy|disk of fifth lumbar/i;
const trunkSeg=(s,x,y)=>{ if(s==='trunk'||s==='root'){ const [a,b,u]=trunkAt(x,y); return u>0.5?b:a; } return s; };
// άξονας κάμψης και γωνία ανάπαυσης κάθε άρθρωσης: το μοντέλο έχει τα δάκτυλα λίγο λυγισμένα, οι μοίρες μετρούν από το ίσιο δάκτυλο
const DGX={}; DGT.forEach(([n,p,...J])=>{ const V=J.map(v3), D=V.slice(1).map((q,i)=>q.clone().sub(V[i]).normalize()), ax=n==='ht'?new THREE.Vector3(1,0,0):new THREE.Vector3().crossVectors(D[0],D[n==='g1'?1:2]).normalize();
  DGX[n]={p,V,ax,rest:D.slice(1).map((d,i)=>{ const a=D[i].clone().projectOnPlane(ax), b=d.clone().projectOnPlane(ax); return n==='ht'?0:Math.atan2(new THREE.Vector3().crossVectors(a,b).dot(ax),a.dot(b)); })}; });
const DGN=[[/index finger/i,'g2'],[/middle finger/i,'g3'],[/ring finger/i,'g4'],[/little finger/i,'g5'],[/thumb/i,'g1'],[/big toe/i,'ht']], DGF=['g2','g3','g4','g5'], _dp=new THREE.Vector3(), _dq=new THREE.Vector3(), _dl=new THREE.Line3();
const dgSeg=(n,x,y,z)=>{ const V=DGX[n].V; let bd=1; _dp.set(Math.abs(x),y,z); for(let i=0;i<V.length-1;i++){ _dl.start.copy(V[i]); _dl.end.copy(V[i+1]); bd=Math.min(bd,_dl.closestPointToPoint(_dp,true,_dq).distanceTo(_dp)); } return bd; };
// βάρη ενός σημείου στις αρθρώσεις του δακτύλου του: ομαλό πέρασμα ±rb γύρω από κάθε άρθρωση (στο επίπεδο που διχοτομεί τα δύο οστά)
function dgAt(P,x,y,z){ let n=P==='th'?'g1':P==='an'?'ht':null; if(!n){ let b=1; for(const k of DGF){ const d=dgSeg(k,x,y,z); if(d<b){ b=d; n=k; } } }
  if(n==='ht'&&(z<0.075||Math.abs(x)>0.107+0.55*Math.max(0,z-0.088))) return null; const {V}=DGX[n], sd=x>=0?'R':'L', out=[]; _dp.set(Math.abs(x),y,z); let left=1;
  for(let i=V.length-2;i>=1;i--){ const d=_dq.copy(V[i+1]).sub(V[i]).normalize().add(_dl.start.copy(V[i]).sub(V[i-1]).normalize()).normalize().dot(_dl.end.copy(_dp).sub(V[i])), rb=n==='ht'?0.008:0.006, u=sm01(-rb,rb,d), w=left*u; if(w>0.001) out.push([n+i+sd,w]); left-=w; if(left<0.001) break; }
  if(left>0.001) out.push([DGF.includes(n)?n+1+sd:P+sd,left]); return out; }
function dgLv(geo,parts){ const P=geo.attributes.position, si=geo.attributes.skinIndex, sw=geo.attributes.skinWeight, W=new Map(), add=(b,w)=>{ if(w>0.001) W.set(b,(W.get(b)||0)+w); }, B={}; ['fi','th','an'].forEach(k=>['R','L'].forEach(s=>B[BI[k+s]]=k));
  const one=(v,fx)=>{ let g=null, t=0; for(let k=0;k<4;k++){ const w=sw.getComponent(v,k), b=B[si.getComponent(v,k)]; if(w>0&&b){ g=b; t+=w; } } if(!g) return; const D=fx?[[fx,1]]:dgAt(g,P.getX(v),P.getY(v),P.getZ(v)); if(!D) return;
    W.clear(); for(let k=0;k<4;k++){ const b=si.getComponent(v,k); if(!B[b]) add(b,sw.getComponent(v,k)); } D.forEach(([b,w])=>add(BI[b],w*t));
    const L=[...W.entries()].sort((x,y)=>y[1]-x[1]).slice(0,4), T=L.reduce((q,e)=>q+e[1],0); for(let k=0;k<4;k++){ si.setComponent(v,k,L[k]?L[k][0]:0); sw.setComponent(v,k,L[k]?L[k][1]/T:0); } };
  if(!parts){ for(let v=0;v<P.count;v++) one(v); return; }
  parts.forEach(p=>{ const m=/^(proximal|middle|distal) phalanx/i.exec(p.name.replace(/^(left|right) /i,'')), e=m&&DGN.find(q=>q[0].test(p.name)); if(!e){ return; } const n=e[1], i=Math.min(DGX[n].V.length-2,/prox/i.test(m[1])?1:/mid/i.test(m[1])?2:3); for(let v=p.v0;v<p.v0+p.vn;v++) one(v,n+i+(P.getX(v)>=0?'R':'L')); }); }
// dg: {mcp,pip,dip} για τα δάκτυλα, {tm,ti} για τον αντίχειρα, {mtp} για το μεγάλο δάκτυλο του ποδιού, σε μοίρες από την ίσια θέση
function dgPose(o,sg){ const s=sg>0?'R':'L', set=(n,i,a)=>{ const X=DGX[n], b=BONE[n+i+s]; _gv.copy(X.ax); if(sg<0){ _gv.y*=-1; _gv.z*=-1; } b.quaternion.setFromAxisAngle(_gv,a*deg-X.rest[i-1]); };
  if('mcp' in o) DGF.forEach(n=>{ set(n,1,o.mcp); set(n,2,o.pip||0); set(n,3,o.dip||0); }); if('tm' in o){ set('g1',1,o.tm); set('g1',2,o.ti||0); } if('mtp' in o) set('ht',1,o.mtp); }
// ωμική ζώνη: μετατόπιση του ώμου ώστε η κλείδα να στραφεί el μοίρες πάνω και pr μοίρες μπροστά στη στερνοκλειδική
function sgT(el,pr){ const a=v3(ACP).sub(v3(CLP)), h=new THREE.Vector3(a.x,0,a.z).normalize(), b=a.clone().applyAxisAngle(new THREE.Vector3().crossVectors(h,_UP),el*deg).applyAxisAngle(_UP,-pr*deg).sub(a); return [0,0,0,b.x,b.y,b.z]; }
// μύες που κρατιούνται μόνο από την ωμοπλάτη και τον βραχίονα: ακολουθούν την ωμοπλάτη (πάνω θώρακας), όχι τους σπονδύλους στο ύψος τους
const SCM=/subscapularis|spinatus|teres|deltoid|coracobrachialis|biceps brachii|triceps brachii/i;
function trunkLv(geo,parts,mus){ dgLv(geo,parts);  const P=geo.attributes.position, si=geo.attributes.skinIndex, sw=geo.attributes.skinWeight, T=BI.trunk, O=BI.root, W=new Map(), add=(b,w)=>{ if(w>0.001) W.set(b,(W.get(b)||0)+w); };
  const one=(v,ft)=>{ let tw=0; for(let k=0;k<4;k++){ const b=si.getComponent(v,k), w=sw.getComponent(v,k); if(b===T||b===O) tw+=w; } if(!(tw>0)) return; W.clear(); for(let k=0;k<4;k++){ const b=si.getComponent(v,k); if(b!==T&&b!==O) add(b,sw.getComponent(v,k)); }
    const [a,b,u]=ft||trunkAt(P.getX(v),P.getY(v)); add(BI[a],tw*(1-u)); add(BI[b],tw*u);
    const L=[...W.entries()].sort((x,y)=>y[1]-x[1]).slice(0,4), t=L.reduce((q,e)=>q+e[1],0); for(let k=0;k<4;k++){ si.setComponent(v,k,L[k]?L[k][0]:0); sw.setComponent(v,k,L[k]?L[k][1]/t:0); } };
  if(!parts){ const TS=['trunk','trunk',0], sk=new Uint8Array(P.count); (mus||[]).forEach(p=>{ if(SCM.test(p.name)) sk.fill(1,p.v0,p.v0+p.vn); }); for(let v=0;v<P.count;v++) one(v,sk[v]?TS:null); return; }
  // οστά: κάθε σπόνδυλος μένει άκαμπτος (βάρη από το σώμα του), η λεκάνη δεν λυγίζει
  parts.forEach(p=>{ if(PELV.test(p.name)) return; const m=p.name.match(TVN); let ft=null; if(m){ const n=DSKN0[m[1].toLowerCase()], l=/lumbar/i.test(m[2]); ft=l?['l'+n,'l'+n,0]:n<3?['trunk','trunk',0]:n===3?['t4','trunk',0.5]:n%2?['t'+(n+1),'t'+(n-1),0.5]:['t'+n,'t'+n,0]; }
    for(let v=p.v0;v<p.v0+p.vn;v++) one(v,ft); }); }
const DSKN0={first:1,second:2,third:3,fourth:4,fifth:5,sixth:6,seventh:7,eighth:8,ninth:9,tenth:10,eleventh:11,twelfth:12};
weigh(SK.geo); trunkLv(SK.geo);
loadEl.textContent=tx('ld5'); await new Promise(r=>setTimeout(r,20));

/* ================= 6. Υλικά και πλέγματα ================= */
const boneM=new THREE.MeshStandardMaterial({color:0xffffff, vertexColors:true, roughness:0.55});
const BONEC=new THREE.Color(0xe9dcc0), ORIC=new THREE.Color(0xe5483c), INSC=new THREE.Color(0x3c7fe6), BOTHC=new THREE.Color(0xa65ad8);
// Μεσοσπονδύλιοι δίσκοι (BodyParts3D): δικό τους χρώμα (ινοχόνδρος) και επίπεδο, π.χ. ['L4','L5']
const DISCC=new THREE.Color(0xd3e0e6), DSKN={first:1,second:2,third:3,fourth:4,fifth:5,sixth:6,seventh:7,eighth:8,ninth:9,tenth:10,eleventh:11,twelfth:12};
function discLv(raw){ const n=raw.toLowerCase().trim(); if(n==='intervertebral disk') return ['T12','L1']; let m=n.match(/^intervertebral disk of (.+)$/); if(!m) return null; const t=m[1]; let c=null;
  if(t==='axis') c='C2'; else if((m=t.match(/^(\w+) (cervical|thoracic|lumbar) vertebra$/))&&DSKN[m[1]]) c=({cervical:'C',thoracic:'T',lumbar:'L'})[m[2]]+DSKN[m[1]]; if(!c) return null;
  return [c,({C7:'T1',T12:'L1',L5:'S1'})[c]||c[0]+(+c.slice(1)+1)]; }
BN.info.forEach(p=>{ const lv=discLv(p.name); if(lv) p.disc=lv; });
{ const n=BN.geo.attributes.position.count, c=new Float32Array(n*3), dk=new Float32Array(n*4); for(let i=0;i<n;i++){ c[3*i]=BONEC.r; c[3*i+1]=BONEC.g; c[3*i+2]=BONEC.b; }
  // ό,τι δεν είναι οστό έχει δικό του υλικό: 2 τένοντας/απονεύρωση, 3 υαλοειδής χόνδρος, 4 δόντι, 5 ούλα
  const TIS=[[/calcaneal tendon|iliotibial tract|interosseous membrane/i,2,new THREE.Color(0xd2cbb9)],[/cartilage/i,3,new THREE.Color(0xc9d3d3)],[/tooth$/i,4,new THREE.Color(0xf3eee0)],[/gingiva/i,5,new THREE.Color(0xc9807a)]];
  BN.info.forEach(p=>{ const t=TIS.find(q=>q[0].test(p.name)); if(t) for(let v=p.v0;v<p.v0+p.vn;v++){ c[3*v]=t[2].r; c[3*v+1]=t[2].g; c[3*v+2]=t[2].b; dk[4*v+3]=t[1]; } });
  BN.info.forEach(p=>{ if(!p.disc) return; for(let v=p.v0;v<p.v0+p.vn;v++){ c[3*v]=DISCC.r; c[3*v+1]=DISCC.g; c[3*v+2]=DISCC.b; dk[4*v]=p.c.x; dk[4*v+1]=p.c.y; dk[4*v+2]=p.c.z; dk[4*v+3]=1; } });
  BN.geo.setAttribute('color',new THREE.BufferAttribute(c,3)); BN.geo.setAttribute('dsk',new THREE.BufferAttribute(dk,4)); }
const BCOL0=BN.geo.attributes.color.array.slice();
// μυς: υγρή μεμβράνη (περιμύιο) πάνω από τις ίνες, σαν σε ανατομικό παρασκεύασμα
const musBase=new THREE.MeshPhysicalMaterial({color:0x6a1614, roughness:0.6, clearcoat:0.34, clearcoatRoughness:0.28, envMapIntensity:0.4});
const musFace=musBase.clone(); musFace.transparent=true; musFace.alphaTest=0.02; // ίδιο υλικό για τα φύλλα του προσώπου, με άκρες που σβήνουν απαλά
const musOn=new THREE.MeshStandardMaterial({color:0xf24a30, roughness:0.45, emissive:0x7a1608, emissiveIntensity:0.45});
const musAct=new THREE.MeshStandardMaterial({color:0xffa52e, roughness:0.42, emissive:0xff6a00, emissiveIntensity:0.4});
const musHide=new THREE.MeshBasicMaterial({visible:false});
// προσομοίωση βλάβης: παράλυτος (γκρι) και αδύναμος (πορτοκαλί) μυς
const musPara=new THREE.MeshStandardMaterial({color:0x5b6472, roughness:0.85});
// «Δες στο οστό»: ο μυς διάφανος πάνω από τα χρωματισμένα σημεία του οστού
const musGhost=new THREE.MeshStandardMaterial({color:0xff7a5c, roughness:0.5, transparent:true, opacity:0.3, depthWrite:false});
const musStr=new THREE.MeshStandardMaterial({color:0x3f8cff, roughness:0.5, emissive:0x0a2a66, emissiveIntensity:0.45}); // ανταγωνιστές που διατείνονται (εύρος κίνησης)
// «Ακτίνες Χ» γύρω από τον μυ που κινείται (όπως η προβολή κίνησης στους επαγγελματικούς άτλαντες): οι υπόλοιποι μύες σχεδόν διάφανοι
const musXr=new THREE.MeshStandardMaterial({color:0xd89a8c, roughness:0.55, transparent:true, opacity:0.13, depthWrite:false});
const musWeak=new THREE.MeshStandardMaterial({color:0xf2a03d, roughness:0.5, emissive:0x7a3a00, emissiveIntensity:0.35});
const skinM=new THREE.MeshPhysicalMaterial({vertexColors:true, roughness:0.62, clearcoat:0.15, clearcoatRoughness:0.6, transparent:true, opacity:0.45});
// Δέρμα σαν γυαλί: διάφανο εκεί που το κοιτάμε κατάματα, πιο ορατό στο περίγραμμα, ώστε οι μύες από κάτω να μην ξεθωριάζουν.
// Τα χρωματισμένα δερμοτόμια κρατούν όλη τη διαφάνεια που έχει ορίσει ο χρήστης, και στο 100% το δέρμα είναι αδιαφανές όπως πριν.
const skPl={value:0}; // όσο παίζει κίνηση, το δέρμα υποχωρεί για να φαίνεται ο μυς που δουλεύει
skinM.onBeforeCompile=sh=>{ sh.uniforms.skPl=skPl; sh.uniforms.skC={value:new THREE.Color(0xc4ccd6)}; sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 skC; uniform float skPl;').replace('#include <opaque_fragment>',`{ float skE=pow(1.0-abs(dot(normal,normalize(vViewPosition))),1.7), skK=smoothstep(0.03,0.16,distance(vColor.rgb,skC));
  diffuseColor.a*=mix(mix(mix(0.16,1.15,skE),1.0,skK)*mix(1.0,0.4,skPl),1.0,smoothstep(0.7,0.98,opacity)); }
#include <opaque_fragment>`); }; skinM.customProgramCacheKey=()=>'skin2';
MU.info.forEach(p=>MU.geo.addGroup(p.i0,p.in,0));
// Το δέρμα του BodyParts3D είναι διπλό (έξω και μέσα τοίχωμα). Σχεδιάζεται και πατιέται μόνο το έξω (META.skO: ένα bit ανά κορυφή)·
// οι τομές και οι υπολογισμοί συνεχίζουν με το πλήρες, κλειστό πλέγμα.
const SKO=(()=>{ if(!META.skO) return null; const b=atob(META.skO); return v=>v>=b.length*8||(b.charCodeAt(v>>3)>>(v&7))&1; })();
function skinOut(full){ if(!SKO) return full; if(full.userData.out) return full.userData.out; const g=new THREE.BufferGeometry(), I=full.index.array, idx=[]; for(let k=0;k<I.length;k+=3) if(SKO(I[k])&&SKO(I[k+1])&&SKO(I[k+2])) idx.push(I[k],I[k+1],I[k+2]);
  g.attributes=full.attributes; g.setIndex(idx); g.computeBoundsTree(); g.userData.full=full; return full.userData.out=g; }
const boneMesh=new THREE.SkinnedMesh(BN.geo,boneM), musMesh=new THREE.SkinnedMesh(MU.geo,[musBase,musOn,musAct,musHide,musPara,musWeak,musGhost,musStr,musXr,musFace]), skin=new THREE.SkinnedMesh(skinOut(SK.geo),skinM);
if(SHADOWS) [boneMesh,musMesh].forEach(m=>{ m.castShadow=true; m.receiveShadow=true; });
[boneMesh,musMesh,skin].forEach(m=>{ m.frustumCulled=false; m.bind(skeleton); if(!m.geometry.boundsTree) m.geometry.computeBoundsTree(); });
skin.renderOrder=5; G.bone.add(boneMesh); G.mus.add(musMesh); G.skin.add(skin);
/* Λιγότερες σχεδιάσεις ανά καρέ: η λογική δουλεύει με τις ομάδες του MU.geo (μία ανά μυ),
   ενώ η κάρτα γραφικών παίρνει ένα αντίγραφο όπου συνεχόμενες ομάδες με το ίδιο υλικό ενώνονται. */
function rgeoOf(src){ const g=new THREE.BufferGeometry(); g.index=src.index; g.attributes=src.attributes; g.morphAttributes=src.morphAttributes; g.morphTargetsRelative=src.morphTargetsRelative;
  if(src.boundsTree) g.boundsTree=src.boundsTree; g.userData.lg=src; return g; }
function compactGroups(rg){ const src=rg.userData.lg, out=rg.groups, L=rg.userData.lodOn?rg.userData.lodR:null, sg=src.groups; out.length=0; let cur=null;
  for(let i=0;i<sg.length;i++){ const q=sg[i], st=L?L[2*i]:q.start, cn=L?L[2*i+1]:q.count; if(!cn) continue; const mi=q.materialIndex; if(mi===0&&src.userData.fgi&&src.userData.fgi.has(i)) continue;
    if(cur&&cur.materialIndex===mi&&cur.start+cur.count===st) cur.count+=cn; else { cur={start:st,count:cn,materialIndex:mi}; out.push(cur); } }
  // φύλλα του προσώπου στο τέλος, από το βάθος προς την επιφάνεια: οι άκρες τους σβήνουν (διαφάνεια) πάνω σε ό,τι είναι από κάτω
  if(src.userData.fgi) for(const i of src.userData.fgi){ const q=sg[i]; if(q.materialIndex!==0) continue; const st=L?L[2*i]:q.start, cn=L?L[2*i+1]:q.count; const z=out[out.length-1]; if(cn){ if(z&&z.materialIndex===9&&z.start+z.count===st) z.count+=cn; else out.push({start:st,count:cn,materialIndex:9}); } } }
// Μάτια, αυτιά και χόνδροι της μύτης πλάι στους μύες του προσώπου (μόνο εικόνα: δεν πατιούνται)
const headDecor=(()=>{ const pos=[], col=[], idx=[], w=BONE.head.userData.w; const add=(P,I,cf)=>{ const o=pos.length/3; for(let k=0;k<P.length;k+=3){ pos.push(P[k]-w.x,P[k+1]-w.y,P[k+2]-w.z); col.push(...cf(k/3)); } for(const i of I) idx.push(i+o); };
  const lin=h=>new THREE.Color(h).toArray(), WH=lin(0xf3efe8), IR=lin(0x6d4a2c), PU=lin(0x0b0807), LI=lin(0x2c1a10), CA=lin(0xcfcdc2), NH=lin(0x3a1d18), EA=lin(0xd8a88e), LD=lin(0xc98f7e), AL=lin(0xd3ccbf), GR=lin(0x9a8f86), GA=lin(0xdccbbd);
  for(const sg of [1,-1]){ // βολβός: σκληρός χιτώνας, ίριδα, κόρη
    { const P=[], I=[], C=[], n=28, m=40; for(let i=0;i<=n;i++) for(let j=0;j<=m;j++){ const a=(i<14?i*2.4:33.6+(i-14)*(146.4/14))*Math.PI/180, b=2*Math.PI*j/m, dg=a*180/Math.PI, r=EYER+0.0011*(1-sst(12,30,dg));
        P.push(sg*EYE[0]+r*Math.sin(a)*Math.cos(b),EYE[1]+r*Math.sin(a)*Math.sin(b),EYE[2]+r*Math.cos(a)); C.push(dg<11?PU:dg<25?IR:dg<27?LI:WH); if(i<n&&j<m){ const k=i*(m+1)+j; I.push(k,k+m+1,k+1,k+1,k+m+1,k+m+2); } }
      add(P,I,k=>C[k]); }
    { const nr=18, na=52, P=[], I=[]; for(const f of [0,1]) for(let i=0;i<=nr;i++) for(let j=0;j<na;j++){ const e=sst(1,0.9,i/nr), q=earAt(sg,2*Math.PI*j/na,i/nr,f?-0.0011-0.0013*e:-0.0011+0.0011*e); P.push(q.x,q.y,q.z); }
      for(const f of [0,1]) for(let i=0;i<nr;i++) for(let j=0;j<na;j++){ const o=f*(nr+1)*na, j1=(j+1)%na, a=o+i*na+j, b=o+i*na+j1, c=a+na, d=b+na; (sg>0)!==!!f?I.push(a,b,c,b,d,c):I.push(a,c,b,b,c,d); }
      add(P,I,()=>EA); }
    // χείλος των βλεφάρων
    { const M=headMap(sg), F=FRING['Σφιγκτήρας των βλεφάρων'], tc=M.th(...F.c), Rc=M.r(tc,F.c[1],0.8), n=64, m=8, P=[], I=[], C=[]; for(let i=0;i<n;i++){ const a=2*Math.PI*i/n, ca=Math.cos(a), sa=Math.sin(a), k=0.35+0.65*sst(0,0.45,Math.abs(sa));
        const c=(e)=>{ const X=(F.i[0]+e)*ca, Y=(F.i[1]+e)*sa*(1-0.25*ca*ca), t=tc+X/Rc, y=F.c[1]+Y; return [t,y,M.r(t,y,F.f[0])]; };
        for(let j=0;j<m;j++){ const b=2*Math.PI*j/m, q=c(0.0011*k*Math.cos(b)), v=M.p(q[0],q[1],q[2]-0.0001+0.0008*k*Math.sin(b)); P.push(v.x,v.y,v.z); C.push(LD); const i1=(i+1)%n, j1=(j+1)%m, A=i*m+j, B=i*m+j1, D=i1*m+j, E=i1*m+j1; I.push(A,B,D,B,E,D); } }
      add(P,I,k=>C[k]); } }
  const ray=new THREE.Ray(), O=new THREE.Vector3(), DV=new THREE.Vector3(), mixc=(a,b,k)=>a.map((x,i)=>x+(b[i]-x)*k), BO=lin(0xe8dfcb);
  // επικράνια απονεύρωση: λεπτή τενόντια μεμβράνη στην κορυφή του κρανίου, ανάμεσα στον μετωπιαίο και τον ινιακό
  { const nl=96, nr=22, c=[0,1.605,-0.012], R=new Float32Array((nr+1)*nl), P=[], I=[], C=[], hit=(l,f)=>{ const sf=Math.sin(f); DV.set(sf*Math.sin(l),Math.cos(f),sf*Math.cos(l)); ray.set(O.set(c[0]+0.3*DV.x,c[1]+0.3*DV.y,c[2]+0.3*DV.z),DV.clone().negate()); const h=BNG.boundsTree.raycastFirst(ray,THREE.DoubleSide); return h?0.3-h.distance:0.1; };
    const yb=l=>crv([1.672,1.684,1.676,1.668,1.656,1.634,1.622],Math.abs(l)/Math.PI), pol=[]; for(let j=0;j<nl;j++){ const l=2*Math.PI*j/nl-Math.PI; let a=0.2, b=1.5; for(let q=0;q<9;q++){ const f=(a+b)/2; if(c[1]+hit(l,f)*Math.cos(f)>yb(l)) a=f; else b=f; } pol[j]=a; }
    for(let i=0;i<=nr;i++) for(let j=0;j<nl;j++) R[i*nl+j]=hit(2*Math.PI*j/nl-Math.PI,pol[j]*Math.max(0.004,i/nr));
    const R0=R.slice(); for(let q=0;q<8;q++){ const o=R.slice(); for(let i=0;i<=nr;i++) for(let j=0;j<nl;j++){ const g=(a,b)=>o[Math.max(0,Math.min(nr,a))*nl+(b+nl)%nl]; R[i*nl+j]=Math.max(R0[i*nl+j],(2*g(i,j)+g(i-1,j)+g(i+1,j)+g(i,j-1)+g(i,j+1))/6); } }
    for(let i=0;i<=nr;i++) for(let j=0;j<nl;j++){ const l=2*Math.PI*j/nl-Math.PI, u=i/nr, f=pol[j]*Math.max(0.004,u), e=sst(0.86,1,u), r=R[i*nl+j]+0.0017-0.0030*e-0.0014*sst(0.55,0.85,Math.cos(l))*sst(0.3,0.6,u), sf=Math.sin(f), st=Math.sin(j*2.399)*Math.sin(j*0.71+1); P.push(c[0]+r*sf*Math.sin(l),c[1]+r*Math.cos(f),c[2]+r*sf*Math.cos(l)); C.push(mixc(GA.map(x=>x*(1+0.05*st*sst(0.1,0.5,u))),BO,e)); if(i<nr){ const j1=(j+1)%nl, a=i*nl+j, b=i*nl+j1, d=a+nl, g=b+nl; I.push(a,d,b,b,d,g); } }
    add(P,I,k=>C[k]); }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(col,3)); g.setIndex(idx); g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshPhysicalMaterial({vertexColors:true,roughness:0.42,clearcoat:0.35,clearcoatRoughness:0.2,side:THREE.DoubleSide})); m.raycast=()=>{}; if(SHADOWS){ m.castShadow=true; m.receiveShadow=true; } BONE.head.add(m);
  // χόνδροι της μύτης (πλάγιος, μείζων πτερυγιαίος): οι άκρες σβήνουν πάνω στο οστό
  { const p=[], c=[], N=NOSE; N.P.forEach(([x,y,z],k)=>{ p.push(x-w.x,y-w.y,z-w.z); const ax=Math.abs(x), g=Math.min(1,0.9*Math.exp(-(((y-1.5695-0.10*ax)/0.0011)**2))*sst(0.0015,0.004,ax)+0.8*Math.exp(-((x/0.0009)**2))*sst(1.588,1.580,y)), dk=sst(0.0135,0.0085,N.K[k])*sst(1.566,1.561,y);
      c.push(...mixc(mixc(mixc(y<1.5695+0.10*ax?AL:CA,BO,sst(1.578,1.588,y)),GR,0.55*g),NH,dk),N.A[k]); });
    const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(c,4)); g.setIndex(N.I); g.computeVertexNormals();
    const n=new THREE.Mesh(g,new THREE.MeshPhysicalMaterial({vertexColors:true,transparent:true,alphaTest:0.03,roughness:0.5,clearcoat:0.25,clearcoatRoughness:0.3})); n.renderOrder=-1; n.raycast=()=>{}; if(SHADOWS) n.receiveShadow=true; m.add(n); }
  return m; })();
const headGi=MU.info.findIndex(p=>p.name==='Σφιγκτήρας των βλεφάρων');
// φαίνονται μόνο όταν φαίνεται και ο σφιγκτήρας των βλεφάρων (όχι όταν οι μύες είναι κρυμμένοι ή διάφανοι) και δεν έχουν ανοίξει τα αληθινά όργανα του ματιού
// οι ψημένες σκιές «από όλους τους μύες» ισχύουν μόνο όταν όλοι φαίνονται: μόλις κρυφτεί ή γίνει διάφανος ένας μυς, οι βαθύτεροι φωτίζονται κανονικά
function aoSync(){ const g=MU.geo.groups; let hid=peel>=2||BL.some(b=>Math.abs(b.rotation.x)+Math.abs(b.rotation.y)+Math.abs(b.rotation.z)>0.6); for(let i=0;!hid&&i<g.length;i++){ const m=g[i].materialIndex; hid=m===3||m===6||m===8; } aoMixU.value+=((hid?0:1)-aoMixU.value)*(RM||hid?1:0.2);
  let bend=0; BL.forEach(b=>{ bend=Math.max(bend,Math.abs(b.rotation.x)+Math.abs(b.rotation.y)+Math.abs(b.rotation.z)); }); aoLowU.value=0.74*Math.min(1,Math.max(0,(bend-0.12)/0.6)); }
function headDecorSync(){ aoSync();  const mi=MU.geo.groups[headGi].materialIndex; const m=musMesh.material[mi]; headDecor.visible=G.mus.visible&&musMesh.visible&&m.visible&&!(m.transparent&&m.opacity<0.9)&&!sysM[8].visible; }
const RGEO=[]; { const rg=rgeoOf(MU.geo); musMesh.geometry=rg; RGEO.push(rg); }
SK.geo.setAttribute('color',new THREE.BufferAttribute(new Float32Array(SK.geo.attributes.position.count*3),3));
let posA=SK.geo.attributes.position, colA=SK.geo.attributes.color, nrmA=SK.geo.attributes.normal;
let LAB=new Int8Array(posA.count);
function labelSkin(){ LAB=new Int8Array(posA.count); for(let v=0;v<posA.count;v++){ const x=posA.getX(v),y=posA.getY(v),z=posA.getZ(v); nearestPart(x,y,z); const r=dermOf(Math.abs(x),y,z,PART); LAB[v]=r?IDS.indexOf(r):-1; } }
labelSkin();
const SKINC=new THREE.Color(0xc4ccd6), TMP=new THREE.Color(), DARK=new THREE.Color(0x0b1016), WHITE=new THREE.Color(0xffffff);
const KP={};
function keyPoints(){ Object.entries(KEY).forEach(([id,p])=>{ const li=IDS.indexOf(id); let bi=-1, bd=1e9;
  for(let v=0;v<posA.count;v++){ if(LAB[v]!==li||posA.getX(v)<0) continue; const d=(posA.getX(v)-p[0])**2+(posA.getY(v)-p[1])**2+(posA.getZ(v)-p[2])**2; if(d<bd){bd=d;bi=v;} }
  if(bi>=0) KP[id]={p:new THREE.Vector3(posA.getX(bi),posA.getY(bi),posA.getZ(bi)), n:new THREE.Vector3(nrmA.getX(bi),nrmA.getY(bi),nrmA.getZ(bi))}; }); }
keyPoints();
/* Ενωμένη γεωμετρία: πολλά μικρά κομμάτια γίνονται μία mesh (μία ομάδα ανά κομμάτι), άρα λίγες κλήσεις σχεδίασης.
   Τα αρχικά κομμάτια μένουν αόρατα για το πάτημα και τη λογική. */
function joinGeos(list,skinned){ let nv=0, ni=0; list.forEach(g=>{ nv+=g.attributes.position.count; ni+=g.index.count; });
  const names=['position','normal','uv'].concat(skinned?['skinIndex','skinWeight']:[]), A={}; list[0]&&names.forEach(n=>{ const a=list[0].attributes[n]; A[n]=new a.array.constructor(nv*a.itemSize); });
  const I=new Uint32Array(ni), out=new THREE.BufferGeometry(), R=[]; let v0=0, i0=0;
  list.forEach(g=>{ const n=g.attributes.position.count, X=g.index;
    names.forEach(k=>{ const a=g.attributes[k]; A[k].set(a.array.subarray(0,n*a.itemSize),v0*a.itemSize); });
    for(let i=0;i<X.count;i++) I[i0+i]=X.getX(i)+v0; R.push({v0,vn:n,i0,in:X.count}); out.addGroup(i0,X.count,0); v0+=n; i0+=X.count; });
  names.forEach(k=>{ const a=list[0].attributes[k]; out.setAttribute(k,new THREE.BufferAttribute(A[k],a.itemSize,a.normalized)); }); out.setIndex(new THREE.BufferAttribute(I,1));
  return {geo:out,R}; }
// άκαμπτα: μυελός και ρίζες
const RIGID=[], nervPickR=new THREE.Group(); nervPickR.visible=false;
// ο μυελός λυγίζει μαζί με τη σπονδυλική στήλη (αλλιώς έβγαινε πίσω από τον αυχένα στην κάμψη)
{ const o=G.nerve.children.find(m=>m.userData.cord), g=o.geometry, P=g.attributes.position, n=P.count, si=new Uint16Array(n*4), sw=new Float32Array(n*4), J=[...TLV.slice(1).map((e,i)=>[TLV[i][0],e[0],TLV[i][1],e[1]]),['trunk','neck',1.43,1.465],['neck','head',1.54,1.562]];
  for(let v=0;v<n;v++){ const y=P.getY(v); let j=J.length-1; while(j>0&&y<J[j][2]) j--; const [a,b,y0,y1]=J[j]; let u=Math.min(1,Math.max(0,(y-y0)/(y1-y0))); u=u*u*(3-2*u); si[4*v]=BI[a]; si[4*v+1]=BI[b]; sw[4*v]=1-u; sw[4*v+1]=u; }
  g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4)); g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));
  const m=new THREE.SkinnedMesh(g,cordM); m.frustumCulled=false; m.bind(skeleton); m.userData.cord=1; G.nerve.remove(o); G.nerve.add(m); }
G.nerve.children.forEach(o=>{ if(o.isSkinnedMesh) return; o.updateMatrix(); const c=new THREE.Box3().setFromObject(o).getCenter(new THREE.Vector3()); o.matrixAutoUpdate=false; RIGID.push({o,seg:trunkSeg(segOf(c.x,c.y,c.z),c.x,c.y),rest:o.matrix.clone()}); });
{ const bySeg={}; RIGID.filter(r=>r.o.userData.root).forEach(r=>(bySeg[r.seg]=bySeg[r.seg]||[]).push(r));
  Object.entries(bySeg).forEach(([seg,rs])=>{ const {geo,R}=joinGeos(rs.map(r=>r.o.geometry.clone().applyMatrix4(r.rest)));
    const rg=rgeoOf(geo); RGEO.push(rg); const M=new THREE.Mesh(rg,[nerveM]); M.matrixAutoUpdate=false; G.nerve.add(M); RIGID.push({o:M,seg,rest:new THREE.Matrix4()});
    rs.forEach((r,k)=>{ const o=r.o, gr=geo.groups[k]; G.nerve.remove(o); nervPickR.add(o);
      const px={get material(){ return M.material[gr.materialIndex]; }, set material(m){ let j=M.material.indexOf(m); if(j<0){ j=M.material.length; M.material.push(m); } gr.materialIndex=j; }};
      const L=ROOT[o.userData.root].meshes; L[L.indexOf(o)]=px; }); }); }
G.nerve.add(nervPickR);

/* ================= 7. Κατάλογος μυών ================= */
const span=(a,b)=>{ const i=IDS.indexOf(a), j=IDS.indexOf(b); return IDS.slice(i,j+1); };
const parseRoots=s=>{ const out=[]; (s||'').split(',').forEach(tk=>{ const m=tk.trim().match(/^([A-Za-z]+\d+)(?:-([A-Za-z]+\d+))?$/); if(m&&byId[m[1]]) (m[2]?span(m[1],m[2]):[m[1]]).forEach(i=>{ if(!out.includes(i)) out.push(i); }); }); return out; };
const rng=ids=>ids.length?(ids.length>1?GR(ids[0])+'–'+GR(ids[ids.length-1]):GR(ids[0])):'';
const MUSC=[], MBY={}, GROUP2PART=[];
MU.info.forEach((p,gi)=>{ let key, m;
  if(p.sch){ m=p.sch.meta; key='S:'+m[0]; } else { key=baseName(p.name); m=MMETA[key]||[key,'','—','—','none']; }
  let info=MBY[key]; if(!info){ info=MBY[key]={name:m[0],nm:tr(m[0]),roots:parseRoots(m[1]),nerve:m[2],act:m[3],nerveT:tr(m[2]),actT:tr(m[3]),anim:m[4],sch:!!p.sch,real:!!(p.sch&&p.sch.real),en:p.sch?'':key,parts:[]}; MUSC.push(info); }
  const sg=p.sch?p.sch.sg:/\bright\b/i.test(p.name)?-1:/\bleft\b/i.test(p.name)?1:(Math.abs(p.c.x)<0.01?0:Math.sign(p.c.x));
  const part={gi,sg,c:p.c,info}; info.parts.push(part); GROUP2PART[gi]=part; });
MUSC.sort((a,b)=>a.nm.localeCompare(b.nm,LANG));
const shortNm=info=>info.nm.split(' (')[0].split(' – ')[0];
const enSpan=info=>{ const e=enOf(info); return e&&e.toLowerCase()!==info.nm.toLowerCase()?` <span class="en">${e}</span>`:''; };
const musStarts=MU.info.map(p=>p.i0);
function partOfFace(fi){ const i=fi*3; let lo=0, hi=musStarts.length-1; while(lo<hi){ const mid=(lo+hi+1)>>1; if(musStarts[mid]<=i) lo=mid; else hi=mid-1; } return GROUP2PART[lo]; }
const setMat=(part,mi)=>{ MU.geo.groups[part.gi].materialIndex=mi; };

/* ================= 8. Πορεία νεύρου προς το δέρμα (σχηματική) ================= */
function viaFor(id){ const r=byId[id].plex, R=ROOT[id], k=KP[id]?KP[id].p:null, st=[R.fx+0.022,R.yf-0.006,R.fz+0.008];
  if(id==='C1') return [st,[0.03,1.53,-0.07]];
  if(r==='cerv'){ if(id==='C2') return [st,[0.04,1.53,-0.07]]; if(id==='C3') return [st,[0.05,1.46,-0.01]]; return [st,[0.06,1.44,0.0],[0.11,1.42,0.0]]; }
  if(r==='brach'){ const b=[st,[0.05,1.43,-0.01],[0.09,1.4,0.015],[0.135,1.345,-0.01]];
    if(id==='C5') return [...b,[0.19,1.25,-0.005]]; if(id==='T1') return [...b,[0.17,1.25,-0.03]]; return [...b,[0.18,1.25,-0.02],[0.205,1.12,0.0],[0.255,0.89,0.025]]; }
  if(r==='thor'){ if(id==='T2') return [st,[0.08,R.yf,-0.08],[0.13,1.36,-0.03]];
    const y=k?k.y:R.yf-0.05; return [st,[0.07,R.yf-0.01,-0.1],[0.14,(R.yf+y)/2,-0.01],[0.1,y+0.005,0.09]]; }
  if(r==='lumb'){ const b=[st,[0.04,R.yf-0.03,-0.02],[0.07,0.95,0.02],[0.08,0.87,0.06]];
    if(id==='L4') return [...b,[0.05,0.55,0.0],[0.055,0.3,-0.03]]; if(id==='L3') return [...b,[0.06,0.62,0.03]]; return b; }
  if(id==='L5'||id==='S1'||id==='S2'){ const b=[st,[0.04,0.95,-0.05],[0.07,0.9,-0.08],[0.085,0.8,-0.07],[0.09,0.62,-0.06]];
    if(id==='S2') return b; b.push([0.08,0.5,-0.05]); if(id==='L5') return [...b,[0.105,0.42,-0.03],[0.09,0.16,0.0]]; return [...b,[0.08,0.3,-0.05],[0.08,0.1,-0.05]]; }
  if(id==='Co1') return [st,[0.004,0.85,-0.105]];
  return [st,[0.03,0.9,-0.05],[0.04,0.83,-0.07]]; }
const kpM=new THREE.MeshBasicMaterial({color:0xffffff});
const ringM=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.8,side:THREE.DoubleSide,depthWrite:false});
let pulse=[];

/* ================= 9. Ετικέτες ================= */
function mkLabel(text,cls,pos){ const el=document.createElement('div'); el.className='lab '+(cls||''); el.textContent=text; const o=new CSS2DObject(el); o.position.copy(pos); return o; }
const staticLabs=new THREE.Group(); G.lab.add(staticLabs);
[['C1','Άτλαντας (Α1)'],['C7','Α7'],['T1','Θ1'],['T12','Θ12'],['L5','Ο5']].forEach(([id,t])=>{ const l=lvBy[id]; staticLabs.add(mkLabel(tr(t),'dim',new THREE.Vector3(-0.09,(l.top+l.bot)/2,l.z-0.03))); });
staticLabs.add(mkLabel(tr('Ιερό οστό'),'dim',new THREE.Vector3(-0.08,0.93,-0.09)));
staticLabs.add(mkLabel(tr('Κώνος μυελού (Ο1–Ο2)'),'dim',new THREE.Vector3(0.08,CONUS,canalZ(CONUS))));
const dynLabs=new THREE.Group(); G.lab.add(dynLabs);
const musLabs=new THREE.Group(); G.lab.add(musLabs);
let musOnly=false;
function paintMus(id){ musLabs.clear(); HOLD=[];
  MUSC.forEach(info=>{ const on=info.roots.includes(id);
    info.parts.forEach(p=>setMat(p,on?1:(musOnly?3:0)));
    if(on){ const p=info.parts.find(q=>q.sg>=0)||info.parts[0]; musLabs.add(mkLabel(shortNm(info),'dim mus',p.c)); } }); }

/* ================= 10. Επιλογή ρίζας ================= */
let curId=null, allMode=false;
function paint(){ const sel=curId?IDS.indexOf(curId):-99;
  const LN_=LESN&&LESN.length===posA.count?LESN:null;
  for(let v=0;v<posA.count;v++){ const li=LAB[v];
    if(LN_) TMP.copy(LN_[v]?NUMBC:SKINC); else if(li===sel) TMP.set(HEX[D[li].reg]); else if(allMode&&li>=0) TMP.setHSL((li*0.381966)%1,0.62,li%2?0.5:0.62); else TMP.copy(SKINC);
    colA.setXYZ(v,TMP.r,TMP.g,TMP.b); }
  colA.needsUpdate=true; }
const selCache={}; const selM=col=>{ const k=col.getHexString(); return selCache[k]||(selCache[k]=new THREE.MeshStandardMaterial({color:col,emissive:col,emissiveIntensity:0.75,roughness:0.35})); };
let anim=null, lastBox=null, autoFocus=true, ready=false;
function show(id){
  if(LES) lesOff(); if(typeof romOff==='function') romOff(); curId=id; const d=byId[id], col=new THREE.Color(HEX[d.reg]); viewerEl.style.setProperty('--sel',HEX[d.reg]);
  paint(); D.forEach(o=>ROOT[o.id].meshes.forEach(m=>{ m.material=o.id===id?selM(col):nerveM; }));
  G.path.clear(); dynLabs.clear(); pulse=[]; paintMus(id); speakSel('root',id); fillMyo(id);
  const R=ROOT[id], via=viaFor(id), k=KP[id], box=new THREE.Box3();
  [-1,1].forEach(sg=>{ const pts=via.map(p=>new THREE.Vector3(sg*p[0],p[1],p[2]));
    if(k){ const kp=k.p.clone().addScaledVector(k.n,-0.006); kp.x*=sg; pts.push(kp); }
    if(pts.length>1) G.path.add(tube(pts,0.0019,selM(col),90));
    if(k){ const kp=k.p.clone(); kp.x*=sg; const n=k.n.clone(); n.x*=sg;
      const dot=new THREE.Mesh(new THREE.SphereGeometry(0.0065,16,12),kpM); dot.position.copy(kp).addScaledVector(n,0.002); G.path.add(dot);
      const ring=new THREE.Mesh(new THREE.RingGeometry(0.009,0.0115,32),ringM); ring.position.copy(dot.position).addScaledVector(n,0.001); ring.lookAt(dot.position.clone().add(n)); G.path.add(ring); pulse.push(ring);
      if(sg>0){ dynLabs.add(mkLabel(tx('asiaPt')+' · '+d.gr,'',kp.clone().addScaledVector(n,0.01))); box.expandByPoint(kp); } }
    if(sg>0) pts.forEach(p=>box.expandByPoint(p)); });
  const fp=new THREE.Vector3(R.fx+0.03,R.yf,R.fz); dynLabs.add(mkLabel(d.gr+' · '+tx('exitLow')+' '+d.exit,'main',fp)); box.expandByPoint(fp);
  if(!k) box.expandByPoint(new THREE.Vector3(0.05,R.yf-0.05,0.0));
  lastBox=box; if(autoFocus&&ready) focusBox(box); }


/* ================= 11β. Έκφυση και κατάφυση πάνω στα οστά ================= */
const boneStarts=BN.info.map(p=>p.v0), boneBase=BN.info.map(p=>p.name.replace(/\b(right|left) ?/gi,'').trim().toLowerCase());
const boneOfV=v=>{ let lo=0, hi=boneStarts.length-1; while(lo<hi){ const mid=(lo+hi+1)>>1; if(boneStarts[mid]<=v) lo=mid; else hi=mid-1; } return lo; };
let attDirty=[];
const oiOf=info=>OI[info.sch?info.name:info.en]||null;
const OIT={}; for(const k in OI) OIT[k]=[tr(OI[k][0]),tr(OI[k][1])];
const oiT=info=>OIT[info.sch?info.name:info.en]||null;
function clearAttach(){ attPinsClear(); bvOff(); if(!attDirty.length) return; const c=BN.geo.attributes.color; attDirty.forEach(v=>c.setXYZ(v,BCOL0[3*v],BCOL0[3*v+1],BCOL0[3*v+2])); c.needsUpdate=true; attDirty=[]; }
function showAttach(info,sg){ clearAttach(); const oi=oiOf(info); if(!oi) return 0;
  const reO=oi[2]?new RegExp('\\b(?:'+oi[2]+')'):null, reI=oi[3]?new RegExp('\\b(?:'+oi[3]+')'):null; // \b: το «tibia» να μη ταιριάζει στο «iliotibial tract» if(!reO&&!reI) return 0;
  const bvh=BN.geo.boundsTree, idx=BN.geo.index, mp=MU.geo.attributes.position, bp=BN.geo.attributes.position, q=new THREE.Vector3(), hit={}, contacts=new Map();
  info.parts.filter(p=>p.sg===sg||p.sg===0).forEach(p=>{ const mi=MU.info[p.gi], step=Math.max(1,Math.floor(mi.vn/2500));
    for(let v=mi.v0;v<mi.v0+mi.vn;v+=step){ q.fromBufferAttribute(mp,v); const r=bvh.closestPointToPoint(q,hit,0,0.009); if(!r) continue;
      const b=boneOfV(idx.getX(3*r.faceIndex)), nm=boneBase[b], o=reO&&reO.test(nm), i=reI&&reI.test(nm); if(!o&&!i) continue;
      const cls=o&&i?2:o?0:1; let L=contacts.get(b); if(!L){ L=[[],[],[]]; contacts.set(b,L); } const pt=r.point.clone(); pt.vx=idx.getX(3*r.faceIndex); L[cls].push(pt); } });
  const col=BN.geo.attributes.color, C=[ORIC,INSC,BOTHC]; let n=0;
  contacts.forEach((L,b)=>{ const bi=BN.info[b]; L.forEach((pts,cls)=>{ if(!pts.length) return; const sub=pts.length>220?pts.filter((_,k)=>k%Math.ceil(pts.length/220)===0):pts;
    for(let v=bi.v0;v<bi.v0+bi.vn;v++){ q.fromBufferAttribute(bp,v); for(const p of sub){ if(q.distanceToSquared(p)<0.0081*0.0081){ col.setXYZ(v,C[cls].r,C[cls].g,C[cls].b); attDirty.push(v); n++; break; } } } }); });
  col.needsUpdate=true; attPins(contacts,info); return n; }
// Σημάδια έκφυσης (κόκκινο) και κατάφυσης (μπλε): φαίνονται και μέσα από τον μυ, και ακολουθούν το οστό στην κίνηση
const attG=new THREE.Group(); attG.renderOrder=20; scene.add(attG); const attLabs=new THREE.Group(); G.lab.add(attLabs); let ATTP=[];
const pinGeo=new THREE.SphereGeometry(0.0058,18,14), pinRing=new THREE.RingGeometry(0.0072,0.0096,32);
const pinMat=c=>new THREE.MeshBasicMaterial({color:c,depthTest:false,transparent:true,opacity:0.95});
const PINM=[pinMat(0xe5483c),pinMat(0x3c7fe6)], PINR=[0,1].map(k=>new THREE.MeshBasicMaterial({color:k?0x3c7fe6:0xe5483c,depthTest:false,transparent:true,opacity:0.8,side:THREE.DoubleSide}));
let attInfo=null;
function attPinsClear(){ attG.clear(); attLabs.clear(); ATTP=[]; attInfo=null; const b=document.getElementById('nowBone'); if(b) b.hidden=true; }
function attPins(contacts,info){ attPinsClear(); const oi=oiT(info);
  [0,1].forEach(cls=>{ let best=null; contacts.forEach((L,b)=>{ const pts=L[cls].concat(L[2]); if(pts.length&&(!best||pts.length>best.length)) best=pts; }); if(!best) return;
    const c=new THREE.Vector3(); best.forEach(p=>c.add(p)); c.multiplyScalar(1/best.length); let near=best[0], d=1e9; best.forEach(p=>{ const e=p.distanceToSquared(c); if(e<d){ d=e; near=p; } });
    const si=BN.geo.attributes.skinIndex, sw=BN.geo.attributes.skinWeight; let seg=si.getX(near.vx), w=sw.getX(near.vx); for(let k=1;k<4;k++) if(sw.getComponent(near.vx,k)>w){ w=sw.getComponent(near.vx,k); seg=si.getComponent(near.vx,k); }
    const dot=new THREE.Mesh(pinGeo,PINM[cls]); dot.renderOrder=21; const ring=new THREE.Mesh(pinRing,PINR[cls]); ring.renderOrder=21; ring.userData.bill=1; attG.add(dot,ring); pulse.push(ring);
    const lab=mkLabel(tx(cls?'insertion':'origin'),'att '+(cls?'i':'o'),near); attLabs.add(lab); ATTP.push({rest:near.clone(),bone:skeleton.bones[seg],dot,ring,lab}); });
  attInfo=ATTP.length?info:null; const bb=document.getElementById('nowBone'); if(bb){ bb.hidden=!ATTP.length; bvBtnSync(); } attSync(); }
const _pq=new THREE.Vector3();
function attSync(){ ATTP.forEach(a=>{ _pq.copy(a.rest); const M=a.bone&&DM[a.bone.name]; if(M&&PLAY) _pq.applyMatrix4(M); a.dot.position.copy(_pq); a.ring.position.copy(_pq); a.ring.quaternion.copy(camera.quaternion); a.lab.position.copy(_pq); }); }
// «Δες στο οστό»: κρύβει το δέρμα και τους άλλους μύες, κάνει τον μυ διάφανο, ώστε να φαίνονται τα χρωματισμένα σημεία στο οστό
let BV=null;
function bvApply(){ if(!BV) return; const own=new Set(BV.info.parts.map(p=>p.gi)); MU.geo.groups.forEach((g,gi)=>{ const want=own.has(gi)?6:3; if(g.materialIndex!==want){ BV.prev.set(gi,g.materialIndex); g.materialIndex=want; } }); }
function bvOn(info){ if(BV) bvOff(); BV={info,prev:new Map(),skin:G.skin.visible,bone:G.bone.visible,mus:G.mus.visible}; G.skin.visible=false; G.bone.visible=true; G.mus.visible=true; bvApply(); bvBtnSync(); }
function bvOff(){ if(!BV) return; const b=BV; BV=null; b.prev.forEach((mi,gi)=>{ if(MU.geo.groups[gi].materialIndex===6||MU.geo.groups[gi].materialIndex===3) MU.geo.groups[gi].materialIndex=mi; }); G.skin.visible=b.skin; G.bone.visible=b.bone; G.mus.visible=b.mus; bvBtnSync(); }
function bvBtnSync(){ const b=document.getElementById('nowBone'); if(!b) return; b.setAttribute('aria-pressed',BV?'true':'false'); b.textContent=BV?tx('bvBack'):tx('bvBtn'); }
const bldHtml=info=>{ const b=window.BLD&&BLD.of(info.name); return b?` · <span class="bld">🩸 ${tx('bldL')}: ${esc(b.join(tx('sep')))}</span>`:''; };
const oiHtml=info=>{ const oi=oiT(info); return oi?` · <span class="oi o">${tx('origin')}</span> ${oi[0]} · <span class="oi i">${tx('insertion')}</span> ${oi[1]}`:''; };
/* ================= 11γ. Οι άκρες κάθε μυός ακολουθούν το οστό έκφυσης και κατάφυσης ================= */
// Χωρίς αυτό, η άκρη ενός μυός δένεται με την περιοχή του σώματος όπου βρίσκεται (π.χ. ο τένοντας του τρικεφάλου με τον βραχίονα)
// και δεν «τυλίγεται» γύρω από την άρθρωση. Εδώ οι κορυφές κοντά στην κατάφυση πηγαίνουν σταδιακά στο οστό κατάφυσης (π.χ. ωλένη),
// και κοντά στην έκφυση στο οστό έκφυσης.
// Τένοντες με γνωστό μήκος (κλάσμα του μήκους του μυός: στην έκφυση, στην κατάφυση), για μύες που το πλέγμα δεν τους ξεχωρίζει από το πάχος
const TFRAC=[[/^Δικέφαλος βραχιόνιος – μακρά/,0.2,0.11],[/^Δικέφαλος βραχιόνιος/,0.1,0.11],[/^Ορθός μηριαίος$/,0.07,0.23],[/^Μέσος πλατύς$/,0,0.2],[/^Έξω πλατύς$/,0,0.19],[/^Έσω πλατύς$/,0,0.09],[/^Ημιυμενώδης$/,0.24,0.07],[/^Ημιτενοντώδης$/,0,0.3],[/^Ισχνός$/,0,0.2],[/^Ραπτικός$/,0,0.05],
 [/^Δικέφαλος μηριαίος – μακρά/,0.05,0.16],[/^Δικέφαλος μηριαίος/,0,0.12],[/^Γαστροκνήμιος/,0.05,0.09],[/^Υποκνημίδιος$/,0,0.08],[/^Υπερακάνθιος$/,0,0.2],[/^Υπακάνθιος$|^Υποπλάτιος$/,0,0.16],[/^Ελάσσων στρογγύλος$/,0,0.16],[/^Μείζων στρογγύλος$/,0,0.08],[/^Τρικέφαλος βραχιόνιος – μακρά/,0.07,0.15],[/^Τρικέφαλος βραχιόνιος/,0,0.13],
 [/^Βραχιόνιος$/,0,0.13],[/^Κορακοβραχιόνιος$/,0.08,0],[/^Δελτοειδής/,0,0.07],[/^(Μέσος|Μικρός) γλουτιαίος$/,0,0.12],[/^Μακρός προσαγωγός$/,0.09,0],[/^Μείζων ψοΐτης$|^Λαγόνιος$/,0,0.09],[/^Ιγνυακός$/,0.14,0],[/^Απιοειδής$/,0,0.22],[/^Στρογγύλος πρηνιστής – βραχ/,0,0.12],
 [/^Βραχιονοκερκιδικός$/,0,0.36],[/^Κερκιδικός καμπτήρας/,0,0.42],[/^Ωλένιος καμπτήρας/,0,0.2],[/^Βραχύς κερκιδικός εκτείνων/,0,0.4],[/^Μακρός κερκιδικός εκτείνων/,0,0.48],[/^Ωλένιος εκτείνων/,0,0.26],[/σκωληκοειδής/,0,0.18]];
function tendFrac(p){ const T=p.tf; if(!T) return; const mp=MU.geo.attributes.position; for(let v=p.v0;v<p.v0+p.vn;v++){ const t=((mp.getX(v)-T.A.x)*T.X.x+(mp.getY(v)-T.A.y)*T.X.y+(mp.getZ(v)-T.A.z)*T.X.z)/T.len, i=T.B?1-t:t, a=T.i?sst(T.i*1.3,T.i*0.7,i):0, b=T.o?sst(T.o*1.3,T.o*0.7,1-i):0, w=Math.max(a,b); if(w>TEND[v]){ TEND[v]=w; TEND_END[v]=a>=b?1:-1; } } }
const TEND=new Float32Array(MU.geo.attributes.position.count), TEND_END=new Int8Array(MU.geo.attributes.position.count);
{ const mp=MU.geo.attributes.position, bp=BN.geo.attributes.position, bsi=BN.geo.attributes.skinIndex, msi=MU.geo.attributes.skinIndex, msw=MU.geo.attributes.skinWeight;
  const q=new THREE.Vector3(), A=new THREE.Vector3(), B=new THREE.Vector3(), C=new THREE.Vector3(), AX=new THREE.Vector3();
  const ss=(a,b,x)=>{ const t=Math.min(1,Math.max(0,(x-a)/(b-a))); return t*t*(3-2*t); };
  const nearBone=(re,p,sg)=>{ let best=null, bd=1e9; BN.info.forEach((bi,b)=>{ if(!re.test(boneBase[b])) return; if(sg&&bi.c&&Math.sign(bi.c.x)===-sg&&Math.abs(bi.c.x)>0.02) return;
      const st=Math.max(1,Math.floor(bi.vn/600)); for(let v=bi.v0;v<bi.v0+bi.vn;v+=st){ q.fromBufferAttribute(bp,v); const d=q.distanceToSquared(p); if(d<bd){ bd=d; best=v; } } });
    if(best==null) return null; const bw=BN.geo.attributes.skinWeight; let k=0; for(let j=1;j<4;j++) if(bw.getComponent(best,j)>bw.getComponent(best,k)) k=j;
    return {d:Math.sqrt(bd), seg:bsi.getComponent(best,k)}; };
  let nFix=0;
  MUSC.forEach(info=>{ if(info.sch) return; const oi=oiOf(info); if(!oi) return;
    const reO=oi[2]?new RegExp('\\b(?:'+oi[2]+')'):null, reI=oi[3]?new RegExp('\\b(?:'+oi[3]+')'):null; if(!reO&&!reI) return;
    info.parts.forEach(p=>{ const mi=MU.info[p.gi]; if(/diaphragm|coccygeus|puborectalis|anal sphincter|perineal/i.test(mi.name)) return;
      C.set(0,0,0); for(let v=mi.v0;v<mi.v0+mi.vn;v++){ q.fromBufferAttribute(mp,v); C.add(q); } C.multiplyScalar(1/mi.vn);
      let bd=-1; for(let v=mi.v0;v<mi.v0+mi.vn;v++){ q.fromBufferAttribute(mp,v); const d=q.distanceToSquared(C); if(d>bd){ bd=d; A.copy(q); } }
      bd=-1; for(let v=mi.v0;v<mi.v0+mi.vn;v++){ q.fromBufferAttribute(mp,v); const d=q.distanceToSquared(A); if(d>bd){ bd=d; B.copy(q); } }
      const len=A.distanceTo(B); if(len<0.03) return; AX.copy(B).sub(A).normalize();
      // ποια άκρη είναι η κατάφυση
      const iA=reI&&nearBone(reI,A,p.sg), iB=reI&&nearBone(reI,B,p.sg), oA=reO&&nearBone(reO,A,p.sg), oB=reO&&nearBone(reO,B,p.sg);
      let insAtB; if(iA&&iB) insAtB=iB.d<iA.d; else if(oA&&oB) insAtB=oA.d<oB.d; else return; mi.insB=insAtB; mi.ip=(insAtB?B:A).toArray(); mi.len=len; { const f=TFRAC.find(q=>q[0].test(info.name)); if(f) mi.tf={A:A.clone(),X:AX.clone(),len,B:insAtB,o:f[1],i:f[2]}; }
      const ins=insAtB?iB:iA, org=insAtB?oA:oB;
      // τένοντες: λεπτά τμήματα στις άκρες του μυός (ακτίνα διατομής < ~30% της κοιλίας)
      if(len>0.06&&!/rectus$|oblique$|levator palpebrae|crico|aryt|vocalis|pharyng|platysma|glossus|veli|uvul|pectoralis|trapezius|serratus|intercostal|rhomboid|subclavius|levatores|transversus|external oblique|diaphragm|splenius|semispinalis|longissimus|iliocostalis|spinalis|multifid|rotator|interspinal|intertransvers|scalenus|longus colli|hyoid|digastric/i.test(mi.name)){
        const NB=24, cen=Array.from({length:NB},()=>[0,0,0,0]), tv=new Float32Array(mi.vn);
        for(let v=mi.v0;v<mi.v0+mi.vn;v++){ q.fromBufferAttribute(mp,v); const tt=Math.min(0.9999,Math.max(0,q.clone().sub(A).dot(AX)/len)); tv[v-mi.v0]=tt; const b=Math.floor(tt*NB); cen[b][0]+=q.x; cen[b][1]+=q.y; cen[b][2]+=q.z; cen[b][3]++; }
        const rad=new Float32Array(NB); const rs=Array.from({length:NB},()=>[]);
        for(let v=mi.v0;v<mi.v0+mi.vn;v++){ const b=Math.floor(tv[v-mi.v0]*NB), c=cen[b]; if(!c[3]) continue; q.fromBufferAttribute(mp,v); rs[b].push(Math.hypot(q.x-c[0]/c[3],q.y-c[1]/c[3],q.z-c[2]/c[3])); }
        rs.forEach((r,b)=>{ if(!r.length){ rad[b]=-1; return; } r.sort((x,y)=>x-y); rad[b]=r[Math.floor(r.length*0.85)]; });
        const rmax=Math.max(...rad); if(rmax>0.004){
          const tb=new Float32Array(NB); const lim=Math.floor(NB*0.5);
          const run=(from,step)=>{ for(let k=0,b=from;k<lim;k++,b+=step){ if(rad[b]<0){ tb[b]=1; continue; } const f=rad[b]/rmax; if(f>0.42) break; tb[b]=Math.max(tb[b],1-ss(0.24,0.42,f)); } };
          run(0,1); run(NB-1,-1);
          for(let v=mi.v0;v<mi.v0+mi.vn;v++){ const tt=tv[v-mi.v0], x=tt*NB-0.5, b0=Math.max(0,Math.min(NB-1,Math.floor(x))), b1=Math.min(NB-1,b0+1), u=Math.min(1,Math.max(0,x-b0)); const w=tb[b0]*(1-u)+tb[b1]*u;
            if(w>0.02){ TEND[v]=w; TEND_END[v]=((tt>0.5)===insAtB)?1:-1; } } }
      }
      tendFrac(mi);
      const ends=[]; if(ins&&ins.d<0.05) ends.push([insAtB?1:0, ins.seg]); if(org&&org.d<0.05) ends.push([insAtB?0:1, org.seg]);
      if(!ends.length) return;
      for(let v=mi.v0;v<mi.v0+mi.vn;v++){ q.fromBufferAttribute(mp,v); const t=q.clone().sub(A).dot(AX)/len;
        const W=new Map(); for(let k=0;k<4;k++){ const w=msw.getComponent(v,k); if(w>0){ const s=msi.getComponent(v,k); W.set(s,(W.get(s)||0)+w); } }
        let ch=false;
        ends.forEach(([te,seg])=>{ const dEnd=Math.abs(te-t)*len, a=1-ss(0.012,Math.min(0.07,len*0.35),dEnd); if(a<=0.001) return; ch=true;
          W.forEach((w,s)=>W.set(s,w*(1-a))); W.set(seg,(W.get(seg)||0)+a); });
        if(!ch) continue; const L=[...W.entries()].filter(e=>e[1]>0.001).sort((x,y)=>y[1]-x[1]).slice(0,4), tot=L.reduce((s,e)=>s+e[1],0);
        for(let k=0;k<4;k++){ msi.setComponent(v,k,L[k]?L[k][0]:0); msw.setComponent(v,k,L[k]?L[k][1]/tot:0); } }
      nFix++; }); });
  // Μύες του θώρακα και της ωμοπλάτης που δεν φτάνουν στο βραχιόνιο: το χέρι δεν τους παρασύρει
  const armW=(p,f)=>{ for(let v=p.v0;v<p.v0+p.vn;v++){ let arm=0, oth=0; for(let k=0;k<4;k++){ const w=msw.getComponent(v,k); if(/^(sh|el|wr|th|fi)/.test(BL[msi.getComponent(v,k)].name)) arm+=w; else oth+=w; }
      const x=mp.getX(v), y=mp.getY(v), z=mp.getZ(v), a=f?f(x,y,z):0; if(!f&&!arm) continue;
      let k=0; const put=(b,w)=>{ msi.setComponent(v,k,w>0?BI[b]:0); msw.setComponent(v,k++,w); }, low=y>1.067?1:0; put('sh'+(x>=0?'R':'L'),a); put('trunk',(1-a)*low); put('root',(1-a)*(1-low)); put('root',0); } };
  MU.info.forEach(p=>{ if(/serratus|intercostal|levatores costarum|external oblique/i.test(p.name)) armW(p);
    // πλατύς ραχιαίος: μόνο ο τένοντας ακολουθεί το βραχιόνιο, οι ίνες ανοίγουν βαθμιαία ως τα πλευρά
    else if(p.ip&&/pectoralis major|teres (major|minor)|infraspinatus|subscapularis/i.test(p.name)) armW(p,(x,y,z)=>1-ss(0.02,Math.min(0.13,p.len*0.75),Math.hypot(x-p.ip[0],y-p.ip[1],z-p.ip[2])));
    else if(/^Πλατύς ραχιαίος/.test(p.name)) armW(p,(x,y,z)=>1-ss(0.02,0.15,Math.hypot(Math.abs(x)-0.168,y-1.325,z+0.02))); });
  // Μύες που η θέση τους στο σώμα τους έδενε με λάθος άρθρωση (έλεγχος σε όλες τις κινήσεις, 25/12/2026)
  const wAdd=(v,from,to,f)=>{ const W=new Map(); let mv=0; for(let k=0;k<4;k++){ const w=msw.getComponent(v,k), j=msi.getComponent(v,k); if(!(w>0)) continue; const u=from.test(BL[j].name)?w*f:0; mv+=u; if(w-u>0) W.set(j,(W.get(j)||0)+w-u); } if(!mv) return; W.set(BI[to],(W.get(BI[to])||0)+mv);
    const L=[...W.entries()].sort((x,y)=>y[1]-x[1]).slice(0,4), t=L.reduce((q,e)=>q+e[1],0); for(let k=0;k<4;k++){ msi.setComponent(v,k,L[k]?L[k][0]:0); msw.setComponent(v,k,L[k]?L[k][1]/t:0); } };
  const hy=BN.info.find(p=>/hyoid/i.test(p.name)), hyc=hy?new THREE.Vector3(hy.c.x,hy.c.y,hy.c.z):null;
  const FACE=/digastric|mylohyoid|geniohyoid|pterygoid|χείλους|γωνίας του στόματος|^Γενειακός|γενείου|γλωσσικός|γλώσσας|Σφιγκτήρας του στόματος|Βυκανητής|ρινικού διαφράγματος|ζυγωματικός|Γελαστήριος|πτερυγοειδής/i;
  // μύες με όλες τις προσφύσεις στο κρανίο ή στην κάτω γνάθο: μένουν ολόκληροι στο κεφάλι, όσο χαμηλά κι αν φτάνουν
  const HEADM=/^(Μασητήρας|Κροταφίτης|Ρινικός|Σφιγκτήρας των βλεφάρων|Τραγικός|Αντιτραγικός|Μυς της τελικής εντομής του πτερυγίου)|επιμήκης μυς της γλώσσας|veli palatini|uvular muscle/i;
  // άκρη: [κανόνας, κατεύθυνση της άκρης (y), άρθρωση, μήκος μετάβασης]
  const ENDF=[[/ulnar head of (left|right) flexor carpi ulnaris/i,-1,'el',0.05],[/^Επικουρικός υποκνημίδιος/,-1,'an',0.045],[/semispinalis capitis|cervical rotator/i,-1,'trunk',0.04],[/levatores costarum longi|thoracic rotator/i,1,'neck',0.025],[/^Ελάχιστος σκαληνός/,-1,'trunk',0.03],
    [/rectus capitis (anterior|lateralis)/i,-1,'neck',0.02],[/rectus capitis (anterior|lateralis)/i,1,'head',0.02],[/^Επιτροχλιοαγκωνιαίος/,-1,'el',0.02],[/^Επιτροχλιοαγκωνιαίος/,1,'sh',0.02]];
  MU.info.forEach(p=>{ const n=p.name, sd=p.c.x>=0?'R':'L';
    if(HEADM.test(n)) for(let v=p.v0;v<p.v0+p.vn;v++) wAdd(v,/^(neck|trunk)$/,'head',1);
    else if(FACE.test(n)) for(let v=p.v0;v<p.v0+p.vn;v++){ q.fromBufferAttribute(mp,v); wAdd(v,/^(neck|trunk)$/,'head',hyc?ss(0.012,0.032,q.distanceTo(hyc)):1); }
    else if(/περινέου|Κρεμαστήρας|Συμπιεστής της ουρήθρας|Ισχιοσηραγγώδης|Βολβοσηραγγώδης|^Ελάσσων ψοΐτης/.test(n)) for(let v=p.v0;v<p.v0+p.vn;v++) wAdd(v,/^hip/,'root',1);
    ENDF.filter(e=>e[0].test(n)).forEach(E=>{ let e=p.v0; for(let v=p.v0;v<p.v0+p.vn;v++) if((mp.getY(v)-mp.getY(e))*E[1]>0) e=v; A.fromBufferAttribute(mp,e); const to=/^(trunk|neck|head)$/.test(E[2])?E[2]:E[2]+sd;
      for(let v=p.v0;v<p.v0+p.vn;v++){ q.fromBufferAttribute(mp,v); const f=1-ss(0.012,E[3],q.distanceTo(A)); if(f>0.001) wAdd(v,/./,to,f); } }); });
  // Πήχης: και οι άκρες που δέθηκαν στην κερκίδα μοιράζονται με την απόσταση, αλλιώς ο δικέφαλος θα τυλιγόταν γύρω από τον αγκώνα στη στροφή
  for(let v=0;v<mp.count;v++){ if(mp.getY(v)>1.2||mp.getY(v)<0.8||Math.abs(mp.getX(v))<0.17) continue; const sd=mp.getX(v)>=0?'R':'L'; let w=0; for(let k=0;k<4;k++) if(/^el[123r]/.test(BL[msi.getComponent(v,k)].name)) w+=msw.getComponent(v,k); if(w>0){ wAdd(v,/^el[123r]/,'el'+sd,1); auxW(MU.geo,v,false); } }
  // τετρακέφαλος: ο τένοντας γύρω από την επιγονατίδα πηγαίνει μαζί της
  { const dPAT=boneDist(/left patella$/i,[0.03,0.4,-0.04],[0.14,0.53,0.05],0.006); MU.info.forEach(p=>{ if(/vastus|rectus femoris|articularis genus/i.test(p.name)) for(let v=p.v0;v<p.v0+p.vn;v++){ if(mp.getY(v)>0.53) continue; const f=1-ss(0.005,0.03,dPAT(mp.getX(v),mp.getY(v),mp.getZ(v))); if(f>0) wAdd(v,/^(hip|kn)/,'pt'+(p.c.x>=0?'R':'L'),f); } }); }
  // Ζώνη του ώμου: οι μύες ακολουθούν την ωμοπλάτη και την κλείδα που κινούνται. [κανόνας, r: πόσο μακριά από το οστό σβήνει η έλξη· 0 = όλος ο μυς πάνω στην ωμοπλάτη]
  const GIRD=[[/supraspinatus|infraspinatus|subscapularis|teres (major|minor)|coracobrachialis|biceps brachii|long head of (left|right) triceps/i,0,'sc'],[/part of (left|right) deltoid/i,0,''],[/levator scapulae/i,0.09,'sc'],[/pectoralis minor/i,0.1,'sc'],[/omohyoid/i,0.06,'sc'],[/subclavius/i,0.022,'cl'],[/clavicular part of (left|right) pectoralis major|sternocleidomastoid/i,0.05,'cl'],[/platysma/i,0.03,'cl']];
  // Πρόσθιος οδοντωτός: από τις πλευρές ως το έσω χείλος της ωμοπλάτης η έλξη μεγαλώνει ομαλά κατά μήκος των ινών (έσω χείλος και γραμμή των οδόντων στο μοντέλο), ώστε να μη διπλώνει
  const polyD=(L,x,y,z)=>{ let m=9; for(let i=0;i+1<L.length;i++){ const a=L[i], b=L[i+1], dx=b[0]-a[0], dy=b[1]-a[1], dz=b[2]-a[2], t=Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy+(z-a[2])*dz)/(dx*dx+dy*dy+dz*dz))); m=Math.min(m,Math.hypot(x-a[0]-t*dx,y-a[1]-t*dy,z-a[2]-t*dz)); } return m; };
  const MBOR=[[0.08,1.282,-0.103],[0.064,1.321,-0.099],[0.058,1.37,-0.091],[0.063,1.397,-0.083],[0.078,1.416,-0.071]], SDIG=[[0.129,1.14,-0.012],[0.133,1.2,0.041],[0.122,1.26,0.052],[0.116,1.31,0.035],[0.103,1.354,0.015],[0.066,1.405,0.01]];
  MU.info.forEach(p=>{ const rh=/rhomboid/i.test(p.name); if(!rh&&!/serratus anterior/i.test(p.name)) return; const sd=p.c.x>=0?'R':'L';
    for(let v=p.v0;v<p.v0+p.vn;v++){ const x=Math.abs(mp.getX(v)), y=mp.getY(v), z=mp.getZ(v), a=Math.max(0,polyD(MBOR,x,y,z)-0.008), b=rh?Math.max(0,x-0.006):polyD(SDIG,x,y,z), f=b/(a+b+1e-6), h=Math.max(0,Math.min(1,(y-IAP[1])/(SAP[1]-IAP[1]))),
      g=1-ss(0,0.01,a), T=/^(trunk|neck|head)$/; wAdd(v,/^(sh|sc|cl)/,'trunk',1); wAdd(v,T,'ia'+sd,f*(1-h)); wAdd(v,T,'sa'+sd,f*h/(1-f*(1-h)+1e-6)); if(g>0) wAdd(v,/^[is]a[RL]$/,'sc'+sd,g); } });
  // Τραπεζοειδής: από τη σπονδυλική στήλη προς τα έξω ακολουθεί όλο και περισσότερο την κλείδα (πάνω ίνες) ή την ωμοπλάτη (μεσαίες και κάτω), ώστε τα τρία μέρη να μένουν ενωμένα
  MU.info.forEach(p=>{ const sd=p.c.x>=0?'R':'L'; if(/trapezius/i.test(p.name)) for(let v=p.v0;v<p.v0+p.vn;v++){ const x=Math.abs(mp.getX(v)), y=mp.getY(v), f=ss(0.02,0.135,x)*ss(1.285,1.375,y), h=1-ss(1.385,1.435,y); wAdd(v,/^(sh|sc|cl)/,'trunk',1); if(f>0){ const c=f*(1-h), a=/^(trunk|neck|head)$/; if(c>0) wAdd(v,a,'cl'+sd,c); if(h>0) wAdd(v,a,'sc'+sd,f*h/(1-c)); } }
    // δελτοειδής: η έκφυση μένει στην ωμοπλάτη και στην κλείδα
    if(/part of (left|right) deltoid/i.test(p.name)) for(let v=p.v0;v<p.v0+p.vn;v++){ const x=mp.getX(v), y=mp.getY(v), z=mp.getZ(v), a=dSCA(x,y,z), c=dCLA(x,y,z); if(y>1.36) wAdd(v,/^sh/,(a<c?'sc':'cl')+sd,1-ss(0.006,0.035,Math.min(a,c))); } });
  MU.info.forEach(p=>{ const E=GIRD.find(e=>e[0].test(p.name)); if(!E) return; const sd=p.c.x>=0?'R':'L', broad=/trapezius|levator|pectoralis minor|omohyoid|subclavius/i.test(p.name);
    for(let v=p.v0;v<p.v0+p.vn;v++){ const x=mp.getX(v), y=mp.getY(v), z=mp.getZ(v), a=dSCA(x,y,z), c=dCLA(x,y,z), h=E[2]==='sc'?1:E[2]==='cl'?0:sm01(0.3,0.7,c/(a+c+1e-6)); if(broad) wAdd(v,/^(sh|sc|cl)/,'trunk',1);
      const f=E[1]?1-ss(0.004,E[1],E[2]==='sc'?a:E[2]==='cl'?c:Math.min(a,c)):1; if(f<=0) continue; const from=E[1]?/^(trunk|neck|head)$/:/^(trunk|sc|cl)/; if(h>=1) wAdd(v,from,'sc'+sd,f); else if(h<=0) wAdd(v,from,'cl'+sd,f); else { wAdd(v,from,'cl'+sd,f*(1-h)); wAdd(v,E[1]?from:/^trunk$/,'sc'+sd,E[1]?f*h/(1-f*(1-h)+1e-6):1); } } });
  // Αχίλλειος και γαστροκνήμιος–υποκνημίδιος: ίδια μετάβαση με τον τένοντα, αλλιώς ανοίγουν μεταξύ τους
  MU.info.forEach(p=>{ if(!/gastrocnemius|soleus|plantaris$/i.test(p.name)) return; const sd=p.c.x>=0?'R':'L'; for(let v=p.v0;v<p.v0+p.vn;v++){ const u=ss(0.062,0.115,mp.getY(v)); wAdd(v,/^an/,'kn'+sd,1); if(u<1) wAdd(v,/^kn/,'an'+sd,1-u); } });
  // Εκεί που γειτονικές ίνες ακολουθούσαν άλλη άρθρωση ο μυς σκιζόταν σε μύτες: τα βάρη απλώνονται ομαλά πάνω στο πλέγμα (οι προσφύσεις μένουν στη θέση τους)
  const SMO=/pectoralis minor|long head of (left|right) (triceps|biceps femoris)|supraspinatus|teres major|part of (left|right) deltoid|short head of (left|right) biceps brachii|adductor (brevis|longus|magnus|minimus)|gemellus|gluteus maximus|gracilis|pectineus|piriformis|quadratus femoris|semimembranosus|semitendinosus|genioglossus|platysma|interspinalis thoracis|Πλατύς ραχιαίος/i;
  const ix=MU.geo.index.array, gid=new Int32Array(mp.count).fill(-1), todo=[]; MU.info.forEach(p=>{ if(SMO.test(p.name)){ gid.fill(todo.length,p.v0,p.v0+p.vn); todo.push({p,t:[]}); } });
  for(let i=0;i<ix.length;i+=3){ const g=gid[ix[i]]; if(g>=0) todo[g].t.push(ix[i],ix[i+1],ix[i+2]); }
// Οι τρεις πλάγιοι κοιλιακοί: ίδια μετάβαση από τη λαγόνια ακρολοφία ως τα κάτω πλευρά, ώστε οι στρώσεις να μη διαπερνούν η μία την άλλη στη στροφή
  MU.info.forEach(p=>{ if(!/external oblique|έσω λοξός κοιλιακός|Εγκάρσιος κοιλιακός/i.test(p.name)) return; for(let v=p.v0;v<p.v0+p.vn;v++){ const u=ss(1.02,1.12,mp.getY(v)); msi.setXYZW(v,BI.root,BI.trunk,0,0); msw.setXYZW(v,1-u,u,0,0); } });
  // Φαρδιές προσφύσεις: κάθε σημείο του μυός που ακουμπά στο οστό του κρατά την άρθρωση του οστού σε όλο το μήκος της πρόσφυσης (όχι μόνο στις δύο άκρες)
  const ATT=[[/^Πλατύς ραχιαίος/,/humerus|scapula|hip bone|vertebra| rib$/i],[/teres major/i,/humerus|scapula/i],[/part of (left|right) deltoid|supraspinatus/i,/scapula|clavicle/i],[/long head of (left|right) triceps|short head of (left|right) biceps brachii/i,/scapula/i],
    [/gracilis|adductor|pectineus|semimembranosus|semitendinosus|long head of (left|right) biceps femoris|quadratus femoris|gemellus/i,/hip bone/i],[/piriformis|gluteus maximus/i,/hip bone|sacrum/i],[/pectoralis minor/i,/scapula| rib$/i]];
  const aP=BN.geo.attributes.position, aI=BN.geo.attributes.skinIndex, aW=BN.geo.attributes.skinWeight, CELL=0.005, cell=(x,y,z)=>(x+512)*1048576+(y+512)*1024+z+512, BG=new Map();
  BN.info.forEach((b,n)=>{ if(/humerus$|scapula$|clavicle$|hip bone$|sacrum$| rib$|vertebra$/i.test(b.name)) for(let v=b.v0;v<b.v0+b.vn;v++){ const c=cell(Math.floor(aP.getX(v)/CELL),Math.floor(aP.getY(v)/CELL),Math.floor(aP.getZ(v)/CELL)); let l=BG.get(c); if(!l) BG.set(c,l=[]); l.push(v,n); } });
  const holdOf=p=>{ const R=ATT.find(e=>e[0].test(p.name)), H=new Set(); if(!R) return H; for(let v=p.v0;v<p.v0+p.vn;v++){ const x=mp.getX(v), y=mp.getY(v), z=mp.getZ(v), a=Math.floor(x/CELL), b=Math.floor(y/CELL), c=Math.floor(z/CELL); let bd=CELL*CELL, bv=-1;
      for(let i=-1;i<2;i++) for(let j=-1;j<2;j++) for(let k=-1;k<2;k++){ const l=BG.get(cell(a+i,b+j,c+k)); if(l) for(let e=0;e<l.length;e+=2){ const u=l[e], d=(aP.getX(u)-x)**2+(aP.getY(u)-y)**2+(aP.getZ(u)-z)**2; if(d<bd&&R[1].test(BN.info[l[e+1]].name)){ bd=d; bv=u; } } }
      if(bv<0) continue; H.add(v); for(let k=0;k<4;k++){ msi.setComponent(v,k,aI.getComponent(bv,k)); msw.setComponent(v,k,aW.getComponent(bv,k)); } } return H; };
  todo.forEach(({p,t})=>smoothW(MU.geo,p.v0,p.vn,t,true,holdOf(p)));
  trunkLv(BN.geo,BN.info); trunkLv(MU.geo,null,MU.info);
  // βάρη στο κέντρο κάθε μυός, για την ετικέτα του (τα δεδομένα του πλέγματος δεν μένουν στη μνήμη)
  MU.info.forEach(p=>{ let d=1e9, c=p.v0; for(let v=p.v0;v<p.v0+p.vn;v++){ const u=(mp.getX(v)-p.c.x)**2+(mp.getY(v)-p.c.y)**2+(mp.getZ(v)-p.c.z)**2; if(u<d){ d=u; c=v; } } p.cw=[]; let t=0; for(let k=0;k<4;k++){ const w=msw.getComponent(c,k); if(w>0){ p.cw.push([BL[msi.getComponent(c,k)].name,w]); t+=w; } } p.cw.forEach(e=>e[1]/=t); });
  msi.needsUpdate=true; msw.needsUpdate=true; window.__wrapN=nFix; }
MU.info.forEach(p=>{ if(p.sch&&p.sch.tend) TEND.set(p.sch.tend,p.v0); }); // απονευρώσεις των σχηματικών φύλλων
// Έξω λοξός: απονεύρωση μπροστά από τη μηνοειδή γραμμή και κάτω από τη γραμμή πρόσθιας άνω λαγόνιας άκανθας – ομφαλού
{ const mp=MU.geo.attributes.position; MU.info.forEach(p=>{ if(!/external oblique$/i.test(p.name)) return; for(let v=p.v0;v<p.v0+p.vn;v++){ const a=wallA(mp.getX(v),mp.getZ(v)), y=mp.getY(v), e=46+Math.max(0,1.035-y)*420; TEND[v]=sst(e+5,e-5,a); } }); }
// Τένοντες: ανοιχτόχρωμοι (σαν μαργαριτάρι) πάνω στο ίδιο πλέγμα του μυός
let tendOn=true; const tendU={value:1};
MU.geo.setAttribute('tend',new THREE.BufferAttribute(TEND,1));
// Ίνες μυών: κάθε κορυφή παίρνει συντεταγμένες «γραμμής πεδίου» ανάμεσα στις δύο άκρες του μυός
// (όπως οι γραμμές πεδίου ανάμεσα σε δύο φορτία): οι ίνες ακολουθούν τον άξονα στους ατρακτοειδείς
// και ανοίγουν σαν βεντάλια στους πλατιούς μύες. fco = (θέση εγκάρσια στις ίνες x, y, θέση κατά μήκος), σε μέτρα.
const FCO=new Float32Array(MU.geo.attributes.position.count*3), FDIR=new Int8Array(MU.geo.attributes.position.count*4);
{ const mn=MU.geo.attributes.normal, fd=new THREE.Vector3(), nn=new THREE.Vector3(), mp=MU.geo.attributes.position, q=new THREE.Vector3(), C=new THREE.Vector3(), A=new THREE.Vector3(), B=new THREE.Vector3(), AX=new THREE.Vector3(), E0=new THREE.Vector3(), E1=new THREE.Vector3(), P1=new THREE.Vector3(), P2=new THREE.Vector3(), a=new THREE.Vector3(), b=new THREE.Vector3();
  MU.info.forEach(mi=>{ const n=mi.vn; if(n<3) return;
    C.set(0,0,0); for(let v=mi.v0;v<mi.v0+n;v++){ q.fromBufferAttribute(mp,v); C.add(q); } C.multiplyScalar(1/n);
    let bd=-1; for(let v=mi.v0;v<mi.v0+n;v++){ q.fromBufferAttribute(mp,v); const d=q.distanceToSquared(C); if(d>bd){ bd=d; A.copy(q); } }
    bd=-1; for(let v=mi.v0;v<mi.v0+n;v++){ q.fromBufferAttribute(mp,v); const d=q.distanceToSquared(A); if(d>bd){ bd=d; B.copy(q); } }
    const len=A.distanceTo(B)||1e-3; AX.copy(B).sub(A).normalize();
    E0.set(0,0,0); E1.set(0,0,0); let n0=0, n1=0;
    for(let v=mi.v0;v<mi.v0+n;v++){ q.fromBufferAttribute(mp,v); const t=q.clone().sub(A).dot(AX)/len; if(t<0.1){ E0.add(q); n0++; } else if(t>0.9){ E1.add(q); n1++; } }
    if(n0) E0.multiplyScalar(1/n0); else E0.copy(A); if(n1) E1.multiplyScalar(1/n1); else E1.copy(B);
    E0.addScaledVector(AX,-len*0.04); E1.addScaledVector(AX,len*0.04); const L=E0.distanceTo(E1)||1e-3; AX.copy(E1).sub(E0).normalize();
    P1.set(Math.abs(AX.y)<0.9?0:1,Math.abs(AX.y)<0.9?1:0,0).cross(AX).normalize(); P2.crossVectors(AX,P1);
    for(let v=mi.v0;v<mi.v0+n;v++){ q.fromBufferAttribute(mp,v); a.subVectors(q,E0); b.subVectors(q,E1); const la=a.length()||1e-5, lb=b.length()||1e-5;
      const Lb=(a.dot(AX)/la-b.dot(AX)/lb)/2, u=Math.acos(Math.max(-1,Math.min(1,Lb)))*L/2, ph=Math.atan2(a.dot(P2),a.dot(P1));
      FCO[3*v]=u*Math.cos(ph); FCO[3*v+1]=u*Math.sin(ph); FCO[3*v+2]=a.dot(AX);
      // κατεύθυνση της ίνας = γραμμή πεδίου ανάμεσα στους δύο πόλους (a/|a|³ − b/|b|³), πάνω στο εφαπτόμενο επίπεδο της επιφάνειας
      fd.copy(a).multiplyScalar(1/(la*la*la)).addScaledVector(b,-1/(lb*lb*lb)); nn.fromBufferAttribute(mn,v); fd.addScaledVector(nn,-fd.dot(nn)); if(fd.lengthSq()<1e-12) fd.copy(AX); fd.normalize();
      FDIR[4*v]=Math.round(fd.x*127); FDIR[4*v+1]=Math.round(fd.y*127); FDIR[4*v+2]=Math.round(fd.z*127); FDIR[4*v+3]=Math.round(Math.max(0,Math.min(1,a.dot(AX)/L))*127); } }); }
// κοιλιακό τοίχωμα: ίνες με την πραγματική τους διεύθυνση (έξω λοξός κάτω και έσω, έσω λοξός πάνω και έσω, εγκάρσιος οριζόντια, ορθός κάθετα)
{ const mn=MU.geo.attributes.normal, mp=MU.geo.attributes.position, d=new THREE.Vector3(), n=new THREE.Vector3(); MU.info.forEach(p=>{ const eo=/external oblique$/i.test(p.name), W=eo?['cyl',-0.62,-0.78]:p.sch&&wallFib[p.name]; if(!W) return; const [kind,du,dv]=W;
  for(let k=0;k<p.vn;k++){ const v=p.v0+k, x=mp.getX(v), sg=x<0?-1:1, y=mp.getY(v), u=kind==='cyl'?wallA(x,mp.getZ(v))*Math.PI/180*WR:Math.abs(x);
    FCO[3*v]=u*dv-y*du; FCO[3*v+1]=0; FCO[3*v+2]=u*du+y*dv; const t=u/WR; if(kind==='cyl') d.set(sg*Math.cos(t)*du,dv,-Math.sin(t)*du); else d.set(sg*du,dv,0);
    n.fromBufferAttribute(mn,v); d.addScaledVector(n,-d.dot(n)).normalize(); for(let a=0;a<3;a++) FDIR[4*v+a]=Math.round(d.getComponent(a)*127); } }); }
// φύλλα του προσώπου: δικές τους ίνες (κατά μήκος του άξονα, συγκλίνουν με το πλάτος), λείες κάθετες και άκρες που ξεφτίζουν
MU.geo.userData.fgi=new Set(MU.info.map((p,i)=>p.sch&&p.sch.edg?i:-1).filter(i=>i>=0).sort((a,b)=>{ const o=i=>{ const k=FORD.indexOf(MU.info[i].name); return k<0?99:k; }; return o(a)-o(b)||a-b; })); // αριθμοί ομάδων με δικό τους υλικό στη σχεδίαση
const EDG=new Uint8Array(MU.geo.attributes.position.count*2); for(let v=0;v<EDG.length;v+=2) EDG[v]=255;
{ const mn=MU.geo.attributes.normal; MU.info.forEach(p=>{ const g=p.sch; if(!g||!g.edg) return; for(let k=0;k<p.vn;k++){ const v=p.v0+k; FCO.set(g.fco.subarray(3*k,3*k+3),3*v); EDG[2*v]=g.edg[k]; EDG[2*v+1]=255; for(let a=0;a<3;a++) FDIR[4*v+a]=Math.round(g.fd[3*k+a]*127); if(g.nrm) mn.setXYZ(v,g.nrm[3*k],g.nrm[3*k+1],g.nrm[3*k+2]); } }); mn.needsUpdate=true; }
MU.geo.setAttribute('edg',new THREE.BufferAttribute(EDG,2,true));
MU.geo.setAttribute('fco',new THREE.BufferAttribute(FCO,3));
MU.geo.setAttribute('fdir',new THREE.BufferAttribute(FDIR,4,true));
// Λεπτομέρεια επιφάνειας χωρίς υφές: θόρυβος 3D στις θέσεις ηρεμίας (μένει «κολλημένος» στο πλέγμα όταν κινούνται οι αρθρώσεις)
// και ανάγλυφο από τις παραγώγους οθόνης (όπως το bump map του three.js).
const DETAIL_GLSL=`
float dHash(vec3 p){ p=fract(p*0.1031); p+=dot(p,p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float dNoise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(dHash(i),dHash(i+vec3(1,0,0)),f.x),mix(dHash(i+vec3(0,1,0)),dHash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(dHash(i+vec3(0,0,1)),dHash(i+vec3(1,0,1)),f.x),mix(dHash(i+vec3(0,1,1)),dHash(i+vec3(1,1,1)),f.x),f.y),f.z); }
vec3 dPerturb(vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection){
  vec3 vSigmaX=normalize(dFdx(surf_pos.xyz)), vSigmaY=normalize(dFdy(surf_pos.xyz)), vN=surf_norm;
  vec3 R1=cross(vSigmaY,vN), R2=cross(vN,vSigmaX); float fDet=dot(vSigmaX,R1)*faceDirection;
  vec3 vGrad=sign(fDet)*(dHdxy.x*R1+dHdxy.y*R2); return normalize(abs(fDet)*surf_norm-vGrad); }
`;
const detU={value:1};
// σύσπαση του μυός που κινείται (0–1): η κοιλία φουσκώνει λίγο, όπως στον ζωντανό μυ
const contrU={value:0};
// πρόσωπο: οι ίνες είναι δισδιάστατες (εγκάρσια, κατά μήκος), οπότε αρκεί ο μισός υπολογισμός θορύβου
const FACE_N=`float dHash2(vec2 p){ vec3 q=fract(vec3(p.xyx)*0.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
float dNoise2(vec2 x){ vec2 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f); return mix(mix(dHash2(i),dHash2(i+vec2(1,0)),f.x),mix(dHash2(i+vec2(0,1)),dHash2(i+vec2(1,1)),f.x),f.y); }
#define fNoise(v) dNoise2((v).xz)
`;
[musBase,musFace,musOn,musAct,musPara,musWeak].forEach(m=>{ const K0=m===musBase||m===musFace?'0.85':'0.5', ACT=m===musAct; m.onBeforeCompile=sh=>{ sh.uniforms.tendK=tendU; sh.uniforms.detK=detU; sh.uniforms.contr=contrU;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute float tend; varying float vTend; attribute vec3 fco; varying vec3 vFco; varying vec3 vRest; attribute vec4 fdir; varying vec3 vFd; varying float vFt; attribute vec2 edg; varying vec2 vEdg; uniform float contr;')
    .replace('#include <defaultnormal_vertex>',`#include <defaultnormal_vertex>
      { vec3 fdO=fdir.xyz;
      #ifdef USE_SKINNING
        fdO=(skinMatrix*vec4(fdO,0.0)).xyz;
      #endif
        vFd=(modelViewMatrix*vec4(fdO,0.0)).xyz; vFt=fdir.w; }`)
    .replace('#include <begin_vertex>','#include <begin_vertex>\nvTend=tend; vEdg=edg; vFco=fco; vRest=position;'+(ACT?'\n transformed+=normal*contr*0.0045*sin(3.14159*clamp(fdir.w,0.0,1.0))*(1.0-clamp(tend,0.0,1.0));':''));
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vTend; uniform float tendK; uniform float detK; uniform float contr; varying vec3 vFco; varying vec3 vRest; varying vec3 vFd; varying float vFt; varying vec2 vEdg;'+DETAIL_GLSL+(m===musFace?FACE_N:'#define fNoise dNoise\n'))
    .replace('vec4 diffuseColor = vec4( diffuse, opacity );',`vec4 diffuseColor = vec4( diffuse, opacity );
      float eN=0.5, tdE=0.0;
`+(m===musBase||m===musFace?'':`if(vEdg.y>0.5&&vEdg.x<0.45) discard;`)+`
      float tdW=smoothstep(0.12,0.62,vTend*tendK)`+(m===musFace?'*0.0':'')+`;
            // δέσμες ινών (~1 mm) και λεπτότερες ίνες, κατά μήκος της κατεύθυνσης των ινών
      vec3 fS=vec3(vFco.xy*300.0,vFco.z*9.0);
      float fAA=1.0-smoothstep(0.45,1.2,length(fwidth(fS)));
      float fAA2=1.0-smoothstep(0.45,1.2,2.9*length(fwidth(fS)));
      vec3 fS2=vec3(0.8*fS.x-0.6*fS.y,0.6*fS.x+0.8*fS.y,fS.z*1.7)*2.6+vec3(7.1,3.3,0.37);
      float fH=(fNoise(fS)*0.7+fNoise(fS+vec3(0.0,0.0,0.5))*0.3)*0.6+(fNoise(fS2)-0.5)*0.4*fAA2+0.2*(1.0-fAA2);
      // αυλάκια ανάμεσα στις δέσμες: σκοτεινές λεπτές γραμμές (περιμύιο)
      float jB=fNoise(fS*vec3(0.5,0.5,0.25)+vec3(3.7,1.1,0.0)); // θόρυβος δεσμών: και για τα αυλάκια και για τη μυοτενόντια ένωση
      float fGr=smoothstep(0.32,0.1,jB)*(1.0-smoothstep(0.25,0.6,length(fwidth(fS))));
      float fLo=dNoise(vRest*38.0);
      float fTone=mix(1.0,(0.74+0.46*fH)*(1.0-0.28*fGr),fAA*detK)*mix(1.0,0.9+0.2*fLo,detK);
      `+(m===musFace?`// οι ίνες του μυός «μπαίνουν» απαλά μέσα στον τένοντα και στην άκρη
      fTone*=mix(1.0,0.72+0.56*fNoise(fS2*vec3(1.9,1.9,0.8)),fAA2*detK); float fSoft=(fH-0.5)*fAA; tdW=clamp(vTend*vTend*(3.0-2.0*vTend)+fSoft*1.1*vTend*(1.0-vTend)*2.0,0.0,1.0)*tendK;
      diffuseColor.a*=smoothstep(0.02,0.95,vEdg.x+fSoft*0.7*(1.0-vEdg.x));
      `:`// μυοτενόντια ένωση: δέσμες τένοντα και μυός μπαίνουν η μία μέσα στην άλλη
      { tdW=smoothstep(0.16,0.58,(vTend+((jB-0.5)*1.0+(fH-0.5)*0.12*fAA)*vTend*(1.0-vTend)*3.2*detK)*tendK); }
      `)+`
      diffuseColor.rgb*=mix(fTone,1.0,tdW*0.75);
      `+(ACT?`// μυς σε σύσπαση: πορτοκαλί στις άκρες, κίτρινο στην κοιλία
      diffuseColor.rgb=mix(diffuseColor.rgb*vec3(1.0,0.62,0.38),diffuseColor.rgb,sin(3.14159*clamp(vFt,0.0,1.0)));
      `:'')+`diffuseColor.rgb=mix(diffuseColor.rgb, mix(vec3(0.74,0.70,0.62)*(0.86+0.26*fH*fAA+0.1*(fLo-0.5)),vec3(0.70,0.60,0.53)*(0.78+0.36*fH),step(0.5,vEdg.y)), tdW*mix(1.0,0.92,step(0.5,vEdg.y))*`+K0+`);`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      { float fB=fH*fAA*detK*mix(0.03,0.013,tdW); normal=dPerturb(-vViewPosition,normal,vec2(dFdx(fB),dFdy(fB))*60.0,faceDirection); }`)
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=clamp(roughnessFactor+(0.5-fH)*0.2*fAA*detK-tdW*0.2,0.2,1.0);')
    // φως που περνά μέσα από τον ιστό (υποδόρια σκέδαση, προσέγγιση): κοκκινωπή λάμψη στις άκρες και στις σκιές
    // + γυαλάδα κατά μήκος των ινών (ανισότροπη, Kajiya–Kay): οι ίνες και οι τένοντες λάμπουν σε λωρίδες, όπως ο νωπός μυς
    .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
      { float sss=pow(1.0-clamp(dot(normal,normalize(vViewPosition)*-1.0),0.0,1.0),2.0); vec3 sssC=diffuseColor.rgb*vec3(1.0,0.35,0.28)*(1.0-tdW*0.7);
        reflectedLight.indirectDiffuse+=sssC*(0.08+0.4*sss)*detK; }
      #if NUM_DIR_LIGHTS > 0
      { vec3 gN=normalize(nonPerturbedNormal); vec3 fT=vFd-gN*dot(gN,vFd); float fl=length(fT);
        if(fl>1e-4&&detK>0.0){ fT/=fl; float fH1=fNoise(fS*vec3(1.0,1.0,0.5)); vec3 V=normalize(vViewPosition); vec3 aS=vec3(0.0);
          for(int i=0;i<NUM_DIR_LIGHTS;i++){ vec3 L=directionalLights[i].direction; float nl=dot(gN,L); if(nl<=0.0) continue;
            vec3 H=normalize(L+V); vec3 T1=normalize(fT+gN*(fH1-0.5)*0.4*fAA);
            float th=dot(T1,H); float sTH=sqrt(max(0.0,1.0-th*th));
            float sp=pow(sTH,mix(60.0,140.0,tdW))*mix(1.0,mix(0.5,1.0,fH1),fAA);
            aS+=directionalLights[i].color*sp*smoothstep(0.0,0.35,nl); }
          reflectedLight.directSpecular+=aS*mix(0.05,0.13,tdW)*mix(vec3(1.0,0.86,0.82),vec3(1.0),tdW)*detK; } }
      #endif`); };
  m.customProgramCacheKey=()=>'tend5'+(ACT?'a':m===musBase?'b':m===musFace?'f':''); m.needsUpdate=true; });
// Οστά: πορώδης επιφάνεια και ελαφριές αποχρώσεις φίλντισιού
boneM.onBeforeCompile=sh=>{ sh.uniforms.detK=detU;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 dsk; varying vec3 vRest; varying vec4 vDk;').replace('#include <begin_vertex>','#include <begin_vertex>\nvRest=position; vDk=dsk;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float detK; varying vec3 vRest; varying vec4 vDk;'+DETAIL_GLSL)
    .replace('#include <color_fragment>',`#include <color_fragment>
      vec3 bS=vRest*700.0; float bH=dNoise(bS)*0.6+dNoise(bS*2.3+3.3)*0.4; float bAA=1.0-smoothstep(0.35,0.9,length(fwidth(bS)));
      float bLo=dNoise(vRest*30.0)*0.6+dNoise(vRest*90.0)*0.4; float isD=step(0.5,vDk.w)*step(vDk.w,1.5), isT=step(1.5,vDk.w)*step(vDk.w,2.5), isC=step(2.5,vDk.w)*step(vDk.w,3.5), isE=step(3.5,vDk.w), isB=1.0-step(0.5,vDk.w);
      diffuseColor.rgb*=mix(vec3(1.0),mix(vec3(0.90,0.86,0.78),vec3(1.03,1.02,0.99),bLo)*(0.94+0.1*bH*bAA),detK*isB);
      // στις εσοχές, στα τρήματα και στις ραφές το οστό σκουραίνει προς το καφέ, όπως σε πραγματικό παρασκεύασμα
      { float cv=1.0-clamp(vAo,0.0,1.0); diffuseColor.rgb*=mix(vec3(1.0),vec3(0.86,0.70,0.50),smoothstep(0.12,0.75,cv)*0.8*detK*isB); }
      float tFib=0.0; if(isT>0.5){ vec3 tS=vRest*vec3(1100.0,26.0,1100.0); float tAA=1.0-smoothstep(0.4,1.1,length(fwidth(tS))); vec3 tS1=vRest*vec3(260.0,7.0,260.0); float tA1=1.0-smoothstep(0.4,1.1,length(fwidth(tS1)));
        tFib=(dNoise(tS)-0.5)*tAA; diffuseColor.rgb*=1.0+(0.30*tFib+0.22*(dNoise(tS1)-0.5)*tA1)*detK; }
      float dFib=0.0;
      if(isD>0.5){ // ινώδης δακτύλιος: στιβάδες με λοξές ίνες (±30°) που διασταυρώνονται
        vec3 dr=vRest-vDk.xyz; float dR=length(dr.xz), dS=atan(dr.z,dr.x)*max(dR,0.004), dHh=dr.y;
        float a1=(dS*0.87+dHh*0.5)*2600.0, a2=(dS*0.87-dHh*0.5)*2600.0; float dAA=1.0-smoothstep(0.3,0.8,length(fwidth(vec2(a1,a2)))/6.2832);
        float lam=step(0.5,fract(dHh*900.0+dNoise(vRest*400.0)*0.6));
        dFib=mix(sin(a1),sin(a2),lam)*dAA;
        diffuseColor.rgb*=mix(1.0,0.955+0.045*dFib,detK)*(0.98+0.04*dNoise(vRest*260.0)); }`)
    .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\n roughnessFactor=mix(roughnessFactor,isT>0.5?0.42:isC>0.5?0.34:isE>0.5?0.22:0.32,step(0.5,vDk.w));')
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
      { float bB=(bH*bAA*isB+dFib*0.2*isD+tFib*1.6)*detK*0.006; normal=dPerturb(-vViewPosition,normal,vec2(dFdx(bB),dFdy(bB))*60.0,faceDirection); }`); };
boneM.customProgramCacheKey=()=>'bone4'; boneM.needsUpdate=true;
// Σκίαση στις εσοχές (ambient occlusion), υπολογισμένη εκ των προτέρων για κάθε κορυφή (ao2.bin, 2 bytes ανά κορυφή:
// [από όλους τους μύες και τα οστά, μόνο από τον ίδιο τον μυ και τα οστά]). Φορτώνεται στο παρασκήνιο· μέχρι τότε όλα 1.
const aoMixU={value:1}, aoLowU={value:0}, ZEROU={value:0}; // aoLow: όταν λυγίζει άρθρωση, οι αρθρικές επιφάνειες που ξεσκεπάζονται δεν μένουν μαύρες
const aoAttr=g=>{ const a=new THREE.BufferAttribute(new Uint8Array(g.attributes.position.count*2).fill(255),2,true); g.setAttribute('ao',a); return a; };
const AO_MU=aoAttr(MU.geo), AO_BN=aoAttr(BN.geo);
// aJ: πόσο κοντά είναι το σημείο του οστού σε άρθρωση των άκρων· μόνο εκεί ισχύει το aoLow, ώστε κρανίο, πλευρά και σπόνδυλοι να κρατούν τη σκίασή τους
{ const P=BN.geo.attributes.position, J=JD.filter(j=>/^(sh|el|wr|hip|kn|an|ta)[RL]$/.test(j[0])).map(j=>j[2]), a=new Uint8Array(P.count);
  BN.info.forEach(b=>{ if(/ rib$/i.test(b.name)){ for(let v=b.v0;v<b.v0+b.vn;v++) a[v]=Math.round(255*(1-sm01(0.015,0.035,dSCA(P.getX(v),P.getY(v),P.getZ(v))))); return; } // πλευρά κάτω από την ωμοπλάτη: ξεσκεπάζονται όταν εκείνη στρέφεται
    if(/vertebra$|costal/i.test(b.name)) return; for(let v=b.v0;v<b.v0+b.vn;v++){ const x=P.getX(v), y=P.getY(v), z=P.getZ(v); let d=1; for(const j of J){ const e=Math.hypot(x-j[0],y-j[1],z-j[2]); if(e<d) d=e; } a[v]=Math.round(255*Math.min(1,Math.max(0,(0.065-d)/0.03))); } });
  BN.geo.setAttribute('aJ',new THREE.BufferAttribute(a,1,true)); }
// πρόσωπο: μαλακή σκιά εκεί που ένας μυς βυθίζεται κάτω από τους γείτονές του (από τον χάρτη της τελικής επιφάνειας)
{ const A=AO_MU.array, P=MU.geo.attributes.position; MU.info.forEach(p=>{ if(!p.sch||!p.sch.edg||EARM[p.name]) return; const M=headMap(p.sch.sg); for(let v=p.v0;v<p.v0+p.vn;v++){ const x=P.getX(v), y=P.getY(v), z=P.getZ(v), r=Math.hypot(x,z), t=Math.atan2(Math.abs(x),z); let o=0; for(let a=0;a<8;a++){ const c=Math.cos(a*Math.PI/4)*0.0045, e=Math.sin(a*Math.PI/4)*0.0045; o+=Math.max(0,Math.min(0.004,M.top(Math.abs(t+c/r),y+e)-r-0.0006)); } A[2*v]=A[2*v+1]=Math.round(255*(1-0.26*Math.min(1,o/8/0.0024))); } }); }
const AO_V='#include <common>\nattribute vec2 ao; attribute float aJ; varying float vAo; uniform float aoMix, aoLow;', AO_B='#include <begin_vertex>\nvAo=max(mix(ao.y,ao.x,aoMix),aoLow*aJ);';
const AO_F='#include <aomap_fragment>\n { float aoF=clamp(vAo,0.0,1.0); aoF=pow(aoF,2.2); reflectedLight.indirectDiffuse*=aoF; reflectedLight.indirectSpecular*=aoF; reflectedLight.directDiffuse*=mix(1.0,aoF,0.7); reflectedLight.directSpecular*=aoF; }';
[musBase,musFace,musOn,musAct,musPara,musWeak,boneM].forEach(m=>{ const f=m.onBeforeCompile; m.onBeforeCompile=sh=>{ f(sh); sh.uniforms.aoMix=aoMixU; sh.uniforms.aoLow=m===boneM?aoLowU:ZEROU;
  sh.vertexShader=sh.vertexShader.replace('#include <common>',AO_V).replace('#include <begin_vertex>',AO_B);
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying float vAo;').replace('#include <aomap_fragment>',AO_F); }; m.needsUpdate=true; });
(async()=>{ try{ const raw=new Uint8Array(await new Response(new Blob([await fetchBin('ao2')]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
  if(raw.length!==META.nv*2&&raw.length!==META.nv*3) return;
  const fill=(grp,G_,A)=>{ const arr=A.array; G_.info.forEach(f=>{ const i=f.src!=null?f.src:f.mir; if(i==null) return; const p=META.parts[i];
    if(f.perm) f.perm.forEach((v,k)=>{ arr[(f.v0+k)*2]=raw[(p[3]+v)*2]; arr[(f.v0+k)*2+1]=raw[(p[3]+v)*2+1]; }); else arr.set(raw.subarray(p[3]*2,(p[3]+p[4])*2),f.v0*2); }); A.needsUpdate=true; };
  fill('mus',MU,AO_MU); fill('bone',BN,AO_BN);
  // τρίτο κανάλι: πού ο μυς είναι τένοντας (από το πάχος του πλέγματος), για τους μύες με μακριούς τένοντες σε πήχη και κνήμη
  if(raw.length===META.nv*3){ const T=raw.subarray(META.nv*2); MU.info.forEach(f=>{ const i=f.src!=null?f.src:f.mir; if(i==null) return; const o=META.parts[i][3], at=k=>T[o+(f.perm?f.perm[k]:k)]; let any=0; for(let k=0;k<f.vn;k++) any|=at(k); if(!any) return;
      for(let k=0;k<f.vn;k++){ const v=f.v0+k; TEND[v]=at(k)/252; TEND_END[v]=TEND[v]>0.02?((FDIR[4*v+3]>63)===(f.insB!==false)?1:-1):0; } tendFrac(f); }); MU.geo.attributes.tend.needsUpdate=true; }
  window.v3dWake&&window.v3dWake(); }catch(e){ console.warn('ao',e); } })();
// Ονόματα τενόντων (Moore, Gray's): [κανόνας για το όνομα του μυός, άκρη (1 κατάφυση, -1 έκφυση, 0 και οι δύο), όνομα]
const TNAME=[
 [/^Γαστροκνήμιος|^Υποκνημίδιος|^Πελματικός/,1,'Αχίλλειος τένοντας (πτερνιαίος)'],
 [/^Ορθός μηριαίος|πλατύς$/,1,'Τένοντας του τετρακεφάλου → επιγονατιδικός σύνδεσμος'],
 [/^Τρικέφαλος βραχιόνιος/,1,'Τένοντας του τρικεφάλου'],
 [/^Δικέφαλος βραχιόνιος – μακρά/,-1,'Τένοντας της μακράς κεφαλής του δικεφάλου (μέσα στην άρθρωση του ώμου)'],
 [/^Δικέφαλος βραχιόνιος/,1,'Κατώτερος τένοντας του δικεφάλου και δικεφαλική απονεύρωση'],
 [/^Υπερακάνθιος|^Υπακάνθιος|^Ελάσσων στρογγύλος|^Υποπλάτιος/,1,'Τένοντας του στροφικού πετάλου'],
 [/^Δικέφαλος μηριαίος/,1,'Τένοντας του δικεφάλου μηριαίου (έξω οπίσθιος μηριαίος)'],
 [/^Ημιτενοντώδης|^Ισχνός|^Ραπτικός/,1,'Χήνειος πους (κοινός τένοντας ραπτικού, ισχνού, ημιτενοντώδους)'],
 [/^Ημιυμενώδης/,1,'Τένοντας του ημιυμενώδους'],
 [/^Πρόσθιος κνημιαίος/,1,'Τένοντας του πρόσθιου κνημιαίου'],
 [/^Οπίσθιος κνημιαίος/,1,'Τένοντας του οπίσθιου κνημιαίου (πίσω από το έσω σφυρό)'],
 [/περονιαίος/,1,'Τένοντας περονιαίου (πίσω από το έξω σφυρό)'],
 [/^Μακρός καμπτήρας|^Μακρός εκτείνων/,1,'Μακρύς τένοντας προς τα δάκτυλα'],
 [/καμπτήρας των δακτύλων$|Εν τω βάθει καμπτήρας|Επιπολής καμπτήρας/,1,'Καμπτήρες τένοντες των δακτύλων (καρπιαίος σωλήνας)'],
 [/^Εκτείνων τους δακτύλους|^Εκτείνων τον/,1,'Εκτείνοντες τένοντες των δακτύλων'],
 [/^Μακρός παλαμικός/,1,'Τένοντας του μακρού παλαμικού'],
 [/καρπιαίος|καρπού/,1,'Τένοντας καρπιαίου μυός'],
 [/αντίχειρα/,1,'Τένοντας του αντίχειρα (ανατομική ταμπακιέρα για τους εκτείνοντες)'],
 [/^Λαγόνιος$|^Μείζων ψοΐτης/,1,'Τένοντας του λαγονοψοΐτη'],
 [/γλουτιαίος/,1,'Τένοντας γλουτιαίου στον μείζονα τροχαντήρα'],
 [/^Βραχιονοκερκιδικός/,1,'Τένοντας του βραχιονοκερκιδικού'],
];
TNAME.forEach(t=>t[3]=tr(t[2]));
function tendName(info,end){ for(const [re,e,,n] of TNAME){ if(re.test(info.name)&&(e===0||e===end)) return n; } return tx(end>0?'tendIns':'tendOri',info.nm.split(' – ')[0]); }
const TND_IDX=MU.geo.index; let PICKT=null, playTend=null;
function tendOfFace(fi){ if(!tendOn||fi==null) return null; let best=0, v0=-1; for(let k=0;k<3;k++){ const v=TND_IDX.getX(3*fi+k); if(TEND[v]>best){ best=TEND[v]; v0=v; } } return best>0.5?TEND_END[v0]:null; }
/* ================= 11. Κίνηση ================= */
const K=(prep,act)=>prep?[[0,{}],[0.9,prep],[1.4,prep],[2.4,act,1],[3.1,act,1],[3.8,{}]]:[[0,{}],[0.6,{}],[1.6,act,1],[2.3,act,1],[3.0,{}]];
const phaseOf=(fr,t)=>fr.length===6?(t<1.4?tx('phStart'):t<3.1?tx('phMove'):tx('phBack')):(t<0.6?tx('phNeutral'):t<2.3?tx('phMove'):tx('phBack'));
const ANIM={
  sh_flex:K(null,{sh:[-85]}), sh_abd:K(null,{sh:[0,0,85]}), sh_abd30:K(null,{sh:[0,0,30]}), sh_ext:K(null,{sh:[40]}),
  sh_er:K({el:[-90]},{el:[-90],sh:[0,55]}), sh_ir:K({el:[-90]},{el:[-90],sh:[0,-60]}), sh_hadd:K({sh:[0,0,85]},{sh:[-80,0,-25]}),
  sh_lat:K(null,{sh:[35,-35]}), shrug:K(null,{sh:[0,0,4,0,0.025,0]}), retract:K(null,{sh:[0,0,0,-0.016,0.004,-0.02]}),
  depress:K({sh:[0,0,0,0,0.018,0]},{sh:[0,0,0,0,-0.01,0]}), protract:K({sh:[-85]},{sh:[-85,0,0,0,0,0.03]}),
  el_flex:K(null,{el:[-125]}), el_flex_sup:K({el:[0,-75]},{el:[-115,0]}), el_ext:K({sh:[35],el:[-110]},{sh:[35],el:[0]}), el_ext_lh:K({el:[-110]},{sh:[40],el:[0]}), pron:K({el:[-90]},{el:[-90,-80]}), sup:K({el:[-90,-80]},{el:[-90,0]}),
  wr_flex:K(null,{wr:[-65]}), wr_ext:K(null,{wr:[60]}), wr_fcr:K(null,{wr:[-60,0,15]}), wr_fcu:K(null,{wr:[-60,0,-25]}), wr_ecr:K(null,{wr:[55,0,15]}), wr_ecu:K(null,{wr:[55,0,-25]}),
  fi_flex:K(null,{fi:[-80],wr:[-10]}), fi_ext:K({fi:[-60]},{fi:[25]}), fi_lumb:K(null,{fi:[-60]}),
  th_flex:K(null,{th:[0,0,-35]}), th_ext:K({th:[0,0,-25]},{th:[0,0,25]}), th_abd:K(null,{th:[-55]}), th_add:K({th:[-55]},{th:[0,0,-10]}), th_opp:K(null,{th:[-45,0,-35]}),
  scm:K(null,{neck:[20,-45,-8]}), neck_lat:K(null,{neck:[0,0,-30]}), neck_flex:K(null,{neck:[35]}), neck_ext:K(null,{neck:[-35]}), neck_rot:K(null,{neck:[0,40]}), neck_rot_opp:K(null,{neck:[0,-40]}),
  head_nod:K(null,{head:[22]}), head_ext:K(null,{head:[-25]}), head_rot:K(null,{head:[0,35]}),
  trunk_flex:K(null,{trunk:[35]}), trunk_ext:K(null,{trunk:[-20]}), trunk_rot:K(null,{trunk:[0,35]}), trunk_rot_opp:K(null,{trunk:[0,-35]}), trunk_lat:K(null,{trunk:[0,0,-25]}), abd_press:K(null,{trunk:[8]}),
  breathe:K(null,{dia:[0,0,0,0,-0.022,0],trunk:[-3]}), pelvic:K(null,{pel:[0,0,0,0,0.009,0]}),
  hip_flex:K(null,{hip:[-100],kn:[95]}), hip_ext:K(null,{hip:[25,30]}), hip_abd:K(null,{hip:[0,0,35]}), hip_add:K({hip:[0,0,35]},{hip:[0,0,-8]}),
  hip_er:K(null,{hip:[0,45]}), hip_tfl:K(null,{hip:[-40,-25,30]}), rf:K({kn:[80]},{hip:[-45],kn:[0]}), sartorius:K(null,{hip:[-60,35,25],kn:[85]}),
  kn_ext:K({kn:[90]},{kn:[0]}), kn_flex:K(null,{kn:[100]}), hams:K(null,{hip:[15],kn:[95]}), popl:K(null,{kn:[20,-15]}),
  an_df:K(null,{an:[-25]}), an_pf:K(null,{an:[40]}), gastro:K(null,{an:[40],kn:[10]}), an_inv:K(null,{an:[20,0,-25]}),
  tib_ant:K(null,{an:[-25,0,-15]}), an_ev:K(null,{an:[20,0,25]}), an_ev_df:K(null,{an:[-20,0,20]})
};
/* ================= 11δ. Μυοτόμια: κινήσεις ανά ρίζα (ISNCSCI/ASIA 2019 για τους βασικούς μυς· Moore, Gray's για τα υπόλοιπα) ================= */
// [κίνηση, κλειδί κίνησης, βασικός μυς ASIA;]
const MYO={
 C1:[['Κάμψη αυχένα (μικροί πρόσθιοι μύες)','head_nod']],
 C2:[['Κάμψη κεφαλής και αυχένα','neck_flex'],['Έκταση κεφαλής','head_ext']],
 C3:[['Πλάγια κάμψη αυχένα','neck_lat'],['Διάφραγμα (Α3–Α5)','breathe']],
 C4:[['Ανύψωση ωμοπλάτης («σηκώνω τους ώμους»)','shrug'],['Διάφραγμα (Α3–Α5)','breathe']],
 C5:[['Κάμψη αγκώνα · καμπτήρες αγκώνα','el_flex',1],['Απαγωγή ώμου','sh_abd'],['Έξω στροφή ώμου','sh_er']],
 C6:[['Έκταση καρπού · εκτείνοντες τον καρπό','wr_ext',1],['Υπτιασμός','sup'],['Κάμψη αγκώνα σε μέση θέση','el_flex']],
 C7:[['Έκταση αγκώνα · τρικέφαλος','el_ext',1],['Κάμψη καρπού','wr_flex'],['Έκταση δακτύλων','fi_ext']],
 C8:[['Κάμψη ονυχοφόρου φάλαγγας μέσου δακτύλου · εν τω βάθει καμπτήρας','fi_flex',1],['Έκταση αντίχειρα','th_ext']],
 T1:[['Απαγωγή μικρού δακτύλου · απαγωγός του μικρού δακτύλου','fi_lumb',1],['Ενδογενείς μύες του χεριού','fi_lumb']],
 T2:[['Μεσοπλεύριοι (αναπνοή)','breathe']], T3:[['Μεσοπλεύριοι (αναπνοή)','breathe']], T4:[['Μεσοπλεύριοι (αναπνοή)','breathe']], T5:[['Μεσοπλεύριοι (αναπνοή)','breathe']],
 T6:[['Μεσοπλεύριοι (αναπνοή)','breathe'],['Άνω κοιλιακοί: κάμψη κορμού','trunk_flex']],
 T7:[['Κάμψη κορμού (ορθός κοιλιακός)','trunk_flex'],['Μεσοπλεύριοι','breathe']], T8:[['Κάμψη κορμού (ορθός κοιλιακός)','trunk_flex'],['Στροφή κορμού (λοξοί)','trunk_rot_opp']],
 T9:[['Κάμψη κορμού (ορθός κοιλιακός)','trunk_flex'],['Στροφή κορμού (λοξοί)','trunk_rot_opp']], T10:[['Κάμψη κορμού (ορθός κοιλιακός)','trunk_flex'],['Στροφή κορμού (λοξοί)','trunk_rot_opp']],
 T11:[['Κάμψη κορμού (κάτω κοιλιακοί)','trunk_flex'],['Στροφή κορμού (λοξοί)','trunk_rot_opp']], T12:[['Κάμψη κορμού (κάτω κοιλιακοί)','trunk_flex'],['Πλάγια κάμψη (τετράγωνος οσφυϊκός)','trunk_lat']],
 L1:[['Κάμψη ισχίου','hip_flex'],['Συμπίεση κοιλιάς (εγκάρσιος, έσω λοξός)','trunk_flex']],
 L2:[['Κάμψη ισχίου · λαγονοψοΐτης','hip_flex',1],['Προσαγωγή ισχίου','hip_add']],
 L3:[['Έκταση γόνατος · τετρακέφαλος','kn_ext',1],['Προσαγωγή ισχίου','hip_add']],
 L4:[['Ραχιαία κάμψη ποδοκνημικής · πρόσθιος κνημιαίος','an_df',1],['Αναστροφή ποδιού','an_inv'],['Έκταση γόνατος','kn_ext']],
 L5:[['Έκταση μεγάλου δακτύλου · μακρός εκτείνων τον μεγάλο δάκτυλο','an_df',1],['Απαγωγή ισχίου','hip_abd'],['Κάμψη γόνατος (οπίσθιοι μηριαίοι)','hams']],
 S1:[['Πελματιαία κάμψη · γαστροκνήμιος, υποκνημίδιος','an_pf',1],['Εκστροφή ποδιού','an_ev'],['Έκταση ισχίου (μέγας γλουτιαίος)','hip_ext'],['Κάμψη γόνατος','hams']],
 S2:[['Κάμψη γόνατος (οπίσθιοι μηριαίοι)','hams'],['Πελματιαία κάμψη','an_pf']],
 S3:[['Πυελικό έδαφος','pelvic']], S4:[['Πυελικό έδαφος και έξω σφιγκτήρας του πρωκτού (εκούσια σύσπαση, ISNCSCI)','pelvic']],
 S5:[['Έξω σφιγκτήρας του πρωκτού','pelvic']], Co1:[['Κοκκυγικός μυς (υποτυπώδης)','pelvic']]
};
for(const k in MYO) MYO[k].forEach(m=>{ m[0]=tr(m[0]); });
function fillMyo(id){ const box=document.getElementById('myoBox'); if(!box) return; const L=MYO[id]||[];
  box.innerHTML=L.length?`<span class="lbl">${tx('myoLbl')}</span><div class="mv">${L.map((m,i)=>`<button type="button" data-i="${i}" class="${m[2]?'key':''}">${m[0]}${m[2]?`<small>${tx('myoKey')}</small>`:''}</button>`).join('')}</div><div class="sn">${tx('myoNote')}</div>`:'';
  box.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>playMyo(id,L[+b.dataset.i]))); }
function playMyo(id,m){ const fr=ANIM[m[1]]; if(!fr) return; if(PLAY) endPlay(); holdClear(); orgUnpick(); clearAttach();
  const ms=MUSC.filter(i=>i.roots.includes(id)&&!i.sch), parts=[]; ms.forEach(i=>i.parts.forEach(p=>{ if(p.sg>=0) parts.push(p); }));
  paintMus(id); parts.forEach(p=>setMat(p,2));
  nowEl.hidden=false; document.getElementById('nowAgain').hidden=true; nowEl.dataset.idx=-1;
  nowTxt.innerHTML=`<span id="nowPhase" class="ph"></span> <b>${tx('myotome')} ${byId[id].gr}</b> · ${m[0]}${m[2]?` · <i>${tx('keyMus')}</i>`:''} · ${tx('myoLit',ms.length)}`;
  if(typeof voiceOn!=='undefined'&&voiceOn&&!LN) say([tx('myotome')+' '+spokenRoots([id],true)+'.', clean(m[0])+'.']);
  PLAY={info:{parts:[]},sg:1,fr,t0:performance.now(),labs:G.lab.visible,path:G.path.visible,xr:xrOn()}; skPl.value=1; G.path.visible=false; document.getElementById('viewer').scrollIntoView({block:'nearest',behavior:'smooth'}); }
const AXIAL=['trunk','neck','head','root','dia','pel'];
const DM={}; BL.forEach(b=>DM[b.name]=new THREE.Matrix4());
const SUBT=0.025;
// Αντιβράχιο: η στροφή (el, 2ος αριθμός) γίνεται γύρω από τον άξονα κεφαλή κερκίδας – κεφαλή ωλένης· η ωλένη μένει, η κερκίδα και το χέρι γυρίζουν.
// Ωμική ζώνη: περίπου 1/3 της ανύψωσης του βραχίονα γίνεται στην ωμοπλάτη (ωμοβραχιόνιος ρυθμός 2:1). Επιγονατίδα: μένει πίσω από την κνήμη στην κάμψη, με σταθερό μήκος συνδέσμου.
const GRD=[['R',1],['L',-1]].map(([s,sg])=>{ const V=p=>new THREE.Vector3(sg*p[0],p[1],p[2]), P=V(FAP), C=V(CLP), A=V(ACP), h=new THREE.Vector3(A.x-C.x,0,A.z-C.z).normalize(); return {s,sg,P,C,A,ax:P.clone().sub(V(FAU)).normalize(), ce:new THREE.Vector3().crossVectors(h,new THREE.Vector3(0,1,0)), n:new THREE.Vector3(-0.493*sg,-0.215,0.843).normalize(), arm:A.clone().sub(C)}; });
const _gq=new THREE.Quaternion(), _gr=new THREE.Quaternion(), _gs=new THREE.Quaternion(), _gv=new THREE.Vector3(), _gt=new THREE.Vector3(), _UP=new THREE.Vector3(0,1,0), _XX=new THREE.Vector3(1,0,0);
function girdle(){ GRD.forEach(({s,sg,P,C,A,ax,ce,n,arm})=>{ const el=BONE['el'+s], wr=BONE['wr'+s], sh=BONE['sh'+s], T=BONE.trunk.userData.w, tw=el.rotation.y;
    if(tw){ el.rotation.y=0; ['el1','el2','el3','elr'].forEach((k,i)=>BONE[k+s].quaternion.setFromAxisAngle(ax,tw*(i+1)/4)); _gq.setFromAxisAngle(ax,tw); const E=el.userData.w; _gv.copy(P).sub(E); wr.position.sub(_gv).applyQuaternion(_gq).add(_gv); wr.quaternion.premultiply(_gq); }
    const S=sh.userData.w, tr=_gt.copy(sh.position).sub(sh.userData.rest), d=_gv.set(0,-1,0).applyQuaternion(sh.quaternion), e=Math.acos(Math.max(-1,Math.min(1,-d.y))), se=Math.sin(e); if(e<0.01&&tr.lengthSq()<1e-9) return;
    const az=Math.atan2(d.z,d.x*sg)/deg, front=1-(1-sm01(-80,-35,az))*se, up=52*Math.pow(e/Math.PI,1.3)*front*deg, pr=0.15*(az-35)*se*deg, k=up/(52*deg);
    // οι αναλογίες βγήκαν από μέτρηση: με αυτές η ωμοπλάτη μένει πάνω στα πλευρά σε όλο το εύρος
    _gq.setFromAxisAngle(ce,0.2*up); _gr.setFromAxisAngle(_UP,sg*(0.33*up-pr)); _gq.premultiply(_gr);
    let syw=0, stl=0; const a1=arm.clone().applyQuaternion(_gq); if(tr.lengthSq()>1e-9){ const a2=a1.clone().add(tr).normalize(); _gr.setFromUnitVectors(a1.clone().normalize(),a2); _gq.premultiply(_gr); const yw=Math.atan2(a1.x*sg,a1.z), y0=a1.y; a1.applyQuaternion(_gr); syw=Math.atan2(a1.x*sg,a1.z)-yw; syw*=sg*(syw>0?1.15:0.5); if(GLAG) syw=-GLAG*(GLAG*sg>0?0.95:0.7); stl=Math.max(0,a1.y-y0)*2.2; }
    BONE['cl'+s].quaternion.copy(_gq); _gs.setFromAxisAngle(n,sg*up); _gr.setFromAxisAngle(_XX,-0.25*up); _gs.premultiply(_gr); _gr.setFromAxisAngle(_UP,-sg*(42*deg*k*k+pr)+syw); _gs.premultiply(_gr); if(stl) _gs.premultiply(_gr.setFromAxisAngle(_XX,stl)); // η ωμοπλάτη γλιστρά γύρω από τον θώρακα: στρέφεται κι αυτή, η μισή στροφή της κλείδας
    const sc=BONE['sc'+s]; sc.quaternion.copy(_gs); a1.add(C); sc.position.copy(a1).sub(T); ['ia','sa'].forEach(q=>{ const b=BONE[q+s]; b.position.copy(b.userData.w).sub(A).applyQuaternion(_gs).add(a1).sub(T); }); sh.position.copy(S).sub(A).applyQuaternion(_gs).add(a1).sub(T); });
  // επιγονατίδα: ο σύνδεσμός της γέρνει πίσω από το κνημιαίο κύρτωμα και η ίδια υστερεί ~28% της κάμψης, ώστε να μένει στην τροχιλία του μηριαίου (γωνίες ανά 15°, από μέτρηση στο μοντέλο)
  ['R','L'].forEach(s=>{ const th=Math.max(0,BONE['kn'+s].rotation.x), b=BONE['pt'+s]; if(!th) return; const i=th/deg/15, k=Math.min(PTAU.length-2,Math.floor(i)), ta=PTAU[k]+(PTAU[k+1]-PTAU[k])*Math.min(1,i-k), r=b.userData.rest, w=BONE['kn'+s].userData.w, cy=0.414-w.y, cz=0.014-w.z, y=r.y-cy, z=r.z-cz, c=Math.cos(ta*deg), q=Math.sin(ta*deg);
    b.position.y=cy+y*c-z*q; b.position.z=cz+y*q+z*c; b.rotation.x=-0.28*th; }); }
const PTAU=[0,-6,-10,-16,-22,-26,-26,-24,-22,-18];
const _uo=new THREE.Quaternion(), _ue=new THREE.Euler(), _cq=new THREE.Quaternion(), _cp=new THREE.Vector3(), _cd=new THREE.Vector3(), _ct=new THREE.Vector3();
// αλυσίδα σπονδύλων από κάτω προς τα πάνω: BB άρθρωσεις, PV άξονες (δίσκοι), K(i) οι γωνίες κάθε επιπέδου [x,y,z] σε ακτίνια· O: η άρθρωση από κάτω. (_cq, _ct: η μέχρι τώρα κίνηση p → q·p + t)
function chain(BB,PV,K,O,end){ _cd.copy(end.position).sub(end.userData.rest); _cq.identity(); _ct.set(0,0,0);
  BB.forEach((k,i)=>{ const P=PV[i], b=BONE[k], a=K(i); _ct.add(_cp.copy(P).applyQuaternion(_cq)); _cq.multiply(_uo.setFromEuler(_ue.set(a[0],a[1],a[2]))); _ct.sub(_cp.copy(P).applyQuaternion(_cq));
    b.quaternion.copy(_cq); b.position.copy(b.userData.w).applyQuaternion(_cq).add(_ct).addScaledVector(_cd,(i+1)/BB.length).sub(O); }); }
// Κορμός: μοίρες [θωρακικής, οσφυϊκής] από Muscolino 2015. Μέσα σε κάθε περιοχή μοιράζονται στα επίπεδα (από κάτω προς τα πάνω): οσφυϊκή κάμψη–έκταση από μέτρηση σε ακτινογραφίες (Dvořák 1991, πίνακας 1, PMC8009657), τα υπόλοιπα κατά προσέγγιση από White και Panjabi 1990
const TRR={flex:[35,50],ext:[25,15],lat:[25,20],rot:[30,5]}, trK=m=>TRR[m][0]/(TRR[m][0]+TRR[m][1]);
const TRB=['l5','l4','l3','l2','l1','t12','t10','t8','t6','t4','trunk'], TRP=[[0.988,-0.028],[1.021,-0.015],[1.05,-0.006],[1.085,-0.003],[1.119,-0.006],[1.147,-0.012],[1.18,-0.024],[1.235,-0.038],[1.29,-0.05],[1.35,-0.05],[1.4,-0.038]].map(([y,z])=>new THREE.Vector3(0,y,z));
const TRL={flex:[[17,18.2,15.3,14.5,11.9],[12,21,12,11,8,8]],ext:[[17,18.2,15.3,14.5,11.9],[12,21,12,11,8,8]],lat:[[3,6,6,6,6],[8,16,12,12,12,11]],rot:[[5,2,2,2,2],[2,4,10,14,16,17]]};
Object.values(TRL).forEach(L=>L.forEach(a=>{ const t=a.reduce((x,y)=>x+y,0); a.forEach((v,i)=>a[i]=v/t); }));
let GLAG=0, TRX=null; // {lum:[x,y,z], tho:[x,y,z]} σε μοίρες, για τις κινήσεις μιας μόνο περιοχής
function trSplit(){ const n=BONE.trunk, {x,y,z}=n.rotation; if(!x&&!y&&!z&&!TRX&&n.position.distanceToSquared(n.userData.rest)<1e-12) return; const kx=trK(x>0?'flex':'ext'), ky=trK('rot'), kz=trK('lat');
  const Q=g=>{ const e=TRX&&TRX[g?'tho':'lum']||[0,0,0], a=[x*(g?kx:1-kx)+(e[0]||0)*deg,y*(g?ky:1-ky)+(e[1]||0)*deg,z*(g?kz:1-kz)+(e[2]||0)*deg]; return a; }, L=Q(0), H=Q(1);
  // στη στροφή η ωμοπλάτη γλιστρά στα πλευρά και ακολουθεί περίπου τον Θ5, όχι τον Θ2: υστερεί γύρω από τον άξονα της σπονδυλικής στήλης, όπως τα πλευρά
  const lag=GLAG=H[1]*(TRL.rot[1][4]+TRL.rot[1][5]); if(lag) GRD.forEach(g=>{ const sh=BONE['sh'+g.s]; sh.position.add(_cp.set(g.A.x,0,g.A.z+0.045).applyAxisAngle(_UP,-lag*(lag*g.sg>0?0.9:1.6))); sh.position.x-=g.A.x; sh.position.z-=g.A.z+0.045; });
  chain(TRB,TRP,i=>{ const g=i>4?1:0, a=g?H:L, j=g?i-5:i; return [a[0]*TRL[a[0]>0?'flex':'ext'][g][j],a[1]*TRL.rot[g][j],a[2]*TRL.lat[g][j]]; },BONE.root.userData.w,n); }
function applyPose(pose,sg){ BL.forEach(b=>{ b.rotation.set(0,0,0); b.position.copy(b.userData.rest); }); GLAG=0; TRX=pose.lum||pose.tho?pose:null;
  for(const k in pose){ const a=pose[k], b=BONE[AXIAL.includes(k)?k:k+(sg>0?'R':'L')]; if(!b) continue;
    const v=[0,1,2,3,4,5].map(i=>a[i]||0), f=i=>(sg<0&&(i===1||i===2||i===3))?-1:1;
    b.rotation.set(v[0]*deg*f(0),v[1]*deg*f(1),v[2]*deg*f(2)); b.position.x+=v[3]*f(3); b.position.y+=v[4]; b.position.z+=v[5]; }
  // αναστροφή/ανάσπαση: ο άξονας περνά κάτω από τον αστράγαλο, ώστε να μην ανοίγει κενό στον ταρσό
  ['R','L'].forEach(s=>{ const an=BONE['an'+s], z=an.rotation.z; BONE['ta'+s].rotation.x=an.rotation.x; an.position.x-=SUBT*Math.sin(z); an.position.y-=SUBT*(1-Math.cos(z)); });
  if(pose.dg) dgPose(pose.dg,sg);
  trSplit(); girdle(); }
function updateRig(){ BONE.root.updateMatrixWorld(true); BL.forEach(b=>DM[b.name].multiplyMatrices(b.matrixWorld,b.userData.inv));
  RIGID.forEach(r=>{ r.o.matrix.multiplyMatrices(DM[r.seg],r.rest); r.o.matrixWorldNeedsUpdate=true; }); }
function poseAt(fr,t){ let i=0; while(i<fr.length-2&&t>=fr[i+1][0]) i++;
  const [t0,p0]=fr[i],[t1,p1,act]=fr[i+1]; let u=Math.min(1,Math.max(0,(t-t0)/(t1-t0))); u=u*u*(3-2*u); const out={};
  new Set([...Object.keys(p0),...Object.keys(p1)]).forEach(k=>{ const a=p0[k]||[],b=p1[k]||[]; out[k]=[0,1,2,3,4,5].map(j=>(a[j]||0)+((b[j]||0)-(a[j]||0))*u); });
  return {pose:out, active:!!act||(fr[i][2]&&u<1)}; }
let PLAY=null;
// κατά την κίνηση: οι μύες που δεν συμμετέχουν γίνονται διάφανοι, ώστε να φαίνονται ο μυς που συσπάται και τα οστά που κινούνται
const xrOn=()=>{ const sv=MU.geo.groups.map(g=>g.materialIndex); MU.geo.groups.forEach(g=>{ if(g.materialIndex===0||g.materialIndex===1) g.materialIndex=8; }); return sv; };
const xrOff=sv=>{ if(sv) MU.geo.groups.forEach((g,i)=>{ if(g.materialIndex===8) g.materialIndex=sv[i]===2?0:sv[i]; }); };
const nowEl=document.getElementById('now'), nowTxt=document.getElementById('nowTxt');
const sideTxt=sg=>sg>0?' ('+tx('left')+')':sg<0?' ('+tx('right')+')':'';
function play(info,sg){ const lm=document.getElementById('lyMus'); if(!lm.checked) lm.click(); if(typeof romOff==='function') romOff(); setHash('m='+mslug(info)); if(MHID) mhUnhide(info);
  nowEl.hidden=false; document.getElementById('nowAgain').hidden=false; orgUnpick(); if(typeof nervCur!=='undefined'&&nervCur) nervClear(); nowEl.dataset.idx=MUSC.indexOf(info); nowEl.dataset.sg=sg;
  nowTxt.innerHTML=`<b>${info.nm}</b>${enSpan(info)}${sideTxt(sg)}<span class="cx-act"> · ${info.actT}</span>${info.roots.length?`<span class="cx-roots"> · ${rng(info.roots)}</span>`:''}<span class="cx-nerve"> · ${info.nerveT}</span><span class="cx-oi">${oiHtml(info)}</span><span class="cx-bld">${bldHtml(info)}</span>${info.sch&&!info.real?` · <i>${tx('schem')}</i>`:''}`; if(playTend) nowTxt.innerHTML=`<b class="tn">${tendName(info,playTend)}</b> · ${tx('belongsL')}: `+nowTxt.innerHTML; nowTxt.insertAdjacentHTML('beforeend',mlayChips(info)+romChips(info)+stChips(stFor('m',info))+clxHtml(info)); clxLate(info); mhNowBtns(info); showAttach(info,sg); if(voiceOn&&!LN) say(playTend?[clean(tendName(info,playTend))+'.',tx('belongsU')+':'].concat(musText(info)):musText(info));
  const fr=ANIM[info.anim];
  if(PLAY) endPlay(); holdClear();
  if(!fr){ nowTxt.innerHTML+=` · <i>${tx('noAnim')}</i>`; return; }
  nowTxt.innerHTML='<span id="nowPhase" class="ph"></span> '+nowTxt.innerHTML;
  const axial=Object.keys(fr[2][1]).concat(Object.keys(fr[1][1])).every(k=>AXIAL.includes(k));
  const parts=info.parts.filter(p=>axial||p.sg===sg||p.sg===0); parts.forEach(p=>setMat(p,2));
  PLAY={info,sg,fr,t0:performance.now(),labs:G.lab.visible,path:G.path.visible,xr:xrOn()}; skPl.value=1;
  G.path.visible=false; G.lab.visible=false; document.getElementById('labels').style.display='none'; tipEl.style.display='none'; }
function stepPlay(){ const t=window.__fixT!=null?window.__fixT:(performance.now()-PLAY.t0)/1000*(RM?0.6:1), end=PLAY.fr[PLAY.fr.length-1][0];
  if(t>=end){ endPlay(); const ph=document.getElementById('nowPhase'); if(ph) ph.textContent=''; return; } const ph=document.getElementById('nowPhase'); if(ph){ const v=phaseOf(PLAY.fr,t); if(ph.textContent!==v) ph.textContent=v; } const {pose,active}=poseAt(PLAY.fr,t); applyPose(pose,PLAY.sg); updateRig(); musAct.emissiveIntensity=active?0.42+0.14*Math.sin(t*9):0.28; contrU.value+=((active?1:0)-contrU.value)*0.18; }
let HOLD=[]; const holdClear=()=>{ HOLD.forEach(q=>{ if(MU.geo.groups[q.gi].materialIndex===1) setMat(q,0); }); HOLD=[]; };
function endPlay(){ if(!PLAY) return; const p=PLAY; PLAY=null; skPl.value=0; applyPose({},1); updateRig(); contrU.value=0; xrOff(p.xr);
  G.path.visible=p.path; G.lab.visible=p.labs; document.getElementById('labels').style.display=p.labs?'':'none'; if(curId) paintMus(curId); HOLD=p.info.parts.filter(q=>(q.sg===p.sg||q.sg===0)&&MU.geo.groups[q.gi].materialIndex!==1); HOLD.forEach(q=>setMat(q,1)); if(BV) bvApply(); }
document.getElementById('nowBone').addEventListener('click',()=>{ if(BV) bvOff(); else if(attInfo){ bvOn(attInfo); const b=new THREE.Box3(); ATTP.forEach(a=>b.expandByPoint(a.rest)); if(!b.isEmpty()){ b.expandByScalar(0.04); focusBox(b); } } });
document.getElementById('nowAgain').addEventListener('click',()=>{ if(typeof nervCur!=='undefined'&&nervCur&&+nowEl.dataset.idx<0){ npPlay(nervCur); return; } const info=MUSC[+nowEl.dataset.idx]; if(info) play(info,+nowEl.dataset.sg||1); });
document.getElementById('nowClose').addEventListener('click',()=>{ endPlay(); holdClear(); if(typeof hush==='function'&&!LN) hush(); nowEl.hidden=true; clearAttach(); });
/* ================= 13γ. Περιφερικά νεύρα (πορείες κατά μήκος των πραγματικών αγγείων και οστών του BodyParts3D) ================= */
// Συντεταγμένες για την αριστερή πλευρά (x>0)· καθρεφτίζονται για τη δεξιά. 'R:C5' = σημείο εξόδου της ρίζας.
const NX=id=>{ const R=ROOT[id]; return [R.fx+0.022,R.yf-0.006,R.fz+0.008]; };
const BP={UT:[0.074,1.416,-0.004], MT:[0.078,1.405,-0.01], LT:[0.074,1.394,-0.016], LC:[0.128,1.401,0.002], PC:[0.126,1.388,-0.017], MC:[0.126,1.384,0.002]};
const LP={L:[0.055,0.985,-0.012], LST:[0.05,0.955,-0.05], SCI:[0.062,0.925,-0.075]};
// [id, όνομα, ρίζες, γονέας, ακτίνα, κανόνας μυών (RegExp ή null), σημεία]
const NERVES=[
 ['bpl','Βραχιόνιο πλέγμα (ρίζες, στελέχη, δεσμίδες)','C5-T1',null,0.0019,null,null],
 ['phr','Φρενικό νεύρο','C3-C5',null,0.0013,/Φρενικό/,[['R:C4'],[0.045,1.43,0.006],[0.035,1.38,0.02],[0.05,1.3,0.035],[0.065,1.22,0.03],[0.07,1.18,0.0]]],
 ['dsc','Ραχιαίο ωμοπλατιαίο νεύρο','C5',null,0.0012,/Ραχιαίο ωμοπλατιαίο/,[['R:C5'],[0.055,1.44,-0.035],[0.06,1.41,-0.065],[0.065,1.35,-0.075],[0.07,1.28,-0.075]]],
 ['lth','Μακρύ θωρακικό νεύρο','C5-C7',null,0.0013,/Μακρύ θωρακικό/,[[0.07,1.405,-0.025],[0.1,1.37,-0.035],[0.125,1.31,-0.03],[0.135,1.24,-0.01],[0.13,1.18,0.0]]],
 ['ssc','Υπερπλάτιο νεύρο','C5-C6',null,0.0013,/Υπερπλάτιο/,[BP.UT,[0.1,1.42,-0.03],[0.12,1.415,-0.06],[0.14,1.39,-0.075],[0.15,1.35,-0.085]]],
 ['pec','Έσω και έξω θωρακικά νεύρα','C5-T1',null,0.0012,/(Έσω|Έξω|έξω) θωρακικό/,[BP.LC,[0.12,1.39,0.025],[0.11,1.37,0.045],[0.09,1.33,0.06]]],
 ['tdo','Θωρακοραχιαίο νεύρο','C6-C8',null,0.0013,/Θωρακοραχιαίο/,[BP.PC,[0.135,1.36,-0.04],[0.14,1.3,-0.06],[0.136,1.22,-0.065],[0.113,1.147,-0.062]]],
 ['sub','Υποπλάτια νεύρα','C5-C6',null,0.0011,/υποπλάτιο/,[BP.PC,[0.125,1.37,-0.035],[0.12,1.35,-0.05]]],
 ['ax','Μασχαλιαίο νεύρο','C5-C6',null,0.0016,/Μασχαλιαίο/,[BP.PC,[0.145,1.365,-0.03],[0.165,1.345,-0.05],[0.185,1.335,-0.045],[0.2,1.325,-0.025]]],
 ['mc','Μυοδερματικό νεύρο','C5-C7',null,0.0016,/Μυοδερματικό/,[BP.LC,[0.145,1.37,0.0],[0.165,1.32,0.002],[0.18,1.25,0.0],[0.195,1.17,-0.003],[0.215,1.12,0.0],[0.24,1.07,0.0],[0.255,0.98,0.0]]],
 ['med','Μέσο νεύρο','C6-T1',null,0.0021,/Μέσο(?![α-ωά-ώ])|μεσόστεο \(μέσο\)/,[BP.LC,[0.14,1.37,-0.004],[0.152,1.335,-0.008],[0.163,1.3,-0.012],[0.178,1.25,-0.016],[0.188,1.2,-0.012],[0.196,1.15,-0.008],[0.205,1.11,-0.009],[0.222,1.06,-0.004],[0.238,1.0,0.0],[0.246,0.95,0.008],[0.252,0.91,0.02],[0.258,0.885,0.027],[0.265,0.855,0.035],[0.272,0.83,0.038]]],
 ['uln','Ωλένιο νεύρο','C8-T1',null,0.002,/[Ωω]λένιο/,[BP.MC,[0.14,1.365,-0.008],[0.152,1.33,-0.02],[0.162,1.28,-0.03],[0.17,1.22,-0.042],[0.176,1.16,-0.05],[0.181,1.127,-0.052],[0.19,1.095,-0.04],[0.2,1.06,-0.026],[0.206,1.0,-0.006],[0.213,0.96,0.002],[0.226,0.93,0.012],[0.236,0.9,0.025],[0.24,0.875,0.03],[0.245,0.84,0.033],[0.25,0.81,0.035]]],
 ['rad','Κερκιδικό νεύρο','C5-T1',null,0.0021,/Κερκιδικό|κερκιδικού|κερκιδικό\)/,[BP.PC,[0.145,1.355,-0.03],[0.16,1.315,-0.045],[0.178,1.27,-0.054],[0.196,1.225,-0.056],[0.214,1.19,-0.048],[0.226,1.16,-0.035],[0.232,1.13,-0.022],[0.236,1.105,-0.018]]],
 ['pin','Οπίσθιο μεσόστεο νεύρο (εν τω βάθει κλάδος κερκιδικού)','C7-C8','rad',0.0014,/Οπίσθιο μεσόστεο|Εν τω βάθει κλάδος κερκιδικού/,[[0.236,1.105,-0.018],[0.242,1.075,-0.03],[0.246,1.03,-0.036],[0.25,0.98,-0.032],[0.255,0.94,-0.022],[0.26,0.91,-0.012]]],
 ['srad','Επιπολής κλάδος του κερκιδικού (αισθητικός)','C6-C7','rad',0.0012,null,[[0.236,1.105,-0.018],[0.248,1.06,-0.006],[0.258,1.0,-0.008],[0.264,0.95,0.0],[0.272,0.905,0.012],[0.28,0.88,0.02],[0.288,0.86,0.025]]],
 ['lspl','Οσφυοϊερό πλέγμα (ρίζες και οσφυοϊερό στέλεχος)','L1-S4',null,0.0022,null,null],
 ['ilh','Λαγονοϋπογάστριο και λαγονοβουβωνικό νεύρο','L1',null,0.0012,/λαγονοϋπογάστριο|λαγονοβουβωνικό/,[['R:L1'],[0.07,1.03,-0.02],[0.11,0.99,0.0],[0.11,0.94,0.04],[0.078,0.9,0.065],[0.04,0.88,0.067]]],
 ['fem','Μηριαίο νεύρο','L2-L4',null,0.0024,/Μηριαίο/,[LP.L,[0.065,0.95,0.0],[0.068,0.92,0.018],[0.063,0.895,0.032],[0.066,0.87,0.04],[0.075,0.83,0.045],[0.082,0.76,0.048],[0.085,0.68,0.045]]],
 ['saph','Σαφηνές νεύρο (αισθητικός κλάδος μηριαίου)','L3-L4','fem',0.0012,null,[[0.066,0.87,0.04],[0.055,0.8,0.04],[0.045,0.7,0.03],[0.045,0.6,0.008],[0.048,0.53,-0.012],[0.045,0.46,-0.02],[0.048,0.36,-0.012],[0.053,0.25,-0.012],[0.069,0.14,-0.008],[0.05,0.085,-0.005]]],
 ['obt','Θυροειδές νεύρο','L2-L4',null,0.0017,/Θυροειδές|θυροειδές/,[LP.L,[0.045,0.95,-0.03],[0.05,0.92,-0.035],[0.045,0.895,-0.018],[0.04,0.875,-0.002],[0.04,0.83,0.012],[0.04,0.76,0.008],[0.042,0.68,0.0]]],
 ['sgl','Άνω γλουτιαίο νεύρο','L4-S1',null,0.0015,/Άνω γλουτιαίο/,[LP.LST,[0.06,0.955,-0.08],[0.08,0.955,-0.09],[0.1,0.94,-0.075],[0.12,0.925,-0.05],[0.135,0.905,-0.02]]],
 ['igl','Κάτω γλουτιαίο νεύρο','L5-S2',null,0.0015,/Κάτω γλουτιαίο/,[LP.SCI,[0.07,0.91,-0.095],[0.08,0.89,-0.11],[0.1,0.87,-0.11]]],
 ['sci','Ισχιακό νεύρο','L4-S3',null,0.0036,/Ισχιακό|ισχιακό/,[LP.SCI,[0.072,0.905,-0.088],[0.085,0.875,-0.088],[0.092,0.84,-0.08],[0.094,0.78,-0.07],[0.092,0.7,-0.064],[0.087,0.62,-0.058],[0.083,0.56,-0.055]]],
 ['tib','Κνημιαίο νεύρο','L4-S3','sci',0.0028,/Κνημιαίο|κνημιαίο σκέλος/,[[0.083,0.56,-0.055],[0.079,0.5,-0.056],[0.078,0.45,-0.054],[0.078,0.4,-0.052],[0.073,0.34,-0.05],[0.067,0.28,-0.046],[0.063,0.21,-0.046],[0.058,0.14,-0.052],[0.055,0.095,-0.05],[0.056,0.06,-0.038]]],
 ['mpl','Έσω πελματιαίο νεύρο','L4-L5','tib',0.0014,/Έσω πελματιαίο/,[[0.056,0.06,-0.038],[0.052,0.036,-0.02],[0.06,0.028,0.004],[0.074,0.02,0.032],[0.09,0.013,0.06],[0.104,0.011,0.084],[0.111,0.01,0.097]]],
 ['lpl','Έξω πελματιαίο νεύρο','S1-S2','tib',0.0014,/Έξω πελματιαίο/,[[0.056,0.06,-0.038],[0.054,0.034,-0.026],[0.07,0.022,-0.004],[0.092,0.018,0.012],[0.112,0.015,0.03],[0.13,0.011,0.05],[0.144,0.009,0.065]]],
 ['cpn','Κοινό περονιαίο νεύρο','L4-S2','sci',0.0022,/Κοινό περονιαίο/,[[0.083,0.56,-0.055],[0.092,0.52,-0.056],[0.102,0.47,-0.052],[0.11,0.43,-0.046],[0.117,0.405,-0.036],[0.116,0.39,-0.022]]],
 ['dpn','Εν τω βάθει περονιαίο νεύρο','L4-S1','cpn',0.0016,/Εν τω βάθει περονιαίο/,[[0.116,0.39,-0.022],[0.104,0.37,-0.012],[0.098,0.33,-0.006],[0.096,0.26,-0.002],[0.092,0.2,-0.004],[0.085,0.14,-0.001],[0.076,0.097,0.004],[0.081,0.077,0.016],[0.09,0.066,0.032],[0.099,0.049,0.056],[0.107,0.031,0.084],[0.112,0.025,0.097]]],
 ['spn','Επιπολής περονιαίο νεύρο','L5-S1','cpn',0.0015,/Επιπολής περονιαίο/,[[0.116,0.39,-0.022],[0.113,0.34,-0.02],[0.11,0.27,-0.018],[0.099,0.19,-0.013],[0.089,0.13,-0.007],[0.096,0.09,0.002],[0.106,0.066,0.022],[0.118,0.049,0.046],[0.131,0.03,0.074],[0.139,0.022,0.091]]],
 ['pud','Αιδοιικό νεύρο','S2-S4',null,0.0014,/Αιδοιικό|αιδοιικό/,[[0.04,0.915,-0.08],[0.05,0.895,-0.09],[0.045,0.87,-0.075],[0.035,0.86,-0.05],[0.025,0.855,-0.02]]],
 ['lfc','Έξω μηροδερματικό νεύρο','L2-L3',null,0.0012,null,[['R:L2'],[0.08,1.0,0.0],[0.105,0.975,0.03],[0.12,0.952,0.05],[0.126,0.925,0.053],[0.138,0.86,0.055],[0.147,0.8,0.045],[0.153,0.74,0.03],[0.148,0.67,0.02],[0.138,0.61,0.012]]],
 ['gfn','Γεννητομηριαίο νεύρο','L1-L2',null,0.0011,/γεννητομηριαίου/,[['R:L1'],[0.04,1.06,0.015],[0.048,1.0,0.03],[0.056,0.95,0.045],[0.062,0.91,0.058],[0.07,0.87,0.06],[0.08,0.83,0.06]]],
 ['pfc','Οπίσθιο μηροδερματικό νεύρο','S1-S3',null,0.0013,null,[LP.SCI,[0.075,0.9,-0.1],[0.085,0.86,-0.113],[0.088,0.8,-0.098],[0.087,0.7,-0.088],[0.084,0.6,-0.078],[0.08,0.52,-0.07]]],
 ['icn','Κάτω γλουτιαία δερματικά νεύρα (κάτω cluneal)','S1-S3','pfc',0.0009,null,[[0.085,0.86,-0.113],[0.096,0.852,-0.114],[0.108,0.868,-0.111],[0.12,0.88,-0.098]]],
 ['scn','Άνω γλουτιαία δερματικά νεύρα (άνω cluneal)','L1-L3',null,0.0009,null,[['R:L2'],[0.035,1.07,-0.06],[0.055,1.055,-0.085],[0.075,1.03,-0.085],[0.085,1.0,-0.087],[0.096,0.96,-0.105],[0.103,0.93,-0.109]]],
 ['mcn','Μέσα γλουτιαία δερματικά νεύρα (μέσο cluneal)','S1-S3',null,0.0009,null,[['R:S2'],[0.03,0.94,-0.112],[0.045,0.932,-0.128],[0.065,0.915,-0.132]]],
 ['sur','Γαστροκνημιαίο νεύρο (sural)','S1-S2','tib',0.0012,null,[[0.079,0.5,-0.056],[0.076,0.42,-0.098],[0.08,0.3,-0.097],[0.088,0.2,-0.07],[0.094,0.14,-0.058],[0.1,0.08,-0.047],[0.108,0.045,-0.032],[0.119,0.032,-0.006],[0.139,0.025,0.026],[0.157,0.018,0.053],[0.167,0.014,0.071]]],
 ['ic1','Μεσοπλεύριο νεύρο Θ1','T1',null,0.0011,/Μεσοπλεύρια|Θωρακοκοιλιακά|[Υυ]ποπλεύριο/,[["R:T1"],[0.036,1.432,-0.023],[0.05,1.425,-0.018],[0.061,1.414,-0.006],[0.062,1.406,0.005],[0.059,1.396,0.019],[0.051,1.391,0.027],[0.037,1.38,0.042],[0.03,1.378,0.046],[0.023,1.378,0.045]]],
 ['ic2','Μεσοπλεύριο νεύρο Θ2','T2',null,0.0011,/Μεσοπλεύρια|Θωρακοκοιλιακά|[Υυ]ποπλεύριο/,[["R:T2"],[0.045,1.422,-0.037],[0.072,1.411,-0.027],[0.093,1.393,-0.009],[0.085,1.382,0.01],[0.075,1.366,0.033],[0.065,1.36,0.044],[0.046,1.354,0.063],[0.037,1.351,0.068],[0.028,1.351,0.071],[0.023,1.351,0.074],[0.013,1.353,0.072]]],
 ['ic3','Μεσοπλεύριο νεύρο Θ3','T3',null,0.0011,/Μεσοπλεύρια|Θωρακοκοιλιακά|[Υυ]ποπλεύριο/,[["R:T3"],[0.032,1.405,-0.056],[0.049,1.404,-0.057],[0.07,1.4,-0.055],[0.09,1.389,-0.045],[0.099,1.381,-0.032],[0.105,1.37,-0.016],[0.103,1.359,0.002],[0.101,1.351,0.015],[0.095,1.346,0.027],[0.082,1.336,0.046],[0.074,1.333,0.055],[0.064,1.328,0.065],[0.049,1.324,0.074],[0.039,1.324,0.08],[0.034,1.323,0.083],[0.025,1.323,0.085],[0.016,1.325,0.085]]],
 ['ic4','Μεσοπλεύριο νεύρο Θ4','T4',null,0.0011,/Μεσοπλεύρια|Θωρακοκοιλιακά|[Υυ]ποπλεύριο/,[["R:T4"],[0.04,1.382,-0.066],[0.063,1.376,-0.072],[0.079,1.37,-0.064],[0.096,1.36,-0.054],[0.107,1.347,-0.034],[0.112,1.34,-0.02],[0.112,1.327,0.002],[0.11,1.321,0.014],[0.102,1.31,0.037],[0.094,1.305,0.051],[0.086,1.298,0.064],[0.072,1.294,0.077],[0.057,1.292,0.087],[0.046,1.294,0.092],[0.037,1.294,0.094],[0.029,1.297,0.093],[0.019,1.3,0.091]]],
 ['ic5','Μεσοπλεύριο νεύρο Θ5','T5',null,0.0011,/Μεσοπλεύρια|Θωρακοκοιλιακά|[Υυ]ποπλεύριο/,[["R:T5"],[0.037,1.354,-0.07],[0.071,1.343,-0.085],[0.088,1.335,-0.079],[0.1,1.328,-0.067],[0.112,1.32,-0.047],[0.117,1.31,-0.028],[0.12,1.298,-0.009],[0.12,1.289,0.012],[0.118,1.277,0.032],[0.114,1.272,0.041],[0.103,1.263,0.062],[0.094,1.258,0.076],[0.081,1.253,0.091],[0.065,1.253,0.102],[0.052,1.256,0.103],[0.041,1.263,0.104],[0.025,1.278,0.1]]],
 ['ic6','Μεσοπλεύριο νεύρο Θ6','T6',null,0.0011,/Μεσοπλεύρια|Θωρακοκοιλιακά|[Υυ]ποπλεύριο/,[["R:T6"],[0.038,1.326,-0.079],[0.068,1.311,-0.093],[0.082,1.306,-0.088],[0.101,1.298,-0.073],[0.114,1.289,-0.057],[0.122,1.28,-0.041],[0.128,1.268,-0.019],[0.129,1.255,0.003],[0.127,1.245,0.021],[0.124,1.24,0.031],[0.115,1.229,0.056],[0.104,1.224,0.071],[0.091,1.219,0.087],[0.072,1.22,0.098],[0.059,1.222,0.104],[0.043,1.233,0.107],[0.03,1.247,0.107]]],
 ['ic7','Μεσοπλεύριο νεύρο Θ7','T7',null,0.0011,/Μεσοπλεύρια|Θωρακοκοιλιακά|[Υυ]ποπλεύριο/,[["R:T7"],[0.038,1.298,-0.082],[0.057,1.284,-0.088],[0.079,1.274,-0.091],[0.094,1.267,-0.082],[0.105,1.258,-0.068],[0.111,1.251,-0.058],[0.12,1.24,-0.034],[0.127,1.231,-0.018],[0.129,1.221,0.001],[0.131,1.211,0.021],[0.124,1.203,0.042],[0.113,1.192,0.06],[0.103,1.186,0.072],[0.078,1.185,0.094],[0.061,1.187,0.102],[0.043,1.203,0.107],[0.021,1.229,0.105]]],
 ['ic8','Μεσοπλεύριο νεύρο Θ8','T8',null,0.0011,/Μεσοπλεύρια|Θωρακοκοιλιακά|[Υυ]ποπλεύριο/,[["R:T8"],[0.034,1.269,-0.08],[0.051,1.259,-0.087],[0.073,1.242,-0.091],[0.087,1.236,-0.083],[0.096,1.229,-0.073],[0.104,1.222,-0.059],[0.111,1.212,-0.047],[0.115,1.207,-0.037],[0.125,1.19,-0.013],[0.127,1.184,0.003],[0.127,1.175,0.02],[0.123,1.163,0.042],[0.113,1.155,0.054],[0.106,1.15,0.07],[0.092,1.145,0.081],[0.079,1.141,0.092],[0.064,1.137,0.098],[0.049,1.133,0.104],[0.033,1.13,0.107]]],
 ['ic9','Μεσοπλεύριο νεύρο Θ9','T9',null,0.0011,/Μεσοπλεύρια|Θωρακοκοιλιακά|[Υυ]ποπλεύριο/,[["R:T9"],[0.034,1.238,-0.072],[0.058,1.217,-0.087],[0.069,1.21,-0.087],[0.08,1.201,-0.081],[0.093,1.193,-0.073],[0.102,1.185,-0.063],[0.111,1.178,-0.05],[0.115,1.171,-0.042],[0.121,1.16,-0.028],[0.121,1.155,-0.015],[0.123,1.148,-0.003],[0.121,1.136,0.015],[0.117,1.131,0.027],[0.113,1.123,0.048],[0.102,1.116,0.066],[0.084,1.11,0.078],[0.066,1.105,0.087],[0.047,1.099,0.091],[0.03,1.095,0.097]]],
 ['ic10','Μεσοπλεύριο νεύρο Θ10','T10',null,0.0011,/Μεσοπλεύρια|Θωρακοκοιλιακά|[Υυ]ποπλεύριο/,[["R:T10"],[0.032,1.21,-0.072],[0.054,1.19,-0.085],[0.06,1.182,-0.082],[0.074,1.172,-0.079],[0.08,1.164,-0.075],[0.086,1.161,-0.07],[0.092,1.152,-0.063],[0.099,1.145,-0.054],[0.104,1.138,-0.049],[0.111,1.131,-0.036],[0.115,1.124,-0.022],[0.117,1.116,-0.011],[0.114,1.113,-0.005],[0.113,1.104,0.01],[0.11,1.094,0.033],[0.101,1.084,0.053],[0.084,1.076,0.068],[0.065,1.068,0.079],[0.048,1.061,0.089],[0.029,1.055,0.092]]],
 ['ic11','Μεσοπλεύριο νεύρο Θ11','T11',null,0.0011,/Μεσοπλεύρια|Θωρακοκοιλιακά|[Υυ]ποπλεύριο/,[["R:T11"],[0.039,1.171,-0.076],[0.049,1.162,-0.079],[0.055,1.157,-0.077],[0.067,1.147,-0.076],[0.073,1.138,-0.072],[0.079,1.131,-0.066],[0.078,1.132,-0.062],[0.086,1.121,-0.057],[0.089,1.129,-0.05],[0.096,1.108,-0.042],[0.099,1.101,-0.034],[0.101,1.095,-0.026],[0.103,1.09,-0.018],[0.102,1.089,-0.008],[0.11,1.073,0.016],[0.101,1.059,0.039],[0.089,1.046,0.06],[0.069,1.035,0.073],[0.048,1.024,0.082],[0.028,1.015,0.09]]],
 ['sbc','Υποπλεύριο νεύρο Θ12','T12',null,0.0011,/Μεσοπλεύρια|Θωρακοκοιλιακά|[Υυ]ποπλεύριο/,[["R:T12"],[0.058,1.123,-0.07],[0.066,1.114,-0.067],[0.067,1.11,-0.064],[0.071,1.104,-0.059],[0.077,1.096,-0.052],[0.081,1.092,-0.044],[0.081,1.092,-0.039],[0.105,1.066,-0.017],[0.114,1.041,0.014],[0.105,1.019,0.046],[0.083,0.999,0.069],[0.05,0.981,0.076],[0.026,0.965,0.084]]],
 ['acc','Παραπληρωματικό νεύρο (XI)','C1-C5',null,0.0013,/Παραπληρωματικό/,[[0.03,1.575,0.0],[0.045,1.54,0.0],[0.05,1.5,-0.012],[0.06,1.47,-0.03],[0.075,1.44,-0.048],[0.08,1.42,-0.062],[0.07,1.37,-0.075],[0.062,1.32,-0.08]]]
];
// τμήματα πλέγματος (γονέας bpl / lspl)
const PLEX=[['bpl',['R:C5'],BP.UT],['bpl',['R:C6'],BP.UT],['bpl',['R:C7'],BP.MT],['bpl',['R:C8'],BP.LT],['bpl',['R:T1'],BP.LT],
 ['bpl',BP.UT,BP.LC],['bpl',BP.MT,BP.LC],['bpl',BP.UT,BP.PC],['bpl',BP.MT,BP.PC],['bpl',BP.LT,BP.PC],['bpl',BP.LT,BP.MC],['bpl',BP.MC,[0.14,1.372,-0.003]],
 ['lspl',['R:L2'],LP.L],['lspl',['R:L3'],LP.L],['lspl',['R:L4'],LP.L],['lspl',['R:L4'],LP.LST],['lspl',['R:L5'],LP.LST],['lspl',LP.LST,LP.SCI],['lspl',['R:S1'],LP.SCI],['lspl',['R:S2'],LP.SCI],['lspl',['R:S3'],LP.SCI],['lspl',['R:S2'],[0.04,0.915,-0.08]],['lspl',['R:S3'],[0.04,0.915,-0.08]],['lspl',['R:S4'],[0.04,0.915,-0.08]]];
const rp=p=>p.length===1&&typeof p[0]==='string'?NX(p[0].slice(2)):p;
const NBY={}; NERVES.forEach(([id,gr,roots,par,r,re,pts])=>{ NBY[id]={id,gr,nm:tr(gr),roots,par,r,re,pts,kids:[],segs:[]}; });
const rootsTxt=s=>(LANG==='el'?s.replace(/C/g,'Α').replace(/T/g,'Θ').replace(/L/g,'Ο').replace(/S/g,'Ι'):s).replace('-','–');
Object.values(NBY).forEach(n=>{ if(n.par) NBY[n.par].kids.push(n.id); else if(n.pts&&!['phr','acc','scn','mcn'].includes(n.id)&&!/^(ic\d+|sbc)$/.test(n.id)) NBY[/^C|^T/.test(n.roots)?'bpl':'lspl'].kids.push(n.id); });
PLEX.forEach(([pid,a,b])=>NBY[pid].segs.push([rp(a),rp(b)]));
const famOf=id=>[id,...NBY[id].kids.flatMap(famOf)];
// μύες κάθε νεύρου (με τους κλάδους του)
function musclesOf(id){ const res=new Set(); famOf(id).forEach(k=>{ const re=NBY[k].re; if(re) MUSC.forEach(m=>{ if(re.test(m.nerve)&&(!/^(ic\d+|sbc)$/.test(k)||m.roots.includes(NBY[k].roots))) res.add(m); }); });
  return [...res]; }
const nervMat=new THREE.MeshStandardMaterial({color:0xf1cf78, roughness:0.45, emissive:0x3a2a00, emissiveIntensity:0.3});
const nervSel=new THREE.MeshStandardMaterial({color:0xff8c1a, roughness:0.35, emissive:0xff5a00, emissiveIntensity:0.7});
const NG=[]; // ομάδες: {id, i0, n}
let nervMesh=null, nervGeo=null, nervPick=null, nervCur=null;
{ const geos=[], fats=[]; let io=0;
  const add=(id,pts,r,tip)=>{ [1,-1].forEach(sg=>{ const P=pts.map(p=>new THREE.Vector3(sg*p[0],p[1],p[2])); const curve=new THREE.CatmullRomCurve3(P,false,'centripetal');
    const len=curve.getLength(), seg=Math.max(6,Math.round(len/0.006));
    const g=new THREE.TubeGeometry(curve,seg,r,8,false);
    // το περιφερικό άκρο λεπταίνει σε κλαδάκι αντί να κόβεται απότομα
    if(tip){ const q=g.attributes.position, L=Math.min(0.03,len*0.25), c=new THREE.Vector3(); for(let i=0;i<=seg;i++){ const k=0.22+0.78*sst(0,1,(1-i/seg)*len/L); if(k>0.999) continue; curve.getPointAt(i/seg,c); for(let j=0;j<=8;j++){ const v=i*9+j; q.setXYZ(v,c.x+(q.getX(v)-c.x)*k,c.y+(q.getY(v)-c.y)*k,c.z+(q.getZ(v)-c.z)*k); } } }
    const f=new THREE.TubeGeometry(curve,Math.max(4,Math.round(seg/2)),Math.max(0.006,r*2.5),6,false);
    const n=g.index.count; NG.push({id,i0:io,n,sg}); io+=n; geos.push(g); fats.push([f,id]); }); };
  NERVES.forEach(([id,,,,r,,pts])=>{ const n=NBY[id]; n.segs.forEach(([a,b])=>add(id,[a,[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],b],r)); if(pts) add(id,pts.map(rp),r,true); });
  // συγχώνευση
  let nv=0, ni=0; geos.forEach(g=>{ nv+=g.attributes.position.count; ni+=g.index.count; });
  const pos=new Float32Array(nv*3), nor=new Float32Array(nv*3), idx=new Uint32Array(ni); let vo=0, ii=0;
  geos.forEach(g=>{ pos.set(g.attributes.position.array,vo*3); nor.set(g.attributes.normal.array,vo*3); const a=g.index.array; for(let k=0;k<a.length;k++) idx[ii+k]=a[k]+vo; vo+=g.attributes.position.count; ii+=a.length; });
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.BufferAttribute(pos,3)); geo.setAttribute('normal',new THREE.BufferAttribute(nor,3)); geo.setIndex(new THREE.BufferAttribute(idx,1));
  NG.forEach(gr=>geo.addGroup(gr.i0,gr.n,0));
  { const pa=geo.attributes.position; weigh(geo,v=>{ const x=pa.getX(v),y=pa.getY(v),z=pa.getZ(v); if(y<0.84&&Math.abs(x)>0.02){ const s=segOf(x,y,z); if(s==='root'||s==='trunk') return 'hip'+(x>=0?'R':'L'); } return null; }); }
  // δερματικά νεύρα του γλουτού: πάνω στον μείζονα γλουτιαίο, κινούνται μαζί του
  { const gp=geo.attributes.position, gi=geo.attributes.skinIndex, gw=geo.attributes.skinWeight, mp=MU.geo.attributes.position, mi=MU.geo.attributes.skinIndex, mw=MU.geo.attributes.skinWeight;
    NG.forEach(g=>{ let a=1e9, b=-1; for(let k=g.i0;k<g.i0+g.n;k++){ const v=idx[k]; if(v<a) a=v; if(v>b) b=v; }
      // νεύρα της ωμικής ζώνης: κατεβαίνουν στο πλευρό ή στην ωμοπλάτη, όχι με τον βραχίονα
      if(/^(tdo|lth|dsc|ssc|sbs|usc|lsc)$/.test(g.id)) for(let v=a;v<=b;v++){ const f=1-sst(0.01,0.06,dSCA(gp.getX(v),gp.getY(v),gp.getZ(v))), sd=g.sg>0?'R':'L'; for(let k=0;k<4;k++) if(/^(sh|sc|cl)/.test(BL[gi.getComponent(v,k)].name)&&gw.getComponent(v,k)>0) gi.setComponent(v,k,BI[f>0.5?'sc'+sd:'trunk']); }
      if(g.id==='icn'||g.id==='pfc') MU.info.forEach(p=>{ if(!/gluteus maximus/i.test(p.name)||Math.sign(p.c.x)!==g.sg) return; for(let v=a;v<=b;v++){ if(gp.getY(v)<0.8) continue; let bd=0.03*0.03, bv=-1; for(let u=p.v0;u<p.v0+p.vn;u+=3){ const d=(mp.getX(u)-gp.getX(v))**2+(mp.getY(u)-gp.getY(v))**2+(mp.getZ(u)-gp.getZ(v))**2; if(d<bd){ bd=d; bv=u; } } if(bv>=0) for(let k=0;k<4;k++){ gi.setComponent(v,k,mi.getComponent(bv,k)); gw.setComponent(v,k,mw.getComponent(bv,k)); } } });
      smoothW(geo,a,b-a+1,Array.from(idx.subarray(g.i0,g.i0+g.n)),false); }); trunkLv(geo); }
  nervGeo=geo; nervMesh=new THREE.SkinnedMesh(geo,[nervMat,nervSel]); { const rg=rgeoOf(geo); nervMesh.geometry=rg; RGEO.push(rg); } nervMesh.frustumCulled=false; nervMesh.bind(skeleton); G.pn=new THREE.Group(); G.pn.add(nervMesh); scene.add(G.pn);
  nervPick=new THREE.Group(); fats.forEach(([f,id])=>{ const m=new THREE.Mesh(f,new THREE.MeshBasicMaterial()); m.visible=false; m.userData.nerve=id; nervPick.add(m); }); scene.add(nervPick); }
function nervClear(){ npStop(); if(!nervCur) return; NG.forEach((g,i)=>{ nervGeo.groups[i].materialIndex=0; }); nervCur=null; if(curId) paintMus(curId); else MUSC.forEach(info=>info.parts.forEach(p=>setMat(p,0))); }
function nervSelect(id){ if(LES) lesOff(); if(typeof romOff==='function') romOff(); setHash('n='+id); orgUnpick(); clearAttach(); if(PLAY) endPlay(); HOLD=[]; nervClear(); nervCur=id; const fam=new Set(famOf(id)); setTimeout(()=>speakSel('nerve',id),0);
  NG.forEach((g,i)=>{ if(fam.has(g.id)) nervGeo.groups[i].materialIndex=1; });
  const ms=musclesOf(id); MUSC.forEach(info=>info.parts.forEach(p=>setMat(p,ms.includes(info)?1:3)));
  musLabs.clear(); ms.forEach(info=>{ const p=info.parts.find(q=>q.sg>=0)||info.parts[0]; musLabs.add(mkLabel(shortNm(info),'dim mus',p.c)); });
  const n=NBY[id], names=[...new Set(ms.map(m=>m.nm.split(' – ')[0]))].sort((a,b)=>(/^\d/.test(a)-/^\d/.test(b))||a.localeCompare(b,LANG));
  nowEl.hidden=false; document.getElementById('nowAgain').hidden=true; nowEl.dataset.idx=-1;
  nowTxt.innerHTML=`<b>${n.nm}</b> · ${tx('roots')} ${rootsTxt(n.roots)}`+(names.length?` · ${tx('innervates',names.length)}: ${names.slice(0,8).join(tx('sep'))}${names.length>8?' '+tx('andOthersN',names.length-8):''}`:' · '+tx('sensory'))+` <i>· ${tx('nervHint')}</i>`+stChips(stFor('n',id));
  if(!document.getElementById('lyMus').checked) document.getElementById('lyMus').click();
  const ag=document.getElementById('nowAgain'); ag.hidden=false; npPlay(id); }
document.getElementById('nowClose').addEventListener('click',()=>{ nervClear(); });

/* ================= 13γ2. Διαδρομή νεύρου: από τον νωτιαίο μυελό, μέσα από το πλέγμα, ως τους μύες ================= */
// Γράφος με κατεύθυνση (κεντρικά → περιφερικά): ρίζα (μυελός → τρήμα), τμήματα πλέγματος (PLEX), κλάδοι (NERVES).
// Για κάθε ρίζα του νεύρου βρίσκουμε τη συντομότερη πορεία ως το νεύρο, π.χ. Α5 → άνω στέλεχος → οπίσθια δεσμίδα → μασχαλιαίο.
const PLXN=[[BP.UT,'UT'],[BP.MT,'MT'],[BP.LT,'LT'],[BP.LC,'LC'],[BP.PC,'PC'],[BP.MC,'MC'],[LP.L,'L'],[LP.LST,'LST'],[LP.SCI,'SCI']];
let NPG=null;
function npGraph(){ if(NPG) return NPG; const N=[];
  const node=(p,merge)=>{ if(merge) for(let i=0;i<N.length;i++){ const q=N[i].p; if(N[i].m&&(q[0]-p[0])**2+(q[1]-p[1])**2+(q[2]-p[2])**2<0.0045**2) return i; } N.push({p:[p[0],p[1],p[2]],out:[],inn:0,tag:null,m:merge}); return N.length-1; };
  const link=(i,j,nid)=>{ if(i===j) return; const a=N[i].p, b=N[j].p; N[i].out.push({j,len:Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),nid}); if(!nid.startsWith('r:')) N[j].inn++; };
  IDS.forEach(id=>{ const P=ROOT[id].pts; if(!P) return; const ix=P.map((p,k)=>node(k===P.length-1?NX(id):p,k===P.length-1)); for(let k=0;k<ix.length-1;k++) link(ix[k],ix[k+1],'r:'+id); ROOT[id].n0=ix[0]; ROOT[id].nx=ix[ix.length-1]; });
  PLEX.forEach(([pid,a,b])=>link(node(rp(a),1),node(rp(b),1),pid));
  NERVES.forEach(([id,,,,,,pts])=>{ if(!pts) return; const ix=pts.map(p=>node(rp(p),1)); NBY[id].nodes=ix; for(let k=0;k<ix.length-1;k++) link(ix[k],ix[k+1],id); });
  // νεύρα που βγαίνουν κατευθείαν από τις ρίζες (μακρύ θωρακικό Α5–Α7, φρενικό Α3–Α5)
  NERVES.forEach(([id,,roots,par,,,pts])=>{ if(!pts||par) return; const f=NBY[id].nodes[0]; if(N[f].inn) return; parseRoots(roots).forEach(r=>{ const x=ROOT[r]&&ROOT[r].nx; if(x!=null&&x!==f) link(x,f,id); }); });
  PLXN.forEach(([p,k])=>{ N[node(p,1)].tag=k; });
  return NPG=N; }
function npDijkstra(N,srcs,ok){ const dist=new Float64Array(N.length).fill(Infinity), prev=new Int32Array(N.length).fill(-1), done=new Uint8Array(N.length), q=[];
  srcs.forEach(s=>{ dist[s]=0; q.push(s); });
  while(q.length){ let bi=0; for(let k=1;k<q.length;k++) if(dist[q[k]]<dist[q[bi]]) bi=k; const u=q.splice(bi,1)[0]; if(done[u]) continue; done[u]=1;
    N[u].out.forEach(e=>{ if(!ok(e)) return; const d=dist[u]+e.len; if(d<dist[e.j]-1e-9){ dist[e.j]=d; prev[e.j]=u; q.push(e.j); } }); }
  return {dist,prev}; }
function npRoute(id){ const N=npGraph(), fam=new Set(famOf(id)), anc=[]; for(let p=NBY[id].par;p;p=NBY[p].par) anc.unshift(p);
  const roots=parseRoots(NBY[id].roots).filter(r=>ROOT[r]&&ROOT[r].n0!=null);
  const own=new Set(); fam.forEach(f=>(NBY[f].nodes||[]).forEach(i=>own.add(i)));
  const allowR=r=>e=>e.nid.startsWith('r:')?e.nid==='r:'+r:(e.nid==='bpl'||e.nid==='lspl'||e.nid===id||anc.includes(e.nid)||fam.has(e.nid));
  const E=new Set(), used=[];
  roots.forEach(r=>{ const {dist,prev}=npDijkstra(N,[ROOT[r].n0],allowR(r)); let best=-1; own.forEach(i=>{ if(dist[i]<Infinity&&(best<0||dist[i]<dist[best])) best=i; }); if(best<0) return; used.push(r);
    for(let v=best;prev[v]>=0;v=prev[v]) E.add(prev[v]+'>'+v); });
  // από την είσοδο στο νεύρο προς τα περιφερικά: όλος ο κορμός και οι κλάδοι του
  fam.forEach(f=>{ const ix=NBY[f].nodes||[]; for(let k=0;k<ix.length-1;k++) E.add(ix[k]+'>'+ix[k+1]); });
  anc.forEach(a=>{ const ix=NBY[a].nodes||[]; for(let k=0;k<ix.length-1;k++) E.add(ix[k]+'>'+ix[k+1]); });
  const out=new Map(); E.forEach(k=>{ const [a,b]=k.split('>').map(Number); if(!out.has(a)) out.set(a,[]); out.get(a).push(b); });
  // χρόνος άφιξης: απόσταση από τον μυελό μέσα στο δέντρο
  const dist=new Float64Array(N.length).fill(Infinity), q=used.map(r=>ROOT[r].n0); q.forEach(s=>dist[s]=0);
  for(let it=0;it<N.length&&q.length;it++){ const u=q.shift(); (out.get(u)||[]).forEach(v=>{ const a=N[u].p,b=N[v].p, d=dist[u]+Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]); if(d<dist[v]-1e-9){ dist[v]=d; q.push(v); } }); }
  // αν ένα κομμάτι του νεύρου δεν «φτάνει» από τις ρίζες (π.χ. γονικό νεύρο χωρίς πορεία), ξεκινά από την αρχή του
  E.forEach(k=>{ const [a,b]=k.split('>').map(Number); if(dist[a]===Infinity){ dist[a]=0; } });
  for(let pass=0;pass<4;pass++) E.forEach(k=>{ const [a,b]=k.split('>').map(Number); const A=N[a].p,B=N[b].p, d=dist[a]+Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2]); if(d<dist[b]) dist[b]=d; });
  const edges=[...E].map(k=>k.split('>').map(Number)).filter(([a,b])=>dist[a]<Infinity&&dist[b]<Infinity);
  const tags=[...new Set(edges.flatMap(e=>e).filter(i=>N[i].tag).sort((x,y)=>dist[x]-dist[y]).map(i=>N[i].tag))];
  return {N,edges,dist,roots:used,anc,tags,own}; }
const npU={front:{value:0},w:{value:0.035}};
const npMat=new THREE.ShaderMaterial({uniforms:npU,transparent:true,depthWrite:false,depthTest:false,
  vertexShader:'attribute float d; varying float vd; void main(){ vd=d; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
  fragmentShader:'uniform float front, w; varying float vd; void main(){ float lit=step(vd,front); float x=(front-vd)/w; float band=exp(-x*x); vec3 c=mix(vec3(1.0,0.55,0.12),vec3(1.0,0.97,0.75),band); float a=clamp(lit*0.55+band*0.95,0.0,1.0); if(a<0.02) discard; gl_FragColor=vec4(c,a); }'});
let NP=null;
function mergeGeos(gs){ let nv=0, ni=0; gs.forEach(g=>{ nv+=g.attributes.position.count; ni+=g.index.count; });
  const pos=new Float32Array(nv*3), dd=new Float32Array(nv), idx=new Uint32Array(ni); let vo=0, io=0;
  gs.forEach(g=>{ pos.set(g.attributes.position.array,vo*3); dd.set(g.attributes.d.array,vo); const a=g.index.array; for(let k=0;k<a.length;k++) idx[io+k]=a[k]+vo; vo+=g.attributes.position.count; io+=a.length; g.dispose(); });
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.BufferAttribute(pos,3)); geo.setAttribute('d',new THREE.BufferAttribute(dd,1)); geo.setIndex(new THREE.BufferAttribute(idx,1)); return geo; }
function npStop(){ if(!NP) return; G.pn.remove(NP.mesh); NP.mesh.geometry.dispose(); NP=null; }
function npPlay(id){ npStop(); const R=npRoute(id); if(!R.edges.length) return; const {N,dist}=R;
  // κατεύθυνση σε κάθε κόμβο (μέσος όρος όσων μπαίνουν και βγαίνουν), ώστε η διαδρομή να στρίβει μαλακά και όχι με γωνίες
  const T=new Map(), dir=(i,x)=>{ let t=T.get(i); if(!t) T.set(i,t=[new THREE.Vector3(),new THREE.Vector3()]); return t[x]; };
  R.edges.forEach(([a,b])=>{ const v=new THREE.Vector3().fromArray(N[b].p).sub(new THREE.Vector3().fromArray(N[a].p)).normalize(); dir(a,1).add(v); dir(b,0).add(v); });
  T.forEach(t=>{ t[0].normalize().add(t[1].normalize()).normalize(); });
  const geos=[]; [1,-1].forEach(sg=>R.edges.forEach(([a,b])=>{ const A=N[a].p,B=N[b].p, va=new THREE.Vector3(sg*A[0],A[1],A[2]), vb=new THREE.Vector3(sg*B[0],B[1],B[2]);
    const len=va.distanceTo(vb), seg=Math.max(2,Math.round(len/0.004)), h=(i,k)=>{ const t=T.get(i)[0]; return new THREE.Vector3(sg*t.x,t.y,t.z).multiplyScalar(k*len/3); }, g=new THREE.TubeGeometry(new THREE.CubicBezierCurve3(va,va.clone().add(h(a,1)),vb.clone().add(h(b,-1)),vb),seg,0.003,8,false), n=g.attributes.position.count, d=new Float32Array(n);
    for(let i=0;i<=seg;i++) for(let j=0;j<=8;j++) d[i*9+j]=dist[a]+(dist[b]-dist[a])*(i/seg);
    g.setAttribute('d',new THREE.BufferAttribute(d,1)); g.deleteAttribute('normal'); g.deleteAttribute('uv'); geos.push(g); }));
  const geo=mergeGeos(geos), mesh=new THREE.Mesh(geo,npMat); mesh.renderOrder=22; mesh.frustumCulled=false; G.pn.add(mesh);
  const maxD=Math.max(...R.edges.map(([a,b])=>dist[b])), dur=RM?0:Math.min(6,Math.max(2.6,maxD/0.28));
  // κάθε μυς ανάβει όταν το «σήμα» φτάσει στο πιο κοντινό σημείο του νεύρου του
  const ms=musclesOf(id).map(info=>{ const p=info.parts.find(q=>q.sg>0)||info.parts[0]; let bi=-1, bd=1e9; const fam=famOf(id).filter(f=>info.nerve&&NBY[f].re&&NBY[f].re.test(info.nerve));
      const cand=new Set(); (fam.length?fam:famOf(id)).forEach(f=>(NBY[f].nodes||[]).forEach(i=>cand.add(i)));
      cand.forEach(i=>{ if(dist[i]===Infinity) return; const q=N[i].p, e=(q[0]-Math.abs(p.c.x))**2+(q[1]-p.c.y)**2+(q[2]-p.c.z)**2; if(e<bd){ bd=e; bi=i; } });
      return {info,p,t:bi>=0?dist[bi]+Math.sqrt(bd)*0.5:maxD,lit:0}; }).sort((a,b)=>a.t-b.t);
  ms.forEach(m=>m.info.parts.forEach(q=>setMat(q,0))); musLabs.clear();
  NP={id,mesh,R,ms,maxD,dur,t0:performance.now()}; npText();
  if(!dur) npStep(); }
function npStep(){ if(!NP) return; const u=NP.dur?Math.min(1,(performance.now()-NP.t0)/1000/NP.dur):1, f=u*(NP.maxD+0.04); npU.front.value=u>=1?1e3:f;
  NP.ms.forEach(m=>{ if(m.lit===0&&f>=m.t){ m.lit=1; m.at=performance.now(); m.info.parts.forEach(q=>setMat(q,2)); musLabs.add(mkLabel(shortNm(m.info),'dim mus',m.p.c)); }
    else if(m.lit===1&&(u>=1||performance.now()-m.at>700)){ m.lit=2; m.info.parts.forEach(q=>setMat(q,1)); } });
  if(u>=1&&NP.ms.every(m=>m.lit===2)) NP.done=true; }
function npText(){ const R=NP.R, n=NBY[NP.id], arrow=' → ', parts=[];
  if(R.roots.length) parts.push(rng(R.roots));
  [['UT','MT','LT'],['LC','PC','MC'],['L','LST'],['SCI']].forEach(lv=>{ const t=lv.filter(k=>R.tags.includes(k)); if(t.length) parts.push(t.map(k=>tx('plx')[k]).join(' + ')); });
  R.anc.forEach(a=>parts.push(NBY[a].nm)); parts.push(n.nm);
  if(NP.ms.length) parts.push(tx('npMus'));
  let el=document.getElementById('npRoute'); if(!el){ el=document.createElement('div'); el.id='npRoute'; el.className='nproute'; nowTxt.appendChild(el); }
  el.innerHTML=`<b>${tx('npRoute')}:</b> `+parts.map(esc).join(`<span class="ar">${arrow}</span>`); }
/* ================= 11γ2. Σύνδεσμοι απευθείας (#C5, #m=infraspinatus, #n=rad, #les=n:rad, #case, #quiz) ================= */
const mslug=info=>info.en?info.en.toLowerCase().replace(/\s+muscles?\b/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''):encodeURIComponent(info.name);
function setHash(h){ try{ history.replaceState(null,'','#'+h); }catch(e){} if(window.__recNote) window.__recNote(h); }
function applyHash(h){ h=(h||'').replace(/^#/,''); let v; try{ v=decodeURIComponent(h); }catch(e){ v=h; } if(!v||byId[v]) return false;
  const [k,...rest]=v.split('='), a=rest.join('=');
  if(k==='m'){ const info=MUSC.find(i=>mslug(i)===a||mslug(i)===encodeURIComponent(a)); if(!info) return false; const lm=document.getElementById('lyMus'); if(!lm.checked) lm.click();
    const p=info.parts.find(q=>q.sg>0)||info.parts[0]; focusBox(new THREE.Box3().setFromCenterAndSize(p.c,new THREE.Vector3(0.25,0.25,0.25))); setTimeout(()=>play(info,p.sg||1),RM?0:700); return true; }
  if(k==='n'&&NBY[a]){ const lp=document.getElementById('lyPN'); if(!lp.checked) lp.click(); nervSelect(a); const n=NBY[a], b=new THREE.Box3(); (n.pts||n.segs.flat()).forEach(q=>b.expandByPoint(v3(rp(q)))); if(!b.isEmpty()) focusBox(b); return true; }
  if(k==='les'&&/^[nprc]:/.test(a)){ const [t,id]=a.split(':'); if((t==='n'&&(LES_UL.includes(id)||LES_LL.includes(id)))||(t==='p'&&LES_PL[id])||(t==='r'&&LES_R.includes(id))||(t==='c'&&LES_SC.includes(id))){ lesApply(a); return true; } return false; }
  if(k==='v'){ if(window.__vwOpen) window.__vwOpen(a); return true; }
  if(k==='rom'&&ROMBY[a]){ romShow(a); return true; }
  if(k==='lig'){ try{ if(LIGBY[a]){ ligGo(a); return true; } }catch(e){} return false; }
  if(k==='print'||k==='maps'){ prnShow(a); return true; }
  if(k==='rhb'){ rhbShow(a||null); return true; }
  if(k==='ref'){ if(window.refShow){ window.refShow(a||null); return true; } return false; }
  if(/^(prob|mcase|osce|appr|sheet)$/.test(k)){ if(window.clnShow){ window.clnShow(k,a||null); return true; } return false; }
  if(k==='prog'){ if(window.progShow){ window.progShow(); return true; } return false; }
  if(k==='loc'){ locShow(); return true; }
  if(k==='case'){ caseShow(); return true; } if(k==='test'){ stShow(a); return true; } if(k==='quiz'){ qzShow(true); return true; }
  return false; }
function shareUrl(){ const here=/github\.io$|^localhost$|^127\./.test(location.hostname); return (here?location.origin+location.pathname:'https://anatomy3d-ultimate.pages.dev/')+location.hash; }

/* ================= 11δ. Προσομοίωση βλάβης: νεύρο, πλέγμα, ρίζα, νωτιαίος μυελός ================= */
// Οι μονόπλευρες βλάβες φαίνονται στην αριστερή πλευρά του ασθενούς (x>0)· η δεξιά μένει για σύγκριση.
const NUMBC=new THREE.Color(0x2f7df6);
var LES=null, LESN=null, lesLast='n:rad';
const LES_UL=['ax','mc','med','uln','rad','pin','lth','ssc','dsc','tdo','phr'], LES_LL=['fem','obt','sgl','igl','sci','tib','cpn','dpn','spn'];
const LES_R=['C5','C6','C7','C8','T1','L2','L3','L4','L5','S1'], LES_SC=['C4','C5','C6','C7','T1','T6','T10','L1'];
const LES_PL={erb:['C5','C6'],klu:['C8','T1'],bpl:['C5','C6','C7','C8','T1']};
const DISC={C5:'C4-C5',C6:'C5-C6',C7:'C6-C7',C8:'C7-T1',T1:'T1-T2',L2:'L1-L2',L3:'L2-L3',L4:'L3-L4',L5:'L4-L5',S1:'L5-S1'};
const discTxt=k=>DISC[k].split('-').map(GR).join('–');
const LES_DIR={back:[0.3,0.15,-1],side:[1,0.12,0.25],front:[0.3,0.12,1]};
const LES_VIEW={rad:'back',pin:'back',lth:'back',ssc:'back',dsc:'back',tdo:'back',ax:'side',sgl:'back',igl:'back',sci:'back',tib:'back',cpn:'side',spn:'side','r:C7':'back','r:S1':'back'};
const plRng=rs=>GR(rs[0])+'–'+GR(rs[rs.length-1]);
// αισθητική περιοχή κάθε νεύρου πάνω στο δέρμα (προσέγγιση, όπως τα δερμοτόμια)
function skinNerve(x,y,z,part,ny,nz){ const P=[x,y,z];
  switch(part){
    case 'thumb': return nz>0?'med':'srad';
    case 'palm': case 'fing': { const dx=x-0.262; if(dx<-0.018) return 'uln'; if(nz>0) return 'med'; return part==='fing'&&y<0.745?'med':'srad'; }
    case 'farm': { const {phi}=segParam(P,ARM.E,ARM.W), c=Math.cos(phi); if(phi>-125*deg&&phi<-55*deg) return 'rad'; if(c>0.2) return 'mc'; if(c<-0.3) return 'bpl'; return null; }
    case 'uarm': { const {t,phi}=segParam(P,ARM.S,ARM.E), c=Math.cos(phi); if(c>0.2&&t<0.5) return 'ax'; if(c>0.2||(phi>-135*deg&&phi<-45*deg)) return 'rad'; if(c<-0.3) return 'bpl'; return null; }
    case 'delt': return y<1.395?'ax':null;
    case 'thigh': { const {t,phi}=segParam(P,LEG.H,LEG.K); if(Math.cos(phi)<-0.6&&t>0.25&&t<0.65) return 'obt'; if(Math.sin(phi)>0.4) return t>0.1?'fem':'ilh'; return null; }
    case 'leg': case 'calf': { const {t,phi}=segParam(P,LEG.K,LEG.A); if(Math.cos(phi)<-0.35) return 'saph'; if(phi<-35*deg) return t>0.45?'tib':null; return t<0.35?'cpn':'spn'; }
    case 'foot': case 'heel': { const dx=x-(0.073+(z+0.06)*0.205);
      if(part==='heel'||z<-0.03) return 'tib'; if(ny<-0.55) return dx<0?'mpl':'lpl';
      if(dx<-0.02&&z<0.05) return 'saph'; if(dx>0.02) return 'tib'; if(z>0.075&&dx>-0.017&&dx<0.002) return 'dpn'; return 'spn'; }
    case 'pelvis': case 'abd': return z>0.02&&y<0.95&&y>0.86&&x>0.02?'ilh':null;
  }
  return null; }
let terA=null, terPos=null;
function TER(){ if(terPos===posA) return terA; terPos=posA; terA=new Array(posA.count).fill(null);
  for(let v=0;v<posA.count;v++){ const x=posA.getX(v); if(x<=0.001) continue; const y=posA.getY(v), z=posA.getZ(v); nearestPart(x,y,z); terA[v]=skinNerve(x,y,z,PART,nrmA.getY(v),nrmA.getZ(v)); }
  return terA; }
const lesTitle=key=>{ const [k,id]=key.split(':');
  if(k==='n') return NBY[id].nm; if(k==='p') return tx({erb:'lesErb',klu:'lesKlu',bpl:'lesBplAll'}[id],plRng(LES_PL[id]));
  if(k==='r') return tx('lesRootOpt',GR(id)); return tx('lesCordOpt',GR(id)); };
function lesInfo(key){ const [k,id]=key.split(':'), C=tx('les');
  if(k==='n'||k==='p'){ const c=C[id]; return {cause:c[0],sign:c[1],sens:c[2]||tx('lesNoSens'),refl:c[3]||tx('lesReflNone'),note:tx('lesSide')}; }
  if(k==='r'){ const d=byId[id]; return {cause:tx('lesRootCause',discTxt(id)),sign:tx('lesRootSign',d.move),sens:tx('lesRootSens',d.gr,d.derm),refl:d.reflex&&d.reflex!=='—'?tx('lesRootRefl',d.reflex):tx('lesReflNone'),note:tx('lesRootNote')+' '+tx('lesSide')}; }
  const li=IDS.indexOf(id); let sign=tx('lesCordSign',li<IDS.indexOf('T1')?tx('lesTetra'):tx('lesParapl'),GR(id));
  if(li<=IDS.indexOf('C4')) sign+=' '+tx('lesCordDia'); if(li<=IDS.indexOf('T6')) sign+=' '+tx('lesCordAD');
  return {cause:tx('lesCordCause'),sign,sens:tx('lesCordSens',GR(id)),refl:tx('lesCordRefl'),note:''}; }
function lesNames(set){ const a=[...new Set([...set].map(shortNm))].sort((x,y)=>(/^\d/.test(x)-/^\d/.test(y))||x.localeCompare(y,LANG));
  if(!a.length) return esc(tx('lesNone')); const more=a.length>30?`<li>${esc(tx('andOthersN',a.length-30))}</li>`:'';
  return `<ul class="mus">${a.slice(0,30).map(n=>`<li>${esc(n)}</li>`).join('')}${more}</ul>`; }
function lesOff(){ if(!LES) return; if(LES[0]==='l') locHide(); LES=null; LESN=null; lesBtn.setAttribute('aria-pressed','false');
  NG.forEach((g,i)=>{ nervGeo.groups[i].materialIndex=0; }); musLabs.clear(); }
function lesExit(){ if(LMODE==='quiz'&&QZ.deep&&peel>=2) setPeel(0); lesOff(); nowEl.hidden=true; const c=window.currentRoot(); if(c) select(c); }
function lesApply(key,quiet){ if(!/^[nprc]:/.test(key)) return; if(typeof romOff==='function') romOff(); orgUnpick(); clearAttach(); if(PLAY) endPlay(); HOLD=[]; nervClear();
  const [k,id]=key.split(':'); LES=key; if(!quiet){ lesLast=key; locHide(); } lesBtn.setAttribute('aria-pressed','true');
  const para=new Set(), weak=new Set(); let bil=false, numb=()=>false, nfam=null;
  if(k==='n'){ musclesOf(id).forEach(m=>para.add(m)); const f=new Set(famOf(id)), T=TER(); numb=v=>T[v]!=null&&f.has(T[v]); nfam=f; }
  else if(k==='p'){ const rs=LES_PL[id]; musclesOf('bpl').forEach(m=>{ const n=m.roots.filter(r=>rs.includes(r)).length; if(n) (n===m.roots.length?para:weak).add(m); });
    const ls=new Set(rs.map(r=>IDS.indexOf(r))); numb=v=>ls.has(LAB[v]); nfam=new Set(['bpl']); }
  else if(k==='r'){ MUSC.forEach(m=>{ if(m.roots.includes(id)) weak.add(m); }); const li=IDS.indexOf(id); numb=v=>LAB[v]===li; }
  else { bil=true; const li=IDS.indexOf(id); MUSC.forEach(m=>{ if(!m.roots.length) return; const n=m.roots.filter(r=>IDS.indexOf(r)>li).length; if(n) (n===m.roots.length?para:weak).add(m); }); numb=v=>LAB[v]>li; }
  // μύες
  const box=new THREE.Box3(); musLabs.clear();
  MUSC.forEach(info=>info.parts.forEach(p=>{ const side=bil||p.sg>0, half=!bil&&p.sg===0; let mi=0;
    if(para.has(info)) mi=side?4:half?5:0; else if(weak.has(info)) mi=side||half?5:0; setMat(p,mi); if(mi&&!bil) box.expandByPoint(p.c); }));
  if(!bil&&para.size+weak.size<=16) [...para,...weak].forEach(info=>{ const p=info.parts.find(q=>q.sg>0)||info.parts[0]; musLabs.add(mkLabel(shortNm(info),'dim mus',p.c)); });
  // δέρμα
  LESN=new Uint8Array(posA.count); let nn=0;
  for(let v=0;v<posA.count;v++){ if((bil||posA.getX(v)>0.001)&&numb(v)){ LESN[v]=1; nn++; if(!bil&&nn%7===0) box.expandByPoint(new THREE.Vector3(posA.getX(v),posA.getY(v),posA.getZ(v))); } }
  // νεύρα και ρίζες
  NG.forEach((g,i)=>{ nervGeo.groups[i].materialIndex=nfam&&nfam.has(g.id)&&g.sg===1?1:0; });
  G.path.clear(); dynLabs.clear(); pulse=[]; D.forEach(o=>ROOT[o.id].meshes.forEach(m=>{ m.material=nerveM; }));
  if(k==='r'){ const col=new THREE.Color(HEX[byId[id].reg]); ROOT[id].meshes.forEach(m=>{ m.material=selM(col); }); }
  paint();
  ['lyMus','lySkin'].forEach(i=>{ const el=document.getElementById(i); if(!el.checked) el.click(); });
  if(nfam&&!document.getElementById('lyPN').checked) document.getElementById('lyPN').click();
  if(quiet===2){} else if(bil) flyTo(v3(VIEWS.front[0]),v3(VIEWS.front[1]));
  else if(!box.isEmpty()){ const c=box.getCenter(new THREE.Vector3()), dist=Math.min(3.2,Math.max(0.5,box.getSize(new THREE.Vector3()).length()*1.9+0.25));
    flyTo(c,c.clone().addScaledVector(v3(LES_DIR[LES_VIEW[id]||LES_VIEW[key]||'front']).normalize(),dist)); }
  // κείμενα
  const t=lesTitle(key), I=lesInfo(key);
  nowEl.hidden=false; nowEl.dataset.idx=-1; document.getElementById('nowAgain').hidden=true;
  nowTxt.innerHTML=`<b>${esc(t)}</b> · ${tx('lesNow',para.size,weak.size)}${nn?` · <span class="numb">${tx('lesNumbNow')}</span>`:''}`;
  if(quiet) return {t,I,para,weak,nn};
  LMODE='sim'; setHash('les='+key); renderLes(key,para,weak,I);
  if(voiceOn&&!LN&&spkReady) say([clean(t)+'.',clean(I.sign),nn?clean(I.sens):'',clean(I.refl)].filter(Boolean)); }
const lesHead=()=>`<div class="les-h"><h3>🩺 ${tx('pracH')}</h3><button class="nb" id="lesX" aria-label="${tx('lesExit')}">✕</button></div>
  <div class="les-tabs" role="tablist"><button type="button" role="tab" data-m="loc" aria-selected="${LMODE==='loc'}">🧭 ${tx('lzTab')}</button><button type="button" role="tab" data-m="sim" aria-selected="${LMODE==='sim'}">${tx('lesTabSim')}</button><button type="button" role="tab" data-m="case" aria-selected="${LMODE==='case'}">${tx('lesTabCase')}</button><button type="button" role="tab" data-m="quiz" aria-selected="${LMODE==='quiz'}">${tx('qzTab')}</button><button type="button" role="tab" data-m="test" aria-selected="${LMODE==='test'}">🧪 ${tx('stTab')}</button></div>`;
const lesLegend=()=>`<div class="les-lg"><span><i style="background:#5b6472"></i>${tx('lgPara')}</span><span><i style="background:#f2a03d"></i>${tx('lgWeak')}</span><span><i style="background:#2f7df6"></i>${tx('lgNumb')}</span></div>`;
const lesBody=(I,para,weak)=>`<div class="move"><div class="lbl">${tx('lesSign')}</div><div class="txt">${esc(I.sign)}</div></div>
  <dl class="facts">
    <div class="fact wide"><dt class="lbl">${tx('lesCause')}</dt><dd>${esc(I.cause)}</dd></div>
    <div class="fact"><dt class="lbl">${tx('lesSens')}</dt><dd>${esc(I.sens)}</dd></div>
    <div class="fact"><dt class="lbl">${tx('lesRefl')}</dt><dd>${esc(I.refl)}</dd></div>
    <div class="fact wide"><dt class="lbl">${tx('lesPara')} (${para.size})</dt><dd>${lesNames(para)}</dd></div>
    <div class="fact wide"><dt class="lbl">${tx('lesWeak')} (${weak.size})</dt><dd>${lesNames(weak)}</dd></div>
  </dl>${I.note?`<div class="note"><span class="lbl">${tx('lblNote')}</span>${esc(I.note)}</div>`:''}`;
function lesWire(el){ el.querySelector('#lesX').onclick=lesExit;
  el.querySelectorAll('.les-tabs button').forEach(b=>b.onclick=()=>{ if(b.dataset.m===LMODE) return; if(LMODE==='loc') locHide(); if(b.dataset.m==='loc') locShow(); else if(b.dataset.m==='case') caseShow(); else if(b.dataset.m==='quiz') qzShow(); else if(b.dataset.m==='test') stShow(); else lesApply(lesLast); }); }
function renderLes(key,para,weak,I){ const el=document.getElementById('detail');
  const opt=k=>`<option value="${k}"${k===key?' selected':''}>${esc(lesTitle(k))}</option>`, grp=(lbl,ks)=>`<optgroup label="${esc(lbl)}">${ks.map(opt).join('')}</optgroup>`;
  el.innerHTML=lesHead()+`
  <label class="les-sel"><span>${tx('lesPick')}</span><select id="lesSel">${grp(tx('lesGrpUL'),LES_UL.map(i=>'n:'+i))}${grp(tx('lesGrpPl'),['p:erb','p:klu','p:bpl'])}${grp(tx('lesGrpLL'),LES_LL.map(i=>'n:'+i))}${grp(tx('lesGrpR'),LES_R.map(i=>'r:'+i))}${grp(tx('lesGrpSC'),LES_SC.map(i=>'c:'+i))}</select></label>
  ${lesLegend()}${lesBody(I,para,weak)}`;
  lesWire(el); el.querySelector('#lesSel').onchange=e=>lesApply(e.target.value); }

/* ================= 11ε0. Πρόοδος και επανάληψη (Leitner): ό,τι απαντάς λάθος ξανάρχεται σύντομα ================= */
// αποθηκεύεται μόνο σε αυτή τη συσκευή· κλειδιά: ελληνικό όνομα μυός (ίδιο σε όλες τις γλώσσες) και αριθμός σεναρίου
const PRG=(()=>{ let d=null; try{ d=JSON.parse(localStorage.getItem('v3dProg')); }catch(e){} d=d&&typeof d==='object'?d:{}; d.q=d.q||{}; d.c=d.c||{}; return d; })();
const prgSave=()=>{ try{ localStorage.setItem('v3dProg',JSON.stringify(PRG)); }catch(e){} };
const PRG_IV=[0,6e5,864e5,2592e5,6048e5]; // 0, 10 λεπτά, 1, 3 και 7 ημέρες
function prgRec(kind,key,ok){ const m=PRG[kind], r=m[key]||(m[key]={n:0,ok:0,b:0,d:0}); r.n++; if(ok){ r.ok++; r.b=Math.min(4,r.b+1); } else r.b=0; r.d=Date.now()+PRG_IV[r.b]; prgSave(); }
// σειρά: λάθη που ήρθε η ώρα τους → επαναλήψεις που ήρθε η ώρα τους → καινούργια → τα υπόλοιπα
function prgPick(items,kind,keyOf,avoid){ const now=Date.now(), m=PRG[kind], G=[[],[],[],[]];
  items.forEach(i=>{ if(avoid&&avoid.includes(i)&&items.length>avoid.length) return; const r=m[keyOf(i)]; G[!r?2:r.d>now?3:r.b===0?0:1].push(i); });
  if(G[0].length&&G[2].length&&Math.random()<0.3) return G[2][Math.floor(Math.random()*G[2].length)];
  const g=G.find(a=>a.length)||items; return g[Math.floor(Math.random()*g.length)]; }
const prgDueWrong=(items,kind,keyOf)=>items.filter(i=>{ const r=PRG[kind][keyOf(i)]; return r&&r.b===0; });
function prgHtml(kind){ let rows='', tot='';
  if(kind==='q'){ const V=qzVisible(); const regs=[['all',tx('allBody')],...LREG].map(([k,nm])=>{ const L=[...V].filter(i=>k==='all'||regionOf(i)===k); if(!L.length) return '';
      let n=0,ok=0,le=0; L.forEach(i=>{ const r=PRG.q[i.name]; if(r){ n+=r.n; ok+=r.ok; if(r.b>=2) le++; } }); const pc=Math.round(le/L.length*100);
      return `<tr${k==='all'?' class="all"':''}><td>${k==='all'?`<b>${esc(nm)}</b>`:esc(nm)}</td><td>${n?`${ok}/${n}`:'–'}</td><td><span class="prg-bar"><i style="width:${pc}%"></i></span> ${le}/${L.length}</td></tr>`; }).join('');
    rows=regs; tot=prgDueWrong([...V],'q',i=>i.name).length; }
  else { let le=0,n=0,ok=0; CASES.forEach((_,i)=>{ const r=PRG.c[i]; if(r){ n+=r.n; ok+=r.ok; if(r.b>=1) le++; } });
    rows=`<tr class="all"><td><b>${tx('lesTabCase')}</b></td><td>${n?`${ok}/${n}`:'–'}</td><td><span class="prg-bar"><i style="width:${Math.round(le/CASES.length*100)}%"></i></span> ${le}/${CASES.length}</td></tr>`;
    tot=prgDueWrong(CASES.map((_,i)=>i),'c',i=>i).length; }
  return `<details class="prg"${PRG_OPEN?' open':''}><summary>${tx('prgH')}</summary>
  <table><thead><tr><th>${tx('qzReg')}</th><th>${tx('prgOk')}</th><th>${tx(kind==='q'?'prgLearnt':'prgSolved')}</th></tr></thead><tbody>${rows}</tbody></table>
  <p class="prg-n">${tx('prgDue',tot)}</p><p class="prg-n">${tx('prgNote')}</p><button type="button" class="case-o prg-reset" id="prgReset">${tx('prgReset')}</button></details>`; }
var PRG_OPEN=false;
function prgWire(el,again){ const d=el.querySelector('details.prg'); if(!d) return; d.ontoggle=()=>{ PRG_OPEN=d.open; };
  const b=el.querySelector('#prgReset'); b.onclick=()=>{ if(!b.dataset.sure){ b.dataset.sure=1; b.textContent=tx('prgSure'); return; } PRG.q={}; PRG.c={}; prgSave(); again(); }; }

/* ================= 11ε. Κλινικά σενάρια: συμπτώματα → πού είναι η βλάβη → εξήγηση στο 3D ================= */
// [σωστή βλάβη, τρεις παγίδες]· τα κείμενα (περιστατικό, κλειδί) στο tx('cases') με την ίδια σειρά
const CASES=[['n:rad','r:C7','n:pin','n:uln'],['n:med','n:uln','r:C6','p:klu'],['n:uln','r:C8','n:med','p:klu'],['n:ax','n:ssc','r:C5','p:erb'],
 ['n:lth','n:dsc','n:ssc','n:ax'],['p:erb','p:klu','n:ax','n:mc'],['p:klu','n:uln','r:C8','p:erb'],['r:C6','n:mc','n:med','r:C7'],['r:C7','n:rad','r:C6','r:C8'],
 ['n:cpn','r:L5','n:sci','n:dpn'],['r:L5','n:cpn','r:S1','r:L4'],['r:S1','n:tib','r:L5','n:sci'],['r:L4','n:fem','r:L3','r:L5'],['n:fem','r:L4','n:obt','r:L3'],
 ['n:sgl','n:igl','n:sci','r:L5'],['c:C6','c:C5','c:C7','r:C6'],['c:T10','c:T6','c:L1','c:T1']];
var LMODE='sim', CS={order:null,i:0,ok:0,done:0,ans:null,opts:null};
const shuf=a=>{ a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
function caseNeutral(){ if(typeof romOff==='function') romOff(); orgUnpick(); clearAttach(); if(PLAY) endPlay(); HOLD=[]; nervClear(); musLabs.clear(); G.path.clear(); dynLabs.clear(); pulse=[];
  MUSC.forEach(info=>info.parts.forEach(p=>setMat(p,0))); NG.forEach((g,i)=>{ nervGeo.groups[i].materialIndex=0; });
  D.forEach(o=>ROOT[o.id].meshes.forEach(m=>{ m.material=nerveM; })); LESN=new Uint8Array(posA.count); paint();
  ['lyMus','lySkin'].forEach(i=>{ const el=document.getElementById(i); if(!el.checked) el.click(); }); flyTo(v3(VIEWS.front[0]),v3(VIEWS.front[1])); }
function caseShow(){ CS.last=CS.last||[]; const ci=prgPick(CASES.map((_,i)=>i),'c',i=>i,CS.last); CS.last.push(ci); if(CS.last.length>4) CS.last.shift(); CS.n=(CS.n||0)+1; CS.cur=ci;
  const c=CASES[ci], T=tx('cases')[ci];
  LES='q:'+ci; LMODE='case'; setHash('case'); lesBtn.setAttribute('aria-pressed','true'); CS.ans=null; CS.opts=shuf(c); caseNeutral();
  nowEl.hidden=false; nowEl.dataset.idx=-1; document.getElementById('nowAgain').hidden=true; nowTxt.innerHTML=`<b>${tx('caseQ')}</b> · <i>${tx('caseHint')}</i>`;
  renderCase(ci); if(voiceOn&&!LN&&spkReady) say([T[0],tx('caseQ')]); }
function renderCase(ci){ const el=document.getElementById('detail'), c=CASES[ci], T=tx('cases')[ci], a=CS.ans;
  let res='';
  if(a){ const ok=a===c[0];
    res=`<div class="case-res ${ok?'ok':'bad'}" role="status"><b>${ok?tx('qRight'):tx('caseWrong',esc(lesTitle(c[0])))}</b> ${esc(T[1])}</div>
    ${lesLegend()}${lesBody(CS.info.I,CS.info.para,CS.info.weak)}`; }
  el.innerHTML=lesHead()+`<div class="case-top"><span>${tx('qzN',CS.n)}</span><span>${tx('caseScore',CS.ok,CS.done)}</span></div>
  <div class="move case-v"><div class="lbl">${tx('casePt')}</div><div class="txt">${esc(T[0])}</div></div>
  <div class="lbl case-ql">${tx('caseQ')}</div>
  <div class="case-opts"${a?'':' data-tall'}>${CS.opts.map(k=>`<button type="button" class="case-o${a?(k===c[0]?' ok':k===a?' bad':''):''}" data-k="${k}"${a?' disabled':''}>${esc(lesTitle(k))}</button>`).join('')}</div>
  ${res}${a?`<button type="button" class="vb case-next" id="caseNext">${tx('caseNext')}</button>`:''}${fuHtml('c',PRO_CFG.freeCases)}${prgHtml('c')}`;
  lesWire(el); prgWire(el,()=>renderCase(ci));
  el.querySelectorAll('.case-o').forEach(b=>b.onclick=()=>caseAnswer(ci,b.dataset.k));
  const nx=el.querySelector('#caseNext'); if(nx) nx.onclick=()=>{ CS.i++; caseShow(); el.scrollIntoView({behavior:RM?'auto':'smooth',block:'nearest'}); }; }
function caseAnswer(ci,k){ if(CS.ans) return; const c=CASES[ci], ok=k===c[0]; CS.ans=k; CS.done++; if(ok) CS.ok++; prgRec('c',ci,ok); if(!isPro()) freeUse('c',true);
  CS.info=lesApply(c[0],true); LES='q:'+ci; renderCase(ci);
  if(voiceOn&&!LN&&spkReady) say([ok?tx('qRight'):clean(tx('caseWrong',lesTitle(c[0]))),clean(tx('cases')[ci][1])]); }
/* ================= 11στ. Κουίζ «Βρες στο 3D»: δείξε τον μυ πάνω στο μοντέλο ================= */
var QZ={reg:'all',n:0,ok:0,done:0,target:null,tries:0,state:'ask',vis:null,last:[]};
// ποιοι μύες φαίνονται από έξω (ακτίνες από εμπρός, πίσω και τα πλάγια)· οι βαθιοί δεν μπαίνουν στο κουίζ
// οι σχηματικοί μύες μπαίνουν μόνο αν έχουν πραγματικό σχήμα (φύλλο πάνω στο δέρμα ή στο οστό)
const qzOk=i=>!i.sch||i.parts.every(p=>MU.info[p.gi].sch&&MU.info[p.gi].sch.patch&&!MU.info[p.gi].sch.noQz);
function qzScan(){ const cnt=new Map(), bvh=MU.geo.boundsTree, bb=BN.geo.boundsTree, r=new THREE.Ray(), st=0.012;
  const shoot=(o,d)=>{ r.origin.set(o[0],o[1],o[2]); r.direction.set(d[0],d[1],d[2]); const h=bvh.raycastFirst(r,THREE.DoubleSide); if(!h) return; const hb=bb.raycastFirst(r,THREE.DoubleSide); if(hb&&hb.distance<h.distance) return; const p=partOfFace(h.faceIndex); if(p) cnt.set(p.info,(cnt.get(p.info)||0)+1); };
  for(let y=0.02;y<1.8;y+=st){ for(let x=-0.4;x<=0.4;x+=st){ shoot([x,y,2],[0,0,-1]); shoot([x,y,-2],[0,0,1]); } for(let z=-0.2;z<=0.2;z+=st){ shoot([2,y,z],[-1,0,0]); shoot([-2,y,z],[1,0,0]); } }
  return cnt; }
function qzVisible(){ if(QZ.vis) return QZ.vis; const cnt=qzLevel(0); QZ.vis=new Set(MUSC.filter(i=>qzOk(i)&&((cnt.get(i)||0)>=12||/^Πλατύς ραχιαίος/.test(i.name)))); return QZ.vis; }
// ορατότητα σε κάθε βάθος του ρυθμιστικού (0 όλοι, 2 χωρίς επιφανειακούς, 3 μόνο οι εν τω βάθει)· οι κρυμμένοι από τον χρήστη δεν μετράνε
function qzLevel(l){ const sp=peel, sh=MHID; peel=l; MHID=new Set(); applyPeel(); const c=qzScan(); peel=sp; MHID=sh; applyPeel(); return c; }
// «Και εν τω βάθει»: κάθε μυς παίρνει το μικρότερο βάθος στο οποίο φαίνεται
function qzDeepMap(){ if(QZ.dm) return QZ.dm; const V=qzVisible(), m=new Map(); V.forEach(i=>m.set(i,0));
  [2,3].forEach(l=>{ const c=qzLevel(l); MUSC.forEach(i=>{ if(qzOk(i)&&!m.has(i)&&(c.get(i)||0)>=10&&layerOf(i)>=l) m.set(i,l); }); }); QZ.dm=m; return m; }
function setPeel(l){ peelEl.value=l; peelEl.dispatchEvent(new Event('input')); }
const qzRec=ok=>{ if(QZ.rec) return; QZ.rec=1; prgRec('q',QZ.target.name,ok); if(!isPro()) freeUse('q',true); };
const qzPool=()=>{ const V=QZ.deep?qzDeepMap():qzVisible(); return MUSC.filter(i=>V.has(i)&&(QZ.reg==='all'||regionOf(i)===QZ.reg)); };
function qzNext(){ const pool=qzPool(); QZ.tries=0; QZ.rec=0; QZ.state='ask'; if(!pool.length){ QZ.target=null; return; }
  let P=pool; if(QZ.wrongOnly){ const W=prgDueWrong(pool,'q',i=>i.name); if(!W.length){ QZ.target=null; QZ.noWrong=true; return; } P=W; } QZ.noWrong=false;
  QZ.target=prgPick(P,'q',i=>i.name,QZ.last);
  QZ.last.push(QZ.target); if(QZ.last.length>Math.min(8,pool.length-1)) QZ.last.shift(); QZ.n++; qzDepth(); }
function qzDepth(){ mhClear(); const l=QZ.deep&&QZ.target?qzDeepMap().get(QZ.target)||0:0; const want=l>=2?l:1; if(QZ.deep||peel>=2){ if(peel!==want) setPeel(want); } }
function qzShow(fresh){ LES='z:'; LMODE='quiz'; setHash('quiz'); lesBtn.setAttribute('aria-pressed','true'); caseNeutral();
  const sk=document.getElementById('lySkin'); if(sk.checked) sk.click();
  if(fresh||!QZ.target) qzNext(); qzRender(); qzSay(); }
function qzSay(){ if(!QZ.target){ nowTxt.innerHTML=esc(tx(QZ.noWrong?'prgNoWrong':'qzNone')); return; }
  nowEl.hidden=false; nowEl.dataset.idx=-1; document.getElementById('nowAgain').hidden=true;
  nowTxt.innerHTML=`<b>${esc(tx('qzAsk',QZ.target.nm))}</b> · <i>${tx('qzHint')}</i>`;
  if(voiceOn&&!LN&&spkReady) say(clean(tx('qzAsk',QZ.target.nm))); }
function qzMark(info,mi){ info.parts.forEach(p=>setMat(p,mi)); }
function qzReveal(){ const t=QZ.target, p=t.parts.find(q=>q.sg>0)||t.parts[0]; qzMark(t,2); musLabs.clear(); musLabs.add(mkLabel(shortNm(t),'dim mus',p.c));
  focusBox(new THREE.Box3().setFromCenterAndSize(p.c,new THREE.Vector3(0.28,0.28,0.28))); }
function qzTap(mp){ if(QZ.state!=='ask'||!QZ.target) return; const t=QZ.target, ok=mp.info===t||shortNm(mp.info)===shortNm(t);
  if(ok){ QZ.state='done'; QZ.done++; if(!QZ.tries) QZ.ok++; qzRec(!QZ.tries); qzReveal(); QZ.msg=['ok',tx('qzRight',t.nm)]; }
  else { QZ.tries++; qzRec(false); MUSC.forEach(i=>{ if(i!==t) qzMark(i,0); }); qzMark(mp.info,4); QZ.msg=['bad',tx('qzNo',mp.info.nm)]; if(QZ.tries>=3){ QZ.state='done'; QZ.done++; qzReveal(); QZ.msg=['bad',tx('qzNo',mp.info.nm)+' '+tx('qzShown',t.nm)]; } }
  qzRender(); if(voiceOn&&!LN&&spkReady) say(clean(QZ.msg[1])); }
function qzRender(){ const el=document.getElementById('detail'), t=QZ.target, m=QZ.msg&&QZ.state!=='ask'||QZ.tries?QZ.msg:null;
  const opts=`<option value="all"${QZ.reg==='all'?' selected':''}>${tx('allBody')}</option>`+LREG.map(([k,n])=>`<option value="${k}"${QZ.reg===k?' selected':''}>${n}</option>`).join('');
  el.innerHTML=lesHead()+`<label class="les-sel"><span>${tx('qzReg')}</span><select id="qzReg">${opts}</select></label>
  <div class="case-top"><span>${tx('qzN',QZ.n)}</span><span>${tx('caseScore',QZ.ok,QZ.done)}</span></div>
  ${fuHtml('q',PRO_CFG.freeQuiz)}
  <label class="les-chk"><input type="checkbox" id="qzWrong"${QZ.wrongOnly?' checked':''}> ${tx('prgWrongOnly')}</label>
  <label class="les-chk"><input type="checkbox" id="qzDeep"${QZ.deep?' checked':''}> ${tx('qzDeep')}</label>
  ${t?`<div class="move case-v"><div class="lbl">${tx('qzTab')}</div><div class="txt">${esc(tx('qzAsk',t.nm))}</div><div class="qz-h">${tx('qzHint')}</div></div>`:`<p>${tx(QZ.noWrong?'prgNoWrong':'qzNone')}</p>`}
  ${m?`<div class="case-res ${m[0]}" role="status">${esc(m[1])}</div>`:''}
  ${t&&QZ.state==='done'?`<div class="note"><span class="lbl">${esc(t.nm)}</span>${esc(t.actT)}${t.roots.length?' · '+tx('roots')+' '+rng(t.roots):''} · ${esc(t.nerveT)}</div>`:''}
  <div class="qz-b">${t&&QZ.state==='ask'?`<button type="button" class="case-o" id="qzShow">${tx('qzShowMe')}</button>`:''}<button type="button" class="vb case-next" id="qzNext">${tx('qzNext')}</button></div>${prgHtml('q')}`;
  lesWire(el); prgWire(el,qzRender); el.querySelector('#qzWrong').onchange=e=>{ QZ.wrongOnly=e.target.checked; QZ.msg=null; qzShow(true); }; el.querySelector('#qzDeep').onchange=e=>{ QZ.deep=e.target.checked; QZ.msg=null; QZ.last=[]; qzShow(true); };
  el.querySelector('#qzReg').onchange=e=>{ QZ.reg=e.target.value; QZ.last=[]; QZ.msg=null; qzShow(true); };
  const sh=el.querySelector('#qzShow'); if(sh) sh.onclick=()=>{ QZ.state='done'; QZ.done++; qzRec(false); qzReveal(); QZ.msg=['bad',tx('qzShown',t.nm)]; qzRender(); };
  el.querySelector('#qzNext').onclick=()=>{ QZ.msg=null; MUSC.forEach(i=>qzMark(i,0)); musLabs.clear(); qzNext(); qzRender(); qzSay(); flyTo(v3(VIEWS.front[0]),v3(VIEWS.front[1])); }; }
/* ================= 11ζ. Κλινικά ειδικά τεστ: εκτέλεση, θετικό εύρημα, διαγνωστική αξία, δομές στο 3D ================= */
// [id, περιοχή, δομές στο 3D (r: ρίζα, n: νεύρο, m: αρχή ονόματος μυός, j: άρθρωση), όψη, Sn, Sp, πηγή]· τα κείμενα στο tests/<γλώσσα>.js
const STESTS=[
 ['spur','neck',['r:C5','r:C6','r:C7','r:C8'],'back',.50,.86,'Wainner 2003 · Thoomes 2026 (Sp 84–100%)'],['dist','neck',['r:C5','r:C6','r:C7','r:C8'],'back',.44,.90,'Wainner 2003'],
 ['abdr','neck',['r:C5','r:C6','m:Υπερακάνθιος'],'back',.49,.76,'Thoomes 2026 · Wainner 2003 (17%/92%)'],['ultta','neck',['n:med','r:C5','r:C6','r:C7'],'front',.70,.71,'Thoomes 2026 · Wainner 2003 (97%/22%)'],
 ['uttr','neck',['n:rad','n:srad'],'back',null,null,'Magee 2021'],['uttu','neck',['n:uln','r:C8','r:T1'],'front',null,null,'Magee 2021'],
 ['adson','neck',['m:Πρόσθιος σκαληνός','m:Μέσος σκαληνός','n:bpl'],'front',.79,.76,'Gillard 2001'],['roos','neck',['n:bpl','m:Ελάσσων θωρακικός','m:Πρόσθιος σκαληνός'],'front',.84,.30,'Gillard 2001'],
 ['hoff','neck',['r:C6','r:C7','r:C8','m:Εν τω βάθει καμπτήρας των δακτ','m:Μακρός καμπτήρας του αντίχειρα'],'front',.58,.78,'Glaser 2001'],
 ['neer','sh',['m:Υπερακάνθιος','m:Δικέφαλος βραχιόνιος – μακρά','j:sho'],'side',.72,.60,'Hegedus 2012'],['hawk','sh',['m:Υπερακάνθιος','m:Υπακάνθιος','j:sho'],'side',.79,.59,'Hegedus 2012'],
 ['arc','sh',['m:Υπερακάνθιος','m:Δελτοειδής – ακρωμιακή','j:ac'],'side',.74,.81,'Park 2005'],['ecan','sh',['m:Υπερακάνθιος','n:ssc'],'back',null,null,'Jobe 1982'],
 ['drop','sh',['m:Υπερακάνθιος','m:Δελτοειδής – ακρωμιακή'],'side',.27,.88,'Park 2005'],['erls','sh',['m:Υπερακάνθιος','m:Υπακάνθιος','m:Ελάσσων στρογγύλος','n:ssc','n:ax'],'back',null,null,'Hertel 1996'],
 ['belly','sh',['m:Υποπλάτιος','n:sub'],'front',null,null,'Gerber 1996'],['lift','sh',['m:Υποπλάτιος','n:sub'],'front',null,null,'Gerber 1991'],
 ['speed','sh',['m:Δικέφαλος βραχιόνιος – μακρά'],'front',.32,.75,'Holtby 2004'],['yerg','sh',['m:Δικέφαλος βραχιόνιος – μακρά','m:Υπτιαστής'],'front',.43,.79,'Holtby 2004'],
 ['obri','sh',['m:Δικέφαλος βραχιόνιος – μακρά','j:ac','j:sho'],'front',null,null,"O'Brien 1998"],['appr','sh',['m:Υποπλάτιος','j:sho'],'front',.72,.96,'Farber 2006'],
 ['crossb','sh',['j:ac','m:Δελτοειδής – κλειδική'],'front',.77,.79,'Chronopoulos 2004'],
 ['cozen','el',['m:Βραχύς κερκιδικός εκτείνων','m:Μακρός κερκιδικός εκτείνων','m:Εκτείνων τους δακτύλους'],'back',null,null,'Lucado 2022'],['mill','el',['m:Βραχύς κερκιδικός εκτείνων','m:Μακρός κερκιδικός εκτείνων'],'back',null,null,'Lucado 2022'],
 ['golf','el',['m:Κερκιδικός καμπτήρας','m:Στρογγύλος πρηνιστής','m:Μακρός παλαμικός','m:Ωλένιος καμπτήρας'],'front',null,null,'Magee 2021'],['mvst','el',['j:elb','m:Ωλένιος καμπτήρας','m:Επιπολής καμπτήρας'],'front',1,.75,"O'Driscoll 2005"],
 ['elfl','el',['n:uln','m:Ωλένιος καμπτήρας'],'front',null,null,'Novak 1994'],
 ['phal','wr',['n:med','m:Βραχύς απαγωγός του αντίχειρα','m:Αντιθετικός του αντίχειρα'],'front',.68,.73,'MacDermid 2004'],['tinw','wr',['n:med','m:Βραχύς απαγωγός του αντίχειρα'],'front',.50,.77,'MacDermid 2004'],
 ['durk','wr',['n:med','m:Αντιθετικός του αντίχειρα'],'front',null,null,'Durkan 1991'],['fink','wr',['m:Μακρός απαγωγός του αντίχειρα','m:Βραχύς εκτείνων τον αντίχειρα','n:srad'],'back',null,null,'Finkelstein 1930'],
 ['from','wr',['n:uln','m:Προσαγωγός του αντίχειρα','m:Μακρός καμπτήρας του αντίχειρα'],'front',null,null,'Magee 2021'],['wats','wr',['j:wri'],'front',.69,.64,'LaStayo 1995'],
 ['slr','lb',['n:sci','r:L4','r:L5','r:S1'],'back',.91,.26,'Devillé 2000'],['cslr','lb',['n:sci','r:L4','r:L5','r:S1'],'back',.29,.88,'Devillé 2000'],
 ['slump','lb',['n:sci','n:tib','r:L5','r:S1'],'back',.84,.83,'Majlesi 2008'],['pkb','lb',['n:fem','r:L2','r:L3','r:L4'],'front',null,null,'Magee 2021'],
 ['sij','lb',['j:si'],'back',.91,.78,'Laslett 2005'],['faber','hip',['j:hip','j:si','m:Λαγόνιος'],'front',null,null,'Reiman 2015'],
 ['fadir','hip',['j:hip','m:Λαγόνιος','m:Μείζων ψοΐτης'],'front',null,null,'Reiman 2015'],['thom','hip',['m:Λαγόνιος','m:Μείζων ψοΐτης','m:Ορθός μηριαίος'],'front',null,null,'Magee 2021'],
 ['ober','hip',['m:Τείνων την πλατεία περιτονία','m:Μέσος γλουτιαίος'],'side',null,null,'Ober 1936'],['tren','hip',['m:Μέσος γλουτιαίος','m:Μικρός γλουτιαίος','n:sgl'],'back',.73,.77,'Bird 2001'],
 ['fair','hip',['m:Απιοειδής','n:sci'],'back',.88,.83,'Fishman 2002'],
 ['lach','kn',['j:kne'],'side',.85,.94,'Benjaminse 2006'],['adk','kn',['j:kne'],'side',.55,.92,'Benjaminse 2006'],['pivot','kn',['j:kne'],'side',.24,.98,'Benjaminse 2006'],
 ['pdk','kn',['j:kne','m:Ιγνυακός'],'side',.90,.99,'Rubinstein 1994'],['mcm','kn',['j:kne'],'front',.70,.71,'Hegedus 2007'],['thes','kn',['j:kne'],'front',.64,.53,'Goossens 2015 · Karachalios 2005 (89%/97%)'],
 ['jlt','kn',['j:kne'],'front',.63,.77,'Hegedus 2007'],['vlg','kn',['j:kne','m:Ραπτικός','m:Ισχνός','m:Ημιτενοντώδης'],'front',null,null,'Magee 2021'],['vrs','kn',['j:kne','m:Δικέφαλος μηριαίος – μακρά'],'side',null,null,'Magee 2021'],
 ['nobl','kn',['m:Τείνων την πλατεία περιτονία','j:kne'],'side',null,null,'Magee 2021'],['clar','kn',['j:pf','m:Ορθός μηριαίος','m:Έσω πλατύς','m:Έξω πλατύς'],'front',null,null,'Magee 2021'],
 ['sqpf','kn',['j:pf','m:Ορθός μηριαίος','m:Έσω πλατύς','m:Μέσος γλουτιαίος'],'front',.91,.50,'Nunes 2013'],['ptilt','kn',['j:pf','m:Έξω πλατύς'],'front',.43,.92,'Nunes 2013'],
 ['lsd','kn',['j:pf','m:Μέσος γλουτιαίος','m:Μέγας γλουτιαίος','m:Έσω πλατύς'],'front',null,null,'Piva 2006'],
 ['adan','an',['j:ank'],'side',null,null,'van Dijk 1996'],['tilt','an',['j:ank','m:Μακρός περονιαίος','m:Βραχύς περονιαίος'],'side',null,null,'Magee 2021'],['squ','an',['j:ank'],'front',null,null,'Hopkinson 1990'],
 ['thomp','an',['m:Γαστροκνήμιος','m:Υποκνημίδιος','n:tib'],'back',.96,.93,'Maffulli 1998'],['otta','an',['j:ank','m:Βραχύς περονιαίος'],'side',.98,null,'Bachmann 2003'],
 ['sulc','sh',['j:sho','m:Δελτοειδής – ακρωμιακή'],'front',null,null,'Neer 1980'],['jerk','sh',['j:sho','m:Υπακάνθιος','m:Ελάσσων στρογγύλος'],'back',.73,.98,'Kim 2005'],
 ['kim','sh',['j:sho','m:Υπακάνθιος','m:Ελάσσων στρογγύλος'],'back',.80,.94,'Kim 2005'],['bhug','sh',['m:Υποπλάτιος','j:sho'],'front',.60,.92,'Barth 2006'],
 ['hornb','sh',['m:Ελάσσων στρογγύλος','m:Υπακάνθιος','n:ax'],'back',1,.93,'Walch 1998'],['paxi','sh',['j:ac'],'front',.79,.50,'Walton 2004'],
 ['hook','el',['m:Δικέφαλος βραχιόνιος','j:elb'],'front',1,1,"O'Driscoll 2007"],['plrd','el',['j:elb'],'side',null,null,"O'Driscoll 1991"],['varel','el',['j:elb'],'side',null,null,'Magee 2021'],
 ['tinc','el',['n:uln','j:elb'],'back',.70,null,'Novak 1994'],
 ['cmcg','wr',['j:wri','m:Μακρός απαγωγός του αντίχειρα'],'front',.41,1,'Model 2016'],['fov','wr',['j:wri','m:Ωλένιος καμπτήρας καρπού'],'front',.95,.87,'Tay 2007'],
 ['allen','wr',['j:wri'],'front',null,null,'Allen 1929'],['elson','wr',['m:Εκτείνων τους δακτύλους'],'back',null,null,'Elson 1986'],['snuff','wr',['j:wri','m:Μακρός απαγωγός του αντίχειρα','n:srad'],'side',null,null,'Parvizi 1998'],
 ['sls30','hip',['m:Μέσος γλουτιαίος','m:Μικρός γλουτιαίος'],'side',1,.97,'Lequesne 2008'],['addsq','hip',['m:Μακρός προσαγωγός','n:obt'],'front',null,null,'Weir 2015'],
 ['logr','hip',['j:hip'],'front',null,null,'Magee 2021'],['scour','hip',['j:hip'],'front',null,null,'Magee 2021'],['craig','hip',['j:hip'],'back',null,null,'Ruwe 1992'],
 ['papp','kn',['j:pf','m:Έσω πλατύς'],'front',null,null,'Magee 2021'],['dial','kn',['j:kne','m:Ιγνυακός','m:Δικέφαλος μηριαίος – μακρά'],'back',null,null,'Magee 2021'],
 ['psag','kn',['j:kne','m:Ιγνυακός'],'side',.79,1,'Rubinstein 1994'],['stroke','kn',['j:kne'],'front',null,null,'Sturgill 2009'],['dsq','kn',['j:pf','m:Ορθός μηριαίος'],'side',null,null,'Purdam 2003'],
 ['kleig','an',['j:ank'],'front',null,null,'Magee 2021'],['arcs','an',['m:Γαστροκνήμιος','m:Υποκνημίδιος'],'back',null,null,'Maffulli 2003'],['muld','an',['n:mpl','n:lpl'],'side',null,null,'Mulder 1951'],
 ['shr','an',['m:Οπίσθιος κνημιαίος','m:Γαστροκνήμιος'],'back',null,null,'Johnson 1989'],['csq','an',['m:Γαστροκνήμιος','m:Υποκνημίδιος'],'side',null,null,'Magee 2021'],
 ['frt','neck',['m:Στερνοκλειδομαστοειδής'],'back',.91,.90,'Ogince 2007'],
 ['sharp','neck',['m:Μακρός κεφαλής','m:Μακρός τραχήλου'],'side',.69,.96,'Uitvlugt 1988 · Mansfield 2019'],['invsup','neck',['r:C5','r:C6','m:Βραχιονοκερκιδικός'],'front',.18,.99,'Cook 2010'],['babin','neck',['r:L5','r:S1'],'front',null,null,'Cook 2010'],
 ['dixh','head',['m:Στερνοκλειδομαστοειδής'],'side',.79,.75,'Halker 2008'],['sroll','head',['m:Στερνοκλειδομαστοειδής'],'front',null,null,'Bhattacharyya 2017'],['hit','head',['m:Στερνοκλειδομαστοειδής'],'front',null,null,'Halmagyi 1988'],
 ['plet','lb',['m:Πολυσχιδής','r:L4','r:L5'],'back',.84,.90,'Kasai 2006'],['stork','lb',['m:Πολυσχιδής','r:L5'],'back',null,null,'Magee 2021'],
 ['wind','an',['m:Βραχύς καμπτήρας των δακτύλων','m:Απαγωγός του μεγάλου δακτύλου'],'side',.32,1,'De Garceau 2003'],['tint','an',['n:tib','n:mpl','n:lpl'],'side',null,null,'Magee 2021']];
// αγγλικά ονόματα για αναζήτηση βίντεο στο YouTube (εκεί υπάρχουν τα περισσότερα βίντεο)
const ST_EN={"sharp": "Sharp-Purser test", "invsup": "Inverted supinator sign", "babin": "Babinski sign", "spur": "Spurling", "dist": "Cervical distraction", "abdr": "Shoulder abduction relief (Bakody)", "ultta": "ULTT A (median nerve)", "uttr": "ULTT B (radial nerve)", "uttu": "ULTT (ulnar nerve)", "adson": "Adson", "roos": "EAST / Roos", "hoff": "Hoffmann", "neer": "Neer", "hawk": "Hawkins–Kennedy", "arc": "Painful arc", "ecan": "Empty can (Jobe)", "drop": "Drop arm", "erls": "External rotation lag sign", "belly": "Belly press", "lift": "Lift-off (Gerber)", "speed": "Speed", "yerg": "Yergason", "obri": "O'Brien (active compression)", "appr": "Apprehension and relocation", "crossb": "Cross-body adduction", "cozen": "Cozen", "mill": "Mill", "golf": "Medial epicondylalgia test", "mvst": "Moving valgus stress test", "elfl": "Elbow flexion test", "phal": "Phalen", "tinw": "Tinel at the wrist", "durk": "Durkan (carpal compression)", "fink": "Finkelstein / Eichhoff", "from": "Froment", "wats": "Watson (scaphoid shift)", "slr": "Straight leg raise (SLR, Lasègue)", "cslr": "Crossed SLR", "slump": "Slump", "pkb": "Prone knee bend (femoral nerve)", "sij": "Sacroiliac tests (Laslett)", "faber": "FABER (Patrick)", "fadir": "FADIR", "thom": "Thomas", "ober": "Ober", "tren": "Trendelenburg", "fair": "FAIR (piriformis)", "lach": "Lachman", "adk": "Anterior drawer (knee)", "pivot": "Pivot shift", "pdk": "Posterior drawer (knee)", "mcm": "McMurray", "thes": "Thessaly", "jlt": "Joint line tenderness", "vlg": "Valgus stress at 0° and 30°", "vrs": "Varus stress at 0° and 30°", "nobl": "Noble", "clar": "Clarke (patellar grind)", "sqpf": "Squat test patellofemoral pain", "ptilt": "Patellar tilt test", "lsd": "Lateral step-down test", "sulc": "Sulcus sign", "jerk": "Jerk test", "kim": "Kim test", "bhug": "Bear hug", "hornb": "Hornblower sign", "paxi": "Paxinos sign", "hook": "Hook test", "plrd": "Posterolateral rotatory drawer", "varel": "Varus stress test", "tinc": "Tinel at the elbow test", "cmcg": "Grind test", "fov": "Ulnar fovea sign", "allen": "Allen test", "elson": "Elson test", "snuff": "Snuffbox tenderness", "sls30": "Single-leg stance 30 s", "addsq": "Adductor squeeze test", "logr": "Log roll", "scour": "Scour test", "craig": "Craig test", "papp": "Patellar apprehension test", "dial": "Dial test", "psag": "Posterior sag sign", "stroke": "Stroke test", "dsq": "Single-leg decline squat", "kleig": "Kleiger test", "arcs": "Arc sign", "muld": "Mulder click", "shr": "Single-leg heel raise", "csq": "Calcaneal squeeze test", "frt": "Flexion-rotation test", "dixh": "Dix-Hallpike test", "sroll": "Supine roll test", "hit": "Head impulse test", "plet": "Passive lumbar extension test", "stork": "Stork test", "adan": "Anterior drawer (ankle)", "tilt": "Talar tilt", "squ": "Squeeze test", "thomp": "Thompson (Simmonds)", "otta": "Ottawa ankle rules", "wind": "Windlass", "tint": "Tinel at the tarsal tunnel"};
const stVid=id=>{ const n=(ST_EN[id]||stT(id)[0]).replace(/\s*\(.*?\)/g,'').split(' / ')[0]; return 'https://www.youtube.com/results?search_query='+encodeURIComponent(n+(/test|sign|rules/i.test(n)?'':' test')+' physiotherapy'); };
const STBY=Object.fromEntries(STESTS.map(t=>[t[0],t])), ST_REG=['neck','head','sh','el','wr','lb','hip','kn','an'];
var ST={id:'spur',reg:'all',q:''}, STX_OK=false;
function stLoad(cb){ if(window.STX) return cb&&cb(); const s=document.createElement('script'); s.src='tests/'+LANG+'.js?v=6';
  s.onload=()=>{ STX_OK=true; cb&&cb(); }; s.onerror=()=>{ if(LANG==='el') return; const e=document.createElement('script'); e.src='tests/el.js?v=6'; e.onload=()=>cb&&cb(); document.head.appendChild(e); }; document.head.appendChild(s); }
const stT=id=>(window.STX&&STX.t[id])||[id,'','','',''];
const stMus=pre=>MUSC.filter(i=>i.name.startsWith(pre));
// ποια τεστ αφορούν έναν μυ, ένα νεύρο ή μια ρίζα (για τα κουμπιά στις κάρτες)
function stFor(kind,x){ return STESTS.filter(t=>t[2].some(h=>{ const [k,v]=[h.slice(0,1),h.slice(2)];
  if(kind==='m') return k==='m'&&x.name.startsWith(v); if(kind==='n') return k==='n'&&(v===x||famOf(v).includes(x)&&v!=='bpl'); return k==='r'&&v===x; })).map(t=>t[0]); }
const stJoint=k=>{ try{ return joints().filter(j=>j.k===k).sort((a,b)=>b.p.x-a.p.x)[0]; }catch(e){ return null; } };
function stApply(id){ const t=STBY[id]; if(!t) return; ST.id=id; LES='t:'+id; LMODE='test'; setHash('test='+id); lesBtn.setAttribute('aria-pressed','true'); caseNeutral();
  const box=new THREE.Box3(), mus=new Set(), fam=new Set(); let hasMus=false;
  t[2].forEach(h=>{ const k=h[0], v=h.slice(2);
    if(k==='m') stMus(v).forEach(i=>{ mus.add(i); hasMus=true; });
    else if(k==='n'&&NBY[v]){ famOf(v).forEach(f=>fam.add(f)); const n=NBY[v]; (n.pts||n.segs.flat()).forEach(q=>box.expandByPoint(v3(rp(q)))); }
    else if(k==='r'&&ROOT[v]){ const col=new THREE.Color(HEX[byId[v].reg]); ROOT[v].meshes.forEach(m=>{ m.material=selM(col); }); (ROOT[v].pts||[]).forEach(p=>box.expandByPoint(v3(p))); }
    else if(k==='j'){ const J=stJoint(v); if(J){ box.expandByPoint(J.p.clone().addScalar(0.07)); box.expandByPoint(J.p.clone().addScalar(-0.07)); dynLabs.add(mkLabel(tx('joints')[v]||v,'dim',J.p)); } } });
  MUSC.forEach(info=>info.parts.forEach(p=>{ setMat(p,mus.has(info)&&p.sg>=0?1:mus.size?3:0); if(mus.has(info)&&p.sg>0) box.expandByPoint(p.c); }));
  musLabs.clear(); [...mus].slice(0,10).forEach(info=>{ const p=info.parts.find(q=>q.sg>0)||info.parts[0]; musLabs.add(mkLabel(shortNm(info),'dim mus',p.c)); });
  NG.forEach((g,i)=>{ nervGeo.groups[i].materialIndex=fam.has(g.id)&&g.sg===1?1:0; });
  if(fam.size&&!document.getElementById('lyPN').checked) document.getElementById('lyPN').click();
  const sk=document.getElementById('lySkin'), hasR=t[2].some(h=>h[0]==='r'); if((hasMus||fam.size||hasR)&&sk.checked) sk.click();
  if(hasR&&!hasMus){ const lm=document.getElementById('lyMus'); if(lm.checked) lm.click(); }
  if(!box.isEmpty()){ const c=box.getCenter(new THREE.Vector3()), dist=Math.min(2.6,Math.max(0.55,box.getSize(new THREE.Vector3()).length()*1.7+0.3));
    flyTo(c,c.clone().addScaledVector(v3(LES_DIR[t[3]]||LES_DIR.front).normalize(),dist)); }
  nowEl.hidden=false; nowEl.dataset.idx=-1; document.getElementById('nowAgain').hidden=true;
  stLoad(()=>{ const T=stT(id); nowTxt.innerHTML=`<b>🧪 ${esc(T[0])}</b> · ${esc(T[1])}`; stRender(); if(voiceOn&&!LN&&spkReady) say([clean(T[0])+'.',clean(T[1])+'.',clean(T[2]),clean(T[3])]); }); }
const stF=x=>x==null?'–':(Math.round(x*100)+'%');
function stEv(t){ const sn=t[4], sp=t[5]; if(sn==null) return `<p class="st-nev">${esc(tx('stNoEv'))}</p>${t[6]?`<p class="st-lr">📚 <span class="st-src">${esc(t[6])}</span></p>`:''}`;
  const lp=sp==null?null:sp>=1?'>10':(sn/(1-sp)).toFixed(1), ln=sp?((1-sn)/sp).toFixed(2):null, bar=(l,v)=>`<div class="st-b"><span>${l}</span><span class="prg-bar"><i style="width:${v==null?0:Math.round(v*100)}%"></i></span><b>${stF(v)}</b></div>`;
  return `${bar('Sn',sn)}${bar('Sp',sp)}<p class="st-lr">${lp?`LR+ ${lp}`:''}${ln?` · LR− ${ln}`:''} · <span class="st-src">${esc(t[6]||'')}</span></p><p class="st-n">${esc(tx('stSnSp'))}</p>`; }
function stLinks(t){ const out=[];
  t[2].forEach(h=>{ const k=h[0], v=h.slice(2);
    if(k==='r'&&byId[v]) out.push(`<button type="button" class="st-l" data-h="r:${v}">${esc(GR(v))}</button>`);
    else if(k==='n'&&NBY[v]) out.push(`<button type="button" class="st-l" data-h="n:${v}">${esc(NBY[v].nm.split(' (')[0])}</button>`);
    else if(k==='j'&&tx('joints')[v]) out.push(`<span class="st-j">🦴 ${esc(tx('joints')[v])}</span>`);
    else if(k==='m') [...new Set(stMus(v).map(i=>i))].forEach(i=>{ const s=mslug(i); if(!out.some(o=>o.includes('"m='+s+'"'))) out.push(`<button type="button" class="st-l" data-h="m=${s}">${esc(i.nm.split(' (')[0])}</button>`); }); });
  return out.length?`<div class="st-ls"><span class="lbl">${esc(tx('st3D'))}</span>${out.join('')}</div>`:''; }
const stList=()=>{ const q=(ST.q||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
  return STESTS.filter(t=>(ST.reg==='all'||t[1]===ST.reg)&&(!q||stT(t[0]).slice(0,2).join(' ').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').includes(q))); };
function stRender(){ const el=document.getElementById('detail'); if(LMODE!=='test') return; const t=STBY[ST.id], T=stT(ST.id), G=(window.STX&&STX.g)||{};
  const opts=`<option value="all"${ST.reg==='all'?' selected':''}>${esc(tx('stAll'))}</option>`+ST_REG.map(r=>`<option value="${r}"${ST.reg===r?' selected':''}>${esc(G[r]||r)}</option>`).join('');
  const L=stList(), groups=ST_REG.filter(r=>L.some(x=>x[1]===r)).map(r=>`<div class="st-g"><div class="lbl">${esc(G[r]||r)}</div>${L.filter(x=>x[1]===r).map(x=>`<button type="button" class="st-o${x[0]===ST.id?' on':''}" data-id="${x[0]}" aria-pressed="${x[0]===ST.id}"${!isPro()&&!PRO_CFG.freeTst.has(x[0])?' data-lock="1"':''}>${esc(stT(x[0])[0])}</button>`).join('')}</div>`).join('');
  el.innerHTML=lesHead()+`<div class="st-f"${ST.pick?'':' data-tall'}><label class="les-sel"><span>${tx('stReg')}</span><select id="stReg">${opts}</select></label>
  <input type="search" id="stQ" class="st-q" placeholder="${esc(tx('stSearch'))}" value="${esc(ST.q||'')}" aria-label="${esc(tx('stSearch'))}"></div>
  <div class="st-list">${groups||`<p>${esc(tx('stNone'))}</p>`}</div>
  <div class="st-card"><h4>🧪 ${esc(T[0])}</h4><div class="st-for"><span class="lbl">${esc(tx('stFor'))}</span> ${esc(T[1])}</div>
   <div class="move"><div class="lbl st-hh"><span>${esc(tx('stHow'))}</span><a class="st-vid" href="${esc(stVid(ST.id))}" target="_blank" rel="noopener" title="${esc(tx('stVidT'))}" aria-label="${esc(tx('stVidT'))}">▶ ${esc(tx('stVid'))}</a></div><div class="txt">${esc(T[2])}</div></div>
   <div class="move st-pos"><div class="lbl">${esc(tx('stPos'))}</div><div class="txt">${esc(T[3])}</div></div>
   <div class="st-ev"><div class="lbl">${esc(tx('stEvH'))}</div>${stEv(t)}</div>
   ${T[4]?`<div class="note"><span class="lbl">${tx('lblNote')}</span>${esc(T[4])}</div>`:''}${stLinks(t)}${stRhb(t)}
   <p class="st-n">${esc(tx('stDisc'))}</p></div>`;
  lesWire(el);
  el.querySelector('#stReg').onchange=e=>{ ST.reg=e.target.value; stRender(); };
  const q=el.querySelector('#stQ'); q.oninput=()=>{ ST.q=q.value; const p=q.selectionStart; stRender(); const n=document.getElementById('stQ'); if(n){ n.focus(); try{ n.setSelectionRange(p,p); }catch(e){} } };
  el.querySelectorAll('.st-o').forEach(b=>b.onclick=()=>{ ST.pick=true; stApply(b.dataset.id); if(document.body.classList.contains('mob')&&window.panTo) window.panTo('.st-card'); else setTimeout(()=>{ const c=document.querySelector('.st-card'); if(c) c.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'}); },60); });
  el.querySelectorAll('.st-r').forEach(b=>b.onclick=()=>{ lesExit(); if(window.rhbShow) window.rhbShow(b.dataset.r); else location.hash='rhb='+b.dataset.r; });
  el.querySelectorAll('.st-l:not(.st-r)').forEach(b=>b.onclick=()=>{ const h=b.dataset.h; lesExit(); if(h.startsWith('r:')) select(h.slice(2)); else if(h.startsWith('n:')) applyHash('n='+h.slice(2)); else applyHash(h); }); }
// με συγκεκριμένο τεστ (αναζήτηση, σύνδεσμος, άλλη κάρτα) το πάνελ πάει κατευθείαν στην κάρτα του, κάτω από τη λίστα
function stShow(id){ stLoad(()=>{ const ok=id&&STBY[id]; ST.pick=!!ok; stApply(ok?id:ST.id); if(ok&&window.panTo) window.panTo('.st-card'); }); }
window.stShow=stShow;
// σύνδεσμοι προς τα πρωτόκολλα αποκατάστασης της ίδιας περιοχής (αν υπάρχουν)
function stRhb(t){ let L=[]; try{ L=window.rhbFor?window.rhbFor(t[1],t[0])||[]:[]; }catch(e){} if(!L.length) return '';
  return `<div class="st-ls"><span class="lbl">🏋️ ${esc(tx('stRhb'))}</span>${L.map(r=>`<button type="button" class="st-l st-r" data-r="${esc(r.id)}">${esc(r.name||r.id)}</button>`).join('')}</div>`; }
// κουμπιά «🧪 Τεστ» στις κάρτες μυός και νεύρου
function stChips(ids){ if(!ids.length||!window.STX) return ''; return `<div class="romm st-c"><span class="lbl">🧪 ${esc(tx('stRel'))}</span>${ids.map(i=>`<button type="button" class="romc stc" data-st="${i}">${esc(stT(i)[0])}</button>`).join('')}</div>`; }
nowTxt.addEventListener('click',e=>{ const b=e.target.closest('.stc'); if(b){ e.stopPropagation(); stShow(b.dataset.st); document.getElementById('detail').scrollIntoView({block:'nearest',behavior:'smooth'}); } });
window.stRootHtml=id=>stChips(stFor('r',id));
document.getElementById('detail').addEventListener('click',e=>{ const b=e.target.closest('.stc'); if(b){ e.stopPropagation(); stShow(b.dataset.st); } });
setTimeout(()=>stLoad(()=>{ const c=window.currentRoot(), d=document.getElementById('detail'); if(c&&!LES&&!ROM&&!RHB&&!PRN&&(!d.firstElementChild||d.querySelector('.d-head'))) renderDetail(byId[c]); }),4000);
// Κλινική κάρτα μυός (11 πεδία): js/clinical/<LANG>.js, φορτώνεται όταν χρειαστεί. Στο Pro· οι μύες του PRO_CFG.freeClx είναι δωρεάν.
let clxOpen=false;
const MSRC={'Μεσεγκάρσιοι θώρακα':['Gray’s','TA98 (IFAA)','Elsevier: Intertransversarii thoracis'],
 'Εγκάρσιος του γενείου (παραλλαγή)':['TA98 (IFAA)','Transversus menti 1978','Anatomy Atlases: Depressor anguli oris'],
 'Πυραμοειδής του πτερυγίου (παραλλαγή)':['Gray’s','TA98 (IFAA)'],
 'Μυς της τελικής εντομής του πτερυγίου (παραλλαγή)':['TA98 (IFAA)','IMAIOS'],
 'Εγκάρσιος του αυχένα (παραλλαγή)':['TA98 (IFAA)','Transversus nuchae 2017'],
 'Απαγωγός του 5ου μεταταρσίου (παραλλαγή)':['Nayyar 2010','Anatomy Atlases: Abductor ossis metatarsi quinti'],
 'Κερατοκρικοειδής (παραλλαγή)':['Maranillo 2009','TA98 (IFAA)']};
function clxLoad(cb){ const C=window.CLX||{}; if(C[LANG]||clxLoad.fail) return cb&&cb(); (clxLoad.q=clxLoad.q||[]).push(cb); if(clxLoad.q.length>1) return;
  const s=document.createElement('script'); s.src='js/clinical/'+LANG+'.js?v=3'; const fin=()=>{ const q=clxLoad.q; clxLoad.q=null; q.forEach(f=>f&&f()); };
  s.onload=fin; s.onerror=()=>{ clxLoad.fail=1; fin(); }; document.head.appendChild(s); }
const clxOf=info=>{ const C=window.CLX&&window.CLX[LANG]; let d=C&&C[info.name]; if(typeof d==='string') d=C[d]; return d||null; }; // τιμή-κείμενο = «ίδια με» άλλον μυ
const clxLock=info=>{ try{ return !isPro()&&!PRO_CFG.freeClx.has(info.name); }catch(e){ return false; } };
function clxHtml(info){ const d=clxOf(info); if(!d) return ''; const F=tx('clxF')||[];
  // μύες με δικές τους πηγές (MSRC): οι πηγές φαίνονται πάντα, και χωρίς Pro
  const own=MSRC[info.name], src=`<p class="clxs">${esc(own?tx('clxSrc').match(/^[^:：]*[:：]\s*/)[0]+own.join(' · '):tx('clxSrc'))}</p>`;
  if(clxLock(info)) return `<div class="clx"><button type="button" class="clxk">🔒 ${esc(tx('clxT'))}</button></div>${own?src:''}`;
  return `<details class="clx"${clxOpen?' open':''}><summary>${esc(tx('clxT'))}</summary><dl>${d.map((v,i)=>v&&v!=='—'?`<dt>${esc(F[i]||'')}</dt><dd>${esc(v)}</dd>`:'').join('')}</dl>${own?'':src}</details>${own?src:''}`; }
function clxLate(info){ if(window.CLX&&window.CLX[LANG]) return; clxLoad(()=>{ if(!nowEl.hidden&&+nowEl.dataset.idx===MUSC.indexOf(info)&&!nowTxt.querySelector('.clx')) nowTxt.insertAdjacentHTML('beforeend',clxHtml(info)); }); }
nowTxt.addEventListener('click',e=>{ if(e.target.closest('.clxk')){ e.stopPropagation(); const i=MUSC[+nowEl.dataset.idx]; paywall('clx',i?{t:i.nm,h:'m='+mslug(i),from:'m='+mslug(i)}:{}); } else if(e.target.closest('.clx')) e.stopPropagation(); });
nowTxt.addEventListener('toggle',e=>{ if(e.target.classList&&e.target.classList.contains('clx')) clxOpen=e.target.open; },true);
setTimeout(()=>clxLoad(),5000);
const lesBtn=document.getElementById('lesBtn'); lesBtn.title=tx('pracTip');
lesBtn.addEventListener('click',()=>{ if(LES) lesExit(); else if(LMODE==='loc') locShow(); else if(LMODE==='case') caseShow(); else if(LMODE==='quiz') qzShow(); else if(LMODE==='test') stShow(); else lesApply(lesLast); });
document.getElementById('nowClose').addEventListener('click',()=>{ if(LES) lesExit(); });
window.__les={bn:()=>{ const out={}; BN.info.forEach(b=>{ out[b.name]=boneName(b.name); }); return out; },jt:()=>joints().map(j=>[j.k,j.p.toArray().map(x=>+x.toFixed(3))]),bp:b=>bonePick({b,pt:BN.info[b].c}),ah:h=>applyHash(h),ms:i=>mslug(i),qz:()=>{ qzShow(true); return QZ; },qtap:i=>qzTap(i.parts[0]),MUSC,apply:lesApply,cs:()=>{ caseShow(); return CS; },ans:k=>caseAnswer(+LES.slice(2),k),CASES,off:lesExit,dbg:()=>({T:TER(),P:posA,N:nrmA}),UL:LES_UL,LL:LES_LL,R:LES_R,SC:LES_SC};


{ const inp=document.getElementById('musSearch'), dl=document.getElementById('musList');
  const TSRCH=[['Αχίλλειος τένοντας','Υποκνημίδιος',1],['Τένοντας του τετρακεφάλου','Ορθός μηριαίος',1],['Τένοντας του τρικεφάλου','Τρικέφαλος βραχιόνιος – έξω κεφαλή',1],['Τένοντας του δικεφάλου','Δικέφαλος βραχιόνιος – βραχεία κεφαλή',1],['Τένοντας της μακράς κεφαλής του δικεφάλου','Δικέφαλος βραχιόνιος – μακρά κεφαλή',-1],['Τένοντας του στροφικού πετάλου (υπερακάνθιος)','Υπερακάνθιος',1],['Χήνειος πους','Ημιτενοντώδης',1],['Τένοντας του πρόσθιου κνημιαίου','Πρόσθιος κνημιαίος',1],['Τένοντας του οπίσθιου κνημιαίου','Οπίσθιος κνημιαίος',1],['Τένοντας του μακρού περονιαίου','Μακρός περονιαίος',1],['Τένοντας του δικεφάλου μηριαίου','Δικέφαλος μηριαίος – μακρά κεφαλή',1],['Καμπτήρες τένοντες των δακτύλων','Εν τω βάθει καμπτήρας των δακτύλων',1],['Εκτείνοντες τένοντες των δακτύλων','Εκτείνων τους δακτύλους',1],['Τένοντας του μακρού παλαμικού','Μακρός παλαμικός',1]];
  TSRCH.forEach(t=>t[3]=tr(t[0])); window.__TSRCH=TSRCH; const tRe=new RegExp(tx('tendonRe'),'i');
  dl.innerHTML=Object.values(NBY).map(n=>`<option value="${n.nm}"></option>`).join('')+TSRCH.map(t=>`<option value="${t[3]}"></option>`).join('')+MUSC.map(i=>`<option value="${i.nm}"></option>`).join('')+MUSC.filter(i=>enOf(i)&&enOf(i).toLowerCase()!==i.nm.toLowerCase()).map(i=>`<option value="${enOf(i)}"></option>`).join('');
  window.__srchGo=val=>{ const v=String(val||'').trim().toLowerCase(); if(!v) return false; const ck=compByName(v); if(ck){ compShow(ck); return; }
    const nv=Object.values(NBY).find(n=>n.nm.toLowerCase()===v)||(v.length>3&&Object.values(NBY).find(n=>n.nm.toLowerCase().startsWith(v)));
    if(nv){ const lp=document.getElementById('lyPN'); if(!lp.checked) lp.click(); nervSelect(nv.id); const b=new THREE.Box3(); (nv.pts||nv.segs.flat()).forEach(p=>b.expandByPoint(v3(rp(p)))); focusBox(b); return; }
    const ts=window.__TSRCH.find(t=>t[3].toLowerCase()===v)||(v.length>4&&tRe.test(v)&&window.__TSRCH.find(t=>t[3].toLowerCase().includes(v)));
    if(ts){ const ti=MUSC.find(i=>i.name===ts[1]); if(ti){ document.getElementById('lyMus').checked=true; G.mus.visible=true; const p=ti.parts.find(q=>q.sg>0)||ti.parts[0]; focusBox(new THREE.Box3().setFromCenterAndSize(p.c,new THREE.Vector3(0.25,0.25,0.25))); setTimeout(()=>{ playTend=ts[2]; play(ti,p.sg||1); playTend=null; },RM?0:700); return; } }
    const info=MUSC.find(i=>i.nm.toLowerCase()===v)||MUSC.find(i=>i.nm.toLowerCase().includes(v))||MUSC.find(i=>enOf(i).toLowerCase()===v)||MUSC.find(i=>i.en.toLowerCase().includes(v)||enOf(i).toLowerCase().includes(v)); if(!info) return false;
    document.getElementById('lyMus').checked=true; G.mus.visible=true;
    const p=info.parts.find(q=>q.sg>0)||info.parts[0]; const b=new THREE.Box3().setFromCenterAndSize(p.c,new THREE.Vector3(0.25,0.25,0.25));
    focusBox(b); setTimeout(()=>play(info,p.sg||1),RM?0:700); }; }
document.getElementById('musCount').textContent=MUSC.length;

/* ================= 11ε2. Εντοπισμός βλάβης από τα ευρήματα: αδυναμία, αισθητικότητα, αντανακλαστικά → ρίζα, πλέγμα, νεύρο ή μυελός ================= */
// Κινήσεις: [κλειδί, βασικές ρίζες, δευτερεύουσες ρίζες, {νεύρο: βάρος}] (ISNCSCI 2019, Moore, Gray's, «Aids to the Examination of the Peripheral Nervous System»).
// Βάρος 1: η βλάβη την κάνει αδύναμη· 0,5: μερικώς. Τα κείμενα στο tx('lzM'), tx('lzR'), tx('lzS'), tx('lzEx').
const LZ_MV=[
 ['sh_abd',['C5'],['C6'],{ax:1,ssc:.5}], ['sh_er',['C5'],['C6'],{ssc:1,ax:.5}], ['scap',['C6','C7'],['C5'],{lth:1}],
 ['el_flex',['C5','C6'],[],{mc:1}], ['el_ext',['C7'],['C6','C8'],{rad:.5}], ['wr_ext',['C6','C7'],['C8'],{rad:1,pin:.5}],
 ['fi_ext',['C7','C8'],[],{rad:1,pin:1}], ['wr_flex',['C7'],['C6','C8'],{med:1,uln:.5}], ['fi_flex',['C8'],['C7'],{med:1}],
 ['fi_flex5',['C8'],['T1'],{uln:1}], ['th_abd',['T1'],['C8'],{med:1}], ['fi_abd',['C8','T1'],[],{uln:1}],
 ['hip_flex',['L2'],['L1','L3'],{fem:.5}], ['hip_add',['L2','L3'],['L4'],{obt:1}], ['kn_ext',['L3','L4'],['L2'],{fem:1}],
 ['hip_abd',['L5'],['L4','S1'],{sgl:1}], ['hip_ext',['S1'],['L5','S2'],{igl:1}], ['kn_flex',['L5','S1'],['S2'],{sci:1}],
 ['an_df',['L4'],['L5'],{dpn:1}], ['ehl',['L5'],[],{dpn:1}], ['an_inv',['L4','L5'],[],{tib:1}],
 ['an_ev',['L5','S1'],[],{spn:1}], ['an_pf',['S1'],['S2'],{tib:1}]];
const LZ_NUL=12;
// αντανακλαστικά: [κλειδί, βασικές ρίζες, δευτερεύουσες, {νεύρο: βάρος}]
const LZ_RF=[['bic',['C5','C6'],[],{mc:1}],['brr',['C6'],['C5'],{rad:1}],['tri',['C7'],['C6','C8'],{rad:.5}],
 ['pat',['L4'],['L2','L3'],{fem:1}],['ham',['L5'],['S1'],{sci:1}],['ach',['S1'],['S2'],{tib:1}]];
const LZ_SG=['umn','bil','rad'];
const LZ_CAND=[...LES_UL.map(i=>'n:'+i),'p:erb','p:klu','p:bpl',...LES_LL.map(i=>'n:'+i),...LES_R.map(i=>'r:'+i),...LES_SC.map(i=>'c:'+i)];
// έτοιμα παραδείγματα (μόνο ευρήματα· η εφαρμογή βρίσκει μόνη της τη βλάβη)
const LZ_EX={wd:{m:{wr_ext:'w',fi_ext:'w',el_ext:'n',el_flex:'n',fi_abd:'n',th_abd:'n'},r:{brr:'d',tri:'n'}},
 fd:{m:{an_df:'w',ehl:'w',an_ev:'w',an_inv:'n',hip_abd:'n',kn_flex:'n'},r:{ach:'n'}},
 c6:{m:{el_flex:'w',wr_ext:'w',sh_abd:'n',el_ext:'n',fi_abd:'n'},r:{bic:'d',brr:'d',tri:'n'},s:{rad:1}},
 l5:{m:{ehl:'w',hip_abd:'w',an_inv:'w',an_df:'w',kn_ext:'n',an_pf:'n'},r:{ach:'n',pat:'n'},s:{rad:1}},
 uln:{m:{fi_abd:'w',fi_flex5:'w',th_abd:'n',fi_flex:'n',wr_ext:'n',fi_ext:'n'}},
 erb:{m:{sh_abd:'w',sh_er:'w',el_flex:'w',wr_ext:'w',fi_abd:'n',fi_flex:'n'},r:{bic:'d'}},
 cord:{m:{hip_flex:'w',kn_ext:'w',an_df:'w',el_flex:'n',fi_abd:'n'},r:{pat:'u',ach:'u',bic:'n'},s:{umn:1,bil:1}}};
var LOC={m:{},r:{},s:{},pts:[],tap:'numb',on3d:null,flash:null}, locG=null;
const lzCap=s=>s?s.charAt(0).toUpperCase()+s.slice(1):'';
const lzFams={}, lzF=id=>lzFams[id]||(lzFams[id]=new Set(famOf(id)));
function lzRootW(P,S,key){ const [k,id]=key.split(':');
  if(k==='r') return P.includes(id)?1:S.includes(id)?.5:0;
  if(k==='p'){ const rs=LES_PL[id]; return P.some(r=>rs.includes(r))?1:S.some(r=>rs.includes(r))?.5:0; }
  if(k==='c'){ const li=IDS.indexOf(id), below=r=>IDS.indexOf(r)>li; return P.some(below)?1:S.some(below)?.5:0; }
  return 0; }
function lzNerveW(N,key){ const f=lzF(key.slice(2)); let w=0; for(const n in N) if(f.has(n)) w=Math.max(w,N[n]); return w; }
const lzMvP=(mv,key)=>key[0]==='n'?lzNerveW(mv[3],key):lzRootW(mv[1],mv[2],key);
// αντανακλαστικό: {lost: μειωμένο, brisk: ζωηρό (ανώτερος κινητικός νευρώνας)}
function lzRfP(rf,key){ const [k,id]=key.split(':');
  if(k==='c'){ const li=IDS.indexOf(id), ri=IDS.indexOf(rf[1][0]); return ri===li+1?{lost:1,brisk:0}:ri>li+1?{lost:0,brisk:1}:{lost:0,brisk:0}; }
  return {lost:k==='n'?lzNerveW(rf[3],key):lzRootW(rf[1],rf[2],key),brisk:0}; }
// δέρμα: ίδιοι κανόνες με την προσομοίωση (δερμοτόμιο ή αισθητική περιοχή νεύρου)
function lzSkP(v,key){ const [k,id]=key.split(':'), li=LAB[v];
  if(k==='n'){ const T=TER(); return T[v]!=null&&lzF(id).has(T[v])?1:0; }
  if(k==='r'){ const ri=IDS.indexOf(id); return li===ri?1:(li>=0&&Math.abs(li-ri)===1)?.25:0; }
  if(k==='p') return li>=0&&LES_PL[id].includes(IDS[li])?1:0;
  return li>IDS.indexOf(id)?1:0; }
function lzScore(key){ let s=0, mx=0, extra=0; const good=[], bad=[];
  const add=(v,m,it)=>{ s+=v; mx+=m; if(v>=.5) good.push(it); else if(v<=-.9) bad.push(it); };
  LZ_MV.forEach(mv=>{ const st=LOC.m[mv[0]], p=lzMvP(mv,key), it={t:'m',k:mv[0],st};
    if(st==='w') add(p>0?2*p:-1.5,2,it); else if(st==='n') add(p>=1?-2:p>0?-.6:.3,.3,it); else if(p>=1) extra++; });
  LZ_RF.forEach(rf=>{ const st=LOC.r[rf[0]]; if(!st) return; const P=lzRfP(rf,key), it={t:'r',k:rf[0],st,P};
    if(st==='d') add(P.lost>0?2*P.lost:P.brisk?-2:-1,2,it);
    else if(st==='n') add(P.lost>=1||P.brisk?-1:.2,.2,it);
    else add(P.brisk?2:P.lost?-2:-1.2,2,it); });
  LOC.pts.forEach((pt,i)=>{ const p=lzSkP(pt.v,key), it={t:'p',i,st:pt.k};
    if(pt.k==='numb') add(p>0?2*p:-1.5,2,it); else add(p>=1?-1.5:p>0?-.3:.3,.3,it); });
  const k=key[0];
  if(LOC.s.umn) add(k==='c'?3:-2,3,{t:'s',k:'umn'});
  if(LOC.s.bil) add(k==='c'?3:-3,3,{t:'s',k:'bil'});
  if(LOC.s.rad) add(k==='r'?2:k==='n'?-.5:0,2,{t:'s',k:'rad'});
  s-=extra*.08;
  return {key,s,mx,extra,fit:mx>0?Math.max(0,Math.min(1,s/mx)):0,good,bad}; }
const lzPos=()=>Object.values(LOC.m).filter(v=>v==='w').length+Object.values(LOC.r).filter(v=>v!=='n').length+LOC.pts.filter(p=>p.k==='numb').length+LZ_SG.filter(k=>LOC.s[k]).length;
function lzRank(){ if(!lzPos()) return []; return LZ_CAND.map(lzScore).filter(r=>r.s>0&&r.fit>=.15).sort((a,b)=>b.s-a.s||a.extra-b.extra).slice(0,5); }
// επόμενο εύρημα που ξεχωρίζει τις δύο πρώτες βλάβες
function lzNext(R){ if(R.length<2) return null; const a=R[0].key, b=R[1].key; let best=null;
  LZ_MV.forEach(mv=>{ if(LOC.m[mv[0]]) return; const d=Math.abs(lzMvP(mv,a)-lzMvP(mv,b)); if(d>=.5&&(!best||d>best.d)) best={t:'m',k:mv[0],d}; });
  LZ_RF.forEach(rf=>{ if(LOC.r[rf[0]]) return; const A=lzRfP(rf,a), B=lzRfP(rf,b), d=Math.max(Math.abs(A.lost-B.lost),Math.abs(A.brisk-B.brisk)); if(d>=.5&&(!best||d>best.d)) best={t:'r',k:rf[0],d}; });
  return best&&Object.assign(best,{a,b}); }
function lzPtNm(pt){ const li=LAB[pt.v], n=TER()[pt.v]; return [li>=0?GR(IDS[li]):'',n&&NBY[n]?NBY[n].nm.split(' (')[0]:''].filter(Boolean).join(' · '); }
function lzItNm(it){ if(it.t==='m') return lzCap(tx('lzM')[it.k]); if(it.t==='r') return lzCap(tx('lzR')[it.k]); if(it.t==='p') return tx('lzPt',it.i+1); return tx('lzSs')[it.k]; }
function lzBadTx(it){ const M=tx('lzM'), RF=tx('lzR');
  if(it.t==='m') return tx(it.st==='w'?'lzBadW':'lzBadN',lzCap(M[it.k]));
  if(it.t==='r'){ const n=RF[it.k]; if(it.st==='d') return tx('lzBadRd',n); if(it.st==='n') return tx(it.P.lost?'lzBadRn':'lzBadRb',n); return tx(it.P.lost?'lzBadRl':'lzBadRu',n); }
  if(it.t==='p') return tx(it.st==='numb'?'lzBadPn':'lzBadPo',it.i+1,lzPtNm(LOC.pts[it.i]));
  return tx('lzBadS')[it.k]; }
// σημάδια στο δέρμα
function locMarks(){ if(!locG){ locG=new THREE.Group(); locG.userData={g:new THREE.SphereGeometry(0.0075,14,10),n:new THREE.MeshBasicMaterial({color:0xff2d78}),o:new THREE.MeshBasicMaterial({color:0x1f9d55})}; scene.add(locG); }
  locG.clear(); const U=locG.userData;
  LOC.pts.forEach((pt,i)=>{ const m=new THREE.Mesh(U.g,pt.k==='numb'?U.n:U.o); m.position.fromArray(pt.p); m.userData.i=i; m.renderOrder=5; locG.add(m);
    locG.add(mkLabel(String(i+1),'lz-pin',new THREE.Vector3().fromArray(pt.p))); }); }
const locHide=()=>{ if(locG) locG.clear(); };
function lzMirror(v){ const x=posA.getX(v); if(x>0.001) return v; const y=posA.getY(v), z=posA.getZ(v); let best=-1, bd=1e9;
  for(let u=0;u<posA.count;u++){ const ux=posA.getX(u); if(ux<=0.001) continue; const d=(ux+x)**2+(posA.getY(u)-y)**2+(posA.getZ(u)-z)**2; if(d<bd){ bd=d; best=u; } }
  return best<0?v:best; }
function locTap(ev){ const r=renderer.domElement.getBoundingClientRect(); ptr.set(((ev.clientX-r.left)/r.width)*2-1,-((ev.clientY-r.top)/r.height)*2+1); ray.setFromCamera(ptr,camera);
  if(locG){ const mh=ray.intersectObjects(locG.children.filter(o=>o.isMesh),false)[0]; if(mh){ LOC.pts.splice(mh.object.userData.i,1); lzChanged(); return; } }
  const h=ray.intersectObject(skin,false)[0]; if(!h) return; const f=h.face, P=h.point;
  const v=[f.a,f.b,f.c].map(i=>[i,(posA.getX(i)-P.x)**2+(posA.getY(i)-P.y)**2+(posA.getZ(i)-P.z)**2]).sort((a,b)=>a[1]-b[1])[0][0];
  const near=LOC.pts.findIndex(q=>Math.hypot(q.p[0]-P.x,q.p[1]-P.y,q.p[2]-P.z)<0.02); if(near>=0){ LOC.pts.splice(near,1); lzChanged(); return; }
  if(LOC.pts.length>=24) LOC.pts.shift();
  const n=f.normal.clone().normalize(); LOC.pts.push({v:lzMirror(v),k:LOC.tap,p:[P.x+n.x*0.003,P.y+n.y*0.003,P.z+n.z*0.003]}); lzChanged(); }
// 3D: χωρίς βλάβη (κρατάμε τα σημάδια)
function lzNeutral(){ musLabs.clear(); G.path.clear(); dynLabs.clear(); pulse=[]; MUSC.forEach(info=>info.parts.forEach(p=>setMat(p,0))); NG.forEach((g,i)=>{ nervGeo.groups[i].materialIndex=0; });
  D.forEach(o=>ROOT[o.id].meshes.forEach(m=>{ m.material=nerveM; })); LESN=new Uint8Array(posA.count); paint(); }
function lzShow(key,fly){ LOC.on3d=key; lesApply(key,fly?1:2); LES='l:'; LMODE='loc'; setHash('loc'); }
function lzNow(R){ nowEl.hidden=false; nowEl.dataset.idx=-1; document.getElementById('nowAgain').hidden=true; const top=R&&R[0];
  nowTxt.innerHTML=`<b>🧭 ${esc(tx('lzTab'))}</b> · `+(top?`${esc(lesTitle(LOC.on3d||top.key))} · ${tx('lzFit',Math.round((R.find(r=>r.key===LOC.on3d)||top).fit*100))}`:`<i>${esc(tx('lzNowNone'))}</i>`)+(LOC.tap!=='off'?` · <i>${esc(tx('lzTapHint'))}</i>`:''); }
function lzChanged(keep){ const R=lzRank();
  if(!keep){ if(R[0]){ if(R[0].key!==LOC.on3d) lzShow(R[0].key,false); } else if(LOC.on3d){ LOC.on3d=null; lzNeutral(); } }
  locMarks(); lzRender(R); lzNow(R); }
function locShow(){ if(typeof romOff==='function') romOff(); if(PLAY) endPlay(); orgUnpick(); clearAttach(); HOLD=[]; nervClear();
  LES='l:'; LMODE='loc'; setHash('loc'); lesBtn.setAttribute('aria-pressed','true'); LOC.on3d=null; caseNeutral(); lzChanged(); }
function lzRender(R){ if(LMODE!=='loc'||!LES||LES[0]!=='l') return; const el=document.getElementById('detail'), M=tx('lzM'), RF=tx('lzR'), S=tx('lzS'), EX=tx('lzEx'), TY=tx('lzTy');
  R=R||lzRank(); const pro=isPro(), sc=el.scrollTop;
  const chip=mv=>{ const s=LOC.m[mv[0]]||''; return `<button type="button" class="lz-c${LOC.flash==='m:'+mv[0]?' lz-flash':''}" data-mv="${mv[0]}" data-s="${s}" aria-label="${esc(lzCap(M[mv[0]]))}: ${esc(tx(s==='w'?'lzW':s==='n'?'lzN':'lzU'))}">${esc(lzCap(M[mv[0]]))}</button>`; };
  const rfRow=rf=>{ const k=rf[0], cur=LOC.r[k]; return `<div class="lz-rf${LOC.flash==='r:'+k?' lz-flash':''}"><span>${esc(lzCap(RF[k]))}</span><span class="b">${['d','n','u'].map(s=>`<button type="button" class="lz-r" data-rf="${k}" data-v="${s}" aria-pressed="${cur===s}" aria-label="${esc(lzCap(RF[k]))}: ${esc(tx('lzR'+s+'T'))}">${esc(tx('lzR'+s))}</button>`).join('')}</span></div>`; };
  const pts=LOC.pts.length?`<ol class="lz-pts">${LOC.pts.map((p,i)=>`<li class="${p.k}"><span>${esc(tx('lzPt',i+1))}: ${esc(lzPtNm(p))} · ${esc(tx(p.k==='numb'?'lzTapN':'lzTapO'))}</span><button type="button" class="lz-px" data-i="${i}" aria-label="✕ ${esc(tx('lzPt',i+1))}">✕</button></li>`).join('')}</ol>`:`<p class="lz-h">${esc(tx('lzNoPts'))}</p>`;
  let res='';
  if(!lzPos()) res=`<p class="lz-h">${esc(tx('lzNeed'))}</p>`;
  else if(!R.length) res=`<p class="lz-none">${esc(tx('lzNoFit'))}</p>`;
  else { const it=(r,i)=>{ const [k,id]=r.key.split(':'), pc=Math.round(r.fit*100), good=r.good.map(lzItNm), tests=(k==='n'||k==='r')&&window.STX?stFor(k,id).slice(0,3):[];
      return `<div class="lz-it${i===0?' lz-first':''}"><div class="lz-top"><div><span class="lz-ty">${esc(TY[k])}</span><b>${i+1}. ${esc(lesTitle(r.key))}</b></div><span class="lz-pc">${pc}%</span></div>
      <span class="prg-bar lz-bar"><i style="width:${pc}%"></i></span>
      ${good.length?`<p class="lz-g">✓ <b>${esc(tx('lzGood'))}</b> ${esc(good.join(tx('sep')))}</p>`:''}
      ${r.bad.length?`<ul class="lz-b">${r.bad.map(b=>`<li>✗ ${esc(lzBadTx(b))}</li>`).join('')}</ul>`:''}
      <div class="st-ls"><button type="button" class="st-l lz-show" data-k="${r.key}" aria-pressed="${LOC.on3d===r.key}">${esc(tx('lzShow'))}</button><button type="button" class="st-l lz-sim" data-k="${r.key}">${esc(tx('lzSim'))}</button>${tests.map(t=>`<button type="button" class="st-l stc" data-st="${t}">🧪 ${esc(stT(t)[0])}</button>`).join('')}</div></div>`; };
    const nx=pro?lzNext(R):null;
    res=(pro?R:R.slice(0,1)).map(it).join('')+(!pro&&R.length>1?`<button type="button" class="lz-lock" id="lzLock">🔒 ${esc(tx('lzLock'))} <span>(+${R.length-1})</span></button>`:'')
      +(nx?`<div class="lz-next"><span>💡 ${esc(tx('lzNext',lesTitle(nx.a),lesTitle(nx.b),nx.t==='m'?lzCap(M[nx.k]):lzCap(RF[nx.k])))}</span><button type="button" class="st-l" id="lzGo" data-f="${nx.t}:${nx.k}">${esc(tx('lzGo'))}</button></div>`:''); }
  el.innerHTML=lesHead()+`<p class="lz-intro">${esc(tx('lzIntro'))}</p>
  <div class="lz-ex"><span class="lbl">${esc(tx('lzExH'))}</span>${Object.keys(LZ_EX).map(k=>`<button type="button" class="st-o lz-e" data-e="${k}">${esc(EX[k])}</button>`).join('')}<button type="button" class="st-o lz-clr" id="lzClr">↺ ${esc(tx('lzClear'))}</button></div>
  <div class="lz-res" id="lzRes"><h4>${esc(tx('lzRes'))}</h4>${res}</div>
  <section class="lz-sec"><h4>${esc(tx('lzStr'))}</h4><p class="lz-h">${esc(tx('lzStrH'))}</p>
   <div class="lbl">${esc(tx('lzUL'))}</div><div class="lz-cs">${LZ_MV.slice(0,LZ_NUL).map(chip).join('')}</div>
   <div class="lbl">${esc(tx('lzLL'))}</div><div class="lz-cs">${LZ_MV.slice(LZ_NUL).map(chip).join('')}</div></section>
  <section class="lz-sec"><h4>${esc(tx('lzSens'))}</h4><p class="lz-h">${esc(tx('lzSensH'))}</p>
   <div class="lz-tap" role="group">${[['numb','lzTapN'],['ok','lzTapO'],['off','lzTapX']].map(([k,t])=>`<button type="button" data-t="${k}" aria-pressed="${LOC.tap===k}"><i class="${k}"></i>${esc(tx(t))}</button>`).join('')}</div>${pts}</section>
  <section class="lz-sec"><h4>${esc(tx('lzRefl'))}</h4><p class="lz-h">${esc(tx('lzRflH'))}</p>${LZ_RF.map(rfRow).join('')}</section>
  <section class="lz-sec"><h4>${esc(tx('lzOther'))}</h4><div class="lz-cs">${LZ_SG.map(k=>`<button type="button" class="lz-c lz-s" data-sg="${k}" data-s="${LOC.s[k]?'w':''}" aria-pressed="${!!LOC.s[k]}">${esc(S[k])}</button>`).join('')}</div></section>
  <div class="les-lg">${lesLegend().replace(/^<div class="les-lg">|<\/div>$/g,'')}<span><i style="background:#ff2d78;border-radius:50%"></i>${esc(tx('lzTapN'))}</span><span><i style="background:#1f9d55;border-radius:50%"></i>${esc(tx('lzTapO'))}</span></div>
  <p class="st-n">${esc(tx('lzSide'))} ${esc(tx('lzDisc'))}</p>`;
  el.scrollTop=sc; LOC.flash=null; lesWire(el);
  el.querySelectorAll('.lz-c[data-mv]').forEach(b=>b.onclick=()=>{ const k=b.dataset.mv, s=LOC.m[k]; if(!s) LOC.m[k]='w'; else if(s==='w') LOC.m[k]='n'; else delete LOC.m[k]; lzChanged(); });
  el.querySelectorAll('.lz-r').forEach(b=>b.onclick=()=>{ const k=b.dataset.rf, v=b.dataset.v; if(LOC.r[k]===v) delete LOC.r[k]; else LOC.r[k]=v; lzChanged(); });
  el.querySelectorAll('.lz-s').forEach(b=>b.onclick=()=>{ const k=b.dataset.sg; if(LOC.s[k]) delete LOC.s[k]; else LOC.s[k]=1; lzChanged(); });
  el.querySelectorAll('.lz-tap button').forEach(b=>b.onclick=()=>{ LOC.tap=b.dataset.t; lzRender(); lzNow(lzRank()); if(LOC.tap!=='off'&&innerWidth<=700) document.getElementById('viewer').scrollIntoView({block:'start',behavior:RM?'auto':'smooth'}); });
  el.querySelectorAll('.lz-px').forEach(b=>b.onclick=()=>{ LOC.pts.splice(+b.dataset.i,1); lzChanged(); });
  el.querySelectorAll('.lz-e').forEach(b=>b.onclick=()=>{ const e=LZ_EX[b.dataset.e]; LOC.m=Object.assign({},e.m); LOC.r=Object.assign({},e.r||{}); LOC.s=Object.assign({},e.s||{}); LOC.pts=[]; lzChanged(); const r=document.getElementById('lzRes'); if(r) r.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'}); });
  el.querySelector('#lzClr').onclick=()=>{ LOC.m={}; LOC.r={}; LOC.s={}; LOC.pts=[]; lzChanged(); };
  el.querySelectorAll('.lz-show').forEach(b=>b.onclick=()=>{ lzShow(b.dataset.k,true); lzChanged(true); if(innerWidth<=700) document.getElementById('viewer').scrollIntoView({block:'start',behavior:RM?'auto':'smooth'}); });
  el.querySelectorAll('.lz-sim').forEach(b=>b.onclick=()=>{ locHide(); lesApply(b.dataset.k); });
  const lk=el.querySelector('#lzLock'); if(lk) lk.onclick=()=>paywall('loc',{h:'loc'});
  const go=el.querySelector('#lzGo'); if(go) go.onclick=()=>{ LOC.flash=go.dataset.f; lzRender(); const f=el.querySelector('.lz-flash'); if(f) f.scrollIntoView({block:'center',behavior:RM?'auto':'smooth'}); }; }
window.locShow=locShow;
window.__loc={LOC,vOf:(id,i)=>{ const li=IDS.indexOf(id), L=[]; for(let v=0;v<posA.count;v++) if(LAB[v]===li&&posA.getX(v)>0.001) L.push(v); return L[Math.floor((i||0.5)*L.length)]; },scr:v=>{ const p=new THREE.Vector3(posA.getX(v),posA.getY(v),posA.getZ(v)); skin.updateMatrixWorld(); p.project(camera); const r=renderer.domElement.getBoundingClientRect(); return [r.left+(p.x+1)/2*r.width, r.top+(1-p.y)/2*r.height]; },look:v=>{ const c=new THREE.Vector3(posA.getX(v),posA.getY(v),posA.getZ(v)); flyTo(c,c.clone().add(new THREE.Vector3(0.25,0.05,0.6))); },rank:lzRank,score:lzScore,ex:k=>{ const e=LZ_EX[k]; LOC.m=Object.assign({},e.m); LOC.r=Object.assign({},e.r||{}); LOC.s=Object.assign({},e.s||{}); LOC.pts=[]; return lzRank().map(r=>[r.key,Math.round(r.fit*100)]); },tapV:(v,k)=>{ LOC.pts.push({v:lzMirror(v),k:k||'numb',p:[posA.getX(v),posA.getY(v),posA.getZ(v)]}); lzChanged(); return lzRank().map(r=>[r.key,Math.round(r.fit*100)]); }};

/* ================= 11ζ. Εύρος κίνησης αρθρώσεων: ρυθμιστικό γωνίας και οι μύες που δουλεύουν ================= */
// Φυσιολογικό εύρος: AAOS (Greene & Heckman 1994). Μύες: ROMMS.
// [κλειδί, άρθρωση, κίνηση, μέγιστη γωνία, στάση(γωνία), όψη, κέντρο, [[κανόνας μυός, από μοίρες]], αξονική;, σημείωση]
const RX=(a)=>a.map(([r,f])=>[r,f||0]);
const ROMS=[
 ['sh_flex','sh','flex',180,a=>({sh:[-a]}),'side',ARM.S,RX([[/^Δελτοειδής – κλειδική/],[/^Μείζων θωρακικός – κλειδική/],[/^Κορακοβραχιόνιος/],[/^Δικέφαλος βραχιόνιος/],[/^Πρόσθιος οδοντωτός/,60],[/^Τραπεζοειδής – (κατιούσα|ανιούσα)/,60]]),0,'shFlex'],
 ['sh_ext','sh','ext',60,a=>({sh:[a]}),'side',ARM.S,RX([[/^Πλατύς ραχιαίος/],[/^Μείζων στρογγύλος/],[/^Δελτοειδής – ακανθική/],[/^Τρικέφαλος βραχιόνιος – μακρά/]]),0,''],
 ['sh_abd','sh','abd',180,a=>({sh:[0,0,a]}),'front',ARM.S,RX([[/^Υπερακάνθιος/],[/^Δελτοειδής – ακρωμιακή/],[/^Πρόσθιος οδοντωτός/,30],[/^Τραπεζοειδής – (κατιούσα|ανιούσα)/,30]]),0,'shAbd'],
 ['sh_add','sh','add',30,a=>({sh:[-25*a/30,0,-a]}),'front',ARM.S,RX([[/^Μείζων θωρακικός/],[/^Πλατύς ραχιαίος/],[/^Μείζων στρογγύλος/],[/^Κορακοβραχιόνιος/]]),0,'shAdd'],
 ['sh_hab','sh','hab',45,a=>({sh:[0,a,90]}),'top',ARM.S,RX([[/^Δελτοειδής – ακανθική/],[/^Τραπεζοειδής – εγκάρσια/],[/ρομβοειδής$/]]),0,'shHor'],
 ['sh_had','sh','had',135,a=>({sh:[0,-a,90]}),'top',ARM.S,RX([[/^Μείζων θωρακικός – (κλειδική|στερνοπλευρική)/],[/^Δελτοειδής – κλειδική/],[/^Πρόσθιος οδοντωτός/]]),0,'shHor'],
 ['sh_er','sh','er',90,a=>({el:[-90],sh:[0,a]}),'front',ARM.S,RX([[/^Υπακάνθιος/],[/^Ελάσσων στρογγύλος/],[/^Δελτοειδής – ακανθική/]]),0,'shRot'],
 ['sh_ir','sh','ir',70,a=>({el:[-90],sh:[0,-a]}),'front',ARM.S,RX([[/^Υποπλάτιος/],[/^Μείζων θωρακικός/],[/^Πλατύς ραχιαίος/],[/^Μείζων στρογγύλος/],[/^Δελτοειδής – κλειδική/]]),0,'shRot'],
 ['sg_el','sg','elev',30,a=>({sh:sgT(a,-a*0.1)}),'back',[0.1,1.34,-0.06],RX([[/^Τραπεζοειδής – κατιούσα/],[/^Ανελκτήρας της ωμοπλάτης/],[/ρομβοειδής$/]]),0,'sgSc'],
 ['sg_dep','sg','dep',10,a=>({sh:sgT(-a,0)}),'back',[0.1,1.34,-0.06],RX([[/^Τραπεζοειδής – ανιούσα/],[/^Πλατύς ραχιαίος/],[/^Ελάσσων θωρακικός/],[/^Υποκλείδιος/]]),0,'sgSc'],
 ['sg_pro','sg','prot',25,a=>({sh:sgT(0,a)}),'back',[0.1,1.34,-0.06],RX([[/^Πρόσθιος οδοντωτός/],[/^Ελάσσων θωρακικός/]]),0,'sgSc'],
 ['sg_ret','sg','retr',15,a=>({sh:sgT(0,-a)}),'back',[0.1,1.34,-0.06],RX([[/^Τραπεζοειδής – εγκάρσια/],[/ρομβοειδής$/],[/^Τραπεζοειδής – ανιούσα/]]),0,'sgSc'],
 ['el_flex','el','flex',150,a=>({el:[-a]}),'side',ARM.E,RX([[/^Βραχιόνιος$/],[/^Δικέφαλος βραχιόνιος/],[/^Βραχιονοκερκιδικός/],[/^Στρογγύλος πρηνιστής/]]),0,''],
 ['el_ext','el','extf',150,a=>({el:[-(150-a)]}),'side',ARM.E,RX([[/^Τρικέφαλος βραχιόνιος/],[/^Αγκωνιαίος/]]),0,'fromFlex'],
 ['fa_pron','fa','pron',80,a=>({el:[-90,-80-a]}),'fa',[0.23,1.1,0.12],RX([[/^Στρογγύλος πρηνιστής/],[/^Τετράγωνος πρηνιστής/]]),0,'faMid'],
 ['fa_sup','fa','sup',80,a=>({el:[-90,a-80]}),'fa',[0.23,1.1,0.12],RX([[/^Υπτιαστής/],[/^Δικέφαλος βραχιόνιος/]]),0,'faMid'],
 ['wr_flex','wr','flex',80,a=>({wr:[-a]}),'side',ARM.W,RX([[/^Κερκιδικός καμπτήρας καρπού/],[/^Ωλένιος καμπτήρας καρπού/],[/^Μακρός παλαμικός/],[/^Επιπολής καμπτήρας των δακτύλων/],[/^Εν τω βάθει καμπτήρας των δακτύλων/]]),0,''],
 ['wr_ext','wr','ext',70,a=>({wr:[a]}),'side',ARM.W,RX([[/^Μακρός κερκιδικός εκτείνων/],[/^Βραχύς κερκιδικός εκτείνων/],[/^Ωλένιος εκτείνων τον καρπό/],[/^Εκτείνων τους δακτύλους$/]]),0,''],
 ['wr_rd','wr','rd',20,a=>({wr:[0,0,a]}),'front',ARM.W,RX([[/^Κερκιδικός καμπτήρας καρπού/],[/^(Μακρός|Βραχύς) κερκιδικός εκτείνων/],[/^Μακρός απαγωγός του αντίχειρα/],[/^Βραχύς εκτείνων τον αντίχειρα/]]),0,''],
 ['wr_ud','wr','ud',30,a=>({wr:[0,0,-a]}),'front',ARM.W,RX([[/^Ωλένιος καμπτήρας καρπού/],[/^Ωλένιος εκτείνων τον καρπό/]]),0,''],
 ['mcp_flex','mcp','flex',90,a=>({dg:{mcp:a}}),'hand',[0.265,0.78,0.05],RX([[/^(Επιπολής|Εν τω βάθει) καμπτήρας των δακτύλων$/],[/μεσόστεος \(χεριού\)$/],[/^Βραχύς καμπτήρας του μικρού δακτύλου \(χεριού\)/]]),0,''],
 ['mcp_ext','mcp','ext',45,a=>({dg:{mcp:-a}}),'hand',[0.265,0.78,0.05],RX([[/^Εκτείνων τους δακτύλους$/],[/^Εκτείνων τον (δείκτη|μικρό δάκτυλο)/]]),0,''],
 ['pip_flex','pip','flex',100,a=>({dg:{mcp:0,pip:a}}),'hand',[0.265,0.78,0.05],RX([[/^Επιπολής καμπτήρας των δακτύλων$/],[/^Εν τω βάθει καμπτήρας των δακτύλων$/]]),0,''],
 ['dip_flex','dip','flex',90,a=>({dg:{mcp:0,dip:a}}),'hand',[0.265,0.78,0.05],RX([[/^Εν τω βάθει καμπτήρας των δακτύλων$/]]),0,''],
 ['cmc_flex','cmc','flex',15,a=>({th:[0,0,-a]}),'hand',[0.3,0.84,0.05],RX([[/^Βραχύς καμπτήρας του αντίχειρα/],[/^Αντιθετικός του αντίχειρα/]]),0,''],
 ['cmc_ext','cmc','ext',20,a=>({th:[0,0,a]}),'hand',[0.3,0.84,0.05],RX([[/^(Μακρός|Βραχύς) εκτείνων τον αντίχειρα/],[/^Μακρός απαγωγός του αντίχειρα/]]),0,''],
 ['cmc_abd','cmc','abd',70,a=>({th:[30-a]}),'hand',[0.3,0.84,0.05],RX([[/^(Μακρός|Βραχύς) απαγωγός του αντίχειρα/]]),0,''],
 ['tmc_flex','tmc','flex',50,a=>({dg:{tm:a}}),'hand',[0.3,0.84,0.05],RX([[/^Βραχύς καμπτήρας του αντίχειρα/],[/^Μακρός καμπτήρας του αντίχειρα/]]),0,''],
 ['tip_flex','tip','flex',80,a=>({dg:{tm:0,ti:a}}),'hand',[0.3,0.84,0.05],RX([[/^Μακρός καμπτήρας του αντίχειρα/]]),0,''],
 ['hip_flex','hip','flex',120,a=>({hip:[-a],kn:[a*0.9]}),'side',LEG.H,RX([[/^Μείζων ψοΐτης/],[/^Λαγόνιος$/],[/^Ορθός μηριαίος/],[/^Ραπτικός/],[/^Τείνων την πλατεία/],[/^Κτενίτης/],[/^Μακρός προσαγωγός$/]]),0,'hipFlex'],
 ['hip_ext','hip','ext',30,a=>({hip:[a]}),'side',LEG.H,RX([[/^Μέγας γλουτιαίος/],[/^Δικέφαλος μηριαίος – μακρά/],[/^Ημιτενοντώδης/],[/^Ημιυμενώδης/],[/^Μέγας προσαγωγός/]]),0,''],
 ['hip_abd','hip','abd',45,a=>({hip:[0,0,a]}),'front',LEG.H,RX([[/^Μέσος γλουτιαίος/],[/^Μικρός γλουτιαίος/],[/^Τείνων την πλατεία/]]),0,''],
 ['hip_add','hip','add',30,a=>({hip:[0,0,-a]}),'front',LEG.H,RX([[/^(Μακρός|Βραχύς|Μέγας|Ελάχιστος) προσαγωγός$/],[/^Ισχνός/],[/^Κτενίτης/]]),0,'hipAdd'],
 ['hip_er','hip','er',45,a=>({hip:[0,a]}),'front',LEG.H,RX([[/^Απιοειδής/],[/^(Έσω|Έξω) θυροειδής/],[/^(Άνω|Κάτω) δίδυμος/],[/^Τετράγωνος μηριαίος/],[/^Μέγας γλουτιαίος/],[/^Ραπτικός/]]),0,''],
 ['hip_ir','hip','ir',45,a=>({hip:[0,-a]}),'front',LEG.H,RX([[/^Μικρός γλουτιαίος/],[/^Μέσος γλουτιαίος/],[/^Τείνων την πλατεία/],[/^(Μακρός|Βραχύς) προσαγωγός$/],[/^Κτενίτης/]]),0,''],
 ['kn_flex','kn','flex',135,a=>({kn:[a]}),'side',LEG.K,RX([[/^Ιγνυακός/],[/^Δικέφαλος μηριαίος/],[/^Ημιτενοντώδης/],[/^Ημιυμενώδης/],[/^Γαστροκνήμιος/],[/^Ισχνός/],[/^Ραπτικός/],[/^Πελματικός$/]]),0,'knFlex'],
 ['kn_ext','kn','extf',135,a=>({kn:[135-a]}),'side',LEG.K,RX([[/^Ορθός μηριαίος/],[/^(Έξω|Έσω|Μέσος) πλατύς/]]),0,'fromFlex'],
 ['kn_ir','kn','ir',15,a=>({hip:[-90],kn:[90,-a]}),'knr',[0.1,0.7,0.4],RX([[/^Ιγνυακός/],[/^Ημιτενοντώδης/],[/^Ημιυμενώδης/],[/^Ραπτικός/],[/^Ισχνός/]]),0,'knRot'],
 ['kn_er','kn','er',30,a=>({hip:[-90],kn:[90,a]}),'knr',[0.1,0.7,0.4],RX([[/^Δικέφαλος μηριαίος/]]),0,'knRot'],
 ['an_df','an','df',20,a=>({an:[-a]}),'side',LEG.A,RX([[/^Πρόσθιος κνημιαίος/],[/^Μακρός εκτείνων τον μεγάλο/],[/^Μακρός εκτείνων τους δακτύλους \(ποδιού\)/],[/^Τρίτος περονιαίος/]]),0,''],
 ['an_pf','an','pf',50,a=>({an:[a]}),'side',LEG.A,RX([[/^Γαστροκνήμιος/],[/^Υποκνημίδιος/],[/^Πελματικός$/],[/^Οπίσθιος κνημιαίος/],[/^(Μακρός|Βραχύς) περονιαίος/],[/^Μακρός καμπτήρας (των δακτύλων \(ποδιού\)|του μεγάλου)/]]),0,''],
 ['an_inv','an','inv',35,a=>({an:[0,0,-a]}),'front',LEG.A,RX([[/^Οπίσθιος κνημιαίος/],[/^Πρόσθιος κνημιαίος/],[/^Μακρός καμπτήρας (των δακτύλων \(ποδιού\)|του μεγάλου)/]]),0,''],
 ['an_ev','an','ev',15,a=>({an:[0,0,a]}),'front',LEG.A,RX([[/^(Μακρός|Βραχύς|Τρίτος) περονιαίος/],[/^Μακρός εκτείνων τους δακτύλους \(ποδιού\)/]]),0,''],
 ['mtp_flex','mtp','flex',45,a=>({hip:[-90],kn:[90],dg:{mtp:a}}),'toe',[0.1,0.46,0.47],RX([[/^Μακρός καμπτήρας του μεγάλου δακτύλου/],[/^Βραχύς καμπτήρας του μεγάλου δακτύλου/]]),0,''],
 ['mtp_ext','mtp','ext',70,a=>({hip:[-90],kn:[90],dg:{mtp:-a}}),'toe',[0.1,0.46,0.47],RX([[/^(Μακρός|Βραχύς) εκτείνων τον μεγάλο δάκτυλο/]]),0,''],
 ['neck_flex','neck','flex',45,a=>({neck:[a*0.75],head:[a*0.25]}),'side',[0,1.5,-0.02],RX([[/^Στερνοκλειδομαστοειδής/],[/^Μακρός τραχήλου/],[/^Μακρός κεφαλής/],[/^Πρόσθιος (σκαληνός|ορθός κεφαλής)/]]),1,''],
 ['neck_ext','neck','ext',45,a=>({neck:[-a*0.75],head:[-a*0.25]}),'side',[0,1.5,-0.02],RX([[/^Σπληνοειδής/],[/^Ημιακανθώδης (κεφαλής|τραχήλου)/],[/^Μακρότατος (κεφαλής|τραχήλου)/],[/^Τραπεζοειδής – κατιούσα/],[/οπίσθιος ορθός κεφαλής$/],[/^Άνω λοξός κεφαλής/]]),1,''],
 ['neck_lat','neck','lat',45,a=>({neck:[0,0,-a]}),'front',[0,1.5,-0.02],RX([[/σκαληνός$/],[/^Στερνοκλειδομαστοειδής/],[/^Σπληνοειδής/],[/^Ανελκτήρας της ωμοπλάτης/],[/^Τραπεζοειδής – κατιούσα/],[/μεσεγκάρσιοι τραχήλου$/]]),1,'latIpsi'],
 ['neck_rot','neck','rot',90,a=>({neck:[0,a*0.5],head:[0,a*0.5]}),'front',[0,1.5,-0.02],RX([[/^Στερνοκλειδομαστοειδής/],[/^Σπληνοειδής/],[/^Κάτω λοξός κεφαλής/],[/^Μείζων οπίσθιος ορθός κεφαλής/]]),1,'neckRot'],
 ['td_flex','tho','flex',35,a=>({tho:[a]}),'side',[0,1.25,-0.02],RX([[/^Ορθός κοιλιακός/],[/^(Έξω|Έσω) λοξός κοιλιακός/]]),1,''],
 ['td_ext','tho','ext',25,a=>({tho:[-a]}),'side',[0,1.25,-0.02],RX([[/^Λαγονοπλευρικός θώρακα/],[/^Μακρότατος θώρακα/],[/^Ακανθώδης θώρακα/],[/^Ημιακανθώδης θώρακα/],[/^Πολυσχιδής/]]),1,''],
 ['td_lat','tho','lat',25,a=>({tho:[0,0,-a]}),'front',[0,1.25,-0.02],RX([[/^(Έξω|Έσω) λοξός κοιλιακός/],[/^Λαγονοπλευρικός θώρακα/],[/^Μακρότατος θώρακα/],[/^Μεσεγκάρσιοι θώρακα/]]),1,'latIpsi'],
 ['td_rot','tho','rot',30,a=>({tho:[0,a]}),'front',[0,1.25,-0.02],RX([[/^(Έξω|Έσω) λοξός κοιλιακός/],[/^Ημιακανθώδης θώρακα/],[/^Πολυσχιδής/],[/^Στροφείς θώρακα/]]),1,'trRot'],
 ['lb_flex','lum','flex',50,a=>({lum:[a]}),'side',[0,1.06,-0.02],RX([[/^Ορθός κοιλιακός/],[/^(Έξω|Έσω) λοξός κοιλιακός/]]),1,''],
 ['lb_ext','lum','ext',15,a=>({lum:[-a]}),'side',[0,1.06,-0.02],RX([[/^Λαγονοπλευρικός οσφύος/],[/^Μακρότατος θώρακα/],[/^Πολυσχιδής/],[/^Τετράγωνος οσφυϊκός/]]),1,''],
 ['lb_lat','lum','lat',20,a=>({lum:[0,0,-a]}),'front',[0,1.06,-0.02],RX([[/^Τετράγωνος οσφυϊκός/],[/^(Έξω|Έσω) λοξός κοιλιακός/],[/^Λαγονοπλευρικός οσφύος/],[/οσφυϊκοί μεσεγκάρσιοι$/]]),1,'latIpsi'],
 ['lb_rot','lum','rot',5,a=>({lum:[0,a]}),'front',[0,1.06,-0.02],RX([[/^(Έξω|Έσω) λοξός κοιλιακός/],[/^Πολυσχιδής/]]),1,'trRot'],
 ['tr_flex','trunk','flex',85,a=>({trunk:[a]}),'side',[0,1.05,-0.02],RX([[/^Ορθός κοιλιακός/],[/^(Έξω|Έσω) λοξός κοιλιακός/]]),1,''],
 ['tr_ext','trunk','ext',40,a=>({trunk:[-a]}),'side',[0,1.05,-0.02],RX([[/^Λαγονοπλευρικός (θώρακα|οσφύος)/],[/^Μακρότατος θώρακα/],[/^Ακανθώδης/],[/^Πολυσχιδής/],[/^Τετράγωνος οσφυϊκός/],[/^Ημιακανθώδης θώρακα/]]),1,''],
 ['tr_lat','trunk','lat',45,a=>({trunk:[0,0,-a]}),'front',[0,1.05,-0.02],RX([[/^Τετράγωνος οσφυϊκός/],[/^(Έξω|Έσω) λοξός κοιλιακός/],[/^Λαγονοπλευρικός οσφύος/],[/οσφυϊκοί μεσεγκάρσιοι$|^Μεσεγκάρσιοι θώρακα/]]),1,'latIpsi'],
 ['tr_rot','trunk','rot',35,a=>({trunk:[0,a]}),'front',[0,1.05,-0.02],RX([[/^(Έξω|Έσω) λοξός κοιλιακός/],[/^Πολυσχιδής/],[/^Στροφείς/]]),1,'trRot']
];
// Φάσεις κατά Kapandji: [από, έως, κλειδί κειμένου]
const ROMPH={sh_flex:[[0,60,'f1'],[60,120,'f2'],[120,180,'f3']], sh_abd:[[0,90,'a1'],[90,150,'a2'],[150,180,'a3']]};
const ROMBY={}; ROMS.forEach(r=>{ ROMBY[r[0]]={key:r[0],j:r[1],m:r[2],max:r[3],pose:r[4],view:r[5],c:r[6],mus:r[7],ax:!!r[8],note:r[9],
  ph:ROMPH[r[0]]||null, list:r[7].map(([re,from])=>({from,infos:MUSC.filter(i=>re.test(i.name))})).filter(x=>x.infos.length)}; });
// ανταγωνιστές: οι μύες της αντίθετης κίνησης διατείνονται όσο προχωρά η κίνηση
const ROMANT={sh_flex:'sh_ext',sh_ext:'sh_flex',sh_hab:'sh_had',sh_had:'sh_hab',sh_er:'sh_ir',sh_ir:'sh_er',el_flex:'el_ext',el_ext:'el_flex',fa_pron:'fa_sup',fa_sup:'fa_pron',wr_flex:'wr_ext',wr_ext:'wr_flex',wr_rd:'wr_ud',wr_ud:'wr_rd',
 hip_flex:'hip_ext',hip_ext:'hip_flex',hip_abd:'hip_add',hip_add:'hip_abd',hip_er:'hip_ir',hip_ir:'hip_er',kn_flex:'kn_ext',kn_ext:'kn_flex',an_df:'an_pf',an_pf:'an_df',an_inv:'an_ev',an_ev:'an_inv',neck_flex:'neck_ext',neck_ext:'neck_flex',td_flex:'td_ext',td_ext:'td_flex',lb_flex:'lb_ext',lb_ext:'lb_flex',tr_flex:'tr_ext',tr_ext:'tr_flex',sh_add:'sh_abd',sg_el:'sg_dep',sg_dep:'sg_el',sg_pro:'sg_ret',sg_ret:'sg_pro',kn_ir:'kn_er',kn_er:'kn_ir',mcp_flex:'mcp_ext',mcp_ext:'mcp_flex',pip_flex:'mcp_ext',dip_flex:'mcp_ext',cmc_flex:'cmc_ext',cmc_ext:'cmc_flex',tmc_flex:'cmc_ext',tip_flex:'cmc_ext',mtp_flex:'mtp_ext',mtp_ext:'mtp_flex'};
const ROMANTX={sh_abd:/^Μείζων θωρακικός|^Πλατύς ραχιαίος|^Μείζων στρογγύλος|^Κορακοβραχιόνιος/};
Object.values(ROMBY).forEach(R=>{ const own=new Set(R.list.flatMap(x=>x.infos)); const o=ROMANT[R.key]&&ROMBY[ROMANT[R.key]];
  R.anti=[...new Set(o?o.list.flatMap(x=>x.infos):ROMANTX[R.key]?MUSC.filter(i=>ROMANTX[R.key].test(i.name)):[])].filter(i=>!own.has(i)); });
let ROM=null, romLast='sh_abd', ROMMV='act', ROMMINI=true;
// Κινητό: το πάνελ ανοίγει μικρό και διάφανο (κίνηση, «Παίξε», ρυθμιστικό, μοίρες), για να φαίνεται η κίνηση. Το βελάκι ανοίγει και κλείνει τα υπόλοιπα.
function romMini(on){ if(on!=null) ROMMINI=on; const m=!!ROM&&ROMMINI; document.body.classList.toggle('rmini',m); const b=document.getElementById('romMore');
  if(b){ b.textContent=m?'▴':'▾'; b.setAttribute('aria-expanded',!m); b.setAttribute('aria-label',tx(m?'shMore':'shLess')); b.title=b.getAttribute('aria-label'); }
  document.getElementById('detail').scrollTop=0; setTimeout(()=>{ if(typeof resize==='function') resize(); },40); }
window.romMini=romMini;
const romBtn=document.getElementById('romBtn');
function romOff(){ if(!ROM) return; if(ROM.raf) cancelAnimationFrame(ROM.raf); contrU.value=0; arthOn(null); G.skin.visible=ROM.skin; ROM=null; ROMMINI=true; romMini(); romBtn.setAttribute('aria-pressed','false'); applyPose({},1); updateRig(); musLabs.clear();
  MUSC.forEach(info=>info.parts.forEach(p=>setMat(p,0))); if(curId) paintMus(curId); }
function romExit(){ romOff(); setHash(window.currentRoot()||''); const c=window.currentRoot(); if(c) select(c); }
// η ετικέτα ακολουθεί τον μυ στην κίνηση: παίρνει την κίνηση της κορυφής του μυός που είναι πιο κοντά στο κέντρο του
const _lv=new THREE.Vector3(), _lw=new THREE.Vector3();
function labFollow(l){ const q=l.userData.p, p=q&&MU.info[q.gi]; if(!p||!p.cw) return; _lw.set(0,0,0); p.cw.forEach(([b,w])=>_lw.addScaledVector(_lv.copy(p.c).applyMatrix4(DM[b]),w)); l.position.copy(_lw); }
// κορμός: πόσες από τις μοίρες γίνονται σε κάθε περιοχή ή σε κάθε οσφυϊκό επίπεδο
const romLvT=(R,f)=>{ const n=x=>x.toLocaleString(LANG,{minimumFractionDigits:1,maximumFractionDigits:1})+'°', c=(l,x)=>`<span dir="ltr">${l} <b>${n(x)}</b></span>`;
  if(R.j==='trunk'){ const J=tx('romJ'), k=trK(R.m); return c(esc(J.tho),f*k)+c(esc(J.lum),f*(1-k)); }
  const O=LANG==='el'?'Ο':'L', S=LANG==='el'?'Ι':'S'; return [4,3,2,1,0].map(i=>c(`${O}${5-i}–${i?O+(6-i):S+1}`,f*TRL[R.m][0][i])).join(''); };
function romSet(a){ if(!ROM) return; const R=ROMBY[ROM.key], f=Math.max(0,Math.min(R.max,a)); a=Math.round(f); ROM.a=a; applyPose(R.pose(f),1); // η στάση με δεκαδικά (ομαλή κίνηση), οι ενδείξεις σε ακέραιες μοίρες
  updateRig(); contrU.value=R.max?f/R.max:0;
  const on=new Set(); R.list.forEach(x=>{ if(a>=x.from||!a&&!x.from) x.infos.forEach(i=>on.add(i)); });
  const anti=new Set(a>0?R.anti:[]);
  // οι ετικέτες ξαναφτιάχνονται μόνο όταν αλλάζουν οι μύες που δουλεύουν, όχι σε κάθε καρέ
  const sig=ROMMV+on.size+'/'+anti.size, lab=sig!==ROM.sig||musLabs.children.length!==ROM.nl; if(lab) musLabs.clear();
  MUSC.forEach(info=>{ const act=on.has(info), st=!act&&anti.has(info); info.parts.forEach(p=>{ const sd=R.ax||p.sg>=0; let mi=sd&&act?2:sd&&st?7:0; if(ROMMV==='none') mi=3; else if(ROMMV==='act'&&mi!==2&&mi!==7) mi=8; setMat(p,mi); });
    if(lab&&(act||st&&ROMMV!=='none')){ const p=info.parts.find(q=>q.sg>0)||info.parts[0]; const l=mkLabel(shortNm(info),'dim mus'+(st?' str':''),p.c); l.userData.p=p; musLabs.add(l); } });
  musLabs.children.forEach(labFollow);
  if(lab){ ROM.sig=sig; ROM.nl=musLabs.children.length; }
  arthUpd(f); if(typeof ligTension==='function'){ const lt=ROM.raf?Math.round(f/R.max*25)/25:f/R.max; if(lt!==ROM.lt){ ROM.lt=lt; ligTension(ROM.key,lt); } } const lv=document.getElementById('romLv'); if(lv) lv.innerHTML=romLvT(R,f); const el=document.getElementById('romDeg'); if(el) el.textContent=(R.m==='extf'?R.max-a:a)+'°'; // «από πλήρη κάμψη»: οι μοίρες κατεβαίνουν προς το 0
  const sl=document.getElementById('romSl'); if(sl){ if(+sl.value!==a) sl.value=a; sl.setAttribute('aria-valuetext',el?el.textContent:a+'°'); }
  document.querySelectorAll('#romList li').forEach(li=>li.classList.toggle('on',a>=+li.dataset.from));
  document.querySelectorAll('#romPh li').forEach((li,k,all)=>li.classList.toggle('on',a>=+li.dataset.f&&(a<+li.dataset.t||k===all.length-1&&a>=+li.dataset.t)&&!(a===0&&k>0))); }
function romShow(key){ if(LES) lesOff(); orgUnpick(); clearAttach(); if(PLAY) endPlay(); HOLD=[]; nervClear(); G.path.clear(); dynLabs.clear(); pulse=[]; nowEl.hidden=true;
  key=ROMBY[key]?key:romLast; romLast=key; const R=ROMBY[key]; if(ROM&&ROM.raf) cancelAnimationFrame(ROM.raf); ROM={key,a:0,skin:ROM&&ROM.skin!=null?ROM.skin:G.skin.visible}; G.skin.visible=false; romBtn.setAttribute('aria-pressed','true'); setHash('rom='+key);
  ['lyMus'].forEach(i=>{ const el=document.getElementById(i); if(!el.checked) el.click(); });
  const J=tx('romJ'), M=tx('romM'), el=document.getElementById('detail');
  const opts=[...new Set(ROMS.map(r=>r[1]))].map(j=>`<optgroup label="${esc(J[j])}">${ROMS.filter(r=>r[1]===j).map(r=>`<option value="${r[0]}"${r[0]===key?' selected':''}>${esc(J[j]+': '+M[r[2]])}</option>`).join('')}</optgroup>`).join('');
  const li=[]; R.list.forEach(x=>x.infos.forEach(i=>li.push({i,from:x.from}))); const seen=new Set();
  const rows=li.filter(o=>{ const k=o.i.nm; if(seen.has(k)) return false; seen.add(k); return true; }).map(o=>`<li data-from="${o.from}"><b>${esc(o.i.nm)}</b>${o.from?` <span class="from">${esc(tx('romFrom',o.from))}</span>`:''}<small>${o.i.roots.length?esc(rng(o.i.roots))+' · ':''}${esc(o.i.nerveT)}</small></li>`).join('');
  el.innerHTML=`<div class="les-h"><h3>📐 ${tx('romH')}</h3><button class="nb rom-more" id="romMore" type="button"></button><button class="nb" id="romX" aria-label="${esc(tx('lesExit'))}">✕</button></div>
  <label class="les-sel"><span>${tx('romPick')}</span><select id="romSel">${opts}</select></label>
  <div class="rom-g"><div class="rom-deg" id="romDeg" data-max="${R.m==='extf'?'→ 0°':'/ '+(ROMBAND[R.key]?ROMBAND[R.key]+'–':'')+R.max+'°'}">${R.m==='extf'?R.max:0}°</div><div class="rom-n">${tx('romNorm').replace('AAOS',ROMREF(R))}<b>${ROMNR[R.key]?ROMNR[R.key]:R.key.endsWith('_ext')&&R.m==='extf'?R.max+'° → 0°':'0–'+R.max+'°'}</b></div></div>
  <div class="rom-sl"><input type="range" id="romSl"${ROMBAND[R.key]?` class="band" style="--b:${100*ROMBAND[R.key]/R.max}%"`:''} min="0" max="${R.max}" value="0" step="1" aria-label="${esc(tx('romAngle'))}"><button class="vb" id="romPlay" type="button">${tx('romPlay')}</button></div>
  <div class="rom-src rom-ref">${esc(tx('pwSr',ROMRF[ROMRK(R)][1]))}</div>
  ${/^(trunk|lum)$/.test(R.j)?`<div class="rom-lv" id="romLv">${romLvT(R,0)}</div>`:''}<div class="rom-mv seg" id="romMv"><span>🦴 ${esc(tx('romMV'))}</span>${['act','none','all'].map(k=>`<button type="button" data-v="${k}" aria-pressed="${ROMMV===k}">${esc(tx('romMVo')[k])}</button>`).join('')}</div>
  ${R.ph?`<div class="lbl" style="margin-top:12px">${tx('romPhH')}</div><ol class="rom-ph" id="romPh">${R.ph.map(([f,t,k])=>`<li data-f="${f}" data-t="${t}"><b>${f}–${t}°</b> ${esc(tx('romPh')[k])}</li>`).join('')}</ol>`:''}
  ${arthHtml(key)}<div class="rom-lg"><span><i class="c"></i>${esc(tx('romLgC'))}</span>${R.anti.length?`<span><i class="s"></i>${esc(tx('romLgS'))}</span>`:''}</div><div class="lbl" style="margin-top:12px">${tx('romMus')}</div><ul class="rom-list" id="romList">${rows}</ul>${romMS(key)?`<p class="rom-src rom-ms">${esc(tx('pwSr',romMS(key)))}</p>`:''}
  ${R.anti.length?`<div class="lbl" style="margin-top:12px">🔵 ${esc(tx('romAnt'))}</div><ul class="rom-list rom-ant">${[...new Map(R.anti.map(i=>[i.nm.split(' – ')[0],i])).values()].map(i=>`<li><b>${esc(i.nm.split(' – ')[0])}</b><small>${i.roots.length?esc(rng(i.roots))+' · ':''}${esc(i.nerveT)}</small></li>`).join('')}</ul>`:''}
  ${R.note?`<div class="note"><span class="lbl">${tx('lblNote')}</span>${esc(tx('romN')[R.note])}</div>`:''}
  <p class="sysn rom-src">${esc(ROMRK(R)==='M'?tx('romSrcTR'):ROMRK(R)==='G'?tx('romSrcNR'):ROMRK(R)==='N'?tx('romSrcSG'):romNoMus(key,tx('romSrc')))}</p>`;
  el.querySelector('#romX').onclick=romExit; el.querySelector('#romMore').onclick=()=>{ if(window.detFull) window.detFull(false); romMini(!ROMMINI); }; romMini(); el.querySelector('#romSel').onchange=e=>romShow(e.target.value);
  el.querySelector('#romMv').onclick=e=>{ const b=e.target.closest('button'); if(!b||!ROM) return; ROMMV=b.dataset.v; el.querySelectorAll('#romMv button').forEach(x=>x.setAttribute('aria-pressed',x===b)); romSet(ROM.a); };
  arthOn(key);
  const sl=el.querySelector('#romSl'); sl.oninput=()=>{ if(ROM.raf){ cancelAnimationFrame(ROM.raf); ROM.raf=0; romPlayBtn(); } romSet(+sl.value); };
  el.querySelector('#romPlay').onclick=()=>{ if(ROM.raf){ cancelAnimationFrame(ROM.raf); ROM.raf=0; romPlayBtn(); return; } const t0=performance.now(), T=Math.max(2.4,R.max/45);
    const st=()=>{ if(!ROM) return; const u=((performance.now()-t0)/1000)/T; if(u>=1){ romSet(0); ROM.raf=0; romPlayBtn(); return; } romSet(R.max*(u<0.5?(1-Math.cos(u*2*Math.PI))/2:(1-Math.cos(u*2*Math.PI))/2)); ROM.raf=requestAnimationFrame(st); };
    ROM.raf=requestAnimationFrame(st); romPlayBtn(); };
  romSet(0); romCam(); }
function romCam(){ if(!ROM) return; const key=ROM.key, R=ROMBY[key], a=ROM.a;
  const dir=v3(R.view==='side'?[1,0.12,0.15]:R.view==='top'?[0.35,1,0.45]:R.view==='fa'?[0.75,0.75,0.8]:R.view==='back'?[0.45,0.1,-1]:R.view==='hand'?[0.8,0.15,0.6]:R.view==='toe'?[-1,0.35,0.5]:R.view==='knr'?[0.35,0.6,1]:[0.25,0.12,1]).normalize(); let c=v3(R.c), dist=R.ax?1.3:R.view==='hand'||R.view==='toe'?0.42:(/^(sh|sg|hip|kn_[ie]r)/.test(key)?1.25:0.85);
  if(document.body.classList.contains('mob')) ({c,dist}=romFit(R,c,dir,dist));
  romSet(a); flyTo(c,c.clone().addScaledVector(dir,dist)); }
// Κινητό: η κάμερα στέκεται εκεί που χωρά όλη η κίνηση, από την αρχή ως το τέλος (άκρα του μέλους σε 5 γωνίες), στο ελεύθερο κομμάτι της οθόνης
const ROMPT={sg:[['shR',ARM.S],['elR',ARM.E],['trunk',[-0.03,1.2,-0.08]],['head',[0,1.58,-0.05]]], hand:[['wrR',ARM.W],['g23R',[0.309,0.7415,0.085]],['g12R',[0.322,0.8,0.071]],['g53R',[0.222,0.756,0.081]]], toe:[['anR',[0.09,0.08,-0.02]],['ht1R',[0.12,0.012,0.13]]], arm:[['shR',ARM.S],['elR',ARM.E],['wrR',ARM.W],['fiR',[0.262,0.71,0.03]]], leg:[['hipR',LEG.H],['knR',LEG.K],['anR',LEG.A],['anR',[0.09,0.01,0.14]]], neck:[['head',[0,1.74,-0.02]],['trunk',[0.17,1.4,-0.02]],['trunk',[-0.17,1.4,-0.02]]], trunk:[['head',[0,1.74,-0.02]],['root',[0.12,0.85,-0.02]],['root',[-0.12,0.85,-0.02]],['root',[0,0.9,-0.17]]]};
const ROMPJ={sg:['sg',0],mcp:['hand',0],pip:['hand',0],dip:['hand',0],cmc:['hand',0],tmc:['hand',0],tip:['hand',0],mtp:['toe',0],sh:['arm',0],el:['arm',0],fa:['arm',1],wr:['arm',2],hip:['leg',0],kn:['leg',0],an:['leg',2],neck:['neck',0],trunk:['trunk',0],tho:['trunk',0],lum:['trunk',0]};
function romFit(R,c,dir,min){ const [g,n]=ROMPJ[R.j], P=[], q=new THREE.Vector3();
  for(let k=0;k<5;k++){ applyPose(R.pose(R.max*k/4),1); updateRig(); ROMPT[g].slice(n).forEach(([b,p])=>P.push(v3(p).applyMatrix4(DM[b]).sub(c))); }
  if(R.j==='sh') P.push(v3([0.02,1.42,0.05]).sub(c)); // στον ώμο φαίνεται και το στέρνο, όχι μόνο το χέρι
  const rt=new THREE.Vector3(0,1,0).cross(dir).normalize(), up=dir.clone().cross(rt), X=P.map(p=>p.dot(rt)), Y=P.map(p=>p.dot(up)), mid=A=>(Math.min(0,...A)+Math.max(0,...A))/2, mx=mid(X), my=mid(Y);
  const w=viewerEl.clientWidth||1, h=viewerEl.clientHeight||1, t=Math.tan(THREE.MathUtils.degToRad(camera.fov/2)), tx=t*w/h*0.92, ty=t*Math.max(0.5,(h-250)/h); let d=min*1.3;
  P.forEach((p,i)=>{ d=Math.max(d,p.dot(dir)+Math.max(Math.abs(X[i]-mx)/tx,Math.abs(Y[i]-my)/ty)); });
  return {c:q.copy(c).addScaledVector(rt,mx).addScaledVector(up,my),dist:Math.min(4,d)}; }
// κινήσεις και μοίρες κάθε μυός (από τον πίνακα εύρους κίνησης)
// εύρος που δείχνει το πάνελ, όπου το μοντέλο σταματά νωρίτερα από το όριο της βιβλιογραφίας (στερνοκλειδική, Neumann)
const ROMNR={sg_el:'≈ 45°',sg_dep:'≈ 10°',sg_pro:'15–30°',sg_ret:'15–30°',neck_rot:'75–90°'};
// κινήσεις με εύρος αντί για μία τιμή: από πόσες μοίρες αρχίζει το φυσιολογικό τέλος (χρωματιστή ζώνη στο ρυθμιστικό)
const ROMBAND={neck_rot:75};
// [σύντομη, πλήρης] πηγή των μοιρών κάθε κίνησης
const ROMRF={A:['AAOS','AAOS (Greene & Heckman, 1994)'],N:['Neumann','Neumann, Kinesiology of the Musculoskeletal System'],M:['Muscolino','Muscolino, Manual Therapy for the Low Back and Pelvis, 2015'],G:['Magee, Neumann','Magee, Sueki & Chepeha 2011 · Neumann']};
// πηγές για τους μύες: κάθε λίστα ελέγχθηκε στη σελίδα που αναφέρεται (βλ. BOOKS στο js/sources.js)
const ROMMS=[[/^sh_abd$/,'Neumann (Shoulder Complex) · Bagg & Forrest 1986 · StatPearls (Shoulder)'],[/^sh_add$/,'StatPearls (Shoulder)'],[/^wr_rd$/,'Neumann (Wrist)'],[/^hip_(flex|ir)$/,'Neumann (Hip)'],[/^sg_/,'StatPearls (Scapula) · StatPearls (Shoulder)'],[/^kn_[ie]r$/,'Kinetic Anatomy'],
 [/^(mcp|pip|dip)_/,'OpenStax (Upper Limb) · StatPearls (Hand Flexors) · WSU (Hand)'],[/^(cmc|tmc|tip)_/,'WSU (Hand) · OpenStax (Upper Limb) · Thompson (Thumb)'],[/^mtp_/,'StatPearls (Foot Muscles)'],[/^(td|tr|lb)_(ext|lat|rot)$/,'StatPearls (Back) · Kenhub (Back Muscles) · Kenhub (Trunk) · OpenStax (Trunk)'],[/^(td|tr|lb)_flex$/,'Kenhub (Trunk)'],
 [/^sh_/,'StatPearls (Shoulder) · StatPearls (Scapula) · Brookbush (Shoulder)'],[/^el_flex$/,'OpenStax (Upper Limb) · Radiopaedia (Pronator Teres)'],[/^(el|fa)_/,'OpenStax (Upper Limb)'],[/^wr_(flex|ext)$/,'OpenStax (Upper Limb) · Thompson (Hand)'],[/^wr_ud$/,'Neumann (Wrist) · OpenStax (Upper Limb)'],
 [/^hip_(ext|abd|add)$/,'Neumann (Hip)'],[/^hip_er$/,'Neumann (Hip) · OpenStax (Lower Limb)'],[/^kn_/,'Kinetic Anatomy · OpenStax (Lower Limb)'],[/^an_(inv|ev)$/,'Kenhub (Leg) · WSU (Ankle) · Brookbush (Ankle)'],[/^an_/,'Kenhub (Leg) · WSU (Ankle)'],
 [/^neck_flex$/,'Kenhub (Neck)'],[/^neck_ext$/,'Kenhub (Back Muscles) · Kenhub (Semispinalis) · Kenhub (Suboccipital) · Kenhub (Trapezius)'],[/^neck_lat$/,'Kenhub (Neck) · Kenhub (Back Muscles) · Kenhub (Levator) · Kenhub (Trapezius)'],[/^neck_rot$/,'Kenhub (Neck) · Kenhub (Back Muscles) · Kenhub (Suboccipital)']];
const romMS=k=>(ROMMS.find(e=>e[0].test(k))||[])[1]||'', romNoMus=(k,t)=>romMS(k)?(t.match(/[^.。]+[.。]?/g)||[t]).filter(x=>!/Kendall/.test(x)).join('').trim():t;
const ROMRK=R=>R.key==='neck_rot'?'G':R.j==='sg'||/^kn_[ie]r$/.test(R.key)?'N':/^(tho|lum|trunk)$/.test(R.j)?'M':'A', ROMREF=R=>ROMRF[ROMRK(R)][0];
function romChips(info){ const J=tx('romJ'), M=tx('romM'), out=[]; const src=new Set();
  ROMS.forEach(r=>{ const R=ROMBY[r[0]]; let from=null; R.list.forEach(x=>{ if(x.infos.includes(info)&&(from==null||x.from<from)) from=x.from; }); if(from==null) return;
    src.add(ROMREF(R)); const rngTxt=R.m==='extf'?R.max+'° → 0°':from+'–'+R.max+'°'; out.push(`<button type="button" class="romc" data-k="${R.key}">${esc(J[R.j]+': '+M[R.m])} <b>${rngTxt}</b></button>`); });
  return out.length?`<div class="romm cx-rom"><span class="lbl">📐 ${esc(tx('romMusH').replace('AAOS',[...src].join(', ')))}</span>${out.join('')}</div>`:''; }
/* ================= 11ζ2. Αρθροκινηματική: κύλιση και ολίσθηση των αρθρικών επιφανειών, θέσεις ανάπαυσης και κλειδώματος, θυλακικό πρότυπο ================= */
// Πηγές: Neumann (Kinesiology of the Musculoskeletal System), Kaltenborn (κανόνας κυρτού–κοίλου), Magee (θέσεις, θυλακικά πρότυπα).
// [κινούμενη επιφάνεια, σταθερή, 1 = κινείται η κυρτή (αντίθετες κατευθύνσεις) / 0 = κινείται η κοίλη (ίδια κατεύθυνση), κύλιση, ολίσθηση]
const ARTH={
 sh_flex:['hh','gl',1,'spin','postinf'], sh_ext:['hh','gl',1,'spin','ant'], sh_abd:['hh','gl',1,'up','down'], sh_hab:['hh','gl',1,'post','ant'], sh_had:['hh','gl',1,'ant','post'], sh_er:['hh','gl',1,'post','ant'], sh_ir:['hh','gl',1,'ant','post'],
 el_flex:['tn','tr',0,'ant','ant'], el_ext:['tn','tr',0,'post','post'], fa_pron:['un','uh',0,'palm','palm'], fa_sup:['un','uh',0,'dors','dors'],
 wr_flex:['pr','rd',1,'palm','dors'], wr_ext:['pr','rd',1,'dors','palm'], wr_rd:['pr','rd',1,'rad','uln'], wr_ud:['pr','rd',1,'uln','rad'],
 hip_flex:['fh','ac',1,'spin','post'], hip_ext:['fh','ac',1,'spin','ant'], hip_abd:['fh','ac',1,'up','down'], hip_add:['fh','ac',1,'down','up'], hip_er:['fh','ac',1,'post','ant'], hip_ir:['fh','ac',1,'ant','post'],
 kn_flex:['tp','fc',0,'post','post'], kn_ext:['tp','fc',0,'ant','ant'], an_df:['ta','mo',1,'ant','post'], an_pf:['ta','mo',1,'post','ant'], an_inv:['ca','tl',1,'med','lat'], an_ev:['ca','tl',1,'lat','med'] };
// κατευθύνσεις στο 3D (δεξί άκρο στο +x· εμπρός = +z· πάνω = +y)
const ARV={up:[0,1,0],down:[0,-1,0],ant:[0,0,1],post:[0,0,-1],palm:[0,0,1],dors:[0,0,-1],rad:[1,0,0],uln:[-1,0,0],lat:[1,0,0],med:[-1,0,0],postinf:[0,-0.55,-1]};
const arJk=key=>/^an_(inv|ev)/.test(key)?'st':ROMBY[key]?ROMBY[key].j:'';
function arthHtml(key){ const A=ARTH[key], R=ROMBY[key], S=tx('arS')||{}, D=tx('arD')||{}, M=tx('romM'), N=tx('arN')||{}, J=(tx('arJ')||{})[arJk(key)]; let h='';
  if(A){ const [mv,fx,cvx,ro,gl]=A;
    h+=`<p>${esc(tx(cvx?'arCvx':'arCcv',S[mv],S[fx]))}</p><div class="ar"><span class="r"><i></i>${esc(tx('arRoll'))}: ${esc(ro==='spin'?tx('arSpin'):D[ro])}</span><span class="g"><i></i>${esc(tx('arGlide'))}: ${esc(D[gl])}</span></div>`;
    h+=`<p class="mob">${esc(tx('arMob',M[R.m],D[gl]))}</p>`; }
  const n=N[key]||(/^kn_/.test(key)?N.kn_flex:/^fa_/.test(key)?'':''); if(n) h+=`<p>${esc(n)}</p>`;
  if(J) h+=`<dl><dt>${esc(tx('arRest'))}</dt><dd>${esc(J[0])}</dd><dt>${esc(tx('arCpp'))}</dt><dd>${esc(J[1])}</dd><dt>${esc(tx('arCap'))}</dt><dd>${esc(J[2])}</dd></dl>`;
  const lgs=typeof LIGD!=='undefined'?LIGD.filter(d=>d[2].includes(key)).map(d=>d[0]):[]; if(lgs.length) h+=`<div class="lgchips"><span class="lbl">${esc(tx('lgTen'))}</span>${lgs.map(i=>`<button type="button" class="vb lgc" data-lg="${i}">${esc(ligT(i)[0]||i)}</button>`).join('')}</div>`;
  if(!h) return '';
  return `<div class="arth"><h4>🦴 ${esc(tx('arH'))}</h4>${h}${A&&!/^fa_/.test(key)?`<p class="sysn">${esc(tx('arLeg'))}</p>`:''}<p class="sysn">${esc(tx('arSrc'))}</p></div>`; }
const arG=new THREE.Group(); scene.add(arG); arG.visible=false; let arK=null;
function arMk(col){ const a=new THREE.ArrowHelper(new THREE.Vector3(0,1,0),new THREE.Vector3(),0.07,col,0.024,0.018);
  a.traverse(o=>{ if(o.material){ o.material=o.material.clone(); o.material.depthTest=false; o.material.depthWrite=false; o.material.transparent=true; o.renderOrder=999; } }); return a; }
const arRo=arMk(0xff9d3b), arGl=arMk(0x3fa2ff); arG.add(arRo,arGl);
function arthOn(key){ arK=key&&ARTH[key]&&!/^fa_/.test(key)?key:null; arG.visible=!!arK; if(arK) arthUpd(ROM?ROM.a:0); else if(typeof ligTension==='function') ligTension(null,0); }
const _I4=new THREE.Matrix4();
function arthUpd(a){ if(!arK) return; const A=ARTH[arK], R=ROMBY[arK], c=v3(R.c).applyMatrix4(R.j==='sh'?DM.scR:_I4), u=0.45+0.55*Math.min(1,(a||0)/R.max), L=0.08*u;
  const dr=A[3]==='spin'?null:v3(ARV[A[3]]).normalize(), dg=v3(ARV[A[4]]).normalize();
  const side=new THREE.Vector3().crossVectors(dg,Math.abs(dg.z)>0.8?new THREE.Vector3(0,1,0):new THREE.Vector3(0,0,1)).normalize().multiplyScalar(0.022);
  const lift=new THREE.Vector3(0.035,0,0.03);
  arRo.visible=!!dr; if(dr){ arRo.position.copy(c).add(lift).add(side); arRo.setDirection(dr); arRo.setLength(L,0.024,0.018); }
  arGl.position.copy(c).add(lift).addScaledVector(side,dr?-1:0); arGl.setDirection(dg); arGl.setLength(L*0.9,0.024,0.018); }
nowTxt.addEventListener('click',e=>{ const b=e.target.closest('.romc'); if(b){ e.stopPropagation(); romShow(b.dataset.k); document.getElementById('detail').scrollIntoView({block:'nearest',behavior:'smooth'}); } });
function romPlayBtn(){ const b=document.getElementById('romPlay'); if(b) b.textContent=ROM&&ROM.raf?tx('romStop'):tx('romPlay'); }
romBtn.addEventListener('click',()=>{ if(ROM) romExit(); else romShow(romLast); });
/* ================= 11η. Χάρτες: δερμοτόμια, μυοτόμια, αντανακλαστικά ================= */
const prnBtn=document.getElementById('prnBtn'); let PRN=false;
// εικόνα του σώματος με όλα τα δερμοτόμια και τα σημεία ASIA, από μπροστά ή από πίσω
function dermSnap(view){ const W=640, H=1180, s={all:allMode,cur:curId,LESN,op:skinM.opacity,vis:Object.fromEntries(Object.entries(G).map(([k,g])=>[k,g.visible])),att:attG.visible,cam:camera.position.clone(),tgt:controls.target.clone(),asp:camera.aspect,pr:renderer.getPixelRatio(),sz:renderer.getSize(new THREE.Vector2())};
  allMode=true; curId=null; LESN=null; paint(); skinM.opacity=1; skinM.transparent=false; skinM.needsUpdate=true; const fl=scene.children.filter(o=>o.isMesh&&o.visible&&!Object.values(G).includes(o)&&o!==attG); fl.forEach(o=>o.visible=false); Object.values(G).forEach(g=>g.visible=false); G.skin.visible=true; attG.visible=false;
  const tgt=new THREE.Vector3(0,0.875,0), dir=view==='back'?-1:1; camera.position.set(0,0.9,dir*3.3); controls.target.copy(tgt); camera.lookAt(tgt);
  renderer.setPixelRatio(1); renderer.setSize(W,H,false); camera.clearViewOffset(); camera.aspect=W/H; camera.updateProjectionMatrix(); lodSet(false); RGEO.forEach(compactGroups); lightsFollow(); renderer.render(scene,camera);
  const c=document.createElement('canvas'); c.width=W; c.height=H; const g=c.getContext('2d'); g.fillStyle='#fff'; g.fillRect(0,0,W,H); g.drawImage(renderer.domElement,0,0);
  // σημεία ASIA (και στις δύο πλευρές), μόνο όσα κοιτάζουν προς την κάμερα
  g.font='bold 15px system-ui,sans-serif'; g.textBaseline='middle'; const v=new THREE.Vector3(), n=new THREE.Vector3();
  Object.keys(KP).forEach(id=>{ [1,-1].forEach(sg=>{ const k=KP[id]; v.copy(k.p); v.x*=sg; n.copy(k.n); n.x*=sg; if(n.z*dir<0.15) return; v.project(camera); const x=(v.x+1)/2*W, y=(1-v.y)/2*H;
    g.fillStyle='#111'; g.beginPath(); g.arc(x,y,4,0,7); g.fill(); const t=byId[id].gr, tw=g.measureText(t).width, lx=sg*dir>0?x+7:x-7-tw-8;
    g.fillStyle='rgba(255,255,255,.88)'; g.fillRect(lx,y-10,tw+8,20); g.fillStyle='#111'; g.fillText(t,lx+4,y); }); });
  const url=c.toDataURL('image/png');
  fl.forEach(o=>o.visible=true); allMode=s.all; curId=s.cur; LESN=s.LESN; skinM.opacity=s.op; skinM.transparent=true; skinM.needsUpdate=true; Object.entries(s.vis).forEach(([k,vv])=>G[k].visible=vv); attG.visible=s.att; camera.position.copy(s.cam); controls.target.copy(s.tgt);
  renderer.setPixelRatio(s.pr); renderer.setSize(s.sz.x,s.sz.y,false); camera.aspect=s.asp; camera.updateProjectionMatrix(); paint(); resize(); return url; }
const dermColor=li=>{ const c=new THREE.Color(); c.setHSL((li*0.381966)%1,0.62,li%2?0.5:0.62); return '#'+c.getHexString(); };
/* Χάρτες: δερμοτόμια, μυοτόμια, αντανακλαστικά. Οι εικόνες βγαίνουν από το ίδιο το 3D μοντέλο (μία φορά, και μένουν στη μνήμη). */
const MAPKEY=['C5','C6','C7','C8','T1','L2','L3','L4','L5','S1'];
const MAPDIR={C5:'front',C6:'front',C7:'back',C8:'front',T1:'front',L2:'front',L3:'front',L4:'front',L5:'front',S1:'back'};
// [κλειδί, ρίζες, νεύρο, μύες, όψη, μετατόπιση σημείου κρούσης από το κάτω άκρο του μυός (m), ομάδα]
const RFX=[['bic','C5-C6','mc',/^Δικέφαλος βραχιόνιος/,'front',0.035,'dtr'],['brd','C5-C6','rad',/^Βραχιονοκερκιδικός/,'front',0.05,'dtr'],
 ['tri','C6-C8','rad',/^Τρικέφαλος βραχιόνιος/,'back',0.03,'dtr'],['pat','L3-L4','fem',/^(Ορθός μηριαίος|(Έξω|Έσω|Μέσος) πλατύς)/,'front',-0.045,'dtr'],
 ['ham','L5-S1','sci',/^(Ημιτενοντώδης|Ημιυμενώδης)/,'back',0.09,'dtr'],['ach','S1-S2','tib',/^(Γαστροκνήμιος|Υποκνημίδιος)/,'back',0.045,'dtr'],
 ['abd','T8-T12',null,null,null,0,'sup'],['cre','L1-L2',null,null,null,0,'sup'],['pla','L5-S1',null,null,null,0,'sup'],['ana','S2-S4','pud',null,null,0,'sup'],
 ['bab',null,null,null,null,0,'umn'],['hof',null,null,null,null,0,'umn'],['clo',null,null,null,null,0,'umn']];
const SNAP={}; let MAPT='derm', snapQ=[], snapT=0;
try{ MAPT=localStorage.getItem('v3dMapT')||'derm'; }catch(e){}
const rngTxt=r=>{ const [a,b]=r.split('-'); return byId[a].gr+(b?'–'+byId[b].gr:''); };
function partPts(p){ const P=MU.geo.attributes.position.array, I=MU.info[p.gi], out=[]; for(let k=0;k<I.vn;k+=3){ const o=(I.v0+k)*3; out.push(new THREE.Vector3(P[o],P[o+1],P[o+2])); } return out; }
// εικόνα από το 3D: οι μύες-στόχοι τονισμένοι, το δέρμα αχνό, προαιρετικά σημάδι στο σημείο κρούσης
function snap3d(parts,box,view,mark){ const W=480,H=360;
  if(PLAY) endPlay(); const mi=MU.geo.groups.map(g=>g.materialIndex);
  const s={vis:Object.fromEntries(Object.entries(G).map(([k,g])=>[k,g.visible])),att:attG.visible,cam:camera.position.clone(),tgt:controls.target.clone(),asp:camera.aspect,pr:renderer.getPixelRatio(),sz:renderer.getSize(new THREE.Vector2()),op:skinM.opacity,all:allMode,cur:curId,LESN,ai:musAct.emissiveIntensity};
  const fl=scene.children.filter(o=>o.isMesh&&o.visible&&!Object.values(G).includes(o)&&o!==attG); fl.forEach(o=>o.visible=false);
  Object.values(G).forEach(g=>g.visible=false); G.mus.visible=true; G.bone.visible=true; G.skin.visible=true; attG.visible=false;
  allMode=false; curId=null; LESN=null; paint(); skinM.opacity=0.16; skinM.needsUpdate=true;
  MU.geo.groups.forEach(g=>g.materialIndex=0); parts.forEach(p=>setMat(p,2)); musAct.emissiveIntensity=0.95;
  const c=box.getCenter(new THREE.Vector3()), sz=box.getSize(new THREE.Vector3()), r=Math.max(sz.x,sz.y,sz.z);
  const dir=new THREE.Vector3(0.38,0.12,view==='back'?-1:1).normalize(), dist=Math.min(3,Math.max(0.42,r*1.55+0.16));
  camera.position.copy(c).addScaledVector(dir,dist); controls.target.copy(c); camera.lookAt(c);
  renderer.setPixelRatio(1); renderer.setSize(W,H,false); camera.clearViewOffset(); camera.aspect=W/H; camera.updateProjectionMatrix(); lodSet(false); RGEO.forEach(compactGroups); lightsFollow(); renderer.render(scene,camera);
  const cv=document.createElement('canvas'); cv.width=W; cv.height=H; const g=cv.getContext('2d'); const gr=g.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#1a2532'); gr.addColorStop(1,'#0c1219'); g.fillStyle=gr; g.fillRect(0,0,W,H); g.drawImage(renderer.domElement,0,0);
  if(mark){ const v=mark.clone().project(camera), x=(v.x+1)/2*W, y=(1-v.y)/2*H; g.lineWidth=3; g.strokeStyle='#ff6b3d'; [10,18].forEach((rr,i)=>{ g.globalAlpha=i?0.55:1; g.beginPath(); g.arc(x,y,rr,0,7); g.stroke(); }); g.globalAlpha=1;
    g.fillStyle='#ff6b3d'; g.beginPath(); g.arc(x,y,4.5,0,7); g.fill();
    const ax=x+(x<W*0.6?1:-1)*58, ay=y-52; g.lineWidth=4; g.lineCap='round'; g.strokeStyle='#ffffff'; g.beginPath(); g.moveTo(ax,ay); g.lineTo(x+(ax>x?16:-16),y-14); g.stroke();
    g.save(); g.translate(ax,ay); g.rotate(ax>x?0.6:-0.6); g.fillStyle='#e9eef3'; g.fillRect(-14,-7,28,14); g.fillStyle='#ff6b3d'; g.fillRect(-14,-7,7,14); g.restore(); }
  const url=cv.toDataURL('image/jpeg',0.86);
  MU.geo.groups.forEach((gq,i)=>gq.materialIndex=mi[i]); musAct.emissiveIntensity=s.ai;
  fl.forEach(o=>o.visible=true); Object.entries(s.vis).forEach(([k,v])=>G[k].visible=v); attG.visible=s.att; allMode=s.all; curId=s.cur; LESN=s.LESN; skinM.opacity=s.op; skinM.needsUpdate=true; paint();
  camera.position.copy(s.cam); controls.target.copy(s.tgt); renderer.setPixelRatio(s.pr); renderer.setSize(s.sz.x,s.sz.y,false); camera.aspect=s.asp; camera.updateProjectionMatrix(); resize(); return url; }
function rfxGeo(R){ const ms=MUSC.filter(i=>!i.sch&&R[3].test(i.name)), parts=[]; ms.forEach(i=>i.parts.forEach(p=>{ if(p.sg>0) parts.push(p); }));
  const box=new THREE.Box3(); let low=null; parts.forEach(p=>partPts(p).forEach(v=>{ box.expandByPoint(v); if(!low||v.y<low.y) low=v.clone(); }));
  if(!low) return null; const mark=low.clone(); mark.y+=R[5]; mark.z+=R[4]==='back'?-0.012:0.012; box.expandByPoint(mark); box.expandByScalar(0.025); return {ms,parts,box,mark}; }
function myoGeo(id){ const ms=MUSC.filter(i=>i.roots.includes(id)&&!i.sch), parts=[], box=new THREE.Box3(); ms.forEach(i=>i.parts.forEach(p=>{ if(p.sg>0){ parts.push(p); box.expandByPoint(p.c); } })); box.expandByScalar(0.06); return {ms,parts,box}; }
const sexK=()=>typeof SEX!=='undefined'?SEX:'M';
function snapGet(k){ const key=k+'|'+sexK()+'|'+LANG; if(SNAP[key]) return SNAP[key]; let u=null;
  try{ if(k==='dF'||k==='dB') u=dermSnap(k==='dF'?'front':'back');
    else if(k.startsWith('r:')){ const R=RFX.find(r=>r[0]===k.slice(2)), q=R&&rfxGeo(R); if(q) u=snap3d(q.parts,q.box,R[4],q.mark); }
    else if(k.startsWith('m:')){ const id=k.slice(2), q=myoGeo(id); if(q.parts.length) u=snap3d(q.parts,q.box,MAPDIR[id]||'front',null); } }catch(e){ console.warn('snap',k,e); }
  if(u) SNAP[key]=u; return u; }
// οι εικόνες φτιάχνονται μία-μία, ώστε το πάνελ να ανοίγει αμέσως
function snapFill(el){ clearTimeout(snapT); snapQ=[...el.querySelectorAll('img[data-snap]:not([src])')];
  const step=()=>{ if(!PRN||!snapQ.length) return; const im=snapQ.shift(); if(!im.isConnected) return step(); const u=snapGet(im.dataset.snap); if(u){ im.src=u; im.closest('.mp-ph')?.classList.add('ok'); } else im.closest('.mp-ph')?.classList.add('none'); snapT=setTimeout(step,30); };
  snapT=setTimeout(step,60); }
const mpImg=(k,cls)=>`<button type="button" class="mp-ph ${cls||''}" data-zoom="1" aria-label="${esc(tx('mapZoom'))}"><img data-snap="${k}" alt=""></button>`;
function mapDerm(){ const regs={}; D.filter(d=>d.id!=='C1').forEach(d=>(regs[d.reg]=regs[d.reg]||[]).push(d));
  return `<p class="sysn">${esc(tx('mapDermI'))}</p>
  <div class="mp-two">${mpImg('dF','tall')}${mpImg('dB','tall')}</div><div class="mp-cap"><span>${esc(tx('prnFront'))}</span><span>${esc(tx('prnBack'))}</span></div>
  <button type="button" class="vb mp-all" id="mpAll" aria-pressed="${allMode}">${esc(tx('mapAll'))}</button>
  ${Object.entries(regs).map(([r,L])=>`<h4 class="mp-rh">${esc(REG[r]?REG[r].name:'')}</h4><div class="mp-g">${L.map(d=>`<button type="button" class="mp-c" data-root="${d.id}"><i class="sw" style="background:${dermColor(IDS.indexOf(d.id))}"></i><b>${esc(d.gr)}</b><span>${esc(d.derm)}</span>${d.asia&&d.asia!=='—'?`<small>◉ ${esc(d.asia)}</small>`:''}</button>`).join('')}</div>`).join('')}`; }
function mapMyo(){ const card=(id,img)=>{ const d=byId[id], L=MYO[id]||[], k=L.find(m=>m[2])||L[0];
    return `<div class="mp-c mp-m${img?'':' sm'}" data-root="${id}" role="button" tabindex="0">${img?mpImg('m:'+id):''}<div class="mp-b"><b class="rb" style="background:var(--c-${d.reg})">${esc(d.gr)}</b>${k?`<div class="mp-k">★ ${esc(k[0])}</div>`:''}
      ${L.filter(m=>m!==k).length?`<div class="mp-o">${L.filter(m=>m!==k).map(m=>esc(m[0])).join(' · ')}</div>`:''}<div class="mp-mu">${esc(d.mus.slice(0,4).join(tx('sep')))}</div>${k&&ANIM[k[1]]?`<span class="mp-go">${esc(tx('mapPlay'))}</span>`:''}</div></div>`; };
  const rest=D.filter(d=>!MAPKEY.includes(d.id)&&(MYO[d.id]||[]).length).map(d=>d.id);
  return `<p class="sysn">${esc(tx('mapMyoI'))}</p><div class="mp-g big">${MAPKEY.map(id=>card(id,true)).join('')}</div>
  <details class="mp-more"><summary>${esc(tx('mapMyoMore'))}</summary><div class="mp-g">${rest.map(id=>card(id,false)).join('')}</div></details>`; }
function mapRfx(){ const T=tx('rfx'), G3=tx('mapGr');
  const card=R=>{ const t=T[R[0]]||['','','']; const nv=R[2]&&NBY[R[2]]?NBY[R[2]].nm:'';
    return `<div class="mp-c mp-r${R[3]?'':' sm'}" data-rfx="${R[0]}"${R[3]?' role="button" tabindex="0"':''}>${R[3]?mpImg('r:'+R[0]):''}<div class="mp-b"><div class="mp-rt"><b>${esc(t[0])}</b>${R[1]?`<span class="rb">${esc(rngTxt(R[1]))}</span>`:`<span class="rb umn">${esc(tx('mapUmnB'))}</span>`}</div>
      ${nv?`<div class="mp-nv">${esc(nv)}</div>`:''}<p><span class="lbl">${esc(tx('mapHow'))}</span> ${esc(t[1])}</p><p><span class="lbl">${esc(tx(R[6]==='umn'?'mapPos':'mapResp'))}</span> ${esc(t[2])}</p>${R[3]?`<span class="mp-go">${esc(tx('mapSee'))}</span>`:''}</div></div>`; };
  const grp=g=>RFX.filter(r=>r[6]===g).map(card).join('');
  return `<p class="sysn">${esc(tx('mapRfxI'))}</p>
  <div class="mp-gr"><b>${esc(tx('mapGrade'))}</b>${G3.map((x,i)=>`<span class="g${i}">${esc(x)}</span>`).join('')}</div><p class="mp-lmn">${esc(tx('mapLmn'))}</p>
  <h4 class="mp-rh">${esc(tx('mapDtr'))}</h4><div class="mp-g big">${grp('dtr')}</div>
  <h4 class="mp-rh">${esc(tx('mapSup'))}</h4><div class="mp-g">${grp('sup')}</div>
  <h4 class="mp-rh">${esc(tx('mapUmn'))}</h4><div class="mp-g">${grp('umn')}</div>`; }
const mapLock=t=>false;
function prnShow(tab){ if(tab&&['derm','myo','rfx'].includes(tab)) MAPT=tab; if(mapLock(MAPT)) MAPT='derm';
  if(LES) lesOff(); if(typeof romOff==='function') romOff(); PRN=true; prnBtn.setAttribute('aria-pressed','true'); setHash('maps='+MAPT); try{ localStorage.setItem('v3dMapT',MAPT); }catch(e){}
  const el=document.getElementById('detail'), TT=tx('mapT');
  el.innerHTML=`<div class="les-h"><h3>🗺️ ${esc(tx('mapH'))}</h3><button class="nb" id="prnX" aria-label="${esc(tx('lesExit'))}">✕</button></div>
  <div class="les-tabs mp-tabs" role="tablist">${['derm','myo','rfx'].map(t=>`<button type="button" role="tab" data-t="${t}" aria-selected="${t===MAPT}">${({derm:'🎨',myo:'💪',rfx:'🔨'})[t]} ${esc(TT[t])}${mapLock(t)?' 🔒':''}</button>`).join('')}</div>
  <div class="mp" id="mpBody">${MAPT==='derm'?mapDerm():MAPT==='myo'?mapMyo():mapRfx()}</div>`;
  el.querySelector('#prnX').onclick=prnExit;
  el.querySelectorAll('.mp-tabs button').forEach(b=>b.onclick=()=>{ const t=b.dataset.t; if(t===MAPT) return; if(mapLock(t)){ MAPT='derm'; paywall('prn'); return; } prnShow(t); });
  const all=el.querySelector('#mpAll'); if(all) all.onclick=()=>{ const c=document.getElementById('lyAll'); c.click(); all.setAttribute('aria-pressed',c.checked); if(c.checked) document.querySelector('.vb[data-view=front]')?.click(); };
  const on=c=>{ el.querySelectorAll('.mp-c.on').forEach(x=>x.classList.remove('on')); c.classList.add('on'); };
  const lay=id=>{ const x=document.getElementById(id); if(x&&!x.checked) x.click(); };
  el.querySelectorAll('.mp-c[data-root]').forEach(c=>{ const go=e=>{ if(e.target.closest('[data-zoom]')) return; on(c); const id=c.dataset.root; lay(MAPT==='derm'?'lySkin':'lyMus'); window.V3D.show(id);
      if(MAPT==='myo'){ const L=MYO[id]||[], k=L.find(m=>m[2])||L[0]; if(k&&ANIM[k[1]]) setTimeout(()=>playMyo(id,k),RM?0:500); } else document.getElementById('viewer').scrollIntoView({block:'nearest',behavior:'smooth'}); };
    c.addEventListener('click',go); c.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(e); } }); });
  el.querySelectorAll('.mp-c[data-rfx][role]').forEach(c=>{ const go=e=>{ if(e.target.closest('[data-zoom]')) return; on(c); const R=RFX.find(r=>r[0]===c.dataset.rfx), q=R&&rfxGeo(R); if(!q) return; lay('lyMus');
      const b=q.box.clone(); focusBox(b); const info=q.ms.find(i=>ANIM[i.anim])||q.ms[0]; document.getElementById('viewer').scrollIntoView({block:'nearest',behavior:'smooth'}); if(info) setTimeout(()=>play(info,1),RM?0:800); };
    c.addEventListener('click',go); c.addEventListener('keydown',e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); go(e); } }); });
  el.querySelectorAll('[data-zoom]').forEach(b=>b.addEventListener('click',e=>{ e.stopPropagation(); const im=b.querySelector('img'); if(!im.src) return; mapZoom(im.src); }));
  snapFill(el); el.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'}); }
function mapZoom(src){ let d=document.getElementById('mpZoom'); if(!d){ d=document.createElement('dialog'); d.id='mpZoom'; d.className='mpz'; d.innerHTML='<button type="button" class="vb" aria-label="✕">✕</button><img alt="">'; document.body.appendChild(d); d.addEventListener('click',()=>d.close()); }
  d.querySelector('img').src=src; if(d.showModal) d.showModal(); else d.setAttribute('open',''); }
function prnExit(){ PRN=false; clearTimeout(snapT); prnBtn.setAttribute('aria-pressed','false'); const c=window.currentRoot(); setHash(c||''); if(c) select(c); }
prnBtn.addEventListener('click',()=>{ if(PRN) prnExit(); else prnShow(); });
/* ================= 11θ. Πρωτόκολλα αποκατάστασης ανά πάθηση (δικές μας περιλήψεις· πηγές: MGH, Brigham, UW Health, HSS, MOON, JOSPT/APTA, Cochrane, ανασκοπήσεις) ================= */
// Το κείμενο ζει στο rehab/<γλώσσα>.js (φορτώνεται όταν ανοίξει το πάνελ)· εδώ μόνο ό,τι δεν μεταφράζεται: περιοχή, είδος, μύες, πηγές, κλινικά τεστ.
const RHB_REG=['neck','head','sh','el','wr','th','lb','hip','kn','an','neuro','gen'];
const CPGL='https://www.orthopt.org/content/practice/clinical-practice-guidelines/cpgs', PM=q=>'https://pubmed.ncbi.nlm.nih.gov/?term='+encodeURIComponent(q);
const UWB='https://bynder.uwhealth.org/m/', MGHP='https://www.massgeneral.org/assets/MGH/pdf/orthopaedics/sports-medicine/physical-therapy/';
const UVA='https://med.virginia.edu/orthopaedic-surgery/wp-content/uploads/sites/242/2024/09/';
const BWHP='https://www.brighamandwomens.org/assets/BWH/patients-and-families/rehabilitation-services/pdfs/';
const RHB_SRC={
 mghAcl:['MGH Sports Medicine – ACL reconstruction protocol',MGHP+'rehabilitation-protocol-for-ACL.pdf'],
 mghAclN:['MGH Sports Medicine – Non-operative ACL protocol',MGHP+'rehabilitation-protocol-for-non-operative-ACL-repair.pdf'],
 mghRc:['MGH Sports Medicine – Rotator cuff repair (small–medium tear)',MGHP+'rehabilitation-protocol-for-rotator-cuff-tear-small-to-medium-tear.pdf'],
 mghRcL:['MGH Sports Medicine – Rotator cuff repair (large–massive tear)',MGHP+'rehabilitation-protocol-for-rotator-cuff-tear-large-to-massive-tear.pdf'],
 moon:['Wright et al. – ACL reconstruction rehabilitation: MOON guidelines, Sports Health 2015','https://pmc.ncbi.nlm.nih.gov/articles/PMC4482298/'],
 uwRcr:['UW Health – Rotator cuff repair guideline',UWB+'6a0614ab82d91431/original/Rehab-Guideline-Rotator-Cuff-Repair-and-Isolated-Subscapularis-Repair.pdf'],
 uwBank:['UW Health – Arthroscopic Bankart repair guideline',UWB+'98cdcf76224c930c/original/Rehab-Guideline-Anterior-Shoulder-Reconstruction-with-Arthroscopic-Bankart-Repair.pdf'],
 uwBic:['UW Health – Distal biceps tendon repair guideline',UWB+'dcd05f051d3b12a5/original/Rehab-Guideline-Distal-Bicep-Tendon-Repair.pdf'],
 uwHip:['UW Health – Hip arthroscopy guideline',UWB+'53a29226c543dd0f/original/Rehab-Guideline-Hip-Arthroscopy-Procedures.pdf'],
 uwSpon:['UW Health – Lumbar spondylolysis/spondylolisthesis guideline',UWB+'5990fa4984a2f754/original/Rehab-Guideline-Lumbar-Spondylolysis-Spondylolisthesis.pdf'],
 uwAclH:['UW Health – ACL reconstruction (soft-tissue graft) guideline',UWB+'72081a70a4fafbc0/original/ACL-Reconstruction-in-the-Adult-Athlete-with-All-Soft-Tissue-Graft.pdf'],
 uwMen:['UW Health – Meniscal repair guideline',UWB+'b4ed24b6616ad7a8/original/Rehab-Guideline-Meniscal-Repair.pdf'],
 uwMenX:['UW Health – Knee debridement and partial meniscectomy guideline',UWB+'44bfc7ecbb894b24/original/Rehab-Guideline-Knee-Debridements-and-Partial-Menisectomie.pdf'],
 uwAch:['UW Health – Achilles tendon repair guideline',UWB+'583f38cdd2a085b1/original/Rehab-Guideline-Achilles-Tendon-Repair.pdf'],
 uwAll:['UW Health – All sports medicine rehabilitation guidelines','https://patient.uwhealth.org/education/sports-medicine-rehabilitation-guidelines'],
 bwhTha:['Brigham and Women’s – Total hip arthroplasty standard of care','https://brighamandwomens.org/assets/BWH/patients-and-families/rehabilitation-services/pdfs/hip-total-hip-arthroplasty-bwh-pt.pdf'],
 aptaTka26:['APTA – Physical therapist management of total knee arthroplasty: CPG revision 2026','https://www.apta.org/article/2026/08/03/updated-clinical-practice-guideline-for-physical-therapist-management-after-tka'], bwhTkr:['Brigham and Women’s – Total knee replacement protocol','https://brighamandwomens.org/assets/bwh/patients-and-families/pdfs/knee---tkr-protocol.pdf'],
 cpgNeck:['Blanpied et al. – Neck pain CPG, JOSPT 2017',CPGL], cpgFrozen:['Kelley et al. – Adhesive capsulitis CPG, JOSPT 2013',CPGL],
 cpgCts:['Erickson et al. – Carpal tunnel syndrome: Revision 2026 CPG, JOSPT 2026;56(4)','https://doi.org/10.2519/jospt.2026.0301'], cpgCts19:['Erickson et al. – Carpal tunnel syndrome CPG, JOSPT 2019',CPGL], cpgHipOA:['Cibulka et al. – Hip osteoarthritis CPG, JOSPT 2017',CPGL],
 cpgPfp:['Willy et al. – Patellofemoral pain CPG, JOSPT 2019',CPGL],sintS:['Helgeson K. Examination and intervention for sinus tarsi syndrome. N Am J Sports Phys Ther 2009;4(1):29-37','https://pmc.ncbi.nlm.nih.gov/articles/PMC2953318/'],
 metS:['Espinosa N, Brodsky JW, Maceira E. Metatarsalgia. J Am Acad Orthop Surg 2010;18(8):474-485',PM('Espinosa Brodsky Maceira metatarsalgia J Am Acad Orthop Surg 2010')],
 aoaS:['Herrera-Pérez M, et al. Ankle osteoarthritis: comprehensive review and treatment algorithm proposal. EFORT Open Rev 2022;7(7):448-459','https://pmc.ncbi.nlm.nih.gov/articles/PMC9297055/'],
 haglS:['Vaishya R, et al. Haglund’s syndrome: a commonly seen mysterious condition. Cureus 2016;8(10):e820','https://pmc.ncbi.nlm.nih.gov/articles/PMC5101401/'],
 olS:['Baumbach SF, et al. Prepatellar and olecranon bursitis: literature review and development of a treatment algorithm. Arch Orthop Trauma Surg 2014;134(3):359-370','https://doi.org/10.1007/s00402-013-1882-7'],
 wrS:['Hagert E. Proprioception of the wrist joint: a review of current concepts and possible implications on the rehabilitation of the wrist. J Hand Ther 2010;23(1):2-17',PM('Hagert proprioception of the wrist joint review current concepts rehabilitation')],
 thS:['Heneghan NR, Rushton A. Understanding why the thoracic region is the ‘Cinderella’ region of the spine. Man Ther 2016;21:274-276',PM('Heneghan Rushton thoracic region Cinderella region of the spine')],
 popS:['Nyland J, et al. Anatomy, function, and rehabilitation of the popliteus musculotendinous complex. J Orthop Sports Phys Ther 2005;35(3):165-179',PM('Nyland anatomy function rehabilitation popliteus musculotendinous complex')],
 goutS:['FitzGerald JD, et al. 2020 American College of Rheumatology guideline for the management of gout. Arthritis Care Res 2020;72(6):744-760',PM('2020 American College of Rheumatology guideline for the management of gout')],
 tthS:['Varkey E, et al. Exercise as migraine prophylaxis: a randomized study using relaxation and topiramate as controls. Cephalalgia 2011;31(14):1428-1438',PM('Varkey exercise as migraine prophylaxis randomized relaxation topiramate')],
 tthN:['Madsen BK, et al. Efficacy of strength training on tension-type headache: a randomised controlled study. Cephalalgia 2018;38(6):1071-1080',PM('Madsen efficacy of strength training on tension-type headache randomised controlled')],
 jerS:['Tuttle HG, Olvey SP, Stern PJ. Tendon avulsion injuries of the distal phalanx. Clin Orthop Relat Res 2006;445:157-168',PM('Tuttle Olvey Stern tendon avulsion injuries of the distal phalanx')],
 sesS:['Cohen BE. Hallux sesamoid disorders. Foot Ankle Clin 2009;14(1):91-104',PM('Cohen hallux sesamoid disorders Foot Ankle Clin')],
 pfpCol:['Collins NJ, et al. 2018 Consensus statement on exercise therapy and physical interventions (orthoses, taping and manual therapy) to treat patellofemoral pain. Br J Sports Med 2018;52(18):1170-1178','https://doi.org/10.1136/bjsports-2018-099397'], cpgAch:['Martin et al. – Achilles tendinopathy CPG, JOSPT 2018',CPGL],
 cpgMen:['Logerstedt et al. – Meniscal and articular cartilage lesions CPG, JOSPT 2018',CPGL],
 cpgLbp:['George et al. – Low back pain CPG (revision 2021), JOSPT','https://pubmed.ncbi.nlm.nih.gov/34719942/'],
 cpgAnk:['Martin et al. – Lateral ankle ligament sprains CPG (revision 2021), JOSPT','https://www.orthopt.org/uploads/content_files/files/jospt.2021.0302.pdf'],
 cpgHeel:['Koc et al. – Heel pain / plantar fasciitis CPG (revision 2023), JOSPT','https://pubmed.ncbi.nlm.nih.gov/38037331/'],
 cpgRc:['Rotator cuff tendinopathy CPG (diagnosis, non-surgical care, rehabilitation), JOSPT 2025','https://www.orthopt.org/uploads/content_files/files/Rotator_Cuff_CPG.pdf'],
 cpgHam:['Martin et al. – Hamstring strain injury in athletes CPG, JOSPT 2022','https://www.orthopt.org/uploads/content_files/files/Hamstring_Strain_Injury_in_Athletes.pdf'],
 cpgDrf:['Distal radius fracture rehabilitation CPG (AOPT / Academy of Hand & Upper Extremity PT), 2024','https://www.orthopt.org/uploads/content_files/files/mehta_et_al_2024_distal_radius_fracture_rehabilitation.pdf'],
 le:['Bisset & Vicenzino – Physiotherapy management of lateral epicondylalgia, J Physiother 2015','https://pubmed.ncbi.nlm.nih.gov/26361816/'],
 oarsi:['Bannuru et al. – OARSI guidelines for non-surgical management of knee, hip and polyarticular OA, 2019',PM('OARSI guidelines non-surgical management knee hip polyarticular osteoarthritis Bannuru 2019')],
 rathleff:['Rathleff et al. – High-load strength training for plantar fasciitis, Scand J Med Sci Sports 2015',PM('Rathleff high-load strength training plantar fasciitis 2015')],
 alfredson:['Alfredson et al. – Heavy-load eccentric calf muscle training for Achilles tendinosis, Am J Sports Med 1998',PM('Alfredson heavy-load eccentric calf muscle training chronic Achilles tendinosis 1998')],
 cprad:['Cervical radiculopathy: conservative management (Thoomes et al., 2013)',PM('Thoomes cervical radiculopathy conservative treatment systematic review')],
 lrad:['Sciatica: conservative management (NICE NG59, 2016/2020)','https://www.nice.org.uk/guidance/ng59'],
 mghSlap:['MGH Sports Medicine – SLAP type II repair protocol',MGHP+'rehabilitation-protocol-for-SLAP-type-II.pdf'],
 mghBten:['MGH Sports Medicine – Biceps tenodesis protocol',MGHP+'rehabilitation-protocol-for-biceps-tenodesis.pdf'],
 bwhBten:['Brigham and Women’s – Biceps tenodesis protocol',BWHP+'shoulder-biceps-tenodesis.pdf'],
 bwhTsa:['Brigham and Women’s – Total shoulder arthroplasty guideline',BWHP+'total-shoulder-arthroplasty-guideline.pdf'],
 bwhRtsa:['Brigham and Women’s – Reverse total shoulder arthroplasty protocol',BWHP+'shoulder-reverse-total-shoulder-arthroplasty-protocol.pdf'],
 bwhAc:['Brigham and Women’s – Acromioclavicular separation protocol',BWHP+'shoulder-acromioclavicular-separation.pdf'],
 acRev:['Cote et al. – Rehabilitation of acromioclavicular joint separations: operative and nonoperative considerations, Clin Sports Med 2010','https://pubmed.ncbi.nlm.nih.gov/20226315/'],
 mghEpi:['MGH Sports Medicine – Medial and lateral epicondylitis protocol',MGHP+'rehabilitation-protocol-for-medial-lateral-epicondylitis.pdf'],
 hssMe:['Hospital for Special Surgery (HSS) – Medial elbow pain, non-operative clinical guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Elbow-MedialPain-Non-operative.pdf'],
 cpgLe:['Lucado et al. – Lateral elbow pain and muscle function impairments CPG, JOSPT 2022','https://pubmed.ncbi.nlm.nih.gov/36453071/'],
 mghUcl:['MGH Sports Medicine – UCL reconstruction (gracilis graft) protocol',MGHP+'rehabilitation-protocol-for-UCL-reconstruction-gracilis-graft.pdf'],
 bwhUcl:['Brigham and Women’s – Elbow UCL reconstruction protocol','https://brighamandwomens.org/assets/bwh/patients-and-families/rehabilitation-services/pdfs/elbow-ulnar-collateral-ligament-reconstruction-protocol-bwh.pdf'],
 uclRev:['Current concepts in rehabilitation following ulnar collateral ligament reconstruction (review)','https://pubmed.ncbi.nlm.nih.gov/23015887/'],
 cubRev:['The effects of physiotherapy in the treatment of cubital tunnel syndrome: a systematic review, 2022','https://pmc.ncbi.nlm.nih.gov/articles/PMC9318553/'],
 dqvRev:['Steroid injection therapy for de Quervain’s tenosynovitis: systematic review and meta-analysis','https://pubmed.ncbi.nlm.nih.gov/23412309/'],
 bwhDqv:['Brigham and Women’s – De Quervain’s release, hand therapy standard of care',BWHP+'hand-dequervains-release-standard-of-care-ot-bwh.pdf'],
 tfRev:['Orthotic intervention options to non-surgically manage adult and pediatric trigger finger: a systematic review','https://pubmed.ncbi.nlm.nih.gov/37391318/'],
 cmcRev:['Exercise-based interventions for thumb carpometacarpal osteoarthritis: systematic review and meta-analysis, Healthcare 2024','https://pmc.ncbi.nlm.nih.gov/articles/PMC11049805/'],
 mghScaph:['Mass General Hand Surgery – Scaphoid fractures','https://www.massgeneral.org/orthopaedics/hand/conditions-and-treatments/scaphoid-fractures'],
 bwhUeFx:['Brigham and Women’s – Upper extremity distal fracture standard of care','https://www.brighamandwomens.org/assets/bwh/patients-and-families/rehabilitation-services/pdfs/upper-extremity-distal-fracture-pt-soc.pdf'],
 discCoch:['Oosterhuis et al. – Rehabilitation after lumbar disc surgery, Cochrane Review 2014','https://pubmed.ncbi.nlm.nih.gov/24627325/'],
 mghDisc:['MGH Sports Medicine – Conservative management of lumbar disc displacement',MGHP+'rehabilitation-protocol-conservative-management-of-lumbar-spine-disc-displacement.pdf'],
 pgp:['Vleeming et al. – European guidelines for the diagnosis and treatment of pelvic girdle pain, Eur Spine J 2008','https://pubmed.ncbi.nlm.nih.gov/18259783/'],
 leap:['Mellor et al. – Education plus exercise vs corticosteroid injection vs wait and see for gluteal tendinopathy (LEAP), BMJ 2018','https://pubmed.ncbi.nlm.nih.gov/29720374/'],
 warwick:['Griffin et al. – The Warwick Agreement on femoroacetabular impingement syndrome, Br J Sports Med 2016','https://pubmed.ncbi.nlm.nih.gov/27629403/'],
 holmich:['Hölmich et al. – Active physical training for long-standing adductor-related groin pain, Lancet 1999','https://pubmed.ncbi.nlm.nih.gov/9989713/'],
 cpgHipFx:['McDonough et al. – Physical therapy management of older adults with hip fracture CPG, JOSPT 2021','https://www.orthopt.org/uploads/content_files/files/PT_Management_of_Older_Adults_with_Hip_Fracture.pdf'],
 malliaras:['Malliaras et al. – Patellar tendinopathy: clinical diagnosis, load management and advice for challenging case presentations, JOSPT 2015','https://pubmed.ncbi.nlm.nih.gov/26390269/'],
 mghMcl:['MGH Sports Medicine – Medial collateral ligament injury protocol',MGHP+'rehabilitation-protocol-for-medial-collateral-ligament-injury-MCL.pdf'],
 cpgKls:['Logerstedt et al. – Knee ligament sprain CPG (revision 2017), JOSPT','https://www.orthopt.org/uploads/content_files/files/Knee%20Ligament%20Sprain%20CPG%20-%202017.pdf'],
 mghPcl:['MGH Sports Medicine – PCL reconstruction protocol',MGHP+'rehabilitation-protocol-for-posterior-cruciate-ligament-PCLR.pdf'],
 mghMpfl:['MGH Sports Medicine – MPFL reconstruction protocol',MGHP+'rehabilitation-protocol-for-MPFL.pdf'],
 mghAnkFx:['MGH Sports Medicine – Ankle fracture with ORIF protocol',MGHP+'rehabilitation-protocol-for-ankle-fracture-with-ORIF.pdf'],
 mghBros:['MGH Sports Medicine – Broström repair protocol',MGHP+'rehabilitation-protocol-for-brostrom-repair.pdf'],
 bwhBros:['Brigham and Women’s – Broström-Gould repair for lateral ankle instability','https://www.brighamandwomens.org/assets/bwh/patients-and-families/rehabilitation-services/pdfs/ankle-brostrom-gould-repair-for-lateral-ankle-instablility-bwh.pdf'],
 willits:['Willits et al. – Operative vs nonoperative treatment of acute Achilles rupture with accelerated functional rehabilitation, JBJS 2010','https://pubmed.ncbi.nlm.nih.gov/21037028/'],
 sira:['SIRA NSW – Guidelines for the management of acute whiplash-associated disorders','https://www.sira.nsw.gov.au/resources-library/motor-accident-resources/publications/for-professionals/whiplash-resources/SIRA08104-Whiplash-Guidelines-1117-396479.pdf'],
 wadEx:['Guided neck-specific exercise after whiplash: systematic review and meta-analysis','https://pubmed.ncbi.nlm.nih.gov/38466196/'],
 jull:['Jull et al. – Exercise and manipulative therapy for cervicogenic headache (RCT), Spine 2002',PM('Jull randomized controlled trial exercise manipulative therapy cervicogenic headache 2002')],
 mghAll:['MGH Sports Medicine – All rehabilitation protocols','https://www.massgeneral.org/orthopaedics/sports-medicine/physical-therapy/sports-rehab-protocols'],
 hssAll:['Hospital for Special Surgery (HSS) – Rehabilitation clinical guidelines','https://www.hss.edu/departments/rehabilitation/prof-ed/rehabilitation-clinical-guidelines'],
 mghPec:['MGH Sports Medicine – Pectoralis major repair protocol',MGHP+'rehabilitation-protocol-for-pectoralis-major-repair.pdf'],
 mghLat:['MGH Sports Medicine – Latarjet protocol',MGHP+'rehabilitation-protocol-for-latarjet.pdf'],
 hssLat:['Hospital for Special Surgery (HSS) – Latarjet post-operative guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Shoulder-Latarjet-Post-operative.pdf'],
 mghPbank:['MGH Sports Medicine – Posterior Bankart repair protocol',MGHP+'rehabilitation-protocol-for-posterior-bankart.pdf'],
 vumcDisl:['Vanderbilt Sports Medicine – Non-operative shoulder dislocation protocol','https://www.vumc.org/sports-medicine/sites/vumc.org.sports-medicine/files/public_files/documents/Nonoperative%20Shoulder%20Dislocation%20Protocol.pdf'],
 sluInst:['Saint Louis University – Shoulder instability non-operative protocol','https://www.slu.edu/medicine/orthopaedic-surgery/-pdf/shoulder_instability_non-operative_treatment_protocol_slu.pdf'],
 vumcMdi:['Vanderbilt Sports Medicine – Atraumatic multidirectional instability protocol','https://www.vumc.org/sports-medicine/sites/vumc.org.sports-medicine/files/public_files/documents/Atraumatic%20Mulitdirectional%20Instability%20Protocol.pdf'],
 mdiUt:['University of Utah (Chalmers) – Non-operative rehabilitation of MDI (Watson program)','https://chalmersmd.med.utah.edu/pdfs/NonOprehabofMDI.pdf'],
 mghClav:['MGH Sports Medicine – Clavicle fracture (non-surgical) protocol',MGHP+'rehabilitation-protocol-for-clavicle-fracture-nonsurgical.pdf'],
 mghClavO:['MGH Sports Medicine – Clavicle ORIF protocol',MGHP+'rehabilitation-protocol-for-clavicle-ORIF.pdf'],
 sluPhfx:['Saint Louis University – Proximal humerus fracture non-operative protocol','https://www.slu.edu/medicine/orthopaedic-surgery/-pdf/proximal_humerus_fracture_non-operative_treatment_protocol_slu.pdf'],
 profher:['Rangan et al. – Surgical vs nonsurgical treatment of displaced proximal humerus fractures (ProFHER), JAMA 2015','https://pubmed.ncbi.nlm.nih.gov/25756440/'],
 mghPhfx:['MGH Sports Medicine – Proximal humeral fracture with ORIF protocol',MGHP+'rehabilitation-protocol-for-proximal-humeral-fracture-with-ORIF.pdf'],
 csaw:['Beard et al. – Arthroscopic subacromial decompression for subacromial shoulder pain (CSAW), Lancet 2018','https://pubmed.ncbi.nlm.nih.gov/29169668/'],
 scapS:['Kibler et al. – Clinical implications of scapular dyskinesis: 2013 Scapular Summit consensus, Br J Sports Med','https://pubmed.ncbi.nlm.nih.gov/23580420/'],
 scapR:['Cools et al. – Rehabilitation of scapular dyskinesis: from the office worker to the elite overhead athlete, Br J Sports Med 2014','https://pubmed.ncbi.nlm.nih.gov/23687006/'],
 hssElb:['Hospital for Special Surgery (HSS) – Elbow stable fractures and simple dislocations, non-operative guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Elbow-StableFracturesandSimpleDislocations-Non-operative.pdf'],
 bwhElbFx:['Brigham and Women’s – Elbow fracture ORIF hand therapy protocol',BWHP+'elbow-fracture-orif-hand-therapy-protocol.pdf'],
 bwhCtr:['Brigham and Women’s – Carpal tunnel release, physical therapy standard of care',BWHP+'wrist-carpal-tunnel-release-pt.pdf'],
 bwhFlex:['Brigham and Women’s – Flexor tendon repair hand therapy protocol',BWHP+'flexor-tendon-repair-hand-therapy-protocol.pdf'],
 bwhDuran:['Brigham and Women’s – Modified Duran hand therapy protocol',BWHP+'modified-duran-hand-therapy-protocol.pdf'],
 bwhExt:['Brigham and Women’s – Extensor tendon repair protocol (all zones)',BWHP+'hand-extensor-tendon-repair-protocol-pt-all-bwh.pdf'],
 uvaMallet:['UVA Orthopaedics – Mallet finger (zone I–II) non-surgical protocol',UVA+'Extensor-Tendon-Mallet-Zone-I-and-II-non-surgical.pdf'],
 uvaTfcc:['UVA Orthopaedics – TFCC peripheral repair protocol',UVA+'TFCC-Peripheral-Repair.pdf'],
 uvaTucl:['UVA Orthopaedics – Thumb MCP UCL/RCL repair protocol',UVA+'Thumb-MCP-UCL_RCL-repair.pdf'],
 uvaDupu:['UVA Orthopaedics – Dupuytren’s subtotal palmar fasciectomy protocol',UVA+'Dupuytren_s-Subtotal-Palmar-Fasciectomy.pdf'],
 dupuHt:['The role of hand therapy in Dupuytren disease (review), Hand Clin 2018','https://pubmed.ncbi.nlm.nih.gov/30012299/'],
 uvaAll:['University of Virginia Orthopaedics – All rehabilitation protocols','https://med.virginia.edu/orthopaedic-surgery/orthopaedic-education/protocols/'],
 lahCf:['Lahey Hospital – Post-op cervical spinal fusion rehabilitation protocol','https://www.lahey.org/-/media/files/lhmc/orthopedics/spine/lhmc-rehab-protocol-post-op-cervical-spinal-fusion.pdf'],
 lahLf:['Lahey Hospital – Post-op lumbar spinal fusion rehabilitation protocol','https://lahey.org/-/media/files/lhmc/orthopedics/spine/lhmc-rehab-protocol-post-op-lumbar-spinal-fusion.pdf'],
 bwhSpine:['Brigham and Women’s – Operative spine (acute care) standard of care',BWHP+'operative-spine-acute-bwh.pdf'],
 umTos:['Michigan Medicine – Thoracic outlet syndrome physical therapy','https://www.med.umich.edu/1libr/CVC/1002TOSPhysicalTherapy.pdf'],
 tosRev:['Hooper TL et al. – Thoracic outlet syndrome: a controversial clinical condition. Part 2: non-surgical and surgical management, J Man Manip Ther 2010;18(3):132-138','https://pmc.ncbi.nlm.nih.gov/articles/PMC3109687/'],
 tmdRev:['Armijo-Olivo et al. – Manual therapy and therapeutic exercise for temporomandibular disorders: systematic review, Phys Ther 2016','https://pubmed.ncbi.nlm.nih.gov/26294683/'],
 tmdEx:['Dickerson et al. – Effectiveness of exercise therapy for temporomandibular dysfunction: systematic review and meta-analysis, Clin Rehabil 2017','https://pubmed.ncbi.nlm.nih.gov/27697824/'],
 conc:['Patricios et al. – Consensus statement on concussion in sport: 6th international conference, Amsterdam 2022, Br J Sports Med 2023','https://pubmed.ncbi.nlm.nih.gov/37316210/'],
 bppv:['Bhattacharyya et al. – Clinical practice guideline: benign paroxysmal positional vertigo (update), AAO-HNS 2017','https://pubmed.ncbi.nlm.nih.gov/28248609/'],
 vest:['Hall et al. – Vestibular rehabilitation for peripheral vestibular hypofunction CPG (APTA/ANPT), J Neurol Phys Ther 2022','https://pubmed.ncbi.nlm.nih.gov/34864777/'],
 sosort:['Negrini et al. – 2016 SOSORT guidelines: orthopaedic and rehabilitation treatment of idiopathic scoliosis during growth','https://pmc.ncbi.nlm.nih.gov/articles/PMC5795289/'],
 ttf:['Giangregorio et al. – Too Fit To Fracture: exercise recommendations for osteoporosis or osteoporotic vertebral fracture, Osteoporos Int 2014','https://pubmed.ncbi.nlm.nih.gov/24281053/'],
 sss:['Brooke-Wavell et al. – Strong, steady and straight: UK consensus statement on physical activity and exercise for osteoporosis, Br J Sports Med 2022','https://pubmed.ncbi.nlm.nih.gov/35577538/'],
 asas:['Ramiro et al. – ASAS-EULAR recommendations for the management of axial spondyloarthritis: 2022 update, Ann Rheum Dis','https://ard.bmj.com/content/82/1/19'],
 delitto:['Delitto et al. – Surgery versus nonsurgical treatment of lumbar spinal stenosis (RCT), Ann Intern Med 2015','https://pubmed.ncbi.nlm.nih.gov/25844995/'],
 mghSpdl:['MGH Sports Medicine – Conservative management of lumbar spondylosis',MGHP+'rehabilitation-protocol-conservative-management-of-lumbar-spondylosis.pdf'],
 goom:['Goom, Malliaras et al. – Proximal hamstring tendinopathy: clinical aspects of assessment and management, JOSPT 2016','https://pubmed.ncbi.nlm.nih.gov/27084841/'],
 mghPham:['MGH Sports Medicine – Proximal hamstring tendon repair protocol',MGHP+'rehabilitation-protocol-for-proximal-hamstring-tendon.pdf'],
 hssPham:['Hospital for Special Surgery (HSS) – Hamstring repair post-operative guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Hip-HamstringRepair-Post-operative.pdf'],
 piri:['Surgical and non-surgical treatment options for piriformis syndrome: literature review, 2021','https://pubmed.ncbi.nlm.nih.gov/34221947/'],
 piriSx:['Hopayian & Danielyan – Four symptoms define the piriformis syndrome: updated systematic review, 2018','https://pubmed.ncbi.nlm.nih.gov/28836092/'],
 mghItb:['MGH Sports Medicine – Iliotibial band syndrome protocol',MGHP+'rehabilitation-protocol-for-iliotibial-band-syndrome.pdf'],
 fred:['Fredericson et al. – Hip abductor weakness in distance runners with iliotibial band syndrome, Clin J Sport Med 2000','https://pubmed.ncbi.nlm.nih.gov/10959926/'],
 osg:['Rathleff et al. – Activity modification and knee strengthening for Osgood-Schlatter disease, Orthop J Sports Med 2020','https://pmc.ncbi.nlm.nih.gov/articles/PMC7137138/'],
 patd:['Conservative management following patellar dislocation: a level I systematic review, 2023','https://pubmed.ncbi.nlm.nih.gov/37254200/'],
 sluPatd:['Saint Louis University – Patellar dislocation non-operative protocol','https://slu.edu/medicine/orthopaedic-surgery/-pdf/patellar_dislocation_non-operative_rehab_protocol_slu.pdf'],
 mghQuad:['MGH Sports Medicine – Quadriceps and patellar tendon repair protocol',MGHP+'rehabilitation-protocol-for-quadriceps-and-patellar-tendon-repair.pdf'],
 mghHto:['MGH Sports Medicine – High tibial osteotomy protocol',MGHP+'rehabilitation-protocol-for-high-tibial-osteotomy.pdf'],
 mghAci:['MGH Sports Medicine – ACI femoral condyle protocol',MGHP+'rehabilitation-protocol-for-ACI-femoral-condyle.pdf'],
 mghOats:['MGH Sports Medicine – OATS (osteochondral autograft/allograft) protocol',MGHP+'rehabilitation-protocol-for-osteochondral-autograft-allograft-transfer-system-OATS-procedure.pdf'],
 hssMaci:['Hospital for Special Surgery (HSS) – MACI tibiofemoral post-operative guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Knee-ArticularCartilage-MACI-Tibiofemoral-Post-operative.pdf'],
 tpfx:['Physiotherapy after tibial plateau fracture fixation: systematic review, 2020','https://pmc.ncbi.nlm.nih.gov/articles/PMC7576901/'],
 mghHv:['MGH Foot & Ankle – PT guidelines after hallux valgus correction','https://www.massgeneral.org/assets/MGH/pdf/orthopaedics/foot-ankle/PT-guidelines-hallux-valgus-correction-final.pdf'],
 kulig:['Kulig et al. – Nonsurgical management of posterior tibial tendon dysfunction with orthoses and resistive exercise (RCT), Phys Ther 2009','https://pubmed.ncbi.nlm.nih.gov/19022863/'],
 mtss:['Moen et al. – Medial tibial stress syndrome: a critical review, Sports Med 2009','https://pubmed.ncbi.nlm.nih.gov/19530750/'],
 mtssC:['Galbraith & Lavallee – Medial tibial stress syndrome: conservative treatment options, Curr Rev Musculoskelet Med 2009','https://pubmed.ncbi.nlm.nih.gov/19809896/'],
 synd:['Williams et al. – Syndesmotic ankle sprains in athletes, Am J Sports Med 2007','https://pubmed.ncbi.nlm.nih.gov/17519439/'],
 mghLisf:['MGH Sports Medicine – Lisfranc injuries','https://www.massgeneral.org/orthopaedics/sports-medicine/conditions-and-treatments/lisfranc-injuries'],
 jones:['Fifth metatarsal Jones fractures: diagnosis and treatment (review), JBJS Rev 2021','https://pubmed.ncbi.nlm.nih.gov/34932521/'],
 morton:['Matthews et al. – Non-surgical interventions for Morton’s neuroma: systematic review and meta-analysis, J Foot Ankle Res 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC6375221/'],
 sever:['Conservative treatment of Sever’s disease: systematic review, J Clin Med 2024','https://pmc.ncbi.nlm.nih.gov/articles/PMC10932217/'],
 perot:['van Dijk et al. – ESSKA-AFAS international consensus statement on peroneal tendon pathologies, 2018','https://pubmed.ncbi.nlm.nih.gov/29767272/'],
 mghTaa:['MGH Foot & Ankle – PT guidelines after total ankle arthroplasty','https://www.massgeneral.org/assets/MGH/pdf/orthopaedics/foot-ankle/PT-guidelines-total-ankle-arthroplasty-final.pdf'],
 tts:['Tarsal tunnel syndrome: conservative and surgical management (PubMed reviews)',PM('tarsal tunnel syndrome management review')],
 aha:['Winstein et al. – Guidelines for adult stroke rehabilitation and recovery, AHA/ASA 2016','https://pubmed.ncbi.nlm.nih.gov/27145936/'],
 niceStr:['NICE NG236 – Stroke rehabilitation in adults (2023)','https://www.nice.org.uk/guidance/ng236'],
 kngfStr:['Veerbeek et al. – KNGF clinical practice guideline for physical therapy in patients with stroke (2014)','https://www.sfphysio.fr/docs/2015214232_kngf-stroke-2014.pdf'],
 pd:['Osborne et al. – Physical therapist management of Parkinson disease CPG (APTA), Phys Ther 2022','https://pubmed.ncbi.nlm.nih.gov/34963139/'],
 ms:['Kalb et al. – Exercise and lifestyle physical activity recommendations for people with multiple sclerosis, Mult Scler 2020','https://pmc.ncbi.nlm.nih.gov/articles/PMC7575303/'],
 gbs:['Khan & Amatya – Multidisciplinary care for Guillain-Barré syndrome, Cochrane Review','https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.CD008505.pub2/full'],
 bell:['Baugh et al. – Clinical practice guideline: Bell’s palsy, AAO-HNS 2013','https://pubmed.ncbi.nlm.nih.gov/24189771/'],
 bellC:['de Almeida et al. – Management of Bell palsy: clinical practice guideline, CMAJ 2014','https://www.cmaj.ca/content/186/12/917'],
 rnp:['Shao et al. – Radial nerve palsy associated with fractures of the shaft of the humerus: systematic review, J Bone Joint Surg Br 2005','https://pubmed.ncbi.nlm.nih.gov/16326879/'],
 fnp:['An overview of common peroneal nerve dysfunction and its relation to falls, 2022','https://pubmed.ncbi.nlm.nih.gov/36169699/'],
 wing:['Martin & Fish – Scapular winging: anatomical review, diagnosis, and treatments, Curr Rev Musculoskelet Med 2008','https://pubmed.ncbi.nlm.nih.gov/19468892/'],
 crps:['Royal College of Physicians – Complex regional pain syndrome in adults: UK guidelines (2nd ed., 2018)','https://www.rcp.ac.uk/resources/complex-regional-pain-syndrome-in-adults-2nd-edition/'],
 fibro:['Macfarlane et al. – EULAR revised recommendations for the management of fibromyalgia, Ann Rheum Dis 2017','https://pubmed.ncbi.nlm.nih.gov/27377815/'],
 niceLbp:['NICE NG59 – Low back pain and sciatica in over 16s (updated July 2026)','https://www.nice.org.uk/guidance/ng59'], cochHipEx:['Hall, Lawford et al. – Exercise for osteoarthritis of the hip, Cochrane review CD007912 (2026 update)','https://www.cochrane.org/about-us/news/exercise-helps-hip-arthritis-pain-perhaps-less-we-thought'], niceCp:['NICE NG193 – Chronic pain (primary and secondary) in over 16s (2021)','https://www.nice.org.uk/guidance/ng193'],
 falls:['Montero-Odasso et al. – World guidelines for falls prevention and management for older adults, Age Ageing 2022','https://pmc.ncbi.nlm.nih.gov/articles/PMC9523684/'],
 cochCr:['Dibben, Taylor et al. – Exercise-based cardiac rehabilitation for coronary heart disease, Cochrane review CD001800 (2026 update)','https://www.cochrane.org/about-us/news/cardiac-rehabilitation-cuts-hospital-admissions-and-heart-attack-risk'], esc:['Pelliccia et al. – 2020 ESC Guidelines on sports cardiology and exercise in patients with cardiovascular disease','https://pubmed.ncbi.nlm.nih.gov/32860412/'],
 bacpr:['BACPR – Standards and core components for cardiovascular disease prevention and rehabilitation','https://www.bacpr.org/resources/publications'],
 bts:['Bolton et al. – British Thoracic Society guideline on pulmonary rehabilitation in adults, Thorax 2013','https://thorax.bmj.com/content/68/Suppl_2/ii1.full'],
 atsPr:['Spruit et al. – ATS/ERS statement: key concepts and advances in pulmonary rehabilitation, 2013','https://pubmed.ncbi.nlm.nih.gov/24127811/'],
 lymph:['Davies et al. – Interventions for breast cancer-related lymphedema CPG (APTA Oncology), Phys Ther 2020','https://pubmed.ncbi.nlm.nih.gov/32589208/'],
 nicePf:['NICE NG210 – Pelvic floor dysfunction: prevention and non-surgical management (2021)','https://www.nice.org.uk/guidance/ng210'],
 pfmt:['Dumoulin et al. – Pelvic floor muscle training versus no treatment for urinary incontinence in women, Cochrane Review',PM('Dumoulin pelvic floor muscle training versus no treatment urinary incontinence women Cochrane')],
 acog:['ACOG Committee Opinion No. 804 – Physical activity and exercise during pregnancy and the postpartum period, 2020','https://pubmed.ncbi.nlm.nih.gov/32217980/'],
 dra:['Abdominal and pelvic floor muscle training for diastasis recti abdominis postpartum: systematic review and meta-analysis, 2021','https://pmc.ncbi.nlm.nih.gov/articles/PMC8721086/'],
 eularPa:['Rausch Osthoff et al. – 2018 EULAR recommendations for physical activity in inflammatory arthritis and osteoarthritis','https://pubmed.ncbi.nlm.nih.gov/29997112/'],
 sarah:['Lamb et al. – Exercises to improve function of the rheumatoid hand (SARAH): RCT, Lancet 2015','https://pubmed.ncbi.nlm.nih.gov/25308290/'],
 bacpar:['BACPAR – Evidence-based clinical guidelines for the physiotherapy management of adults with lower limb prostheses (2012)','https://acpopc.csp.org.uk/system/files/bacpar_amputee_rehab_guidelines_2012_1.pdf'],
 glad:['Skou & Roos – Good Life with osteoArthritis in Denmark (GLA:D): education and supervised neuromuscular exercise, BMC Musculoskelet Disord 2017','https://pmc.ncbi.nlm.nih.gov/articles/PMC5297181/'],
 // 2026-12: νέες οδηγίες και νέα πρωτόκολλα (βλ. /mnt/project-files/anatomy3d-rehab-updates/)
 cpgAch24:['Achilles pain, stiffness, and muscle power deficits: midportion Achilles tendinopathy CPG (revision 2024), JOSPT','https://www.jospt.org/doi/10.2519/jospt.2024.0302'],
 aspAcl:['Kotsifaki et al. – Aspetar clinical practice guideline on rehabilitation after ACL reconstruction, Br J Sports Med 2023','https://pubmed.ncbi.nlm.nih.gov/36731908/'],
 cpgHipOA25:['Hip pain and mobility deficits – hip osteoarthritis CPG (revision 2025), JOSPT','https://www.jospt.org/doi/10.2519/jospt.2025.0301'],
 cpgNahp:['Enseki et al. – Hip pain and movement dysfunction associated with nonarthritic hip joint pain CPG (revision 2023), JOSPT','https://www.orthopt.org/content/s/hip-pain-and-movement-dysfunction-associated-with-nonarthritic-hip-joint-pain-revision-2023'],
 niceOa:['NICE NG226 – Osteoarthritis in over 16s: diagnosis and management (2022)','https://www.nice.org.uk/guidance/ng226'],
 atsPr23:['Rochester et al. – Pulmonary rehabilitation for adults with chronic respiratory disease: ATS clinical practice guideline, 2023','https://pubmed.ncbi.nlm.nih.gov/37581410/'],
 simpCt:['Simpson et al. – Effectiveness of non-surgical interventions for rotator cuff calcific tendinopathy: systematic review, J Rehabil Med 2020','https://uhra.herts.ac.uk/id/eprint/8587/1/Simpson_2020_CT_RC_JRM.pdf'],
 kchMc:['King’s College Hospital (NHS) – Metacarpal fractures, hand therapy advice','https://www.kch.nhs.uk/wp-content/uploads/2025/08/Metacarpal-Fractures.pdf'],
 powhMc:['Prince of Wales Hospital Sydney – Conservative management of metacarpal fractures, hand therapy protocol','https://www.seslhd.health.nsw.gov.au/sites/default/files/HandTherapy/docs/POWHMetacarpalfractureConservatve.pdf'],
 slRev:['Wolff & Wolfe – Rehabilitation for scapholunate injury: application of scientific and clinical evidence to practice, J Hand Ther 2016','https://pubmed.ncbi.nlm.nih.gov/27264900/'],
 bsshVp:['British Society for Surgery of the Hand (BSSH) – Volar plate injury','https://www.bssh.ac.uk/patients/conditions/1021/volar_plate_injury'],
 powhVp:['Prince of Wales Hospital Sydney – PIP joint volar plate injury, hand therapy protocol','https://www.seslhd.health.nsw.gov.au/sites/default/files/HandTherapy/docs/POWHPIPVolarPlate.pdf'],
 bsiRtr:['Return to running after tibial bone stress injury: review, Sports Med 2024','https://link.springer.com/article/10.1007/s40279-024-02051-y'],
 bsiWarden:['Graded return-to-run programme for bone stress injury (adapted from Warden et al.), BJSM','https://blogs.bmj.com/bjsm/files/2019/05/Table-D-Graded-Return-to-Run-Program-for-Bone-Stress-Injury-adapted-from-Warden-et-al-2016.pdf'],
 hssMlk:['Hospital for Special Surgery (HSS) – Knee multiligament reconstruction (ACL/PCL/LCL) post-operative guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Knee-Multiligament-Reconstruction-ACL-PCL-LCL-Post-operative.pdf'],
 uvaMlk:['UVA Orthopaedics – Multi-ligament knee reconstruction protocol',UVA.replace('2024/09/','2023/01/')+'Multi-ligament-Protocol.pdf'],
 utahPat:['University of Utah Health – ORIF patella fracture post-operative protocol','https://hipandkneepreservation.med.utah.edu/pdfs/orif-patella-fracture-post-op-new.pdf'],
 unmExt:['University of New Mexico Sports Medicine – Extensor mechanism repair rehabilitation (2025)','https://hsc.unm.edu/medicine/departments/ortho-rehab/orthopaedics/fellowships/sports/_id_docs/2025_sports_protocols/extensor-mechanism-rehab.pdf'],
 turfRev:['Turf toe and first metatarsophalangeal joint injuries: review, Curr Rev Musculoskelet Med 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC10587038/'],
 aoDcm:['Fehlings et al. – Clinical practice guideline for the management of degenerative cervical myelopathy (AO Spine), Global Spine J 2017','https://pubmed.ncbi.nlm.nih.gov/29164035/'],
 sciEx:['Martin Ginis et al. – Evidence-based scientific exercise guidelines for adults with spinal cord injury, Spinal Cord 2018','https://link.springer.com/article/10.1038/s41393-017-0017-3'],
 iwgdf:['Bus et al. – Guidelines on the prevention of foot ulcers in persons with diabetes (IWGDF 2023 update)','https://pubmed.ncbi.nlm.nih.gov/37302121/'],
 acsmT2d:['Kanaley et al. – Exercise/physical activity in individuals with type 2 diabetes: ACSM consensus statement, Med Sci Sports Exerc 2022','https://pubmed.ncbi.nlm.nih.gov/35029593/'],
 acsmCa:['Campbell et al. – Exercise guidelines for cancer survivors: international multidisciplinary roundtable consensus, Med Sci Sports Exerc 2019','https://pubmed.ncbi.nlm.nih.gov/31626055/'],
 niceLc:['NICE NG188 – COVID-19 rapid guideline: managing the long-term effects of COVID-19','https://www.nice.org.uk/guidance/ng188'],
 whoPcc:['World Health Organization – Post COVID-19 condition','https://www.who.int/teams/health-care-readiness/post-covid-19-condition'],
 icfsrF:['Dent et al. – Physical frailty: ICFSR international clinical practice guidelines for identification and management, 2019','https://pubmed.ncbi.nlm.nih.gov/31641726/'],
 icfsrS:['Dent et al. – International clinical practice guidelines for sarcopenia (ICFSR): screening, diagnosis and management, 2018','https://pubmed.ncbi.nlm.nih.gov/30498820/'],
 engel:['Engelbert et al. – Evidence-based rationale for physical therapy in joint hypermobility syndrome / hypermobile Ehlers-Danlos, Am J Med Genet 2017','https://doi.org/10.1002/ajmg.c.31546'],
 aaosRc:['AAOS – Management of Rotator Cuff Injuries, clinical practice guideline (2025 update)','https://www.aaos.org/quality/quality-programs/rotator-cuff/'],
 moonRc:['Kuhn et al. (MOON Shoulder Group) – Effectiveness of physical therapy in treating atraumatic full-thickness rotator cuff tears, J Shoulder Elbow Surg 2013','https://pubmed.ncbi.nlm.nih.gov/23540577/'],
 kukkRc:['Kukkonen et al. – Randomised trials of physiotherapy vs surgical repair for non-traumatic supraspinatus tears (PubMed)',PM('Kukkonen nontraumatic supraspinatus tear physiotherapy repair randomized')],
 ptRc:['Partial-thickness rotator cuff tears: non-operative management, reviews (PubMed)',PM('partial-thickness rotator cuff tear nonoperative management exercise')],
 iowaDelt:['University of Iowa – Anterior deltoid programme for massive rotator cuff tears (Jackins / Levy)','https://orthopedics.medicine.uiowa.edu/sites/orthopedics.medicine.uiowa.edu/files/2024-08/Jackins%20Ofer%20Levy%20protocol.pdf'],
 sluDelt:['Saint Louis University – Anterior deltoid exercises for non-operative treatment of massive rotator cuff tears','https://slu.edu/medicine/orthopaedic-surgery/sports-medicine/-pdf/anterior-deltoid-exercises-for-non-operative-treatment-of-patients-with-massive-rotator-cuff-tears.pdf'],
 wilkThr:['Wilk et al. – Glenohumeral internal rotation deficit and rehabilitation of the throwing shoulder (PubMed)',PM('Wilk glenohumeral internal rotation deficit throwing shoulder rehabilitation')],
 lhbRev:['Proximal (long head) biceps rupture: non-operative versus operative outcomes (PubMed)',PM('proximal biceps tendon rupture nonoperative treatment outcomes')],
 uthOlec:['University of Utah Health – Olecranon fracture post-operative therapy prescription','https://chalmersmd.med.utah.edu/pdfs/PostOlecranonTherapyPrescription.pdf'],
 elbStiff:['Post-traumatic elbow stiffness: splinting, rehabilitation and arthrolysis (PubMed)',PM('post-traumatic elbow stiffness rehabilitation static progressive splinting arthrolysis')],
 uvaTri:['UVA Orthopaedics – Triceps repair protocol',UVA+'Triceps-repair.pdf'],
 eularHand:['Kloppenburg et al. – 2018 update of the EULAR recommendations for the management of hand osteoarthritis','https://pubmed.ncbi.nlm.nih.gov/30154087/'],
 scheuRev:['Scheuermann’s kyphosis: conservative treatment, exercise and bracing (PubMed)',PM('Scheuermann kyphosis conservative treatment exercise bracing')],
 perthesRev:['Legg-Calvé-Perthes disease: management and physiotherapy (PubMed)',PM('Legg-Calve-Perthes disease physiotherapy management')],
 scfeRev:['Slipped capital femoral epiphysis: fixation in situ and return to activity (PubMed)',PM('slipped capital femoral epiphysis in situ fixation return to sport')],
 fnsfRev:['Femoral neck stress fractures in athletes: diagnosis, management, return to running (PubMed)',PM('femoral neck stress fracture athletes management return to running')],
 hssPao:['Hospital for Special Surgery (HSS) – Periacetabular osteotomy post-operative guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Hip-PeriacetabularOsteotomy-Post-operative.pdf'],
 chopPao:['Children’s Hospital of Philadelphia – Periacetabular osteotomy (PAO) protocol','https://chop.edu/sites/default/files/pao-protocol.pdf'],
 kanon:['Frobell et al. – Treatment for acute ACL tear: five-year outcome of the KANON randomised trial, BMJ 2013','https://pubmed.ncbi.nlm.nih.gov/23349407/'],
 kanonEx:['KANON trial – rehabilitation (training) protocol, NEJM 2010 appendix','https://www.fysio.dk/globalassets/documents/fysioterapeuten/2010/13/traeningsprotokol_nejm_appendix.pdf'],
 cpgAclP:['Arundale et al. – Exercise-based knee and ACL injury prevention CPG (2023 update), JOSPT','https://pubmed.ncbi.nlm.nih.gov/36587265/'],
 rbUka:['Royal Berkshire NHS – Unicompartmental knee replacement: advice and exercises','https://www.royalberkshire.nhs.uk/media/kwcpdnrr/uni-compartmental-knee-replacement-advice-and-exercises_oct25.pdf'],
 rohTto:['Royal Orthopaedic Hospital NHS – Tibial tuberosity osteotomy rehabilitation guideline','https://roh.nhs.uk/doc-men-hidden/patient-information/rehabilitation-guidelines/504-tibial-tuberosity-osteotomy-v5'],
 kise:['Kise et al. – Exercise therapy versus arthroscopic partial meniscectomy for degenerative meniscal tear, BMJ 2016','https://pubmed.ncbi.nlm.nih.gov/27440192/'],
 jonsson:['Jonsson et al. – New regimen for eccentric calf-muscle training in insertional Achilles tendinopathy, BJSM 2008','https://pubmed.ncbi.nlm.nih.gov/18184750/'],
 pplRev:['Plantar plate injury of the lesser metatarsophalangeal joints: conservative management (PubMed)',PM('plantar plate tear lesser metatarsophalangeal joint conservative management')],
 ng252:['NICE NG252 – Rehabilitation for chronic neurological disorders including acquired brain injury (2025)','https://www.nice.org.uk/guidance/ng252'],
 cpGuide:['Jackman et al. – Interventions to improve physical function for children and young people with cerebral palsy: international clinical practice guideline, DMCN 2022','https://pubmed.ncbi.nlm.nih.gov/34549424/'],
 pppdVr:['Vestibular physical therapy in persistent postural-perceptual dizziness: systematic review and meta-analysis, 2025','https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12347945/'],
 escPad:['Mazzolai et al. – 2024 ESC Guidelines for the management of peripheral arterial and aortic diseases','https://pubmed.ncbi.nlm.nih.gov/39210722/'],
 kdigo:['KDIGO 2024 – Clinical practice guideline for the evaluation and management of chronic kidney disease','https://kdigo.org/guidelines/ckd-evaluation-and-management/'],
 macPre:['Macmillan / RCAnaes / NIHR – Prehabilitation for people with cancer: clinical and implementation guidelines','https://www.macmillan.org.uk/healthcare-professionals/cancer-pathways/prehabilitation'],
 cg83:['NICE CG83 – Rehabilitation after critical illness in adults','https://www.nice.org.uk/guidance/cg83'],
 uvaAclM:['UVA Orthopaedics – ACL reconstruction with meniscal repair protocol',UVA.replace('2024/09/','2024/12/')+'ACL-Meniscal-Repair-protocol.pdf'],
 hssMen:['Hospital for Special Surgery (HSS) – Meniscus repair post-operative guideline (tear-type appendix)','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Knee-MeniscusRepair-Post-operative.pdf'],
 tcoBh:['Twin Cities Orthopedics – Bucket-handle meniscus repair protocol','https://tcomn.com/wp-content/uploads/2022/09/JDJ_BucketHandleMeniscus_2.12.26.pdf'],
 bouMen:['Bouchard et al. – Postoperative rehabilitation protocol after isolated meniscal repair: a systematic review, OJSM 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC12290329/'],
 uvaRoot:['UVA Orthopaedics – Meniscal root repair protocol',UVA.replace('2024/09/','2024/12/')+'Root-Repair-2.pdf'],
 sluMat:['Saint Louis University – Meniscal allograft transplantation rehab protocol','https://www.slu.edu/medicine/orthopaedic-surgery/sports-medicine/-pdf/meniscal-allograft-transplantation.pdf'],
 sluMx:['Saint Louis University – Knee arthroscopy, meniscectomy, chondroplasty protocol','https://www.slu.edu/medicine/orthopaedic-surgery/sports-medicine/-pdf/knee-arthroscopy-meniscectomy-chondroplasty-loose-body-removal.pdf'],
 wbAclRev:['William Beaumont Army Medical Center – Revision ACL reconstruction protocol','https://william-beaumont.tricare.mil/Portals/149/ACL%20Reconstruction%20-%20Revision.pdf'],
 iocPed:['Ardern et al. – 2018 IOC consensus statement on paediatric ACL injuries, BJSM','https://pmc.ncbi.nlm.nih.gov/articles/PMC5867447/'],
 unmSp:['University of New Mexico Sports Medicine – Protocols (ACL & MCL/PLC, ACL + meniscus repair)','https://hsc.unm.edu/medicine/departments/ortho-rehab/orthopaedics/fellowships/sports/_id_docs/sports-medicine-protocols.pdf'],
 sluPlc:['Saint Louis University – LCL and posterolateral corner repair/reconstruction protocol','https://www.slu.edu/medicine/orthopaedic-surgery/sports-medicine/-pdf/knee-lcl-and-posterolateral-corner-repair-and-reconstruction.pdf'],
 sluMclR:['Saint Louis University – Knee MCL reconstruction protocol','https://www.slu.edu/medicine/orthopaedic-surgery/sports-medicine/-pdf/knee-mcl-reconstruction.pdf'],
 sluTsp:['Saint Louis University – Tibial spine repair protocol','https://www.slu.edu/medicine/orthopaedic-surgery/sports-medicine/-pdf/tibial-spine-repair.pdf'],
 tsRev:['Tibial spine fractures: state of the art (review, PubMed)','https://pubmed.ncbi.nlm.nih.gov/37321295/'],
 arthroF:['Rushdi et al. – Arthrofibrosis following ACL reconstruction, Malays Orthop J 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC6915315/'],
 mghAcjr:['MGH Sports Medicine – Acromioclavicular joint reconstruction protocol',MGHP+'rehabilitation-protocol-for-acromioclavicular-joint-reconstruction.pdf'],
 sluAcjr:['Saint Louis University – AC joint reconstruction protocol','https://www.slu.edu/medicine/orthopaedic-surgery/sports-medicine/-pdf/ac-joint-reconstruction.pdf'],
 sluSubs:['Saint Louis University – Subscapularis repair protocol','https://www.slu.edu/medicine/orthopaedic-surgery/sports-medicine/-pdf/subscapularis-repair.pdf'],
 sluRel:['Saint Louis University – Shoulder manipulation and arthroscopic capsular release protocol','https://www.slu.edu/medicine/orthopaedic-surgery/sports-medicine/-pdf/shoulder-manipulation-and-shoulder-arthroscopic-capsular-release.pdf'],
 sluPhOrif:['Saint Louis University – Proximal humerus and greater tuberosity ORIF protocol','https://www.slu.edu/medicine/orthopaedic-surgery/sports-medicine/-pdf/proximal-humerus-and-greater-tuberosity-orif.pdf'],
 sluHemi:['Saint Louis University – Hemiarthroplasty for proximal humerus fracture protocol','https://www.slu.edu/medicine/orthopaedic-surgery/sports-medicine/-pdf/hemiarthroplasty-for-proximal-humerus-fracture.pdf'],
 humRct:['Humeral shaft fracture: randomised trial of non-operative (functional brace) vs plate fixation (PubMed)','https://pubmed.ncbi.nlm.nih.gov/31576178/'],
 sluGmed:['Saint Louis University – Gluteus medius repair protocol','https://www.slu.edu/medicine/orthopaedic-surgery/sports-medicine/-pdf/gluteus-medius-repair.pdf'],
 uvaGlut:['UVA Orthopaedics – Hip gluteal tendon repair protocol',UVA.replace('2024/09/','2024/12/')+'Hip-gluteal-tendon-repair.pdf'],
 sluOlt:['Saint Louis University – Ankle arthroscopy with or without talar OCD microfracture protocol','https://www.slu.edu/medicine/orthopaedic-surgery/sports-medicine/-pdf/ankle-arthroscopy-w-or-w-o-talar-ocd-microfx.pdf'],
 aaosCalc:['AAOS OrthoInfo – Calcaneus (heel bone) fractures','https://orthoinfo.aaos.org/en/diseases--conditions/calcaneus-heel-bone-fractures'],
 aaosTib:['AAOS OrthoInfo – Tibia (shinbone) shaft fractures','https://orthoinfo.aaos.org/en/diseases--conditions/tibia-shinbone-shaft-fractures'],
 tibWb:['Gross et al. – Can tibial shaft fractures bear weight after intramedullary nailing? RCT (PubMed)','https://pubmed.ncbi.nlm.nih.gov/27049908/'],
 aaosFem:['AAOS OrthoInfo – Femur shaft fractures (broken thighbone)','https://orthoinfo.aaos.org/en/diseases--conditions/femur-shaft-fractures-broken-thighbone'],
 hssLesR:['Hospital for Special Surgery (HSS) – Lateral elbow tendon repair, post-operative guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Elbow-LateralElbowTendonRepair-Post-operative.pdf'],
 uvaLeD:['UVA Orthopaedics – Lateral epicondyle (tennis elbow) debridement with tendon repair protocol',UVA+'Lateral-Epicondyle-Tennis-Elbow-Debridement-with-tendon-repair.pdf'],
 uvaUclR:['UVA Orthopaedics – Elbow UCL repair (throwing athlete) protocol',UVA+'Elbow-UCL-repair-throwing-athlete.pdf'],
 uwUclR:['UW Health – UCL repair rehabilitation guideline',UWB+'9784925a48e1243c/original/Rehab-Guideline-UCL-Repair.pdf'],
 ufItp:['University of Florida Orthopaedics – Interval throwing program (return to throwing)','https://www.ortho.ufl.edu/sites/default/files/2023-02/interval-throwing-program-return-to-throwing.pdf'],
 mghItp:['Mass General Sports Medicine – Interval throwing program',MGHP+'mass-general-interval-throwing-program.pdf'],
 hssScope:['HSS – Elbow arthroscopy: loose body / posterior bone spur decompression guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Elbow-ScopeLooseBody-PosteriorBoneSpurDecompression-Post-operative.pdf'],
 uwScope:['UW Health – Loose body removal and arthroscopic debridement of the elbow',UWB+'61ed09723f22c084/original/Rehab-Guideline-Loose-Body-Removal-and-Arthroscopic-Debridements-of-the-Elbow.pdf'],
 hssUnt:['HSS – Ulnar nerve transposition, post-operative guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Elbow-UlnarNerveTransposition-Post-operative.pdf'],
 uvaRhr:['UVA Orthopaedics – Radial head replacement protocol',UVA+'Radial-head-replacement.pdf'],
 utahRh:['University of Utah (Chalmers) – Radial head fixation/replacement therapy protocol','https://chalmersmd.med.utah.edu/pdfs/PostRadialHead.pdf'],
 utahDh:['University of Utah (Chalmers) – Distal humerus ORIF protocol','https://www.chalmersmd.med.utah.edu/pdfs/PostDistalHumerusORIF.pdf'],
 uvaTea:['UVA Orthopaedics – Total elbow arthroplasty protocol',UVA+'Elbow-Total-Arthroplasty.pdf'],
 bwhTea:['Brigham and Women’s – Total elbow arthroplasty protocol','https://brighamandwomens.org/assets/bwh/patients-and-families/rehabilitation-services/pdfs/elbow-total-elbow-arthroplasty-bwh.pdf'],
 utahCap:['University of Utah (Chalmers) – Capitellar osteochondral defect protocol','https://www.chalmersmd.med.utah.edu/pdfs/capitellar-osteochondral-defect-2026.pdf'],
 ijsptCap:['Rehabilitation of capitellar OCD lesions in gymnasts – current concepts, IJSPT','https://ijspt.scholasticahq.com/article/155474-rehabilitation-of-capitellar-osteochondritis-dissecans-ocd-lesions-in-gymnasts-a-review-of-current-concepts-and-treatment'],
 uvaTfr:['UVA Orthopaedics – Trigger finger release protocol',UVA+'Trigger-finger-release.pdf'],
 uvaDqr:['UVA Orthopaedics – De Quervain’s release protocol',UVA+'deQuarvain_s-release.pdf'],
 uvaLrti:['UVA Orthopaedics – Thumb CMC arthroplasty (LRTI) protocol',UVA+'Thumb-CMC-LRTI.pdf'],
 ashtLrti:['American Society of Hand Therapists – LRTI guideline','https://asht.org/sites/asht/files/docs/2018/lrti_2018_revised.pdf'],
 hssLat:['HSS – Latissimus tear, non-operative guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Shoulder-LatissimusTear-Non-operative.pdf'],
 cpgCmt:['Kaplan et al. – Congenital muscular torticollis CPG, APTA Academy of Pediatric PT 2018','https://www.apta.org/patient-care/evidence-based-practice-resources/cpgs/physical-therapy-management-of-congenital-muscular-torticollis-a-2018-evidence-based-clinical-practice-guideline-from-the-apta-academy-of-pediatric-physical-therapy-cpg'],
 coccRev:['Physiotherapy approaches for coccydynia – systematic review, BMC Musculoskelet Disord 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC12105126/'],
 hssCore:['HSS – Hip arthroscopy with core decompression guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Hip-ArthroscopywithCoreDecompression-Post-operative.pdf'],
 hssRf:['HSS – Rectus femoris repair, post-operative guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Hip-RectusFemorisRepair-Post-operative.pdf'],
 mghCore:['Mass General Sports Medicine – Core muscle repair protocol',MGHP+'rehabilitation-protocol-for-core-muscle-repair-protocol.pdf'],
 mghPub:['Mass General Sports Medicine – Athletic pubalgia, non-operative protocol',MGHP+'rehabilitation-protocol-for-athletic-pubalgia-non-operative-management.pdf'],
 uwOcdN:['UW Health – Knee osteochondritis dissecans, non-operative guideline',UWB+'b6a02046b1e9bf41/original/Rehab-Guideline-Osteochondritis-Dissecans-Non-operative-Care-Knee.pdf'],
 uwOcdO:['UW Health – Knee osteochondritis dissecans, operative guideline',UWB+'624137dd7ea118d4/original/Rehabilitation-Guideline-Osteochondritis-Dissecans-operative-care-knee.pdf'],
 hssPfa:['HSS – Patellofemoral joint replacement','https://www.hss.edu/health-library/conditions-and-treatments/patellofemoral-joint-replacement'],
 uwQc:['UW Health Sports Medicine – Quadriceps contusion','https://uwhealth.org/sports-medicine/clinic/quadriceps-contusion/11488'],
 calfQ:['Green et al. – Assessment, management and prevention of calf muscle strain injuries, Sports Med Open 2022','https://pmc.ncbi.nlm.nih.gov/articles/PMC8761182/'],
 uwCecs:['UW Health – Chronic exertional compartment syndrome (fasciotomy) guideline',UWB+'9e93f2ab2f20fb9f/original/Rehab-Guideline-CECS.pdf'],
 paiRev:['Posterior ankle impingement syndrome: a systematic four-stage approach, World J Orthop 2016','https://pmc.ncbi.nlm.nih.gov/articles/PMC5065672/'],
 hssHr:['HSS – Hallux rigidus surgery FAQ (cheilectomy and fusion)','https://www.hss.edu/files/faq-hallux-rigidus-surgery.pdf'],
 niceNg123:['NICE NG123 – Urinary incontinence and pelvic organ prolapse in women','https://www.nice.org.uk/guidance/ng123'],
 cochProst:['Cochrane – Conservative interventions for urinary incontinence after prostate surgery (2023)','https://www.cochrane.org/CD014799'],
 cpgDcd:['APTA Academy of Pediatric PT – Children with developmental coordination disorder CPG 2026','https://www.apta.org/patient-care/evidence-based-practice-resources/cpgs/physical-therapy-management-of-children-with-developmental-coordination-disorder'],
 umichPcf:['Michigan Medicine – Posterior cervical spinal fusion: recovery','https://www.med.umich.edu/1libr/neurosurgery/PosteriorCervicalSpinalFusion'],
 cochHnc:['Cochrane – Exercise interventions for shoulder dysfunction in patients treated for head and neck cancer','https://www.cochrane.org/evidence/CD008693_exercise-interventions-shoulder-dysfunction-patients-treated-head-and-neck-cancer'],
 mghScj:['Mass General Sports Medicine – Sternoclavicular joint reconstruction protocol',MGHP+'rehabilitation-protocol-for-sternoclavicular-joint-reconstruction.pdf'],
 utahScj:['University of Utah (Ernat) – Sternoclavicular joint PT protocol','https://www.justinernatmd.med.utah.edu/pdf/sternoclavicular-joint-pt-protocol.pdf'],
 utahScap:['University of Utah (Chalmers) – Scapula ORIF protocol','https://chalmersmd.med.utah.edu/pdfs/PostScapulaORIF.pdf'],
 rfhScap:['Royal Free London NHS – Scapula fracture (patient information)','https://royalfree.nhs.uk/patients-and-visitors/patient-information-leaflets/scapula-fracture'],
 ssnRev:['Suprascapular nerve entrapment – review, J Clin Med 2020','https://pmc.ncbi.nlm.nih.gov/articles/PMC7465639/'],
 cpgGjo:['APTA – Physical therapist management of glenohumeral joint osteoarthritis CPG','https://apta.org/patient-care/evidence-based-practice-resources/cpgs/physical-therapist-management-of-glenohumeral-joint-osteoarthritis'],
 utahGhoa:['University of Utah (Ernat) – Glenohumeral arthritis non-operative PT protocol','https://www.justinernatmd.med.utah.edu/pdf/glenohumeral-arthritis-nonoperative-pt-protocol.pdf'],
 hssBic:['HSS – Biceps tendonitis, non-operative guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Shoulder-BicepsTendonitis-Non-operative.pdf'],
 bicDelphi:['Physical therapy interventions for biceps tendinopathy – international Delphi study, IJSPT 2022','https://pubmed.ncbi.nlm.nih.gov/35693861/'],
 uwScn:['UW Medicine – After scaphoid fracture nonunion surgery','https://honline.s.uw.edu/sites/default/files/record_pdfs/After-Your-Scaphoid-Fractures-Non-unions-Surgery.pdf'],
 mghKien:['Mass General – Kienböck’s disease','https://www.massgeneral.org/orthopaedics/hand/conditions-and-treatments/kienbocks-disease'],
 kienRev:['Recent advances in assessment and treatment in Kienböck’s disease, J Clin Med 2022','https://www.mdpi.com/2077-0383/11/3/664'],
 kchPh:['King’s College Hospital NHS – Proximal phalanx fractures (hand therapy)','https://www.kch.nhs.uk/wp-content/uploads/2024/01/3815-Proximal-phalanx-fractures-v3-1.pdf'],
 eatPh:['Eaton Hand – Phalanx fracture therapy','https://eatonhand.com/thr/thr106.htm'],
 uvaPrc:['UVA Orthopaedics – Wrist proximal row carpectomy protocol',UVA+'Wrist-proximal-row-carpectomy.pdf'],
 eatNr:['Eaton Hand – Digital nerve repair therapy','https://eatonhand.com/thr/thr047.htm'],
 eatMu:['Eaton Hand – Ulnar and/or median nerve repair therapy','https://eatonhand.com/thr/thr048.htm'],
 sbUso:['Steadman Hawkins / SB Ortho – Ulnar shortening osteotomy protocol','https://sbortho.com/wp-content/uploads/2023/09/ulnar-shortening-osteotomy-new.pdf'],
 ecuRev:['Extensor carpi ulnaris tendon pathology – review, Curr Rev Musculoskelet Med 2017','https://pmc.ncbi.nlm.nih.gov/articles/PMC5344855/'],
 worcRib:['Worcestershire Acute NHS – Physiotherapy advice and exercises following rib fractures','https://www.worcsacute.nhs.uk/leaflets/physiotherapy-advice-and-exercises-following-rib-fractures/'],
 hssHres:['HSS – Hip resurfacing, post-operative guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Hip-Resurfacing-Post-operative.pdf'],
 chopShd:['Children’s Hospital of Philadelphia – Surgical hip dislocation protocol','https://chop.edu/sites/default/files/surgical-hip-disclocation-protocol.pdf'],
 wiscShd:['UW Orthopedics (Wisconsin) – Surgical hip dislocation rehabilitation','https://ortho.wisc.edu/wp-content/uploads/2023/05/surgical-hip-rehab.pdf'],
 acetMa:['Weight-bearing protocols after operatively treated acetabular fractures – systematic review and meta-analysis, J Clin Med 2024','https://pmc.ncbi.nlm.nih.gov/articles/PMC11204460/'],
 aoPelv:['AO Surgery Reference – Stable pelvic ring injuries: nonoperative treatment','https://surgeryreference.aofoundation.org/orthopedic-trauma/adult-trauma/pelvic-ring/stable-ring/nonoperative'],
 cuhPelv:['Cambridge University Hospitals – Exercises after a pelvic fracture','https://cuh.nhs.uk/patient-information/exercises-after-a-pelvic-fracture'],
 sluPsoas:['Saint Louis University – Partial psoas release post-op protocol','https://slu.edu/medicine/orthopaedic-surgery/-pdf/partial_psoas_release_post-op_rehab_protocol_slu.pdf'],
 psoasRev:['Iliopsoas: pathology, diagnosis and treatment, Clin Sports Med 2016','https://pubmed.ncbi.nlm.nih.gov/27343394/'],
 spMer:['StatPearls – Meralgia paresthetica','https://www.ncbi.nlm.nih.gov/books/NBK557735/'],
 rbhThr:['Royal Berkshire NHS – Revision total hip replacement: advice and exercises','https://www.royalberkshire.nhs.uk/media/cd4jd1nk/revision-total-hip-replacement-advice-and-exercises_apr26.pdf'],
 stgDdh:['St George’s NHS – Developmental dysplasia of the hip (physiotherapy)','https://www.stgeorges.nhs.uk/wp-content/uploads/2026/06/PHY_DDH_03.pdf'],
 uvaTroch:['UVA Orthopaedics – MPFL / TTO / trochleoplasty protocol','https://med.virginia.edu/orthopaedic-surgery/wp-content/uploads/sites/242/2024/12/MPFL-TTO-Trochleoplasty-1.pdf'],
 rohTroch:['Royal Orthopaedic Hospital NHS – Trochleoplasty rehabilitation guideline','https://roh.nhs.uk/doc-men-hidden/patient-information/rehabilitation-guidelines/502-trochleoplasty-v5'],
 uvaDfo:['UVA Orthopaedics – HTO / DFO protocol','https://med.virginia.edu/orthopaedic-surgery/wp-content/uploads/sites/242/2024/12/HTO-DFO-Protocol-1.pdf'],
 nmDfo:['Northwestern Medicine – Distal femoral varus osteotomy protocol','https://www.nm.org/-/media/northwestern/resources/care-areas/orthopaedics/nmh-sports-medicine-protocols/knee/northwestern-medicine-distal-femoral-varus-osteotomy.pdf'],
 rtkaRev:['Rehabilitation for revision total knee replacement – survey and systematic review, BMC Musculoskelet Disord 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC9894733/'],
 fatpadRev:['Infrapatellar fat pad – review, Knee Surg Relat Res 2023','https://doi.org/10.1186/s43019-023-00192-4'],
 spPes:['StatPearls – Pes anserine bursitis','https://www.ncbi.nlm.nih.gov/books/NBK532941/'],
 aaosPes:['AAOS OrthoInfo – Pes anserine (knee tendon) bursitis','https://orthoinfo.aaos.org/en/diseases--conditions/pes-anserine-knee-tendon-bursitis'],
 tcoGr:['Twin Cities Orthopedics – Gastrocnemius recession protocol','https://tcomn.com/wp-content/uploads/2017/10/Gastrocnemius-Recession-Protocol_11-2025.pdf'],
 hssHw:['HSS – Ankle/foot surgery with hardware (fusion), post-operative guideline','https://www.hss.edu/files/HSSRehabilitationClinicalGuidelines-Ankle-Foot-SurgerywithHardware-Post-Operative.pdf'],
 tcoFus:['Twin Cities Orthopedics – Ankle and foot fusion and bone grafts','https://www.tcomn.com/wp-content/uploads/2014/08/Ankle_and_Foot_Fusion_and_Bone_Grafts.pdf'],
 rchPon:['Royal Children’s Hospital Melbourne – The Ponseti method for clubfoot correction','https://www.rch.org.au/uploadedFiles/Main/Content/ortho/factsheets/PONSETi_NON_RCH.pdf'],
 hssPon:['HSS – The Ponseti method for clubfoot correction','https://hss.edu/health-library/conditions-and-treatments/the-ponseti-method-for-clubfoot-correction'],
 racgpPp:['A guide to the management of paediatric pes planus, Aust J Gen Pract 2020','https://www1.racgp.org.au/ajgp/2020/may/paediatric-pes-planus'],
 aptaTw:['APTA ChoosePT – Physical therapy guide to toe walking','https://choosept.com/guide/physical-therapy-guide-toe-walking'],
 chocBp:['CHOC Children’s – Outpatient brachial plexus palsy physical therapy guideline','https://choc.org/files/careguidelines/Outpatient_Brachial_Plexus_Palsy_Physical_Therapy_Guideline.pdf'],
 cpsBp:['Canadian Paediatric Society – Neonatal brachial plexus palsy','https://cps.ca/documents/position/neonatal-brachial-plexus-palsy'],
 aptaSemls:['APTA – Clinical care guideline for PT after single-event multilevel surgery in cerebral palsy','https://www.apta.org/patient-care/evidence-based-practice-resources/cpgs/evidence-based-clinical-care-guideline-for-physical-therapy-management-of-single-event-multi-level-surgeries-for-children-adolescents-and-young-adults-with-cerebral-palsy-or-other-similar-neuromotor'],
 niceNg42:['NICE NG42 – Motor neurone disease: assessment and management','https://www.nice.org.uk/guidance/ng42'],
 dmdCare:['Birnkrant et al. – Diagnosis and management of Duchenne muscular dystrophy, Lancet Neurol 2018','https://pubmed.ncbi.nlm.nih.gov/29395989/'],
 cmtRev:['Rehabilitation management of Charcot-Marie-Tooth syndrome – systematic review, Medicine 2016','https://pmc.ncbi.nlm.nih.gov/articles/PMC4998680/'],
 cmtGait:['Physical therapy for gait and balance in Charcot-Marie-Tooth disease – scoping review 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC12298088/'],
 dystRev:['Effectiveness of physiotherapy for isolated cervical dystonia – systematic review and meta-analysis 2024','https://pmc.ncbi.nlm.nih.gov/articles/PMC10832109/'],
 ataxCons:['Consensus paper: management of degenerative cerebellar disorders, Cerebellum 2014','https://pubmed.ncbi.nlm.nih.gov/24222635/'],
 ilgAtax:['Ilg et al. – Motor training in degenerative spinocerebellar disease (intensive physiotherapy and exergames)','https://pmc.ncbi.nlm.nih.gov/articles/PMC4022207/'],
 ottJia:['Ottawa Panel – Structured physical activity in juvenile idiopathic arthritis CPG','https://www.apta.org/patient-care/evidence-based-practice-resources/cpgs/ottawa-panel-evidence-based-clinical-practice-guidelines-for-structured-physical-activity-in-the-management-of-juvenile-idiopathic-arthritis'],
 niceNg106:['NICE NG106 – Chronic heart failure in adults','https://www.nice.org.uk/guidance/ng106'],
 niceNg136:['NICE NG136 – Hypertension in adults','https://www.nice.org.uk/guidance/ng136'],
 niceNg246:['NICE NG246 – Overweight and obesity management','https://www.nice.org.uk/guidance/ng246'],
 btsBx:['British Thoracic Society – Guideline for bronchiectasis in adults (2019)','https://thorax.bmj.com/content/74/Suppl_1/1'],
 thorPre:['Preoperative rehabilitation for thoracic surgery – review','https://pubmed.ncbi.nlm.nih.gov/30531607/'],
 kymTube:['Alberta Health Services – Keep Your Move in the Tube (sternal precautions)','https://myhealth.alberta.ca/HealthTopics/heart-surgery/Documents/KeepYourMoveInTheTube.pdf'],
 uwStern:['UW Medicine – Movement recommendations after sternal incision','https://healthonline.washington.edu/sites/default/files/record_pdfs/Movement-Recommendations-Precautions-Thoracic-Surgery-Sternal-Incision_01-2024_a11y.pdf'],
 herniaSurge:['HerniaSurge – International guidelines for groin hernia management, Hernia 2018','https://pubmed.ncbi.nlm.nih.gov/29330835/'],
 draMa:['Abdominal and pelvic floor muscle training for diastasis recti postpartum – systematic review and meta-analysis','https://pmc.ncbi.nlm.nih.gov/articles/PMC8721086/'],
 draScop:['Diastasis recti rehabilitation in the postpartum period – scoping review 2024','https://pmc.ncbi.nlm.nih.gov/articles/PMC11023973/'],
 utahLcl:['University of Utah (Chalmers) – Elbow LCL repair/reconstruction protocol','https://chalmersmd.med.utah.edu/pdfs/PostLCLRepairReconstruction.pdf'],
 rtsRev:['Radial tunnel syndrome: review and best evidence, Hand Clin 2023','https://pubmed.ncbi.nlm.nih.gov/37276490/'],
 wuGang:['WashU Orthopedics – Ganglion cyst excision protocol','https://www.ortho.wustl.edu/content/Patient-Care/7085/Services/Hand-Microsurgery/Overview/Postoperative-Guidelines/Ganglion-Cyst-Excision.aspx'],
 uvaMcp:['UVA Orthopaedics – MCP joint arthroplasty protocol',UVA+'MCP-joint-arthroplasty.pdf'],
 kchSag:['King’s College Hospital NHS – Sagittal band injury (hand therapy)','https://www.kch.nhs.uk/wp-content/uploads/2026/07/Sagittal-Band-Injury.pdf'],
 uvaSag:['UVA Orthopaedics – Sagittal band repair protocol',UVA+'Sagittal-band-repair.pdf'],
 drujRev:['Distal radioulnar joint instability: diagnosis and treatment, J Hand Surg 2022','https://pubmed.ncbi.nlm.nih.gov/35291239/'],
 cuhCs:['Cambridge University Hospitals – Rehabilitation after central slip tendon injury','https://www.cuh.nhs.uk/patient-information/rehabilitation-following-a-central-slip-tendon-injury-to-the-finger/'],
 bsshBout:['BSSH – Boutonnière injury (patient information)','https://www.bssh.ac.uk/_userfiles/pages/files/Patients/Conditions/boutonniere_injury_information_leaflet_3.pdf'],
 eatBen:['Eaton Hand – Bennett’s fracture therapy','https://eatonhand.com/thr/thr028.htm'],
 uhlAmp:['University Hospitals of Leicester – Advice and exercises after losing part of a finger or thumb','https://www.uhleicester.nhs.uk/wp-content/uploads/2025/06/1252_042025-Advice-and-exercises-after-losing-partall-of-your-finger-or-thumb.pdf'],
 burnRev:['Procter – Rehabilitation of the burn patient, Indian J Plast Surg 2010','https://pmc.ncbi.nlm.nih.gov/articles/PMC3038404/'],
 burnPos:['Positioning and splinting after burns, Burns & Trauma 2015','https://burnstrauma.biomedcentral.com/articles/10.1186/s41038-015-0019-3'],
 llsRev:['Diagnosis and management of Little League shoulder – systematic review, 2021','https://pubmed.ncbi.nlm.nih.gov/34377716/'],
 spLle:['StatPearls – Little League elbow','https://www.statpearls.com/point-of-care/131176'],
 rbhCdr:['Royal Berkshire NHS – Cervical disc replacement: advice and exercises','https://royalberkshire.nhs.uk/media/4nfblklm/cervical-disc-replacement-advice-and-exercises_oct24.pdf'],
 afpCosto:['Costochondritis: rapid evidence review, Am Fam Physician 2021','https://www.aafp.org/pubs/afp/issues/2021/0700/p73.html'],
 ghCes:['Gloucestershire Hospitals NHS – Physiotherapy guideline: cauda equina syndrome','https://www.gloshospitals.nhs.uk/documents/10270/GHNHSFT_Physiotherapy_Guideline_Cauda_Equina_Syndrome_v_5_Final_1.pdf'],
 bakerRev:['Popliteal cysts: a current review, Orthopedics 2014','https://pubmed.ncbi.nlm.nih.gov/25102502/'],
 addRev:['Adductor longus avulsion: treatment and return to sport – review','https://pmc.ncbi.nlm.nih.gov/articles/PMC6624124/'],
 sljRev:['Sinding-Larsen-Johansson disease – scoping review, PeerJ 2024','https://pmc.ncbi.nlm.nih.gov/articles/PMC11438430/'],
 aaosDisc:['AAOS OrthoInfo – Discoid meniscus','https://orthoinfo.aaos.org/en/diseases--conditions/discoid-meniscus'],
 spPrep:['StatPearls – Prepatellar bursitis','https://www.ncbi.nlm.nih.gov/books/NBK557508/'],
 nuhIntoe:['Nottingham University Hospitals NHS – In-toeing in children','https://www.nuh.nhs.uk/intoeing'],
 hssLl:['HSS – Limb lengthening: post-operative physical therapy guide','https://www.hss.edu/files/ll-guide-postop-physical-therapy.pdf'],
 ifiRev:['Treatment strategies for ischiofemoral impingement – systematic review, 2020','https://pmc.ncbi.nlm.nih.gov/articles/PMC7471170/'],
 opRev:['Management of osteitis pubis in athletes: rehabilitation and return to training, 2019','https://pubmed.ncbi.nlm.nih.gov/30613167/'],
 lurieNav:['Lurie Children’s – Navicular stress fractures','https://www.luriechildrens.org/en/specialties-conditions/navicular-stress-fracture/'],
 navRev:['Navicular stress fracture outcomes in athletes: analysis of 62 injuries','https://pubmed.ncbi.nlm.nih.gov/28842101/'],
 accRev:['Accessory navicular in children – review 2023','https://pubmed.ncbi.nlm.nih.gov/38130606/'],
 aaosTal:['AAOS OrthoInfo – Talus fractures','https://orthoinfo.aaos.org/en/diseases--conditions/talus-fractures'],
 cubRev:['Cuboid syndrome – review, J Sports Sci Med 2006','https://www.jssm.org/jssm-05-597.xml-Fulltext'],
 mghPer:['Mass General – Peroneal tendon repair PT guidelines','https://www.massgeneral.org/assets/MGH/pdf/orthopaedics/foot-ankle/PT-guidelines-peroneal-repair.pdf'],
 achrcRev:['FHL transfer and V-Y plasty for chronic Achilles rupture – case series','https://pmc.ncbi.nlm.nih.gov/articles/PMC10722995/'],
 hssHt:['HSS – Hammertoe surgery FAQ','https://www.hss.edu/files/faq-hammertoe-surgery.pdf'],
 aaosPil:['AAOS OrthoInfo – Pilon fractures of the ankle','https://orthoinfo.aaos.org/en/diseases--conditions/pilon-fractures-of-the-ankle'],
 smaCare:['Mercuri et al. – Diagnosis and management of spinal muscular atrophy (standards of care), Neuromuscul Disord 2018','https://pubmed.ncbi.nlm.nih.gov/29290580/'],
 mgRev:['Evidence-based rehabilitation of myasthenia gravis – systematic review','https://pmc.ncbi.nlm.nih.gov/articles/PMC7739309/'],
 ppsFact:['APTA Neurology – Exercise and post-polio syndrome fact sheet','https://www.neuropt.org/docs/degenerative-diseases-sig/ddsig-fact-sheet-exercise-and-post-polio-syndrome.pdf'],
 fndCons:['Nielsen et al. – Physiotherapy for functional motor disorders: consensus recommendations, JNNP 2015','https://jnnp.bmj.com/content/early/2014/11/28/jnnp-2014-309255.info'],
 sbMob:['Spina Bifida Association – Mobility guidelines for the care of people with spina bifida, 2020','https://pubmed.ncbi.nlm.nih.gov/33325411/'],
 cochTread:['Cochrane – Treadmill interventions for children under six at risk of motor delay','https://www.cochrane.org/evidence/CD009242_treadmill-interventions-children-under-six-years-age-risk-delay-motor-skills'],
 dsEx:['Therapeutic exercise for motor function in children with Down syndrome 0–3 years – systematic review','https://pmc.ncbi.nlm.nih.gov/articles/PMC9338268/'],
 cipnRev:['Effectiveness of exercise and physiotherapy in chemotherapy-induced peripheral neuropathy – systematic review','https://pmc.ncbi.nlm.nih.gov/articles/PMC12652784/'],
 csbpHsp:['Canadian Stroke Best Practices – Shoulder pain and CRPS after stroke','https://www.strokebestpractices.ca/recommendations/stroke-rehabilitation-delivery/2-shoulder-pain-and-complex-regional-pain-syndrome'],
 cdizRev:['Manual therapy with and without vestibular rehabilitation for cervicogenic dizziness – systematic review','https://pmc.ncbi.nlm.nih.gov/articles/PMC3182131/'],
 eahad:['EAHAD – Clinical practice guideline for physiotherapy in haemophilia','https://www.eahad.org/wp-content/uploads/2024/05/Clinical-practice-guideline-for-physiotherapy-in-haemophilia.pdf'],
 txEx:['Effects of exercise training in adult solid organ transplant recipients – systematic review and meta-analysis','https://pubmed.ncbi.nlm.nih.gov/33608971/'],
 cfTrust:['CF Trust – Standards of care and good clinical practice for the physiotherapy management of cystic fibrosis','https://www.cysticfibrosis.org.uk/sites/default/files/2020-12/Standards of Care and Good Clinical Practice for the Physiotherapy Management of Cystic Fibrosis Fourth edition December 2020.pdf'],
 asthBr:['Breathing exercises for asthma (ERS Breathe 2014)','https://publications.ersnet.org/content/breathe/10/4/312'],
 nhsLl:['NHS Highland – Lower limb lymphoedema guidelines','https://www.rightdecisions.scot.nhs.uk/tam-treatments-and-medicines-nhs-highland/adult-therapeutic-guidelines/lymphoedema/lower-limb-lymphoedema-guidelines/'],
 eauCpp:['EAU Guidelines – Chronic pelvic pain: management','https://uroweb.org/guidelines/chronic-pelvic-pain/chapter/management'],
 niceQs77:['NICE QS77 – Urinary incontinence in women: bladder training','https://www.nice.org.uk/guidance/QS77/chapter/quality-statement-5-bladder-training'],
 cochFi:['Cochrane – Biofeedback and/or sphincter exercises for faecal incontinence in adults','https://www.cochrane.org/CD002111'],
 niceCg49:['NICE CG49 – Faecal incontinence in adults','https://www.nice.org.uk/guidance/cg49'],
 aisRr:['Rapid recovery pathway after spinal fusion for idiopathic scoliosis','https://pubmed.ncbi.nlm.nih.gov/27009035/'],
};
window.RHB_SRC=RHB_SRC;
// [id, περιοχή, 1=μετεγχειρητικό, μύες (ελληνικό όνομα του καταλόγου), πηγές, κλινικά τεστ]
const RHB_META=[
 ['neckpain','neck',0,['Μακρός τραχήλου','Τραπεζοειδής – ανιούσα (κάτω) μοίρα','Ημιακανθώδης κεφαλής','Ανελκτήρας της ωμοπλάτης','Στερνοκλειδομαστοειδής'],['cpgNeck'],['dist']],
 ['cervrad','neck',0,['Πρόσθιος σκαληνός','Μακρός τραχήλου','Τρικέφαλος βραχιόνιος','Δικέφαλος βραχιόνιος'],['cpgNeck','cprad'],['spur','dist','abdr','ultta','uttr','uttu']],
 ['wad','neck',0,['Μακρός τραχήλου','Ημιακανθώδης κεφαλής','Τραπεζοειδής – κατιούσα (άνω) μοίρα','Σπληνοειδής κεφαλής','Στερνοκλειδομαστοειδής'],['cpgNeck','sira','wadEx'],['dist']],
 ['cgh','neck',0,['Μακρός τραχήλου','Μακρός κεφαλής','Μείζων οπίσθιος ορθός κεφαλής','Κάτω λοξός κεφαλής','Τραπεζοειδής – ανιούσα (κάτω) μοίρα'],['cpgNeck','jull'],['frt']],
 ['acdf','neck',1,['Μακρός τραχήλου','Μακρός κεφαλής','Τραπεζοειδής – ανιούσα (κάτω) μοίρα','Πρόσθιος οδοντωτός','Ημιακανθώδης τραχήλου'],['lahCf','bwhSpine'],['spur','hoff']],
 ['tos','neck',0,['Πρόσθιος σκαληνός','Μέσος σκαληνός','Ελάσσων θωρακικός','Τραπεζοειδής – κατιούσα (άνω) μοίρα','Πρόσθιος οδοντωτός'],['umTos','tosRev'],['roos','adson','ultta']],
 ['dcm','neck',0,['Μακρός τραχήλου','Μακρός κεφαλής','Πολυσχιδής','Τραπεζοειδής – ανιούσα (κάτω) μοίρα','Μέσος γλουτιαίος'],['aoDcm','lahCf'],['hoff']],
 ['tort','neck',0,['Στερνοκλειδομαστοειδής','Τραπεζοειδής – κατιούσα (άνω) μοίρα','Πρόσθιος σκαληνός','Ανελκτήρας της ωμοπλάτης'],['cpgCmt'],[]],
 ['cervfus','neck',1,['Μακρός τραχήλου','Ημιακανθώδης τραχήλου','Σπληνοειδής κεφαλής','Τραπεζοειδής – κατιούσα (άνω) μοίρα'],['umichPcf','lahCf'],[]],
 ['hnc','neck',1,['Τραπεζοειδής – κατιούσα (άνω) μοίρα','Στερνοκλειδομαστοειδής','Ανελκτήρας της ωμοπλάτης','Πρόσθιος οδοντωτός'],['cochHnc'],[]],
 ['cda','neck',1,['Μακρός τραχήλου','Μακρός κεφαλής','Τραπεζοειδής – ανιούσα (κάτω) μοίρα','Ημιακανθώδης τραχήλου'],['rbhCdr'],[]],
 ['cdiz','neck',0,['Μακρός τραχήλου','Άνω λοξός κεφαλής','Κάτω λοξός κεφαλής','Μείζων οπίσθιος ορθός κεφαλής'],['cdizRev'],[]],
 ['tmd','head',0,['Διγάστορας','Γενειοϋοειδής','Μακρός τραχήλου','Στερνοκλειδομαστοειδής'],['tmdRev','tmdEx'],[]],
 ['conc','head',0,['Μακρός τραχήλου','Ημιακανθώδης κεφαλής','Άνω λοξός κεφαλής','Κάτω λοξός κεφαλής'],['conc'],[]],
 ['bppv','head',0,[],['bppv'],['dixh','sroll']],
 ['vest','head',0,['Έξω ορθός (οφθαλμού)','Έσω ορθός (οφθαλμού)','Μέσος γλουτιαίος','Πρόσθιος κνημιαίος'],['vest'],['hit']],
 ['rcr','sh',1,['Υπερακάνθιος','Υπακάνθιος','Ελάσσων στρογγύλος','Υποπλάτιος','Πρόσθιος οδοντωτός','Δελτοειδής'],['mghRc','mghRcL','uwRcr'],['drop','erls','ecan','belly','lift']],
 ['rct','sh',0,['Υπερακάνθιος','Υπακάνθιος','Πρόσθιος οδοντωτός','Τραπεζοειδής – ανιούσα (κάτω) μοίρα','Ελάσσων θωρακικός'],['cpgRc'],['neer','hawk','arc','ecan','erls']],
 ['frozen','sh',0,['Υποπλάτιος','Υπερακάνθιος','Μείζων θωρακικός','Δελτοειδής'],['cpgFrozen'],[]],
 ['bank','sh',1,['Υποπλάτιος','Υπακάνθιος','Πρόσθιος οδοντωτός','Μείζων θωρακικός'],['uwBank'],['appr']],
 ['slap','sh',1,['Δικέφαλος βραχιόνιος','Υπερακάνθιος','Υπακάνθιος','Υποπλάτιος','Πρόσθιος οδοντωτός'],['mghSlap'],['obri','speed','yerg']],
 ['bten','sh',1,['Δικέφαλος βραχιόνιος','Βραχιόνιος','Υπερακάνθιος','Πρόσθιος οδοντωτός'],['mghBten','bwhBten'],['speed','yerg']],
 ['tsa','sh',1,['Υποπλάτιος','Υπερακάνθιος','Υπακάνθιος','Δελτοειδής','Πρόσθιος οδοντωτός'],['bwhTsa'],[]],
 ['rtsa','sh',1,['Δελτοειδής','Ελάσσων στρογγύλος','Πρόσθιος οδοντωτός','Τραπεζοειδής – ανιούσα (κάτω) μοίρα'],['bwhRtsa'],[]],
 ['acj','sh',0,['Τραπεζοειδής – κατιούσα (άνω) μοίρα','Δελτοειδής','Πρόσθιος οδοντωτός','Υπερακάνθιος'],['bwhAc','acRev'],['paxi','crossb','obri']],
 ['lat','sh',1,['Υποπλάτιος','Κορακοβραχιόνιος','Δικέφαλος βραχιόνιος – βραχεία κεφαλή','Πρόσθιος οδοντωτός','Υπακάνθιος'],['mghLat','hssLat'],['appr']],
 ['pbank','sh',1,['Υπακάνθιος','Ελάσσων στρογγύλος','Δελτοειδής – ακανθική (οπίσθια) μοίρα','Πρόσθιος οδοντωτός'],['mghPbank'],['jerk','kim']],
 ['shdisl','sh',0,['Υποπλάτιος','Υπερακάνθιος','Υπακάνθιος','Πρόσθιος οδοντωτός','Δελτοειδής'],['vumcDisl','sluInst'],['appr']],
 ['mdi','sh',0,['Πρόσθιος οδοντωτός','Τραπεζοειδής – ανιούσα (κάτω) μοίρα','Υπερακάνθιος','Υπακάνθιος','Υποπλάτιος','Δελτοειδής'],['vumcMdi','mdiUt'],['sulc','jerk','appr']],
 ['pec','sh',1,['Μείζων θωρακικός','Δελτοειδής – κλειδική (πρόσθια) μοίρα','Πρόσθιος οδοντωτός'],['mghPec'],[]],
 ['clav','sh',0,['Δελτοειδής','Τραπεζοειδής – κατιούσα (άνω) μοίρα','Στερνοκλειδομαστοειδής','Μείζων θωρακικός – κλειδική μοίρα'],['mghClav','mghClavO'],[]],
 ['phfx','sh',0,['Δελτοειδής','Υπερακάνθιος','Υπακάνθιος','Υποπλάτιος'],['profher','sluPhfx','mghPhfx'],[]],
 ['sad','sh',1,['Υπερακάνθιος','Υπακάνθιος','Πρόσθιος οδοντωτός','Τραπεζοειδής – ανιούσα (κάτω) μοίρα'],['csaw','uwAll'],['neer','hawk']],
 ['scapd','sh',0,['Πρόσθιος οδοντωτός','Τραπεζοειδής – ανιούσα (κάτω) μοίρα','Τραπεζοειδής – εγκάρσια (μέση) μοίρα','Ελάσσων θωρακικός','Μείζων ρομβοειδής'],['scapS','scapR'],[]],
 ['calc','sh',0,['Υπερακάνθιος','Υπακάνθιος','Ελάσσων στρογγύλος','Υποπλάτιος','Δελτοειδής'],['simpCt','cpgRc'],['neer','hawk','ecan']],
 ['sspp','sh',0,['Υπερακάνθιος','Υπακάνθιος','Ελάσσων στρογγύλος','Πρόσθιος οδοντωτός','Τραπεζοειδής – ανιούσα (κάτω) μοίρα'],['aaosRc','ptRc','cpgRc'],['neer','hawk','ecan','erls','arc']],
 ['sspf','sh',0,['Υπερακάνθιος','Υπακάνθιος','Υποπλάτιος','Δελτοειδής','Πρόσθιος οδοντωτός'],['moonRc','aaosRc','kukkRc'],['drop','erls','ecan','lift','belly']],
 ['mrcr','sh',1,['Υπερακάνθιος','Υπακάνθιος','Υποπλάτιος','Δελτοειδής','Πρόσθιος οδοντωτός'],['mghRcL','uwRcr','aaosRc'],['hornb','drop','erls']],
 ['mirr','sh',0,['Δελτοειδής – κλειδική (πρόσθια) μοίρα','Ελάσσων στρογγύλος','Υποπλάτιος','Πρόσθιος οδοντωτός'],['iowaDelt','sluDelt','aaosRc'],['hornb','drop','erls','lift']],
 ['gird','sh',0,['Υπακάνθιος','Ελάσσων στρογγύλος','Δελτοειδής – ακανθική (οπίσθια) μοίρα','Πρόσθιος οδοντωτός','Τραπεζοειδής – ανιούσα (κάτω) μοίρα'],['wilkThr'],['obri','speed','crossb']],
 ['lhbr','sh',0,['Δικέφαλος βραχιόνιος','Βραχιόνιος','Βραχιονοκερκιδικός','Υπτιαστής'],['lhbRev'],['speed','yerg']],
 ['acjr','sh',1,['Τραπεζοειδής – κατιούσα (άνω) μοίρα','Δελτοειδής','Πρόσθιος οδοντωτός','Υπερακάνθιος'],['mghAcjr','sluAcjr'],['paxi','crossb','obri']],
 ['subsr','sh',1,['Υποπλάτιος','Μείζων θωρακικός','Πρόσθιος οδοντωτός','Υπακάνθιος'],['sluSubs'],['bhug','belly','lift']],
 ['shrel','sh',1,['Υποπλάτιος','Υπερακάνθιος','Μείζων θωρακικός','Δελτοειδής'],['sluRel','cpgFrozen'],[]],
 ['phorif','sh',1,['Δελτοειδής','Υπερακάνθιος','Υπακάνθιος','Υποπλάτιος'],['sluPhOrif','sluHemi'],[]],
 ['hsfx','sh',0,['Δελτοειδής','Δικέφαλος βραχιόνιος','Τρικέφαλος βραχιόνιος','Βραχιόνιος','Βραχιονοκερκιδικός'],['humRct'],[]],
 ['latt','sh',0,['Πλατύς ραχιαίος','Μείζων θωρακικός','Υπακάνθιος','Τρικέφαλος βραχιόνιος'],['hssLat'],[]],
 ['scj','sh',1,['Στερνοκλειδομαστοειδής','Μείζων θωρακικός – κλειδική μοίρα','Δελτοειδής – κλειδική (πρόσθια) μοίρα'],['mghScj','utahScj'],[]],
 ['scapfx','sh',0,['Υπερακάνθιος','Υπακάνθιος','Υποπλάτιος','Πρόσθιος οδοντωτός','Μείζων ρομβοειδής'],['utahScap','rfhScap'],[]],
 ['ssn','sh',0,['Υπερακάνθιος','Υπακάνθιος','Τραπεζοειδής – εγκάρσια (μέση) μοίρα'],['ssnRev'],[]],
 ['ghoa','sh',0,['Υπερακάνθιος','Υπακάνθιος','Υποπλάτιος','Δελτοειδής','Πρόσθιος οδοντωτός'],['cpgGjo','utahGhoa'],[]],
 ['bicten','sh',0,['Δικέφαλος βραχιόνιος','Υπερακάνθιος','Υπακάνθιος','Υποπλάτιος','Πρόσθιος οδοντωτός'],['hssBic','bicDelphi'],['speed','yerg']],
 ['lls','sh',0,['Υπερακάνθιος','Υπακάνθιος','Ελάσσων στρογγύλος','Πρόσθιος οδοντωτός'],['llsRev','ufItp'],[]],
 ['le','el',0,['Βραχύς κερκιδικός εκτείνων τον καρπό','Μακρός κερκιδικός εκτείνων τον καρπό','Εκτείνων τους δακτύλους','Υπτιαστής'],['le','cpgLe','mghEpi'],['cozen','mill']],
 ['me','el',0,['Στρογγύλος πρηνιστής','Κερκιδικός καμπτήρας καρπού','Ωλένιος καμπτήρας καρπού','Επιπολής καμπτήρας των δακτύλων','Μακρός παλαμικός'],['mghEpi','hssMe'],['golf']],
 ['dbic','el',1,['Δικέφαλος βραχιόνιος','Βραχιόνιος','Υπτιαστής','Βραχιονοκερκιδικός'],['uwBic'],['hook']],
 ['ucl','el',1,['Ωλένιος καμπτήρας καρπού','Επιπολής καμπτήρας των δακτύλων','Στρογγύλος πρηνιστής','Υπερακάνθιος','Υπακάνθιος'],['mghUcl','bwhUcl','uclRev'],['mvst']],
 ['cubt','el',0,['Ωλένιος καμπτήρας καρπού','1ος ραχιαίος μεσόστεος (χεριού)','Προσαγωγός του αντίχειρα','Εν τω βάθει καμπτήρας των δακτύλων'],['cubRev'],['tinc','elfl','from']],
 ['rhfx','el',0,['Δικέφαλος βραχιόνιος','Βραχιόνιος','Τρικέφαλος βραχιόνιος','Υπτιαστής','Στρογγύλος πρηνιστής'],['hssElb','bwhElbFx'],[]],
 ['olec','el',1,['Τρικέφαλος βραχιόνιος','Δικέφαλος βραχιόνιος','Βραχιόνιος','Στρογγύλος πρηνιστής'],['uthOlec','bwhElbFx'],[]],
 ['elbst','el',0,['Δικέφαλος βραχιόνιος','Βραχιόνιος','Τρικέφαλος βραχιόνιος','Υπτιαστής','Στρογγύλος πρηνιστής'],['elbStiff','bwhElbFx'],[]],
 ['trir','el',1,['Τρικέφαλος βραχιόνιος','Δικέφαλος βραχιόνιος','Πρόσθιος οδοντωτός'],['uvaTri'],[]],
 ['lesurg','el',1,['Βραχύς κερκιδικός εκτείνων τον καρπό','Μακρός κερκιδικός εκτείνων τον καρπό','Εκτείνων τους δακτύλους','Υπτιαστής'],['hssLesR','uvaLeD'],['cozen','mill']],
 ['uclir','el',1,['Ωλένιος καμπτήρας καρπού','Επιπολής καμπτήρας των δακτύλων','Στρογγύλος πρηνιστής','Υπερακάνθιος','Υπακάνθιος'],['uvaUclR','uwUclR'],['mvst']],
 ['throw','el',0,['Υπακάνθιος','Ελάσσων στρογγύλος','Υπερακάνθιος','Πρόσθιος οδοντωτός','Τραπεζοειδής – ανιούσα (κάτω) μοίρα','Ωλένιος καμπτήρας καρπού'],['ufItp','mghItp'],[]],
 ['elbscope','el',1,['Τρικέφαλος βραχιόνιος','Βραχιόνιος','Δικέφαλος βραχιόνιος','Βραχιονοκερκιδικός','Ωλένιος καμπτήρας καρπού'],['hssScope','uwScope'],['mvst']],
 ['utrans','el',1,['Ωλένιος καμπτήρας καρπού','Εν τω βάθει καμπτήρας των δακτύλων','Προσαγωγός του αντίχειρα','1ος ραχιαίος μεσόστεος (χεριού)'],['hssUnt'],['tinc','elfl','from']],
 ['rhar','el',1,['Τρικέφαλος βραχιόνιος','Βραχιόνιος','Δικέφαλος βραχιόνιος','Βραχιονοκερκιδικός','Υπτιαστής','Στρογγύλος πρηνιστής'],['uvaRhr','utahRh'],[]],
 ['dhfx','el',1,['Τρικέφαλος βραχιόνιος','Βραχιόνιος','Δικέφαλος βραχιόνιος','Βραχιονοκερκιδικός'],['utahDh'],[]],
 ['tea','el',1,['Τρικέφαλος βραχιόνιος','Βραχιόνιος','Δικέφαλος βραχιόνιος','Βραχιονοκερκιδικός'],['uvaTea','bwhTea'],[]],
 ['capocd','el',0,['Βραχιονοκερκιδικός','Εκτείνων τους δακτύλους','Υπτιαστής','Δικέφαλος βραχιόνιος','Τρικέφαλος βραχιόνιος'],['utahCap','ijsptCap'],[]],
 ['plri','el',1,['Τρικέφαλος βραχιόνιος','Βραχιόνιος','Δικέφαλος βραχιόνιος','Βραχιονοκερκιδικός','Υπτιαστής','Εκτείνων τους δακτύλους'],['utahLcl'],['plrd','varel']],
 ['radtun','el',0,['Υπτιαστής','Βραχύς κερκιδικός εκτείνων τον καρπό','Εκτείνων τους δακτύλους','Βραχιονοκερκιδικός'],['rtsRev'],[]],
 ['lle','el',0,['Ωλένιος καμπτήρας καρπού','Στρογγύλος πρηνιστής','Επιπολής καμπτήρας των δακτύλων','Κερκιδικός καμπτήρας καρπού'],['spLle','ufItp'],[]],
 ['drf','wr',1,['Κερκιδικός καμπτήρας καρπού','Βραχύς κερκιδικός εκτείνων τον καρπό','Τετράγωνος πρηνιστής','Υπτιαστής','Επιπολής καμπτήρας των δακτύλων'],['cpgDrf'],[]],
 ['cts','wr',0,['Βραχύς απαγωγός του αντίχειρα','Αντιθετικός του αντίχειρα','Επιπολής καμπτήρας των δακτύλων','Μακρός καμπτήρας του αντίχειρα'],['cpgCts'],['phal','tinw','durk']],
 ['dqv','wr',0,['Μακρός απαγωγός του αντίχειρα','Βραχύς εκτείνων τον αντίχειρα','Κερκιδικός καμπτήρας καρπού'],['dqvRev','bwhDqv'],['fink']],
 ['tf','wr',0,['Επιπολής καμπτήρας των δακτύλων','Εν τω βάθει καμπτήρας των δακτύλων','Μακρός καμπτήρας του αντίχειρα'],['tfRev'],[]],
 ['cmc','wr',0,['1ος ραχιαίος μεσόστεος (χεριού)','Βραχύς απαγωγός του αντίχειρα','Αντιθετικός του αντίχειρα','Μακρός απαγωγός του αντίχειρα'],['cmcRev','oarsi'],['cmcg']],
 ['scaph','wr',0,['Μακρός απαγωγός του αντίχειρα','Βραχύς εκτείνων τον αντίχειρα','Κερκιδικός καμπτήρας καρπού','Βραχύς κερκιδικός εκτείνων τον καρπό'],['mghScaph','bwhUeFx'],['snuff','wats']],
 ['ctr','wr',1,['Βραχύς απαγωγός του αντίχειρα','Αντιθετικός του αντίχειρα','Επιπολής καμπτήρας των δακτύλων','Εν τω βάθει καμπτήρας των δακτύλων'],['bwhCtr','cpgCts19'],['phal','tinw','durk']],
 ['flex','wr',1,['Επιπολής καμπτήρας των δακτύλων','Εν τω βάθει καμπτήρας των δακτύλων','Μακρός καμπτήρας του αντίχειρα','Σκωληκοειδείς (χεριού)'],['bwhFlex','bwhDuran'],[]],
 ['ext','wr',1,['Εκτείνων τους δακτύλους','Εκτείνων τον δείκτη','Εκτείνων τον μικρό δάκτυλο','Μακρός εκτείνων τον αντίχειρα'],['bwhExt'],[]],
 ['mallet','wr',0,['Εκτείνων τους δακτύλους','Σκωληκοειδείς (χεριού)','Ραχιαίοι μεσόστεοι (χεριού)'],['uvaMallet','bwhExt'],[]],
 ['tfcc','wr',1,['Ωλένιος εκτείνων τον καρπό','Ωλένιος καμπτήρας καρπού','Τετράγωνος πρηνιστής','Υπτιαστής'],['uvaTfcc','uvaAll'],['fov']],
 ['tucl','wr',1,['Προσαγωγός του αντίχειρα','Βραχύς καμπτήρας του αντίχειρα','Αντιθετικός του αντίχειρα','Ραχιαίοι μεσόστεοι (χεριού)'],['uvaTucl'],[]],
 ['dupu','wr',1,['Επιπολής καμπτήρας των δακτύλων','Εκτείνων τους δακτύλους','Σκωληκοειδείς (χεριού)','Παλαμιαίοι μεσόστεοι'],['uvaDupu','dupuHt'],[]],
 ['mcfx','wr',0,['Ραχιαίοι μεσόστεοι (χεριού)','Παλαμιαίοι μεσόστεοι','Σκωληκοειδείς (χεριού)','Εκτείνων τους δακτύλους','Επιπολής καμπτήρας των δακτύλων'],['kchMc','powhMc'],[]],
 ['slil','wr',0,['Κερκιδικός καμπτήρας καρπού','Μακρός κερκιδικός εκτείνων τον καρπό','Βραχύς κερκιδικός εκτείνων τον καρπό','Ωλένιος καμπτήρας καρπού','Μακρός απαγωγός του αντίχειρα'],['slRev'],['wats']],
 ['pip','wr',0,['Επιπολής καμπτήρας των δακτύλων','Εν τω βάθει καμπτήρας των δακτύλων','Σκωληκοειδείς (χεριού)','Εκτείνων τους δακτύλους'],['bsshVp','powhVp'],[]],
 ['handoa','wr',0,['Επιπολής καμπτήρας των δακτύλων','Εκτείνων τους δακτύλους','Βραχύς απαγωγός του αντίχειρα','Αντιθετικός του αντίχειρα','Ραχιαίοι μεσόστεοι (χεριού)'],['eularHand','oarsi'],[]],
 ['tfrel','wr',1,['Επιπολής καμπτήρας των δακτύλων','Εν τω βάθει καμπτήρας των δακτύλων','Μακρός απαγωγός του αντίχειρα','Βραχύς εκτείνων τον αντίχειρα'],['uvaTfr','uvaDqr'],['fink']],
 ['lrti','wr',1,['1ος ραχιαίος μεσόστεος (χεριού)','Βραχύς απαγωγός του αντίχειρα','Αντιθετικός του αντίχειρα','Μακρός απαγωγός του αντίχειρα'],['uvaLrti','ashtLrti'],[]],
 ['scnon','wr',1,['Κερκιδικός καμπτήρας καρπού','Ωλένιος καμπτήρας καρπού','Βραχύς κερκιδικός εκτείνων τον καρπό','Ωλένιος εκτείνων τον καρπό'],['uwScn'],[]],
 ['kienb','wr',0,['Κερκιδικός καμπτήρας καρπού','Ωλένιος καμπτήρας καρπού','Βραχύς κερκιδικός εκτείνων τον καρπό','Ωλένιος εκτείνων τον καρπό','Επιπολής καμπτήρας των δακτύλων'],['mghKien','kienRev'],[]],
 ['phalfx','wr',0,['Επιπολής καμπτήρας των δακτύλων','Εν τω βάθει καμπτήρας των δακτύλων','Εκτείνων τους δακτύλους','Σκωληκοειδείς (χεριού)'],['kchPh','eatPh'],[]],
 ['wrfus','wr',1,['Κερκιδικός καμπτήρας καρπού','Ωλένιος καμπτήρας καρπού','Βραχύς κερκιδικός εκτείνων τον καρπό','Ωλένιος εκτείνων τον καρπό'],['uvaPrc'],[]],
 ['nrep','wr',1,['Βραχύς απαγωγός του αντίχειρα','Αντιθετικός του αντίχειρα','1ος ραχιαίος μεσόστεος (χεριού)','Σκωληκοειδείς (χεριού)'],['eatNr','eatMu'],['tinw']],
 ['uso','wr',1,['Κερκιδικός καμπτήρας καρπού','Ωλένιος καμπτήρας καρπού','Βραχύς κερκιδικός εκτείνων τον καρπό','Ωλένιος εκτείνων τον καρπό','Τετράγωνος πρηνιστής'],['sbUso'],[]],
 ['ecu','wr',0,['Ωλένιος εκτείνων τον καρπό','Ωλένιος καμπτήρας καρπού','Υπτιαστής'],['ecuRev'],[]],
 ['ganglion','wr',1,['Κερκιδικός καμπτήρας καρπού','Ωλένιος καμπτήρας καρπού','Βραχύς κερκιδικός εκτείνων τον καρπό','Ωλένιος εκτείνων τον καρπό'],['wuGang'],[]],
 ['mcpart','wr',1,['Επιπολής καμπτήρας των δακτύλων','Εν τω βάθει καμπτήρας των δακτύλων','Εκτείνων τους δακτύλους','Σκωληκοειδείς (χεριού)','Ραχιαίοι μεσόστεοι (χεριού)'],['uvaMcp'],[]],
 ['sagb','wr',0,['Εκτείνων τους δακτύλους','Ραχιαίοι μεσόστεοι (χεριού)','Σκωληκοειδείς (χεριού)'],['kchSag','uvaSag'],[]],
 ['druj','wr',0,['Τετράγωνος πρηνιστής','Ωλένιος εκτείνων τον καρπό','Στρογγύλος πρηνιστής','Υπτιαστής'],['drujRev'],[]],
 ['bout','wr',0,['Εκτείνων τους δακτύλους','Σκωληκοειδείς (χεριού)','Ραχιαίοι μεσόστεοι (χεριού)'],['cuhCs','bsshBout'],['elson']],
 ['bennett','wr',1,['Μακρός απαγωγός του αντίχειρα','Βραχύς απαγωγός του αντίχειρα','Αντιθετικός του αντίχειρα','Προσαγωγός του αντίχειρα'],['eatBen'],[]],
 ['digamp','wr',1,['Επιπολής καμπτήρας των δακτύλων','Εν τω βάθει καμπτήρας των δακτύλων','Εκτείνων τους δακτύλους','Σκωληκοειδείς (χεριού)'],['uhlAmp'],[]],
 ['scol','th',0,['Μακρότατος θώρακα','Λαγονοπλευρικός θώρακα','Έξω λοξός κοιλιακός','Πολυσχιδής','Τετράγωνος οσφυϊκός'],['sosort'],[]],
 ['ovf','th',0,['Μακρότατος θώρακα','Λαγονοπλευρικός θώρακα','Ημιακανθώδης θώρακα','Μείζων ρομβοειδής','Μέσος γλουτιαίος'],['ttf','sss'],[]],
 ['axspa','th',0,['Μακρότατος θώρακα','Λαγονοπλευρικός οσφύος','Μέγας γλουτιαίος','Μείζων ψοΐτης','Διάφραγμα'],['asas'],['sij','faber']],
 ['scheu','th',0,['Ημιακανθώδης θώρακα','Μακρότατος θώρακα','Τραπεζοειδής – ανιούσα (κάτω) μοίρα','Μείζων ρομβοειδής','Μείζων θωρακικός'],['scheuRev','sosort'],[]],
 ['rib','th',0,['Έξω μεσοπλεύριοι','Διάφραγμα','Έξω λοξός κοιλιακός','Πρόσθιος οδοντωτός'],['worcRib'],[]],
 ['costo','th',0,['Μείζων θωρακικός','Ελάσσων θωρακικός','Έξω μεσοπλεύριοι','Πρόσθιος οδοντωτός'],['afpCosto'],[]],
 ['aisf','th',1,['Λαγονοπλευρικός θώρακα','Μακρότατος θώρακα','Πολυσχιδής','Εγκάρσιος κοιλιακός'],['aisRr','sosort'],[]],
 ['lbp','lb',0,['Πολυσχιδής','Εγκάρσιος κοιλιακός','Μέγας γλουτιαίος','Λαγονοπλευρικός οσφύος','Τετράγωνος οσφυϊκός'],['cpgLbp'],[]],
 ['lrad','lb',0,['Πολυσχιδής','Εγκάρσιος κοιλιακός','Μέσος γλουτιαίος','Μακρός εκτείνων τον μεγάλο δάκτυλο','Γαστροκνήμιος'],['cpgLbp','lrad','mghDisc'],['slr','cslr','slump','pkb']],
 ['disc','lb',1,['Πολυσχιδής','Εγκάρσιος κοιλιακός','Μέγας γλουτιαίος','Μέσος γλουτιαίος'],['discCoch'],['slr','slump']],
 ['sij','lb',0,['Μέγας γλουτιαίος','Μέσος γλουτιαίος','Εγκάρσιος κοιλιακός','Πολυσχιδής','Πλατύς ραχιαίος'],['pgp'],['sij','faber']],
 ['spondy','lb',0,['Εγκάρσιος κοιλιακός','Ορθός κοιλιακός','Πολυσχιδής','Λαγόνιος','Μέγας γλουτιαίος'],['uwSpon'],['stork']],
 ['sten','lb',0,['Εγκάρσιος κοιλιακός','Πολυσχιδής','Μέγας γλουτιαίος','Μέσος γλουτιαίος','Λαγόνιος'],['delitto','cpgLbp','mghSpdl'],['slr','slump']],
 ['lfus','lb',1,['Εγκάρσιος κοιλιακός','Πολυσχιδής','Μέγας γλουτιαίος','Μέσος γλουτιαίος'],['lahLf','bwhSpine'],[]],
 ['cocc','lb',0,['Ηβοκοκκυγικός (ανελκτήρας πρωκτού)','Λαγονοκοκκυγικός (ανελκτήρας πρωκτού)','Μέγας γλουτιαίος','Απιοειδής'],['coccRev'],[]],
 ['lbpch','lb',0,['Πολυσχιδής','Εγκάρσιος κοιλιακός','Μέγας γλουτιαίος','Λαγονοπλευρικός οσφύος','Τετράγωνος οσφυϊκός'],['cpgLbp','niceLbp','lrad'],['plet','slr']],
 ['ces','lb',1,['Γαστροκνήμιος','Πρόσθιος κνημιαίος','Ηβοκοκκυγικός (ανελκτήρας πρωκτού)','Μέγας γλουτιαίος'],['ghCes'],[]],
 ['tha','hip',1,['Μέσος γλουτιαίος','Μέγας γλουτιαίος','Ορθός μηριαίος','Μείζων ψοΐτης','Τείνων την πλατεία περιτονία'],['bwhTha'],['tren']],
 ['hipoa','hip',0,['Μέσος γλουτιαίος','Μέγας γλουτιαίος','Λαγόνιος','Έξω πλατύς'],['cpgHipOA25','cochHipEx','niceOa','oarsi','glad'],['scour','logr','faber','fadir','thom']],
 ['hipa','hip',1,['Μέσος γλουτιαίος','Μικρός γλουτιαίος','Μέγας γλουτιαίος','Λαγόνιος','Μείζων ψοΐτης'],['uwHip'],['fadir','faber']],
 ['ham','hip',0,['Δικέφαλος μηριαίος','Ημιτενοντώδης','Ημιυμενώδης','Μέγας γλουτιαίος'],['cpgHam'],[]],
 ['gtps','hip',0,['Μέσος γλουτιαίος','Μικρός γλουτιαίος','Τείνων την πλατεία περιτονία','Μέγας γλουτιαίος'],['leap'],['sls30','tren','ober']],
 ['fai','hip',0,['Μέσος γλουτιαίος','Μέγας γλουτιαίος','Λαγόνιος','Μείζων ψοΐτης','Εγκάρσιος κοιλιακός'],['cpgNahp','warwick'],['scour','fadir','faber']],
 ['groin','hip',0,['Μακρός προσαγωγός','Βραχύς προσαγωγός','Ισχνός','Έσω λοξός κοιλιακός','Εγκάρσιος κοιλιακός'],['holmich'],['addsq']],
 ['hipfx','hip',1,['Μέσος γλουτιαίος','Μέγας γλουτιαίος','Ορθός μηριαίος','Έσω πλατύς'],['cpgHipFx'],[]],
 ['pht','hip',0,['Δικέφαλος μηριαίος – μακρά κεφαλή','Ημιτενοντώδης','Ημιυμενώδης','Μέγας γλουτιαίος','Μέγας προσαγωγός'],['goom'],['slr']],
 ['phr','hip',1,['Δικέφαλος μηριαίος','Ημιτενοντώδης','Ημιυμενώδης','Μέγας γλουτιαίος'],['mghPham','hssPham'],[]],
 ['piri','hip',0,['Απιοειδής','Έσω θυροειδής','Άνω δίδυμος','Κάτω δίδυμος','Τετράγωνος μηριαίος','Μέσος γλουτιαίος'],['piri','piriSx'],['fair','slr','slump']],
 ['perthes','hip',0,['Μέσος γλουτιαίος','Μικρός γλουτιαίος','Μακρός προσαγωγός','Μέγας γλουτιαίος'],['perthesRev'],['faber','thom']],
 ['scfe','hip',1,['Μέσος γλουτιαίος','Μέγας γλουτιαίος','Λαγόνιος','Ορθός μηριαίος'],['scfeRev'],['faber']],
 ['fnsf','hip',0,['Μέσος γλουτιαίος','Μέγας γλουτιαίος','Έσω πλατύς','Γαστροκνήμιος'],['fnsfRev','bsiWarden'],[]],
 ['pao','hip',1,['Μέσος γλουτιαίος','Μέγας γλουτιαίος','Λαγόνιος','Ορθός μηριαίος'],['hssPao','chopPao'],['fadir','faber']],
 ['gmedr','hip',1,['Μέσος γλουτιαίος','Μικρός γλουτιαίος','Μέγας γλουτιαίος','Τείνων την πλατεία περιτονία'],['sluGmed','uvaGlut'],['tren']],
 ['femfx','hip',1,['Ορθός μηριαίος','Έσω πλατύς','Έξω πλατύς','Μέσος γλουτιαίος','Μέγας γλουτιαίος'],['aaosFem'],[]],
 ['hipavn','hip',1,['Μέσος γλουτιαίος','Μέγας γλουτιαίος','Λαγόνιος','Μείζων ψοΐτης','Ορθός μηριαίος'],['hssCore'],['fadir']],
 ['rfr','hip',1,['Ορθός μηριαίος','Λαγόνιος','Μείζων ψοΐτης','Ραπτικός','Τείνων την πλατεία περιτονία'],['hssRf'],['thom']],
 ['apub','hip',1,['Ορθός κοιλιακός','Μακρός προσαγωγός','Βραχύς προσαγωγός','Έσω λοξός κοιλιακός','Εγκάρσιος κοιλιακός'],['mghCore','mghPub'],[]],
 ['hipres','hip',1,['Μέσος γλουτιαίος','Μέγας γλουτιαίος','Μικρός γλουτιαίος','Ορθός μηριαίος'],['hssHres'],[]],
 ['shd','hip',1,['Μέσος γλουτιαίος','Μέγας γλουτιαίος','Μικρός γλουτιαίος','Λαγόνιος','Μείζων ψοΐτης'],['chopShd','wiscShd'],[]],
 ['acetfx','hip',1,['Μέσος γλουτιαίος','Μέγας γλουτιαίος','Μικρός γλουτιαίος','Ορθός μηριαίος'],['acetMa'],[]],
 ['pelfx','hip',0,['Μέσος γλουτιαίος','Μέγας γλουτιαίος','Μικρός γλουτιαίος','Μακρός προσαγωγός','Ορθός κοιλιακός'],['aoPelv','cuhPelv'],[]],
 ['snap','hip',0,['Λαγόνιος','Μείζων ψοΐτης','Τείνων την πλατεία περιτονία','Μέσος γλουτιαίος'],['psoasRev','sluPsoas'],['thom','ober']],
 ['meralg','hip',0,['Ραπτικός','Τείνων την πλατεία περιτονία','Λαγόνιος'],['spMer'],[]],
 ['threv','hip',1,['Μέσος γλουτιαίος','Μέγας γλουτιαίος','Μικρός γλουτιαίος','Ορθός μηριαίος'],['rbhThr','bwhTha'],[]],
 ['ddh','hip',0,['Μέγας γλουτιαίος','Μέσος γλουτιαίος','Μακρός προσαγωγός','Λαγόνιος'],['stgDdh'],[]],
 ['addr','hip',1,['Μακρός προσαγωγός','Βραχύς προσαγωγός','Ισχνός','Μέγας προσαγωγός'],['addRev','mghCore'],[]],
 ['ifi','hip',0,['Τετράγωνος μηριαίος','Μέσος γλουτιαίος','Μέγας γλουτιαίος','Μικρός γλουτιαίος'],['ifiRev'],[]],
 ['opub','hip',0,['Μακρός προσαγωγός','Ορθός κοιλιακός','Εγκάρσιος κοιλιακός','Ισχνός'],['opRev'],[]],
 ['intoe','hip',0,['Μέσος γλουτιαίος','Μέγας γλουτιαίος','Μικρός γλουτιαίος','Τετράγωνος μηριαίος','Απιοειδής'],['nuhIntoe'],[]],
 ['acl','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Δικέφαλος μηριαίος','Ημιτενοντώδης','Μέσος γλουτιαίος'],['mghAcl','aspAcl','moon','uwAclH','mghAclN'],['lach','adk','pivot']],
 ['menr','kn',1,['Έσω πλατύς','Ορθός μηριαίος','Ημιυμενώδης','Ιγνυακός'],['uwMen','cpgMen'],['mcm','thes','jlt']],
 ['menx','kn',1,['Έσω πλατύς','Έξω πλατύς','Μέσος γλουτιαίος'],['uwMenX','cpgMen'],['mcm','thes','jlt']],
 ['pfp','kn',0,['Έσω πλατύς','Μέσος γλουτιαίος','Μέγας γλουτιαίος','Τείνων την πλατεία περιτονία','Ορθός μηριαίος'],['cpgPfp','pfpCol'],['sqpf','lsd','ptilt','clar']],
 ['tka','kn',1,['Έσω πλατύς','Ορθός μηριαίος','Μέσος γλουτιαίος','Δικέφαλος μηριαίος'],['aptaTka26','bwhTkr'],[]],
 ['knoa','kn',0,['Έσω πλατύς','Έξω πλατύς','Μέσος γλουτιαίος','Υποκνημίδιος'],['oarsi','niceOa','glad'],['stroke']],
 ['pt','kn',0,['Ορθός μηριαίος','Έσω πλατύς','Έξω πλατύς','Μέγας γλουτιαίος'],['malliaras'],['dsq']],
 ['mcl','kn',0,['Έσω πλατύς','Ημιτενοντώδης','Ραπτικός','Ισχνός','Μέσος γλουτιαίος'],['mghMcl','cpgKls'],['vlg']],
 ['pcl','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Ιγνυακός','Γαστροκνήμιος'],['mghPcl','cpgKls'],['psag','pdk']],
 ['mpfl','kn',1,['Έσω πλατύς','Μέσος γλουτιαίος','Μέγας γλουτιαίος','Ορθός μηριαίος'],['mghMpfl'],['papp']],
 ['itb','kn',0,['Τείνων την πλατεία περιτονία','Μέσος γλουτιαίος','Μέγας γλουτιαίος','Έξω πλατύς'],['mghItb','fred'],['nobl','ober']],
 ['osg','kn',0,['Ορθός μηριαίος','Έσω πλατύς','Έξω πλατύς','Μέσος πλατύς'],['osg'],[]],
 ['patd','kn',0,['Έσω πλατύς','Μέσος γλουτιαίος','Μέγας γλουτιαίος','Ορθός μηριαίος'],['patd','sluPatd'],['papp']],
 ['quad','kn',1,['Ορθός μηριαίος','Έσω πλατύς','Έξω πλατύς','Μέσος πλατύς'],['mghQuad'],[]],
 ['hto','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Μέσος γλουτιαίος'],['mghHto'],[]],
 ['cart','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Μέσος γλουτιαίος'],['mghAci','mghOats','hssMaci'],[]],
 ['tpfx','kn',1,['Έσω πλατύς','Ορθός μηριαίος','Έξω πλατύς','Γαστροκνήμιος'],['tpfx'],[]],
 ['mlk','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Δικέφαλος μηριαίος','Γαστροκνήμιος','Μέσος γλουτιαίος'],['hssMlk','uvaMlk'],['dial','psag','lach','pdk']],
 ['patfx','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Μέσος πλατύς'],['utahPat','unmExt'],[]],
 ['aclnon','kn',0,['Έσω πλατύς','Ορθός μηριαίος','Ημιτενοντώδης','Δικέφαλος μηριαίος','Μέσος γλουτιαίος'],['kanon','kanonEx','cpgKls'],['lach','adk','pivot']],
 ['aclprev','kn',0,['Μέσος γλουτιαίος','Δικέφαλος μηριαίος','Ημιτενοντώδης','Μακρός προσαγωγός','Έσω πλατύς'],['cpgAclP'],[]],
 ['uka','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Μέσος γλουτιαίος'],['rbUka'],[]],
 ['tto','kn',1,['Έσω πλατύς','Ορθός μηριαίος','Έξω πλατύς','Μέσος γλουτιαίος'],['rohTto','mghMpfl'],[]],
 ['mendeg','kn',0,['Έσω πλατύς','Έξω πλατύς','Ημιυμενώδης','Μέσος γλουτιαίος'],['kise','cpgMen'],['mcm','thes','jlt']],
 ['aclmr','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Ημιτενοντώδης','Ημιυμενώδης','Μέσος γλουτιαίος'],['uvaAclM','hssMen','unmSp','bouMen'],['lach','adk','pivot','mcm','thes','jlt']],
 ['aclmx','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Δικέφαλος μηριαίος','Ημιτενοντώδης','Μέσος γλουτιαίος'],['mghAcl','sluMx','moon'],['lach','pivot','mcm','thes']],
 ['mbh','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Ημιυμενώδης','Ιγνυακός'],['tcoBh','hssMen','bouMen'],['mcm','thes','jlt']],
 ['mroot','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Ημιυμενώδης','Ιγνυακός'],['uvaRoot','hssMen'],['mcm','thes','jlt']],
 ['mat','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Μέσος γλουτιαίος'],['sluMat'],['jlt']],
 ['aclrev','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Δικέφαλος μηριαίος','Ημιτενοντώδης','Μέσος γλουτιαίος'],['wbAclRev','moon'],['lach','adk','pivot']],
 ['aclped','kn',0,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Ημιτενοντώδης','Μέσος γλουτιαίος'],['iocPed'],['lach','adk','pivot']],
 ['aclmcl','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Ημιτενοντώδης','Ραπτικός','Ισχνός','Μέσος γλουτιαίος'],['unmSp','mghMcl','cpgKls'],['lach','vlg']],
 ['plc','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Δικέφαλος μηριαίος','Ιγνυακός','Μέσος γλουτιαίος'],['sluPlc','cpgKls'],['dial','vrs','pdk']],
 ['mclr','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Ραπτικός','Ισχνός','Ημιτενοντώδης'],['sluMclR','cpgKls'],['vlg']],
 ['tspine','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Δικέφαλος μηριαίος'],['sluTsp','tsRev'],['lach']],
 ['kstiff','kn',0,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Δικέφαλος μηριαίος','Ιγνυακός'],['arthroF'],[]],
 ['tibfx','kn',1,['Έσω πλατύς','Ορθός μηριαίος','Γαστροκνήμιος','Πρόσθιος κνημιαίος','Υποκνημίδιος'],['aaosTib','tibWb'],[]],
 ['kocd','kn',0,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Μέσος γλουτιαίος'],['uwOcdN','uwOcdO'],[]],
 ['pfa','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Μέσος γλουτιαίος'],['hssPfa'],[]],
 ['qcont','kn',0,['Ορθός μηριαίος','Μέσος πλατύς','Έξω πλατύς','Έσω πλατύς'],['uwQc'],[]],
 ['troch','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Μέσος γλουτιαίος'],['uvaTroch','rohTroch'],[]],
 ['dfo','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Μέσος γλουτιαίος'],['uvaDfo','nmDfo'],[]],
 ['tkarev','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Μέσος γλουτιαίος'],['rtkaRev','bwhTkr'],[]],
 ['fatpad','kn',0,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Μέσος γλουτιαίος'],['fatpadRev'],['hoff']],
 ['pes','kn',0,['Ραπτικός','Ισχνός','Ημιτενοντώδης','Έσω πλατύς'],['spPes','aaosPes'],[]],
 ['baker','kn',0,['Γαστροκνήμιος','Ημιυμενώδης','Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος'],['bakerRev'],['stroke']],
 ['sljd','kn',0,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Μέσος γλουτιαίος'],['sljRev'],[]],
 ['discm','kn',1,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος','Δικέφαλος μηριαίος'],['aaosDisc'],[]],
 ['prepat','kn',0,['Έσω πλατύς','Έξω πλατύς','Ορθός μηριαίος'],['spPrep'],[]],
 ['ank','an',0,['Μακρός περονιαίος','Βραχύς περονιαίος','Πρόσθιος κνημιαίος','Υποκνημίδιος','Μέσος γλουτιαίος'],['cpgAnk'],['adan','tilt','otta']],
 ['ankfx','an',1,['Γαστροκνήμιος','Υποκνημίδιος','Πρόσθιος κνημιαίος','Μακρός περονιαίος','Οπίσθιος κνημιαίος'],['mghAnkFx'],[]],
 ['cai','an',1,['Μακρός περονιαίος','Βραχύς περονιαίος','Πρόσθιος κνημιαίος','Μέσος γλουτιαίος'],['mghBros','bwhBros','cpgAnk'],['adan','tilt']],
 ['achr','an',1,['Γαστροκνήμιος','Υποκνημίδιος','Πελματικός','Οπίσθιος κνημιαίος'],['uwAch'],['thomp']],
 ['achn','an',0,['Γαστροκνήμιος','Υποκνημίδιος','Πελματικός'],['willits'],['thomp']],
 ['acht','an',0,['Γαστροκνήμιος','Υποκνημίδιος','Μακρός καμπτήρας του μεγάλου δακτύλου'],['cpgAch24','alfredson'],['arcs']],
 ['pf','an',0,['Βραχύς καμπτήρας των δακτύλων (ποδιού)','Απαγωγός του μεγάλου δακτύλου','Τετράγωνος πελματικός','Υποκνημίδιος','Γαστροκνήμιος'],['cpgHeel','rathleff'],['wind']],
 ['hv','an',1,['Απαγωγός του μεγάλου δακτύλου','Βραχύς καμπτήρας του μεγάλου δακτύλου','Μακρός εκτείνων τον μεγάλο δάκτυλο','Μακρός καμπτήρας του μεγάλου δακτύλου'],['mghHv'],[]],
 ['pttd','an',0,['Οπίσθιος κνημιαίος','Μακρός καμπτήρας των δακτύλων (ποδιού)','Γαστροκνήμιος','Υποκνημίδιος','Απαγωγός του μεγάλου δακτύλου'],['kulig'],['shr']],
 ['mtss','an',0,['Υποκνημίδιος','Οπίσθιος κνημιαίος','Μακρός καμπτήρας των δακτύλων (ποδιού)','Γαστροκνήμιος'],['mtss','mtssC'],[]],
 ['synd','an',0,['Μακρός περονιαίος','Βραχύς περονιαίος','Γαστροκνήμιος','Υποκνημίδιος','Πρόσθιος κνημιαίος'],['synd','cpgAnk'],['kleig','squ']],
 ['lisf','an',1,['Μακρός περονιαίος','Πρόσθιος κνημιαίος','Οπίσθιος κνημιαίος','Βραχύς καμπτήρας των δακτύλων (ποδιού)'],['mghLisf'],[]],
 ['jones','an',0,['Βραχύς περονιαίος','Τρίτος περονιαίος','Απαγωγός του μικρού δακτύλου (ποδιού)'],['jones'],[]],
 ['morton','an',0,['3ος σκωληκοειδής (ποδιού)','Βραχύς καμπτήρας των δακτύλων (ποδιού)','Γαστροκνήμιος'],['morton'],['muld']],
 ['sever','an',0,['Γαστροκνήμιος','Υποκνημίδιος','Πελματικός'],['sever'],['csq']],
 ['perot','an',0,['Μακρός περονιαίος','Βραχύς περονιαίος'],['perot'],['tilt']],
 ['taa','an',1,['Γαστροκνήμιος','Υποκνημίδιος','Πρόσθιος κνημιαίος','Μακρός περονιαίος'],['mghTaa'],[]],
 ['tts','an',0,['Οπίσθιος κνημιαίος','Απαγωγός του μεγάλου δακτύλου','Μακρός καμπτήρας των δακτύλων (ποδιού)','Μακρός καμπτήρας του μεγάλου δακτύλου'],['tts'],['tint']],
 ['bsi','an',0,['Γαστροκνήμιος','Υποκνημίδιος','Οπίσθιος κνημιαίος','Μέγας γλουτιαίος','Μέσος γλουτιαίος'],['bsiRtr','bsiWarden'],[]],
 ['turf','an',0,['Βραχύς καμπτήρας του μεγάλου δακτύλου','Μακρός καμπτήρας του μεγάλου δακτύλου','Απαγωγός του μεγάλου δακτύλου','Γαστροκνήμιος'],['turfRev'],[]],
 ['achi','an',0,['Γαστροκνήμιος','Υποκνημίδιος','Πελματικός'],['jonsson','cpgAch24'],['thomp']],
 ['ppl','an',0,['Μακρός καμπτήρας των δακτύλων (ποδιού)','Βραχύς καμπτήρας των δακτύλων (ποδιού)','Τετράγωνος πελματικός','3ος σκωληκοειδής (ποδιού)'],['pplRev'],[]],
 ['olt','an',1,['Γαστροκνήμιος','Υποκνημίδιος','Πρόσθιος κνημιαίος','Μακρός περονιαίος'],['sluOlt'],[]],
 ['calcfx','an',1,['Γαστροκνήμιος','Υποκνημίδιος','Οπίσθιος κνημιαίος','Μακρός περονιαίος'],['aaosCalc'],['csq']],
 ['calf','an',0,['Γαστροκνήμιος','Υποκνημίδιος','Πελματικός'],['calfQ'],['thomp']],
 ['cecs','an',1,['Πρόσθιος κνημιαίος','Μακρός εκτείνων τους δακτύλους (ποδιού)','Μακρός περονιαίος','Βραχύς περονιαίος','Οπίσθιος κνημιαίος','Υποκνημίδιος'],['uwCecs'],[]],
 ['ankimp','an',1,['Μακρός καμπτήρας του μεγάλου δακτύλου','Γαστροκνήμιος','Υποκνημίδιος','Πρόσθιος κνημιαίος'],['paiRev'],[]],
 ['hrig','an',1,['Μακρός καμπτήρας του μεγάλου δακτύλου','Βραχύς καμπτήρας του μεγάλου δακτύλου','Μακρός εκτείνων τον μεγάλο δάκτυλο','Γαστροκνήμιος'],['hssHr'],[]],
 ['gastroc','an',1,['Γαστροκνήμιος','Υποκνημίδιος','Πρόσθιος κνημιαίος'],['tcoGr'],[]],
 ['ankfus','an',1,['Γαστροκνήμιος','Υποκνημίδιος','Πρόσθιος κνημιαίος','Μέσος γλουτιαίος'],['hssHw','tcoFus'],[]],
 ['clubf','an',0,['Γαστροκνήμιος','Υποκνημίδιος','Οπίσθιος κνημιαίος','Πρόσθιος κνημιαίος'],['rchPon','hssPon'],[]],
 ['flatft','an',0,['Οπίσθιος κνημιαίος','Απαγωγός του μεγάλου δακτύλου','Βραχύς καμπτήρας των δακτύλων (ποδιού)','Γαστροκνήμιος'],['racgpPp'],[]],
 ['toewalk','an',0,['Γαστροκνήμιος','Υποκνημίδιος','Πρόσθιος κνημιαίος'],['aptaTw'],[]],
 ['navsf','an',0,['Γαστροκνήμιος','Υποκνημίδιος','Οπίσθιος κνημιαίος','Απαγωγός του μεγάλου δακτύλου'],['lurieNav','navRev'],[]],
 ['accnav','an',0,['Οπίσθιος κνημιαίος','Απαγωγός του μεγάλου δακτύλου','Γαστροκνήμιος','Υποκνημίδιος'],['accRev'],[]],
 ['talfx','an',1,['Γαστροκνήμιος','Υποκνημίδιος','Πρόσθιος κνημιαίος','Οπίσθιος κνημιαίος'],['aaosTal'],[]],
 ['cuboid','an',0,['Μακρός περονιαίος','Βραχύς περονιαίος','Οπίσθιος κνημιαίος'],['cubRev'],[]],
 ['perrep','an',1,['Μακρός περονιαίος','Βραχύς περονιαίος','Γαστροκνήμιος','Υποκνημίδιος'],['mghPer'],[]],
 ['achrc','an',1,['Γαστροκνήμιος','Υποκνημίδιος','Μακρός καμπτήρας του μεγάλου δακτύλου'],['achrcRev'],['thomp']],
 ['hammer','an',1,['Μακρός καμπτήρας των δακτύλων (ποδιού)','Μακρός εκτείνων τους δακτύλους (ποδιού)','Βραχύς καμπτήρας των δακτύλων (ποδιού)','3ος σκωληκοειδής (ποδιού)'],['hssHt'],[]],
 ['pilon','an',1,['Γαστροκνήμιος','Υποκνημίδιος','Πρόσθιος κνημιαίος','Μακρός περονιαίος'],['aaosPil'],[]],
 ['stroke','neuro',0,['Δελτοειδής','Εκτείνων τους δακτύλους','Μέσος γλουτιαίος','Ορθός μηριαίος','Πρόσθιος κνημιαίος'],['niceStr','aha','kngfStr'],[]],
 ['pd','neuro',0,['Μέγας γλουτιαίος','Ορθός μηριαίος','Μακρότατος θώρακα','Πρόσθιος κνημιαίος','Γαστροκνήμιος'],['pd'],[]],
 ['ms','neuro',0,['Μέσος γλουτιαίος','Ορθός μηριαίος','Πρόσθιος κνημιαίος','Μείζων ψοΐτης'],['ms'],[]],
 ['gbs','neuro',0,['Διάφραγμα','Πρόσθιος κνημιαίος','Ορθός μηριαίος','Μέσος γλουτιαίος','Δελτοειδής'],['gbs'],[]],
 ['bell','neuro',0,['Πλατύσμας'],['bell','bellC'],[]],
 ['rnp','neuro',0,['Βραχύς κερκιδικός εκτείνων τον καρπό','Μακρός κερκιδικός εκτείνων τον καρπό','Εκτείνων τους δακτύλους','Μακρός εκτείνων τον αντίχειρα','Βραχιονοκερκιδικός','Υπτιαστής'],['rnp'],[]],
 ['fnp','neuro',0,['Πρόσθιος κνημιαίος','Μακρός εκτείνων τους δακτύλους (ποδιού)','Μακρός εκτείνων τον μεγάλο δάκτυλο','Μακρός περονιαίος','Βραχύς περονιαίος'],['fnp'],[]],
 ['ltn','neuro',0,['Πρόσθιος οδοντωτός','Τραπεζοειδής – ανιούσα (κάτω) μοίρα','Μείζων ρομβοειδής'],['wing'],[]],
 ['crps','neuro',0,[],['crps'],[]],
 ['sci','neuro',0,['Τρικέφαλος βραχιόνιος','Μείζων θωρακικός','Πλατύς ραχιαίος','Δελτοειδής','Διάφραγμα'],['sciEx'],[]],
 ['dpn','neuro',0,['Πρόσθιος κνημιαίος','Γαστροκνήμιος','Υποκνημίδιος','Μέσος γλουτιαίος','Βραχύς καμπτήρας των δακτύλων (ποδιού)'],['iwgdf','acsmT2d'],[]],
 ['tbi','neuro',0,['Μέσος γλουτιαίος','Ορθός μηριαίος','Πρόσθιος κνημιαίος','Δελτοειδής'],['ng252'],[]],
 ['cp','neuro',0,['Γαστροκνήμιος','Μέσος γλουτιαίος','Ορθός μηριαίος','Ημιτενοντώδης','Μακρός προσαγωγός'],['cpGuide'],[]],
 ['pppd','neuro',0,['Έξω ορθός (οφθαλμού)','Μέσος γλουτιαίος','Πρόσθιος κνημιαίος'],['pppdVr','vest'],[]],
 ['dcd','neuro',0,['Μέσος γλουτιαίος','Μέγας γλουτιαίος','Ορθός κοιλιακός','Πρόσθιος κνημιαίος'],['cpgDcd'],[]],
 ['bpbi','neuro',0,['Δελτοειδής','Υπακάνθιος','Υπερακάνθιος','Δικέφαλος βραχιόνιος'],['chocBp','cpsBp'],[]],
 ['cpsurg','neuro',1,['Μέγας γλουτιαίος','Μέσος γλουτιαίος','Ορθός μηριαίος','Γαστροκνήμιος','Ημιτενοντώδης'],['aptaSemls'],[]],
 ['mnd','neuro',0,['Πρόσθιος κνημιαίος','Διάφραγμα','Δελτοειδής','Ορθός μηριαίος'],['niceNg42'],[]],
 ['dmd','neuro',0,['Γαστροκνήμιος','Μέγας γλουτιαίος','Μέσος γλουτιαίος','Ορθός μηριαίος','Δελτοειδής'],['dmdCare'],[]],
 ['cmt','neuro',0,['Πρόσθιος κνημιαίος','Μακρός περονιαίος','Γαστροκνήμιος','1ος ραχιαίος μεσόστεος (χεριού)'],['cmtRev','cmtGait'],[]],
 ['dyst','neuro',0,['Στερνοκλειδομαστοειδής','Σπληνοειδής κεφαλής','Τραπεζοειδής – κατιούσα (άνω) μοίρα','Ανελκτήρας της ωμοπλάτης'],['dystRev'],[]],
 ['atax','neuro',0,['Μέσος γλουτιαίος','Ορθός μηριαίος','Πρόσθιος κνημιαίος','Πολυσχιδής'],['ataxCons','ilgAtax'],[]],
 ['sma','neuro',0,['Μέγας γλουτιαίος','Μέσος γλουτιαίος','Ορθός μηριαίος','Διάφραγμα','Δελτοειδής'],['smaCare'],[]],
 ['mg','neuro',0,['Δελτοειδής','Ορθός μηριαίος','Διάφραγμα','Στερνοκλειδομαστοειδής'],['mgRev'],[]],
 ['ppolio','neuro',0,['Ορθός μηριαίος','Μέσος γλουτιαίος','Πρόσθιος κνημιαίος','Γαστροκνήμιος'],['ppsFact'],[]],
 ['fnd','neuro',0,['Μέσος γλουτιαίος','Ορθός μηριαίος','Πρόσθιος κνημιαίος','Δελτοειδής'],['fndCons'],[]],
 ['sb','neuro',0,['Μείζων ψοΐτης','Ορθός μηριαίος','Μέσος γλουτιαίος','Πρόσθιος κνημιαίος'],['sbMob'],[]],
 ['ds','neuro',0,['Μέσος γλουτιαίος','Ορθός μηριαίος','Ορθός κοιλιακός','Γαστροκνήμιος'],['cochTread','dsEx'],[]],
 ['cipn','neuro',0,['Πρόσθιος κνημιαίος','Γαστροκνήμιος','Μέσος γλουτιαίος','1ος ραχιαίος μεσόστεος (χεριού)'],['cipnRev'],[]],
 ['hsp','neuro',0,['Υπερακάνθιος','Δελτοειδής','Υποπλάτιος','Μείζων θωρακικός'],['csbpHsp','niceStr'],[]],
 ['fibro','gen',0,['Τραπεζοειδής – κατιούσα (άνω) μοίρα','Μέγας γλουτιαίος','Ορθός μηριαίος'],['fibro'],[]],
 ['cpain','gen',0,['Πολυσχιδής','Μέγας γλουτιαίος','Εγκάρσιος κοιλιακός'],['niceCp','cpgLbp'],[]],
 ['osteo','gen',0,['Μακρότατος θώρακα','Μέγας γλουτιαίος','Ορθός μηριαίος','Γαστροκνήμιος'],['sss','ttf'],[]],
 ['falls','gen',0,['Μέσος γλουτιαίος','Ορθός μηριαίος','Γαστροκνήμιος','Πρόσθιος κνημιαίος'],['falls'],[]],
 ['card','gen',0,['Ορθός μηριαίος','Μέγας γλουτιαίος','Γαστροκνήμιος','Διάφραγμα'],['cochCr','esc','bacpr'],[]],
 ['copd','gen',0,['Διάφραγμα','Έξω μεσοπλεύριοι','Στερνοκλειδομαστοειδής','Πρόσθιος σκαληνός','Ορθός μηριαίος'],['atsPr23','bts','atsPr'],[]],
 ['lymph','gen',0,['Μείζων θωρακικός','Ελάσσων θωρακικός','Πρόσθιος οδοντωτός','Δελτοειδής'],['lymph'],[]],
 ['pfloor','gen',0,['Ηβοκοκκυγικός (ανελκτήρας πρωκτού)','Ηβοορθικός','Λαγονοκοκκυγικός (ανελκτήρας πρωκτού)','Εγκάρσιος κοιλιακός'],['nicePf','pfmt'],[]],
 ['preg','gen',0,['Ορθός κοιλιακός','Εγκάρσιος κοιλιακός','Ηβοκοκκυγικός (ανελκτήρας πρωκτού)','Μέγας γλουτιαίος'],['acog','dra'],[]],
 ['ra','gen',0,['Επιπολής καμπτήρας των δακτύλων','Εκτείνων τους δακτύλους','Ραχιαίοι μεσόστεοι (χεριού)','Ορθός μηριαίος'],['eularPa','sarah'],[]],
 ['amp','gen',1,['Μέγας γλουτιαίος','Μέσος γλουτιαίος','Μείζων ψοΐτης','Τρικέφαλος βραχιόνιος'],['bacpar'],[]],
 ['t2d','gen',0,['Ορθός μηριαίος','Μέγας γλουτιαίος','Γαστροκνήμιος','Μείζων θωρακικός'],['acsmT2d'],[]],
 ['onco','gen',0,['Μέγας γλουτιαίος','Ορθός μηριαίος','Μείζων θωρακικός','Πλατύς ραχιαίος'],['acsmCa','lymph'],[]],
 ['lcovid','gen',0,['Διάφραγμα','Ορθός μηριαίος'],['niceLc','whoPcc'],[]],
 ['frail','gen',0,['Ορθός μηριαίος','Έσω πλατύς','Μέγας γλουτιαίος','Μέσος γλουτιαίος','Γαστροκνήμιος'],['icfsrF','icfsrS','falls'],[]],
 ['hsd','gen',0,['Μέσος γλουτιαίος','Εγκάρσιος κοιλιακός','Πρόσθιος οδοντωτός','Τραπεζοειδής – ανιούσα (κάτω) μοίρα','Έσω πλατύς'],['engel'],[]],
 ['pad','gen',0,['Γαστροκνήμιος','Υποκνημίδιος','Μέγας γλουτιαίος'],['escPad'],[]],
 ['ckd','gen',0,['Ορθός μηριαίος','Μέγας γλουτιαίος','Γαστροκνήμιος'],['kdigo','acsmT2d'],[]],
 ['prehab','gen',0,['Ορθός μηριαίος','Μέγας γλουτιαίος','Διάφραγμα'],['macPre'],[]],
 ['icu','gen',0,['Ορθός μηριαίος','Δελτοειδής','Διάφραγμα','Μέγας γλουτιαίος'],['cg83'],[]],
 ['pop','gen',0,['Ηβοκοκκυγικός (ανελκτήρας πρωκτού)','Ηβοορθικός','Λαγονοκοκκυγικός (ανελκτήρας πρωκτού)','Εγκάρσιος κοιλιακός'],['niceNg123','nicePf'],[]],
 ['prost','gen',0,['Ηβοκοκκυγικός (ανελκτήρας πρωκτού)','Ηβοορθικός','Λαγονοκοκκυγικός (ανελκτήρας πρωκτού)','Εγκάρσιος κοιλιακός'],['cochProst'],[]],
 ['jia','gen',0,['Ορθός μηριαίος','Μέσος γλουτιαίος','Γαστροκνήμιος','Εκτείνων τους δακτύλους'],['ottJia'],[]],
 ['hf','gen',0,['Διάφραγμα','Ορθός μηριαίος','Μέγας γλουτιαίος','Γαστροκνήμιος'],['niceNg106','esc','bacpr'],[]],
 ['htn','gen',0,['Ορθός μηριαίος','Μέγας γλουτιαίος','Γαστροκνήμιος','Επιπολής καμπτήρας των δακτύλων'],['niceNg136','esc'],[]],
 ['obes','gen',0,['Μέγας γλουτιαίος','Ορθός μηριαίος','Γαστροκνήμιος','Μείζων θωρακικός'],['niceNg246'],[]],
 ['bronch','gen',0,['Διάφραγμα','Έξω μεσοπλεύριοι','Εγκάρσιος κοιλιακός','Ορθός κοιλιακός'],['btsBx'],[]],
 ['thor','gen',1,['Διάφραγμα','Έξω μεσοπλεύριοι','Πλατύς ραχιαίος','Πρόσθιος οδοντωτός'],['thorPre'],[]],
 ['stern','gen',1,['Μείζων θωρακικός','Διάφραγμα','Έξω μεσοπλεύριοι','Ορθός μηριαίος'],['kymTube','uwStern','bacpr'],[]],
 ['hern','gen',1,['Εγκάρσιος κοιλιακός','Έσω λοξός κοιλιακός','Έξω λοξός κοιλιακός','Ορθός κοιλιακός'],['herniaSurge'],[]],
 ['dra','gen',0,['Ορθός κοιλιακός','Ηβοκοκκυγικός (ανελκτήρας πρωκτού)','Ηβοορθικός','Εγκάρσιος κοιλιακός','Έσω λοξός κοιλιακός'],['draMa','draScop'],[]],
 ['burn','gen',0,['Δελτοειδής','Μείζων θωρακικός','Δικέφαλος βραχιόνιος','Εκτείνων τους δακτύλους'],['burnRev','burnPos'],[]],
 ['limbl','gen',1,['Δικέφαλος μηριαίος','Ορθός μηριαίος','Γαστροκνήμιος','Υποκνημίδιος'],['hssLl'],[]],
 ['haem','gen',0,['Ορθός μηριαίος','Γαστροκνήμιος','Τρικέφαλος βραχιόνιος','Δικέφαλος βραχιόνιος'],['eahad'],[]],
 ['tx','gen',0,['Ορθός μηριαίος','Μέγας γλουτιαίος','Διάφραγμα','Γαστροκνήμιος'],['txEx'],[]],
 ['cf','gen',0,['Διάφραγμα','Έξω μεσοπλεύριοι','Εγκάρσιος κοιλιακός','Ορθός κοιλιακός'],['cfTrust'],[]],
 ['asth','gen',0,['Διάφραγμα','Έξω μεσοπλεύριοι','Στερνοκλειδομαστοειδής','Πρόσθιος σκαληνός'],['asthBr'],[]],
 ['llymph','gen',0,['Γαστροκνήμιος','Υποκνημίδιος','Ορθός μηριαίος','Πρόσθιος κνημιαίος'],['nhsLl'],[]],
 ['cpp','gen',0,['Ηβοκοκκυγικός (ανελκτήρας πρωκτού)','Ηβοορθικός','Λαγονοκοκκυγικός (ανελκτήρας πρωκτού)','Εγκάρσιος κοιλιακός','Απιοειδής'],['eauCpp'],[]],
 ['oab','gen',0,['Ηβοκοκκυγικός (ανελκτήρας πρωκτού)','Ηβοορθικός','Λαγονοκοκκυγικός (ανελκτήρας πρωκτού)','Εγκάρσιος κοιλιακός'],['niceQs77','niceNg123'],[]],
 ['fi','gen',0,['Ηβοκοκκυγικός (ανελκτήρας πρωκτού)','Ηβοορθικός','Λαγονοκοκκυγικός (ανελκτήρας πρωκτού)','Εγκάρσιος κοιλιακός'],['cochFi','niceCg49'],[]],
 ['sintar','an',0,['Μακρός περονιαίος','Βραχύς περονιαίος','Οπίσθιος κνημιαίος','Πρόσθιος κνημιαίος'],['sintS'],['adan','tilt']],
 ['metat','an',0,['Μακρός καμπτήρας των δακτύλων','Βραχύς καμπτήρας των δακτύλων','Γαστροκνήμιος','Υποκνημίδιος'],['metS'],['muld']],
 ['ankoa','an',0,['Γαστροκνήμιος','Υποκνημίδιος','Πρόσθιος κνημιαίος','Μακρός περονιαίος'],['aoaS','oarsi'],[]],
 ['hagl','an',0,['Γαστροκνήμιος','Υποκνημίδιος'],['haglS','cpgAch'],['arcs','thomp']],
 ['olebur','el',0,['Τρικέφαλος βραχιόνιος'],['olS'],[]],
 ['wrsp','wr',0,['Κερκιδικός καμπτήρας καρπού','Ωλένιος καμπτήρας καρπού','Μακρός κερκιδικός εκτείνων τον καρπό'],['wrS'],['snuff','wats','fov']],
 ['thpain','th',0,['Τραπεζοειδής – εγκάρσια (μέση) μοίρα','Τραπεζοειδής – ανιούσα (κάτω) μοίρα','Μείζων ρομβοειδής','Μακρότατος θώρακα'],['thS'],[]],
 ['popt','kn',0,['Ιγνυακός','Δικέφαλος μηριαίος – μακρά','Γαστροκνήμιος'],['popS'],['dial']],
 ['gout','gen',0,[],['goutS'],[]],
 ['tth','head',0,['Τραπεζοειδής – κατιούσα (άνω) μοίρα','Στερνοκλειδομαστοειδής','Μακρός τραχήλου'],['tthS','tthN'],['frt']],
 ['jersey','wr',1,['Εν τω βάθει καμπτήρας των δακτύλων'],['jerS'],[]],
 ['sesam','an',0,['Βραχύς καμπτήρας του μεγάλου δακτύλου','Μακρός καμπτήρας του μεγάλου δακτύλου'],['sesS'],[]]];
const RHBBY=Object.fromEntries(RHB_META.map(m=>[m[0],m]));
// Νέα (n) ή ενημερωμένα (u) πρωτόκολλα στην τελευταία ενημέρωση από έρευνα· RHB_UPD_D = μήνας/έτος της ενημέρωσης
const RHB_UPD={tka:'u',lbpch:'u',hipoa:'u',cts:'u',card:'u',calc:'n',mcfx:'n',slil:'n',pip:'n',bsi:'n',mlk:'n',patfx:'n',turf:'n',dcm:'n',sci:'n',dpn:'n',t2d:'n',onco:'n',lcovid:'n',frail:'n',hsd:'n',sspp:'n',sspf:'n',mrcr:'n',mirr:'n',gird:'n',lhbr:'n',olec:'n',elbst:'n',trir:'n',handoa:'n',scheu:'n',perthes:'n',scfe:'n',fnsf:'n',pao:'n',aclnon:'n',aclprev:'n',uka:'n',tto:'n',mendeg:'n',achi:'n',ppl:'n',tbi:'n',cp:'n',pppd:'n',pad:'n',ckd:'n',prehab:'n',icu:'n',acjr:'n',subsr:'n',shrel:'n',phorif:'n',hsfx:'n',gmedr:'n',femfx:'n',aclmr:'n',aclmx:'n',mbh:'n',mroot:'n',mat:'n',aclrev:'n',aclped:'n',aclmcl:'n',plc:'n',mclr:'n',tspine:'n',kstiff:'n',tibfx:'n',olt:'n',calcfx:'n',tort:'n',latt:'n',lesurg:'n',uclir:'n',throw:'n',elbscope:'n',utrans:'n',rhar:'n',dhfx:'n',tea:'n',capocd:'n',tfrel:'n',lrti:'n',cocc:'n',hipavn:'n',rfr:'n',apub:'n',kocd:'n',pfa:'n',qcont:'n',calf:'n',cecs:'n',ankimp:'n',hrig:'n',dcd:'n',pop:'n',prost:'n',cervfus:'n',hnc:'n',scj:'n',scapfx:'n',ssn:'n',ghoa:'n',bicten:'n',rib:'n',scnon:'n',kienb:'n',phalfx:'n',wrfus:'n',nrep:'n',uso:'n',ecu:'n',lbpch:'n',hipres:'n',shd:'n',acetfx:'n',pelfx:'n',snap:'n',meralg:'n',threv:'n',ddh:'n',troch:'n',dfo:'n',tkarev:'n',fatpad:'n',pes:'n',gastroc:'n',ankfus:'n',clubf:'n',flatft:'n',toewalk:'n',bpbi:'n',cpsurg:'n',mnd:'n',dmd:'n',cmt:'n',dyst:'n',atax:'n',jia:'n',hf:'n',htn:'n',obes:'n',bronch:'n',thor:'n',stern:'n',hern:'n',dra:'n',cda:'n',cdiz:'n',lls:'n',costo:'n',aisf:'n',plri:'n',radtun:'n',lle:'n',ganglion:'n',mcpart:'n',sagb:'n',druj:'n',bout:'n',bennett:'n',digamp:'n',ces:'n',addr:'n',ifi:'n',opub:'n',intoe:'n',baker:'n',sljd:'n',discm:'n',prepat:'n',navsf:'n',accnav:'n',talfx:'n',cuboid:'n',perrep:'n',achrc:'n',hammer:'n',pilon:'n',sma:'n',mg:'n',ppolio:'n',fnd:'n',sb:'n',ds:'n',cipn:'n',hsp:'n',burn:'n',limbl:'n',haem:'n',tx:'n',cf:'n',asth:'n',llymph:'n',cpp:'n',oab:'n',fi:'n',acht:'u',acl:'u',hipoa:'u',knoa:'u',copd:'u',fai:'u'}, RHB_UPD_D='12/2026';
const rhbNew=id=>RHB_UPD[id]&&window.RHB_TX&&RHB_TX.ui.newB?` <b class="rhb-n${RHB_UPD[id]==='u'?' u':''}">${esc(rhbU(RHB_UPD[id]==='u'?'updB':'newB'))}</b>`:'';
const RHB_BTN={el:'🏋️ Αποκατάσταση',en:'🏋️ Rehab',es:'🏋️ Rehabilitación',fr:'🏋️ Rééducation',de:'🏋️ Reha',it:'🏋️ Riabilitazione',pt:'🏋️ Reabilitação',ru:'🏋️ Реабилитация',tr:'🏋️ Rehabilitasyon',ar:'🏋️ التأهيل',zh:'🏋️ 康复'};
const rhbBtn=document.getElementById('rhbBtn'); rhbBtn.textContent=RHB_BTN[LANG]||RHB_BTN.en;
const RHB_LANGS=['el','en','es','fr','de','it','pt','ru','tr','ar','zh']; // γλώσσες με δικό τους rehab/<γλώσσα>.js· οι άλλες δείχνουν τα αγγλικά
const SHEET_T={el:'Φύλλο για τον ασθενή',en:'Sheet for the patient',es:'Hoja para el paciente',fr:'Fiche pour le patient',de:'Übungsblatt für Patienten',it:'Scheda per il paziente',pt:'Folha para o paciente',ru:'Лист для пациента',tr:'Hasta için egzersiz sayfası',ar:'ورقة للمريض',zh:'患者练习单'};
var RHB=null; const RHBS={reg:'',q:'',ph:{}};
let rhbLoading=null;
// βίντεο ασκήσεων: αναζήτηση στο YouTube με το αγγλικό όνομα της άσκησης και της πάθησης (rehab/yt.js, ίδια σειρά με rehab/<γλώσσα>.js)
function rhbYt(id,k,j){ const Y=window.RHB_YT, q=Y&&Y[id]&&Y[id][k]&&Y[id][k][j]; if(!q) return ''; const [e,c]=q.split(' | '); return 'https://www.youtube.com/results?search_query='+encodeURIComponent(e+' exercise '+(c||'')+' physiotherapy'); }
// έτοιμα βίντεο: rehab/vidmap.js (ποια άσκηση) και rehab/vid.js (ποιο βίντεο)· όπου δεν υπάρχει, μένει η αναζήτηση
// Εγκρίθηκαν 23/12/2026. Για να κλείσουν: false εδώ, και έξω τα δύο αρχεία από το s.html και το LATER του sw.js
const RHB_VID=true;
function rhbVk(id,k,j){ const m=window.RHB_VM; return window.RHB_VC&&window.clnVid&&m&&m[id]&&m[id][k]&&m[id][k][j]||''; }
{ const sc=document.createElement('script'); sc.src='rehab/yt.js?v=8'; sc.async=true; sc.onload=()=>{ const b=document.getElementById('rhbP'); if(b&&!b.querySelector('.rhb-v')){ const a=document.querySelector('.rhb-ph [aria-selected=true]'); if(a) a.click(); } }; setTimeout(()=>{ (RHB_VID?['rehab/vid.js?v=1','rehab/vidmap.js?v=1']:[]).forEach(u=>{ const x=document.createElement('script'); x.src=u; x.async=false; document.head.appendChild(x); }); sc.async=false; document.head.appendChild(sc); },3000); }
function rhbLoad(cb){ if(window.RHB_TX) return cb(); if(rhbLoading){ rhbLoading.push(cb); return; } rhbLoading=[cb]; const done=()=>{ const q=rhbLoading; rhbLoading=null; q.forEach(f=>f()); }; cb=done; const add=(l,fb)=>{ const sc=document.createElement('script'); sc.src='rehab/'+l+'.js?v=17'; sc.onload=()=>cb(); sc.onerror=()=>fb?fb():cb(); document.head.appendChild(sc); };
  const l=RHB_LANGS.includes(LANG)?LANG:'en';
  // Αν η γλώσσα δεν έχει ακόμη κάποιο πρωτόκολλο, το συμπληρώνει από τα αγγλικά (ή τα ελληνικά)
  const fill=()=>{ const T=window.RHB_TX, miss=T?RHB_META.filter(m=>!T.p[m[0]]).map(m=>m[0]):[]; if(!T||!miss.length||l==='el') return done();
    const fb=l==='en'?'el':'en'; delete window.RHB_TX; cb=()=>{ const F=window.RHB_TX; if(F){ miss.forEach(id=>{ if(F.p[id]) T.p[id]=F.p[id]; }); RHB_REG.forEach(r=>{ if(!T.ui.reg[r]) T.ui.reg[r]=F.ui.reg[r]; }); } window.RHB_TX=T; done(); }; add(fb,null); };
  cb=fill; add(l,l==='el'?null:()=>{ cb=done; add('el',null); }); }
const rhbU=k=>(window.RHB_TX&&RHB_TX.ui[k])||k;
const rhbMus=nm=>MUSC.find(i=>i.name===nm)||MUSC.find(i=>i.name.startsWith(nm+' – '));
// παλιά ονόματα ομάδων (σκωληκοειδείς, μεσόστεοι χεριού) → όλοι οι επιμέρους μύες
const RHB_GRP={'Σκωληκοειδείς (χεριού)':/^\dος σκωληκοειδής \(χεριού\)$/,'Παλαμιαίοι μεσόστεοι':/^\dος παλαμιαίος μεσόστεος \(χεριού\)$/,'Ραχιαίοι μεσόστεοι (χεριού)':/^\dος ραχιαίος μεσόστεος \(χεριού\)$/};
const rhbMusAll=nm=>RHB_GRP[nm]?MUSC.filter(i=>RHB_GRP[nm].test(i.name)).sort((a,b)=>a.name.localeCompare(b.name)):[rhbMus(nm)];
const rhbTestName=id=>{ try{ const t=window.STX&&STX.t&&STX.t[id]; if(t) return Array.isArray(t)?t[0]:t; }catch(e){} return null; };
// rhbFor(περιοχή, τεστ;): με id τεστ δίνει μόνο τα πρωτόκολλα που το χρησιμοποιούν (αν υπάρχουν), αλλιώς όλη την περιοχή
window.rhbFor=(reg,test)=>{ let L=RHB_META.filter(m=>m[1]===reg); if(test){ const T=L.filter(m=>m[5].includes(test)); if(T.length) L=T; }
  if(!window.RHB_TX) rhbLoad(()=>{}); return L.map(m=>({id:m[0],name:window.RHB_TX?RHB_TX.p[m[0]].t:m[0]})); };
// το κείμενο φορτώνεται στο παρασκήνιο, ώστε τα ονόματα να είναι έτοιμα όταν τα ζητήσει η κάρτα τεστ
setTimeout(()=>{ if(!window.RHB_TX) rhbLoad(()=>{}); },5000);
window.rhbShow=id=>rhbShow(id||null);
function rhbOff(){ if(!RHB) return; RHB=null; rhbBtn.setAttribute('aria-pressed','false'); }
function rhbExit(){ rhbOff(); const c=window.currentRoot(); setHash(c||''); if(c) select(c); }
function rhbShow(id){ if(LES) lesOff(); if(typeof romOff==='function') romOff(); if(PRN){ PRN=false; prnBtn.setAttribute('aria-pressed','false'); }
  if(id&&!RHBBY[id]) id=null; RHB={id}; rhbBtn.setAttribute('aria-pressed','true'); setHash(id?'rhb='+id:'rhb');
  if(typeof detOn==='function'&&!detOn()) detSet(true);
  const el=document.getElementById('detail');
  if(!window.RHB_TX){ el.innerHTML=`<div class="rhb"><p class="sysn">${esc(tx('loading'))}</p></div>`; rhbLoad(()=>{ if(RHB&&RHB.id===id&&window.RHB_TX) rhbShow(id); }); return; }
  const head=`<div class="les-h"><h3>🏋️ ${esc(rhbU('h'))}</h3><button class="nb" id="rhbX" aria-label="${esc(tx('lesExit'))}">✕</button></div>`;
  const badge=m=>`<span class="rhb-k ${m[2]?'op':'cons'}">${esc(rhbU(m[2]?'op':'cons'))}</span>`;
  if(!id){ el.innerHTML=`<div class="rhb" data-tall>${head}<button type="button" class="rhb-in" id="rhbIn" aria-expanded="false">${esc(rhbU('intro'))}</button>
    <input class="rhb-q" id="rhbQ" type="search" placeholder="${esc(rhbU('find'))}" aria-label="${esc(rhbU('find'))}" value="${esc(RHBS.q)}">
    <div class="rhb-f" role="group">${['',...(isPro()?[]:['free']),...(RHB_TX.ui.newF?['new']:[]),...RHB_REG].map(r=>`<button type="button" data-r="${r}" aria-pressed="${RHBS.reg===r}">${esc(r==='free'?'🎁 '+tx('freeTag'):r==='new'?rhbU('newF'):r?rhbU('reg')[r]:rhbU('all'))}</button>`).join('')}</div>
    <div class="rhb-l" id="rhbL"></div><p class="rhb-d">${esc(rhbU('disc'))}</p></div>`;
    const L=el.querySelector('#rhbL'), fold=t=>t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
    const draw=()=>{ const q=fold(RHBS.q.trim()); const list=RHB_META.filter(m=>(!RHBS.reg||(RHBS.reg==='free'?!window.__rhbLock(m[0]):RHBS.reg==='new'?RHB_UPD[m[0]]:m[1]===RHBS.reg))&&(!q||fold(RHB_TX.p[m[0]].t+' '+rhbU('reg')[m[1]]).includes(q)));
      if(!isPro()) list.sort((a,b)=>window.__rhbLock(a[0])-window.__rhbLock(b[0])); // τα δωρεάν πρώτα
      L.innerHTML=list.length?list.map(m=>`<button type="button" class="rhb-it" data-id="${m[0]}"${window.__rhbLock&&window.__rhbLock(m[0])?' data-lock="1"':''}><span>${esc(RHB_TX.p[m[0]].t)}${rhbNew(m[0])}<small>${esc(rhbU('reg')[m[1]])} · ${RHB_TX.p[m[0]].ph.length} ${esc(rhbU('phases'))}${!isPro()&&!window.__rhbLock(m[0])?` · <b class="fre">${esc(tx('freeTag'))}</b>`:''}</small></span>${badge(m)}</button>`).join(''):`<p class="sysn">${esc(rhbU('none'))}</p>`;
      L.querySelectorAll('.rhb-it').forEach(b=>b.onclick=()=>rhbShow(b.dataset.id)); };
    el.querySelectorAll('.rhb-f button').forEach(b=>b.onclick=()=>{ RHBS.reg=b.dataset.r; el.querySelectorAll('.rhb-f button').forEach(x=>x.setAttribute('aria-pressed',x===b)); draw(); });
    { const n=el.querySelector('#rhbIn'); n.onclick=()=>n.setAttribute('aria-expanded',n.getAttribute('aria-expanded')!=='true'); } // από πού προέρχονται: δύο γραμμές, όλο με πάτημα
    el.querySelector('#rhbQ').oninput=e=>{ RHBS.q=e.target.value; draw(); };
    draw(); el.querySelector('#rhbX').onclick=rhbExit; el.scrollIntoView({block:'nearest',behavior:'smooth'}); return; }
  const m=RHBBY[id], P=RHB_TX.p[id], n=P.ph.length; let k=Math.min(RHBS.ph[id]||0,n-1), said=false;
  const mus=m[3].flatMap(rhbMusAll).filter(Boolean), tests=(typeof window.stShow==='function'?m[5]:[]);
  el.innerHTML=`<div class="rhb">${head}<button type="button" class="rhb-back" id="rhbBack">${esc(rhbU('back'))}</button>
   <div class="rhb-t"><h4>${esc(P.t)}</h4>${badge(m)}</div><p class="rhb-s">${esc(P.s)}</p>${RHB_UPD[id]&&RHB_TX.ui.updOn?`<p class="rhb-u">${RHB_UPD[id]==='u'?'🔄 '+esc(rhbU('updOn')):'🆕 '+esc(rhbU('newB'))} · ${RHB_UPD_D}</p>`:''}
   <div class="rhb-ph" role="tablist" aria-label="${esc(rhbU('phase'))}">${P.ph.map((f,i)=>`<button type="button" role="tab" data-i="${i}" aria-selected="${i===k}" title="${esc(f[0])}">${i+1}<small>${esc(f[1])}</small></button>`).join('')}</div>
   <div id="rhbP"></div>
   ${mus.length?`<span class="lbl" style="display:block;margin-top:14px">${esc(rhbU('mus'))}</span><div class="rhb-m">${mus.map(i=>`<button type="button" data-m="${esc(i.name)}">${esc(shortNm(i))}</button>`).join('')}</div>`:''}
   ${tests.length?`<span class="lbl" style="display:block;margin-top:14px">${esc(rhbU('tests'))}</span><div class="rhb-m">${tests.map(t=>`<button type="button" data-t="${t}">🩺 ${esc(rhbTestName(t)||t)}</button>`).join('')}</div>`:''}
   <span class="lbl" style="display:block;margin-top:14px">${esc(rhbU('src'))}</span><ol class="rhb-src">${m[4].map(s=>RHB_SRC[s]).filter(Boolean).map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ol>
   <p class="rhb-d">${esc(rhbU('disc'))}</p></div>`;
  const drawP=()=>{ const f=P.ph[k], box=el.querySelector('#rhbP');
    box.innerHTML=`<div class="rhb-b"><h5>${esc(rhbU('phase'))} ${k+1}: ${esc(f[0])}</h5><span class="w">⏱ ${esc(f[1])}</span>
     <span class="lbl">${esc(rhbU('goals'))}</span><p>${esc(f[2])}</p>
     <span class="lbl">${esc(rhbU('ex'))}</span><ul class="rhb-ex">${f[3].map((x,j)=>{ const q=rhbYt(id,k,j); return `<li><span>${esc(x)}</span>${rhbVk(id,k,j)?`<button type="button" class="rhb-v" data-vj="${j}" title="${esc(tx('stVidT2'))}" aria-label="${esc(tx('stVidT2'))}: ${esc(x)}">▶</button>`:q?`<a class="rhb-v s" href="${esc(q)}" target="_blank" rel="noopener" title="${esc(tx('stVidT2'))}" aria-label="${esc(tx('stVidT2'))}: ${esc(x)}">▶</a>`:''}</li>`; }).join('')}</ul>${window.RHB_YT?`<p class="rhb-vn">▶ ${esc(tx('stVidN'))}</p>`:''}
     ${f[4]?`<div class="rhb-c">✅ <b>${esc(rhbU(k<n-1?'crit':'critEnd'))}:</b> ${esc(f[4])}</div>`:''}${f[5]?`<div class="rhb-w">⚠️ <b>${esc(rhbU('caut'))}:</b> ${esc(f[5])}</div>`:''}
     ${window.clnSheet?`<button type="button" class="case-o rhb-sh" id="rhbSh">📄 ${esc((window.clnUi&&window.clnUi('sheetB'))||SHEET_T[LANG]||SHEET_T.en)}</button>`:''}
     <div class="rhb-nav">${k>0?`<button type="button" class="case-o" id="rhbPrev">${esc(rhbU('prev'))}</button>`:''}${k<n-1?`<button type="button" class="vb case-next" id="rhbNext" style="margin-top:0">${esc(rhbU('next'))}</button>`:''}</div></div>`;
    el.querySelectorAll('.rhb-ph button').forEach(b=>b.setAttribute('aria-selected',+b.dataset.i===k));
    const go=d=>{ k+=d; RHBS.ph[id]=k; drawP(); el.querySelector('.rhb-ph [aria-selected=true]').scrollIntoView({block:'nearest',inline:'nearest'}); };
    box.querySelectorAll('[data-vj]').forEach(b=>b.onclick=()=>{ const li=b.closest('li'), p=li.querySelector('.es-pl'); if(p){ p.remove(); b.setAttribute('aria-expanded','false'); return; } const q=window.RHB_YT&&RHB_YT[id]&&RHB_YT[id][k]&&RHB_YT[id][k][+b.dataset.vj]; window.clnVid(rhbVk(id,k,+b.dataset.vj),q||'').then(x=>{ box.querySelectorAll('.es-pl').forEach(y=>y.remove()); box.querySelectorAll('[data-vj]').forEach(y=>y.setAttribute('aria-expanded',y===b)); li.append(x); }).catch(()=>{}); });
    const sb=box.querySelector('#rhbSh'); if(sb) sb.onclick=()=>window.clnSheet(id,k);
    const pv=box.querySelector('#rhbPrev'), nx=box.querySelector('#rhbNext'); if(pv) pv.onclick=()=>go(-1); if(nx) nx.onclick=()=>go(1);
    // με τον ήχο ανοιχτό: τίτλος και περίληψη την πρώτη φορά, μετά η φάση (στόχοι και ασκήσεις)
    if(typeof sayCard==='function') sayCard([said?'':sayLine('',P.t), said?'':sayLine('',P.s), sayLine(rhbU('phase')+' '+(k+1),f[0]), sayLine(rhbU('goals'),f[2]), sayLine(rhbU('ex'),f[3].join(tx('sep')))]); said=true; };
  el.querySelectorAll('.rhb-ph button').forEach(b=>b.onclick=()=>{ k=+b.dataset.i; RHBS.ph[id]=k; drawP(); });
  el.querySelectorAll('.rhb-m button[data-m]').forEach(b=>b.onclick=()=>{ const info=rhbMus(b.dataset.m); if(!info) return; const lm=document.getElementById('lyMus'); if(!lm.checked) lm.click(); showMus(info); setHash('rhb='+id); });
  el.querySelectorAll('.rhb-m button[data-t]').forEach(b=>b.onclick=()=>{ try{ window.stShow(b.dataset.t); }catch(e){} });
  el.querySelector('#rhbBack').onclick=()=>rhbShow(null); el.querySelector('#rhbX').onclick=rhbExit;
  drawP(); el.scrollIntoView({block:'nearest',behavior:'smooth'}); }
rhbBtn.addEventListener('click',()=>{ if(RHB) rhbExit(); else rhbShow(null); });
// Όταν άλλο εργαλείο γράψει στο πάνελ, το κουμπί σβήνει
new MutationObserver(()=>{ if(RHB&&!document.querySelector('#detail .rhb')) rhbOff(); }).observe(document.getElementById('detail'),{childList:true});
/* ================= 11ι. Κλινικός οδηγός ανατομίας (js/ref.js + ref/*.js): γέφυρα προς το 3D ================= */
// Ο οδηγός ζει σε δικό του αρχείο· εδώ μόνο ό,τι χρειάζεται από το 3D: άνοιγμα δομής (μυς, οστό, σύνδεσμος, νεύρο, όργανο/αγγείο, ρίζα, τεστ, πρωτόκολλο).
function refBoneGo(nm){ const re=new RegExp('^(right |left )?'+nm.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$','i'); let b=BN.info.findIndex(x=>re.test(x.name)&&/^right/i.test(x.name)); if(b<0) b=BN.info.findIndex(x=>re.test(x.name)); if(b<0) return false;
  const lb=document.getElementById('lyBone'); if(!lb.checked) lb.click(); const sk=document.getElementById('lySkin'); if(sk.checked) sk.click(); const lm=document.getElementById('lyMus'); if(lm.checked) lm.click();
  bonePick({b,pt:BN.info[b].c}); focusBox(new THREE.Box3().setFromCenterAndSize(BN.info[b].c,new THREE.Vector3(0.3,0.3,0.3))); return true; }
async function refOrgGo(nm){ const i0=SYS.findIndex((_,i)=>i===0); const cbs=[...sysBox.querySelectorAll('input[data-sys]')]; await loadOrgans(); if(!ORG) return false;
  let i=ORG.findIndex(p=>p.name===nm&&p.side<0); if(i<0) i=ORG.findIndex(p=>p.name===nm); if(i<0) i=ORG.findIndex(p=>p.name.startsWith(nm)); if(i<0) return false;
  const cb=cbs.find(c=>+c.dataset.sys===ORG[i].sys); if(cb&&!cb.checked) cb.click(); await loadOrgans();
  const g=orgMesh.geometry, pa=g.attributes.position, ix=g.index, gr=g.groups[i], b=new THREE.Box3(), v=new THREE.Vector3(); for(let k=gr.start;k<gr.start+gr.count;k+=3){ v.fromBufferAttribute(pa,ix.getX(k)); b.expandByPoint(v); }
  orgPick(i); if(!b.isEmpty()) focusBox(b); return true; }
// Οδηγός: επιλογή περιοχής/κατηγορίας → το 3D δείχνει το σωστό στρώμα, χρωματίζει τα οστά της κατηγορίας και εστιάζει στην περιοχή
function refBoneIdx(nm){ const re=new RegExp('^(right |left )?'+nm.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'$','i'); let b=BN.info.findIndex(x=>re.test(x.name)&&/^right/i.test(x.name)); if(b<0) b=BN.info.findIndex(x=>re.test(x.name)); return b; }
// Οδηγός: επιλογή περιοχής/κατηγορίας/κάρτας → στο 3D φαίνονται έντονα ΜΟΝΟ οι δομές που διάλεξες (οι άλλοι μύες, νεύρα, αγγεία κρύβονται, τα άλλα οστά σβήνουν), με ετικέτα σε καθεμία
const REFHIDE=new THREE.MeshBasicMaterial({visible:false}), REFDIM=new THREE.Color(0x6b6f76), refLabs=new THREE.Group(); G.lab.add(refLabs);
let refOrgHid=[], refOn=false, ligMulti=null, refNerveWas=null;
function refClear(){ if(!refOn) return; refOn=false; try{
  refLabs.clear(); clearAttach(); musLabs.visible=G.mus.visible; staticLabs.visible=true; document.body.classList.remove('refiso'); if(G.path) G.path.visible=true;
  if(refNerveWas!=null){ const e=document.getElementById('lyNerve'); if(e&&e.checked!==refNerveWas) e.click(); refNerveWas=null; }
  if(curId) paintMus(curId); else MUSC.forEach(info=>info.parts.forEach(p=>setMat(p,0)));
  if(nervGeo) NG.forEach((g,i)=>{ nervGeo.groups[i].materialIndex=0; }); nervCur=null;
  if(orgMesh) refOrgHid.forEach(i=>{ orgMesh.geometry.groups[i].materialIndex=ORG[i].mi; }); refOrgHid=[];
  if(ligMulti){ ligMulti=null; ligPaint(); } }catch(e){ console.warn('refClear',e); } }
async function refCat(cat,regBones,sel){ try{
  const set=(id,on)=>{ const e=document.getElementById(id); if(e&&e.checked!==on) e.click(); };
  if(PLAY) endPlay(); orgUnpick(); if(typeof nervClear==='function') nervClear(); refOn=true; refClear(); clearAttach(); nowEl.hidden=true; refOn=true;
  sel=Object.assign({},sel||{});
  // ανά κατηγορία δείχνονται μόνο οι δομές του τύπου της (π.χ. στα νεύρα όχι οι μύες τους)
  const C=cat||''; if(C&&sel.only!==false){ const keep=/^(nerv|plex)$/.test(C)?'nb':/^(art|vein|lymph)$/.test(C)?'ob':C==='lab'?'l':/^(bone|joint|lig|cart|caps|disc|bursa)$/.test(C)?'blo':null; if(keep) 'mblno'.split('').forEach(t=>{ if(!keep.includes(t)) sel[t]=[]; }); }
  const U=a=>[...new Set(a||[])], SM=U(sel.m).map(n=>rhbMus(n)).filter(Boolean), SB=U(sel.b).map(refBoneIdx).filter(b=>b>=0), SL=U(sel.l).filter(id=>LIGBY[id]), SN=U(sel.n).filter(id=>NBY[id]), SO=U(sel.o);
  // sel.at = {c:'l:<σύνδεσμος>' ή 'b:<οστό>', r:ακτίνα σε μέτρα, d:κατεύθυνση}: κοντινή εστίαση σε μία άρθρωση, όλες οι ετικέτες στη δεξιά πλευρά του ασθενή (x<0)
  const AT=sel.at||null, rs=v=>{ if(AT) v.x=-Math.abs(v.x); return v; };
  const ligC=id=>{ const F=LIGF[id], P=ligMesh&&ligMesh.geometry.attributes.position, b=new THREE.Box3(), v=new THREE.Vector3(); if(F) return rs(new THREE.Vector3(F[0],F[1],F[2])); if(P) LIGM.filter(m=>m.userData.lig===id&&(m.userData.sg>=0)).forEach(m=>{ const u=m.userData; for(let k=u.v0;k<u.v0+u.vn;k+=7){ ligMesh.getVertexPosition(k,v); v.applyMatrix4(ligMesh.matrixWorld); b.expandByPoint(v); } }); return b.isEmpty()?null:rs(b.getCenter(new THREE.Vector3())); };
  let atC=null; if(AT){ if(AT.c[0]==='l') atC=ligC(AT.c.slice(2)); else { const b=refBoneIdx(AT.c.slice(2)); if(b>=0) atC=BN.info[b].c.clone(); } }
  musLabs.visible=false; staticLabs.visible=false; document.body.classList.add('refiso'); if(G.path) G.path.visible=false;
  { const e=document.getElementById('lyNerve'); if(e){ refNerveWas=e.checked; if(e.checked) e.click(); } }
  const lab=(t,pos)=>{ if(refLabs.children.length<14) refLabs.add(mkLabel(t,'mus ref3d',pos)); };
  set('lySkin',false); set('lyBone',true);
  // μύες: μόνο οι επιλεγμένοι, οι υπόλοιποι κρυμμένοι
  set('lyMus',SM.length>0);
  if(SM.length){ const on=new Set(SM); MUSC.forEach(info=>info.parts.forEach(p=>setMat(p,on.has(info)?1:3)));
    SM.forEach(info=>{ const p=(AT&&info.parts.find(q=>q.sg<0))||info.parts.find(q=>q.sg>=0)||info.parts[0]; lab(/ – /.test(info.nm)?info.nm:shortNm(info),p.c); }); }
  // οστά: τα επιλεγμένα μπλε, τα άλλα σβηστά (γκρι) για να ξεχωρίζουν
  { const col=BN.geo.attributes.color, on=new Set(SB);
    BN.info.forEach((I,b)=>{ const c=on.has(b)?BSEL:REFDIM; for(let v=I.v0;v<I.v0+I.vn;v++){ col.setXYZ(v,c.r,c.g,c.b); attDirty.push(v); } }); col.needsUpdate=true;
    const bt=(window.REF_TX&&REF_TX.ui.bones)||{}; U(sel.b).forEach(nm=>{ const b=refBoneIdx(nm); if(b>=0) lab(bt[nm]||(window.__boneNm&&window.__boneNm(nm))||BN.info[b].name.replace(/^(right|left) /i,''),BN.info[b].c); }); }
  // σύνδεσμοι
  set('lyLig',SL.length>0); if(SL.length){ ligMulti=new Set(SL); ligPaint();
    SL.forEach(id=>{ const c=ligC(id); if(c) try{ lab(ligT(id)[0]||id,c); }catch(e){} }); }
  // νεύρα: μόνο τα επιλεγμένα (πορτοκαλί), τα υπόλοιπα κρυμμένα
  set('lyPN',SN.length>0); if(SN.length&&nervGeo){ if(nervMesh.material.length<3) nervMesh.material.push(REFHIDE); nervCur=SN[0]; const fam=new Set(SN.flatMap(id=>famOf(id))); NG.forEach((g,i)=>{ nervGeo.groups[i].materialIndex=fam.has(g.id)?1:2; });
    SN.forEach(id=>{ const d=NBY[id], pt=d&&d.pts&&d.pts.find(q=>Array.isArray(q)&&typeof q[0]==='number'); if(!pt) return; let v=rs(new THREE.Vector3(pt[0],pt[1],pt[2])); if(atC){ d.pts.forEach(q=>{ if(!Array.isArray(q)||typeof q[0]!=='number') return; const w=rs(new THREE.Vector3(q[0],q[1],q[2])); if(w.distanceTo(atC)<v.distanceTo(atC)) v=w; }); } lab(d.nm,v); }); }
  // αγγεία/όργανα: μόνο τα επιλεγμένα στα συστήματά τους
  const cbs=[...sysBox.querySelectorAll('input[data-sys]')];
  if(SO.length){ await loadOrgans(); if(ORG){ const idx=[]; SO.forEach(nm=>{ let i=ORG.findIndex(p=>p.name===nm&&p.side<0); if(i<0) i=ORG.findIndex(p=>p.name===nm); if(i<0) i=ORG.findIndex(p=>p.name.startsWith(nm)); if(i>=0) idx.push(i); });
    const sy=new Set(idx.map(i=>ORG[i].sys)); cbs.forEach(c=>{ const on=sy.has(+c.dataset.sys); if(c.checked!==on) c.click(); }); await loadOrgans();
    if(!orgMesh.material.includes(REFHIDE)) orgMesh.material.push(REFHIDE); const hi=orgMesh.material.indexOf(REFHIDE), keep=new Set(idx);
    ORG.forEach((p,i)=>{ if(sy.has(p.sys)&&!keep.has(i)){ orgMesh.geometry.groups[i].materialIndex=hi; refOrgHid.push(i); } });
    const g=orgMesh.geometry, pa=g.attributes.position, ix=g.index, v=new THREE.Vector3();
    idx.forEach(i=>{ const gr=g.groups[i], b=new THREE.Box3(); for(let k=gr.start;k<gr.start+gr.count;k+=9){ v.fromBufferAttribute(pa,ix.getX(k)); b.expandByPoint(v); } if(!b.isEmpty()) lab(ORG[i].nm,b.getCenter(new THREE.Vector3())); }); } }
  else cbs.forEach(c=>{ if(c.checked) c.click(); });
  // εστίαση: πρώτα στις επιλεγμένες δομές, αλλιώς στην περιοχή
  const box=new THREE.Box3(), m=new THREE.Vector3(0.05,0.05,0.05), add=c=>{ box.expandByPoint(c.clone().sub(m)); box.expandByPoint(c.clone().add(m)); };
  refLabs.children.forEach(o=>add(o.position)); if(box.isEmpty()) (regBones||[]).forEach(nm=>{ const b=refBoneIdx(nm); if(b>=0) add(BN.info[b].c); });
  if(atC){ const d=new THREE.Vector3(...(AT.d||[0,0.1,1])).normalize(); flyTo(atC,atC.clone().addScaledVector(d,AT.r*4.1*fitK())); }
  else if(!box.isEmpty()) focusBox(box);
  }catch(e){ console.warn('refCat',e); } }
function refPrep(){ if(LES) lesOff(); if(typeof romOff==='function') romOff(); if(PRN){ PRN=false; prnBtn.setAttribute('aria-pressed','false'); } if(typeof rhbOff==='function') rhbOff(); if(typeof detOn==='function'&&!detOn()) detSet(true); }
function refGo(l){ const t=l.slice(0,1), a=l.slice(2); try{
  // στο κινητό το πάνελ του οδηγού κρύβει το 3D και την κάρτα του μυός: κατεβαίνει (το 📋 ή το ✕ της κάρτας το ξαναφέρνει)
  if('mbo'.includes(t)&&document.body.classList.contains('mob')&&detOn()) detSet(false);
  if(t==='m'){ const info=rhbMus(a); if(!info) return false; const lm=document.getElementById('lyMus'); if(!lm.checked) lm.click(); showMus(info); return true; }
  if(t==='b') return refBoneGo(a); if(t==='o'){ refOrgGo(a); return true; }
  if(t==='l') return applyHash('lig='+a); if(t==='n') return applyHash('n='+a); if(t==='r'){ select(a); return true; }
  if(t==='t'){ stShow(a); return true; } if(t==='h'){ rhbShow(a); return true; } if(t==='j') return applyHash('rom='+a);
  }catch(e){ console.warn('ref',l,e); } return false; }
window.__ref={esc,tx,LANG,say:lines=>{ try{ sayCard(lines); }catch(e){} },sayLine:(l,v)=>{ try{ return sayLine(l,v); }catch(e){ return ''; } },cat:refCat,clear:refClear,view:()=>{ if(document.body.classList.contains('mob')&&detOn()) detSet(false); },setHash:h=>setHash(h),prep:refPrep,go:refGo,isPro:()=>isPro(),paywall:(w,c)=>paywall(w,c),musNm:nm=>{ const i=rhbMus(nm); return i?(/ – /.test(i.nm)?i.nm:shortNm(i)):nm; },musOk:nm=>!!rhbMus(nm),
  testNm:id=>rhbTestName(id)||(ST_EN[id]||id), rhbNm:id=>(window.RHB_TX&&RHB_TX.p[id]&&RHB_TX.p[id].t)||id, ligNm:id=>{ try{ return ligT(id)[0]||id; }catch(e){ return id; } }, nervNm:id=>NBY[id]?NBY[id].nm:id, orgNm:nm=>tr(nm), romNm:k=>{ const R=ROMBY[k]; return R?tx('romJ')[R.j]+': '+tx('romM')[R.m]:k; }, stLoad:cb=>{ try{ if(window.STX) return cb(); stLoad(cb); }catch(e){ cb(); } }, rhbLoad:cb=>rhbLoad(cb)};
/* ================= 12. Κάμερα ================= */
const camPad={top:0,bot:0};
// Στενή (κάθετη) οθόνη κινητού: η κάμερα απομακρύνεται ώστε το σημείο να χωρά και σε πλάτος, όχι μόνο σε ύψος
function fitK(){ const t=Math.tan(THREE.MathUtils.degToRad(camera.fov/2)), w=viewerEl.clientWidth||1, h=viewerEl.clientHeight||1, free=Math.max(0.5,(h-(camPad.top+camPad.bot))/h);
  return Math.min(1.9,Math.max(1,t/Math.min(t*free,t*w/h))); }
function flyTo(target,posn,ms=900){ if(RM) ms=0; anim={t0:performance.now(),ms,fromT:controls.target.clone(),toT:target,fromP:camera.position.clone(),toP:posn}; }
function focusBox(box){ const c=box.getCenter(new THREE.Vector3()), sz=box.getSize(new THREE.Vector3()).length(), k=fitK(); const dist=Math.min(3.2*Math.min(k,1.4),Math.max(0.5,(sz*1.9+0.25)*k));
  const dir=camera.position.clone().sub(controls.target).normalize(); if(c.z<-0.04&&dir.z>0.2) dir.set(dir.x*0.4,0.15,-0.9).normalize(); flyTo(c,c.clone().addScaledVector(dir,dist)); }
const VIEWS={front:[[0,0.9,0],[0.25,1.05,3.1]], back:[[0,0.9,0],[-0.2,1.05,-3.1]], side:[[0,0.9,0],[3.1,1.05,0.15]], spine:[[0,1.2,-0.05],[-0.55,1.3,-1.15]]};
const op=document.getElementById('lyOp');
document.querySelectorAll('.vb[data-view]').forEach(b=>b.addEventListener('click',()=>{ const v=b.dataset.view;
  if(v==='focus'){ if(lastBox) focusBox(lastBox); return; } if(v==='spine'){ op.value=20; op.dispatchEvent(new Event('input')); const lm=document.getElementById('lyMus'); if(lm.checked) lm.click(); }
  flyTo(v3(VIEWS[v][0]),v3(VIEWS[v][1])); }));
const spinBtn=document.getElementById('spinBtn');
spinBtn.addEventListener('click',()=>{ controls.autoRotate=!controls.autoRotate; controls.autoRotateSpeed=1.4; spinBtn.setAttribute('aria-pressed',controls.autoRotate); });
controls.addEventListener('start',()=>{ anim=null; });

/* ================= 13. Στρώματα ================= */
const setOp=()=>{ const o=op.value/100; skinM.opacity=o; skinM.transparent=o<0.99; skinM.needsUpdate=true; }; op.addEventListener('input',setOp); setOp();
const bind=(id,fn)=>{ const el=document.getElementById(id); el.addEventListener('change',()=>fn(el.checked)); fn(el.checked); };
bind('lySkin',v=>G.skin.visible=v); bind('lyBone',v=>G.bone.visible=v); bind('lyLig',v=>{ if(G.lig) G.lig.visible=v; }); bind('lyNerve',v=>G.nerve.visible=v);
bind('lyPath',v=>G.path.visible=v); bind('lyLab',v=>{ G.lab.visible=v; document.getElementById('labels').style.display=v?'':'none'; });
const dermLabs=new THREE.Group(); G.lab.add(dermLabs);
function syncDermLabs(){ dermLabs.clear(); if(!allMode) return; Object.keys(KP).forEach(id=>{ const k=KP[id]; const p=k.p.clone().addScaledVector(k.n,0.004); const L=mkLabel(byId[id].gr,'derm',p); L.userData.n=k.n.clone(); dermLabs.add(L); }); }
const _cv=new THREE.Vector3(), _ray=new THREE.Ray(), _lastCam=new THREE.Vector3(1e9,0,0); let _cullN=0;
function cullDermLabs(){ if(!dermLabs.children.length) return; if((_cullN++%4)&&camera.position.distanceToSquared(_lastCam)<1e-8) return; _lastCam.copy(camera.position);
  const bvh=SK.geo.boundsTree; dermLabs.children.forEach(L=>{ _cv.copy(L.position).sub(camera.position); const d=_cv.length(); _cv.normalize();
    _ray.set(camera.position,_cv); const h=bvh&&bvh.raycastFirst(_ray,THREE.DoubleSide); L.visible=!h||h.distance>d-0.012; }); }
bind('lyTend',v=>{ tendOn=v; tendU.value=v?1:0; });
bind('lyAll',v=>{ allMode=v; if(curId) paint(); syncDermLabs(); const o=document.getElementById('lyOp'), sk=document.getElementById('lySkin'); if(v){ if(!sk.checked) sk.click(); if(+o.value<85){ o.dataset.prev=o.value; o.value=90; o.dispatchEvent(new Event('input')); } } else if(o.dataset.prev){ o.value=o.dataset.prev; delete o.dataset.prev; o.dispatchEvent(new Event('input')); } });
bind('lyPN',v=>{ if(G.pn) G.pn.visible=v; }); bind('lyMus',v=>{ G.mus.visible=v; musLabs.visible=v&&!refOn; }); bind('lyMusOnly',v=>{ musOnly=v; if(curId) paintMus(curId); });

/* ================= 13β. Συστήματα οργάνων (BodyParts3D, φορτώνονται στο παρασκήνιο) ================= */
const SYS=[['Αρτηρίες',0xd8433b],['Φλέβες',0x4a78d6],['Καρδιά',0xb5303c],['Εγκέφαλος και κρανιακά νεύρα',0xe9b8b0],['Αναπνευστικό',0x8fc7d9],['Πεπτικό και ήπαρ',0xc98a5a],['Ουροποιητικό και γεννητικό',0xd6a64a],['Ενδοκρινείς αδένες, σπλήνας, θύμος',0x8bc06a],['Μάτι και αισθητήρια',0xe8e2d0]];
SYS.forEach(x=>{ x[0]=tr(x[0]); });
const sysM=SYS.map(([,c])=>new THREE.MeshStandardMaterial({color:c, roughness:0.5, visible:false}));
const orgSel=new THREE.MeshStandardMaterial({color:0xffd166, roughness:0.4, emissive:0xff8a00, emissiveIntensity:0.6});
let orgMesh=null, ORG=null, orgStarts=null, orgPicked=null, orgLoading=null;
const sysBox=document.getElementById('sysList'), sysNote=document.getElementById('sysNote');
SYS.forEach(([n,c],i)=>{ const l=document.createElement('label'); l.innerHTML=`<input type="checkbox" data-sys="${i}"> <span class="sw" style="background:#${c.toString(16).padStart(6,'0')}"></span> ${n}`; sysBox.appendChild(l); });
const lungM=new THREE.MeshPhysicalMaterial({color:0xe8909f, roughness:0.6, transparent:true, opacity:0.5, depthWrite:false, side:THREE.DoubleSide, visible:false});
const femM=new THREE.MeshStandardMaterial({color:0xe48aa8, roughness:0.5, visible:false}), maleRepM=new THREE.MeshStandardMaterial({color:SYS[6][1], roughness:0.5, visible:false});
const MALEREP=/πέους|Βάλανος|Σπερματ|Επιδιδυμίδα|Όρχις|Προστάτης|Ουρήθρα/;
let SEX='M';
function syncOrgVis(){ lungM.visible=sysM[4].visible; femM.visible=sysM[6].visible&&SEX==='F'; maleRepM.visible=sysM[6].visible&&SEX==='M'; }
async function fetchPack(name){ const meta=await (await fetch(name+'.json')).json();
  const {qp,qi}=await unpack(meta,await fetchBin(name)), pos=new Float32Array(meta.nv*3);
  for(let k=0;k<qp.length;k++){ const a=k%3; pos[k]=meta.B0[a]+qp[k]/65535*(meta.B1[a]-meta.B0[a]); } return {meta,pos,qi}; }
let extraP=null; const loadExtra=()=>extraP||(extraP=fetchPack('extra').catch(e=>{ extraP=null; throw e; }));
function loadOrgans(){ if(orgLoading) return orgLoading; sysNote.textContent=tx('ldOrg');
  orgLoading=(async()=>{ const [A,X]=await Promise.all([fetchPack('organs'),loadExtra()]);
    const xp=X.meta.parts.filter(p=>p[7]==='lung'||p[7]==='fem'); let nv=A.meta.nv, ni=A.meta.ni; xp.forEach(p=>{ nv+=p[4]; ni+=p[6]; });
    const pos=new Float32Array(nv*3), idx=new Uint32Array(ni); pos.set(A.pos); const parts=[];
    A.meta.parts.forEach(([name,sys,side,vo,pnv,io,pni])=>{ for(let k=0;k<pni;k++) idx[io+k]=A.qi[io+k]+vo; parts.push([name,sys,side,vo,pnv,io,pni,MALEREP.test(name)&&sys===6?12:sys]); });
    let vo2=A.meta.nv, io2=A.meta.ni;
    xp.forEach(([name,sys,side,vo,pnv,io,pni,kind])=>{ pos.set(X.pos.subarray(vo*3,(vo+pnv)*3),vo2*3); for(let k=0;k<pni;k++) idx[io2+k]=X.qi[io+k]+vo2;
      parts.push([name,sys,side,vo2,pnv,io2,pni,kind==='lung'?10:11]); vo2+=pnv; io2+=pni; });
    const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
    ORG=parts.map(([name,sys,side,vo,pnv,io,pni,mi])=>{ geo.addGroup(io,pni,mi); return {name,nm:tr(name),sys,side,i0:io,mi}; });
    geo.setIndex(new THREE.BufferAttribute(idx,1)); geo.computeVertexNormals();
    const vfix=new Array(nv); parts.forEach(([,sys,,vo,pnv])=>{ if(sys<2) return; let cx=0,cy=0,cz=0; for(let k=vo;k<vo+pnv;k++){ cx+=pos[3*k]; cy+=pos[3*k+1]; cz+=pos[3*k+2]; }
      const sg=segOf(cx/pnv,cy/pnv,cz/pnv), f=/^(sh|el|wr|th|fi|hip|kn|an)/.test(sg)?null:sg; if(f) for(let k=vo;k<vo+pnv;k++) vfix[k]=f; });
    weigh(geo,v=>vfix[v]); trunkLv(geo);
    orgMesh=new THREE.SkinnedMesh(geo,[...sysM,orgSel,lungM,femM,maleRepM]); orgMesh.frustumCulled=false; orgMesh.bind(skeleton); geo.computeBoundsTree();
    orgStarts=ORG.map(p=>p.i0); G.org=orgMesh; scene.add(orgMesh); syncOrgVis(); sysNote.textContent=''; })().catch(e=>{ sysNote.textContent=tx('orgErr')+e.message; orgLoading=null; });
  return orgLoading; }
function orgOfFace(fi){ const i=fi*3; let lo=0, hi=orgStarts.length-1; while(lo<hi){ const mid=(lo+hi+1)>>1; if(orgStarts[mid]<=i) lo=mid; else hi=mid-1; } return lo; }
function orgUnpick(){ if(orgPicked!=null&&orgMesh){ orgMesh.geometry.groups[orgPicked].materialIndex=ORG[orgPicked].mi; } orgPicked=null; }
function orgPick(i){ orgUnpick(); clearAttach(); orgPicked=i; orgMesh.geometry.groups[i].materialIndex=SYS.length; const p=ORG[i];
  if(PLAY) endPlay(); holdClear(); nowEl.hidden=false; nowEl.dataset.idx=-1; document.getElementById('nowAgain').hidden=true; nowTxt.innerHTML=`<b>${p.nm}</b>${sideTxt(p.side)} · ${SYS[p.sys][0]}`; speakSel('org',i); }
sysBox.querySelectorAll('input[data-sys]').forEach(cb=>cb.addEventListener('change',async()=>{ const i=+cb.dataset.sys; sysM[i].visible=cb.checked; syncOrgVis();
  if(cb.checked){ await loadOrgans(); if(i!==8){ const sk=document.getElementById('lySkin'); if(sk.checked){ op.value=Math.min(+op.value,25); setOp(); } } } }));
document.getElementById('nowClose').addEventListener('click',orgUnpick);

/* ================= 14. Δείκτης: ρίζες, μύες, δέρμα ================= */
/* ================= 13ε2. Οστά και αρθρώσεις με πάτημα ================= */
const ORD={first:1,second:2,third:3,fourth:4,fifth:5,sixth:6,seventh:7,eighth:8,ninth:9,tenth:10,eleventh:11,twelfth:12};
const vcode=s=>{ if(s==='axis') return 'C2'; if(s==='atlas') return 'C1'; const m=s.match(/^(\w+) (cervical|thoracic|lumbar) vertebra$/); return m?({cervical:'C',thoracic:'T',lumbar:'L'})[m[2]]+ORD[m[1]]:null; };
function boneName(raw){ const n=raw.replace(/\b(right|left) ?/gi,'').trim().toLowerCase(), B=tx('bones')||{}, W=tx('bWords')||{}; let m, c;
  if(B[n]) return B[n];
  if(c=discLv(n)) return tx('bDiscL')?tx('bDiscL',c.map(GR).join('–')):tx('bDisc',GR(c[0]));
  if(c=vcode(n)) return tx('bVert',GR(c));
  if(m=n.match(/^(\w+) rib$/)) return tx('bRib',ORD[m[1]]);
  if(m=n.match(/^(\w+) costal cartilage$/)) return tx('bCost',ORD[m[1]]);
  if(m=n.match(/^(\w+) metacarpal bone$/)) return tx('bMc',ORD[m[1]]);
  if(m=n.match(/^(\w+) metatarsal bone$/)) return tx('bMt',ORD[m[1]]);
  if((m=n.match(/^(proximal|middle|distal) phalanx of (.+)$/))&&W[m[1]]&&W[m[2]]) return tx('bPh',W[m[1]],W[m[2]]);
  if((m=n.match(/^(upper|lower) (.+) tooth$/))&&W[m[1]]&&W[m[2]]) return tx('bTooth',W[m[2]],W[m[1]]);
  if(window.__collect) __collect.add('bone:'+n); return raw.replace(/\b(right|left) ?/gi,'').trim(); }
// κέντρα αρθρώσεων: εκεί όπου ακουμπούν τα δύο οστά (υπολογίζεται μία φορά, στο πρώτο πάτημα οστού)
const JDEF=[['sho',/^scapula$/,/^humerus$/],['elb',/^humerus$/,/^ulna$/],['wri',/^radius$/,/^(scaphoid|lunate)$/],['hip',/^hip bone$/,/^femur$/],['kne',/^femur$/,/^tibia$/],['pf',/^patella$/,/^femur$/],['ank',/^tibia$/,/^talus$/],
 ['ac',/^clavicle$/,/^scapula$/],['sc',/^clavicle$/,/^manubrium$/],['si',/^sacrum$/,/^hip bone$/],['sym',/^hip bone$/,/^hip bone$/],['tmj',/^mandible$/,/^temporal bone$/],['ao',/^atlas$/,/^occipital bone$/],['aa',/^atlas$/,/^axis$/]];
let JOINTS=null;
function joints(){ if(JOINTS) return JOINTS; JOINTS=[]; const bp=BN.geo.attributes.position, q=new THREE.Vector3(), all=BN.info.map((_,i)=>i);
  JDEF.forEach(([k,ra,rb])=>{ const A=all.filter(i=>ra.test(boneBase[i])), Bs=all.filter(i=>rb.test(boneBase[i]));
    A.forEach(a=>Bs.forEach(b=>{ if(a===b||(k==='sym'&&a>b)) return; const ia=BN.info[a], ib=BN.info[b];
      if(k!=='sym'&&Math.abs(ia.c.x)>0.02&&Math.abs(ib.c.x)>0.02&&Math.sign(ia.c.x)!==Math.sign(ib.c.x)) return;
      const sb=[], stb=Math.max(1,Math.floor(ib.vn/1200)); for(let v=ib.v0;v<ib.v0+ib.vn;v+=stb) sb.push(new THREE.Vector3().fromBufferAttribute(bp,v));
      const c=new THREE.Vector3(); let n=0; const sta=Math.max(1,Math.floor(ia.vn/1200));
      for(let v=ia.v0;v<ia.v0+ia.vn;v+=sta){ q.fromBufferAttribute(bp,v); for(const p of sb){ if(q.distanceToSquared(p)<1e-4){ c.add(q); n++; break; } } }
      if(n>=3) JOINTS.push({k,p:c.multiplyScalar(1/n)}); })); });
  return JOINTS; }
const BSEL=new THREE.Color(0x8fd0ff);
const jointAt=pt=>pt&&JOINTS?JOINTS.filter(j=>j.p.distanceTo(pt)<0.04).sort((a,b)=>a.p.distanceTo(pt)-b.p.distanceTo(pt))[0]:null;
function boneInfo(h){ const bi=BN.info[h.b], nm=boneName(bi.name), sg=Math.abs(bi.c.x)<0.01?0:Math.sign(bi.c.x); let en=bi.name.replace(/\b(right|left) ?/gi,'').trim(); en=en.charAt(0).toUpperCase()+en.slice(1);
  return {bi,nm,sg,en:LANG!=='en'&&en.toLowerCase()!==nm.toLowerCase()?en:'',J:jointAt(h.pt)}; }
function bonePick(h){ orgUnpick(); if(PLAY) endPlay(); nervClear(); clearAttach(); joints(); const I=boneInfo(h), col=BN.geo.attributes.color;
  if(I.bi.disc&&tx('dk')){ for(let v=I.bi.v0;v<I.bi.v0+I.bi.vn;v++){ col.setXYZ(v,BSEL.r,BSEL.g,BSEL.b); attDirty.push(v); } col.needsUpdate=true; BNPT=h.pt.clone(); discCard(I); return; }
  for(let v=I.bi.v0;v<I.bi.v0+I.bi.vn;v++){ col.setXYZ(v,BSEL.r,BSEL.g,BSEL.b); attDirty.push(v); } col.needsUpdate=true;
  nowEl.hidden=false; nowEl.dataset.idx=-1; document.getElementById('nowAgain').hidden=true;
  nowTxt.innerHTML=`<b>${esc(I.nm)}</b>${I.en?` <span class="en">${esc(I.en)}</span>`:''}${sideTxt(I.sg)} · ${tx('boneL')}${I.J?` · ${tx('jointL')}: <b class="jt">${esc(tx('joints')[I.J.k])}</b>`:''}<span class="bnbtns">${G.mus.visible?`<button type="button" class="vb" data-bn="clr" title="${esc(tx('bnClearT'))}">${esc(tx('bnClear'))}</button>`:''}${I.J&&JROM[I.J.k]?`<button type="button" class="vb" data-bn="mv" data-k="${JROM[I.J.k]}">${esc(tx('bnMove'))}</button>`:''}</span>${I.J&&typeof ligsOfJoint==='function'?ligJointHtml(I.J.k):''}`; BNPT=(I.J?I.J.p:h.pt).clone();
  sayCard([sayLine('',I.nm), sayLine('',tx('boneL')), I.J?sayLine(tx('jointL'),tx('joints')[I.J.k]):'', ...(I.J?jointSayLines(I.J.k):[])]); }
// Κάρτα μεσοσπονδύλιου δίσκου: ποια ρίζα πιέζει μια κήλη, συχνότητα, τεστ, κόκκινες σημαίες (Magee, StatPearls, Gray's)
function discInfo(lv){ const [a,b]=lv, rg=a[0]==='C'?'c':a[0]==='T'&&a!=='T12'?'t':'l';
  // αυχένας: η ρίζα βγαίνει πάνω από τον σπόνδυλο με τον ίδιο αριθμό → Α5–Α6 πιέζει Α6· Α7–Θ1 → Α8. Οσφύς: οπισθοπλάγια → η κατερχόμενη ρίζα (κάτω αριθμός), τρηματική → η εξερχόμενη (πάνω αριθμός).
  const root=rg==='c'?(a==='C7'?'C8':'C'+(+a.slice(1)+1)):rg==='t'?b:(b==='S1'?'S1':b), up=rg==='l'?a:null;
  const fq=rg==='t'?'fT':rg==='c'?(/^C[56]$/.test(a)?'fC1':'fC2'):(/^L[45]$/.test(a)?'fL1':'fL2');
  const tests=rg==='c'?['spur','dist','ultta','abdr']:rg==='t'?['slump','hoff']:(/^L[345]$/.test(a)?['slr','cslr','slump']:['pkb','slump']);
  return {rg,root,up,fq,tests}; }
function discCard(I){ if(!window.STX){ stLoad(()=>discCard(I)); return; } const K=tx('dk'), lv=I.bi.disc, d=discInfo(lv), L=lv.map(GR).join('–'), R=GR(d.root);
  const her=d.rg==='l'?(lv[0]==='T12'?K.rCo.replace('{0}',R):K.rL.replace('{0}',R).replace('{1}',GR(d.up))):(d.rg==='c'?K.rC:K.rT).replace('{0}',R);
  const tl=d.tests.map(t=>`<button type="button" class="vb" data-dk="t" data-k="${t}">${esc((window.STX&&STX.t&&STX.t[t]?STX.t[t][0]:t))}</button>`).join(' ');
  const rb=byId[d.root]?`<button type="button" class="vb" data-dk="r" data-k="${d.root}">${esc(K.bRoot.replace('{0}',R))}</button>`:'', lb=LES_R.includes(d.root)?`<button type="button" class="vb" data-dk="l" data-k="${d.root}">${esc(K.bLes.replace('{0}',R))}</button>`:'';
  nowEl.hidden=false; nowEl.dataset.idx=-1; document.getElementById('nowAgain').hidden=true;
  nowTxt.innerHTML=`<b>${esc(I.nm)}</b>${I.en?` <span class="en">${esc(I.en)}</span>`:''} · ${esc(K.kind)}<div class="dkc"><p>${esc(K.sub)}</p>
    <p><b>${esc(K.lF)}:</b> ${esc(K[d.fq])}</p><p><b>${esc(K.lR)}:</b> ${esc(her)}</p>
    <p><b>${esc(K.lS)}:</b> ${esc(K.sy)}</p><p><b>${esc(K.lR2)}:</b> ${esc(K['rf'+d.rg])}</p>
    <p class="dkb">${rb} ${lb}</p><p><b>${esc(K.lT)}:</b> ${tl}</p><p class="fbi">${esc(K.src)}</p></div>`;
  sayCard([sayLine('',I.nm), sayLine('',K.sub), sayLine(K.lF,K[d.fq]), sayLine(K.lR,her), sayLine(K.lS,K.sy), sayLine(K.lR2,K['rf'+d.rg])]); }
nowTxt.addEventListener('click',e=>{ const b=e.target.closest('[data-dk]'); if(!b) return; e.stopPropagation(); const k=b.dataset.k;
  if(b.dataset.dk==='r'){ clearAttach(); show(k); } else if(b.dataset.dk==='l'){ lesApply('r:'+k); } else if(b.dataset.dk==='t'){ stShow(k); } });
// Καθαρή άρθρωση: κρύβει μόνο τους μύες που περνούν κοντά στην άρθρωση (με «Αναίρεση» / «Εμφάνιση όλων»), ώστε να φαίνονται τα οστά χωρίς να σβήσεις όλους τους μύες
const JROM={sho:'sh_abd',elb:'el_flex',wri:'wr_flex',hip:'hip_flex',kne:'kn_flex',pf:'kn_flex',ank:'an_df',ao:'neck_flex',aa:'neck_rot'};
let BNPT=null;
function jointClear(pt,rad){ if(!pt) return 0; rad=rad||0.1; const a=MU.geo.attributes.position, r2=rad*rad, parts=[];
  MUSC.forEach(info=>info.parts.forEach(q=>{ if(MHID&&MHID.has(q)) return; const g=MU.info[q.gi];
    for(let v=g.v0;v<g.v0+g.vn;v+=4){ const dx=a.getX(v)-pt.x, dy=a.getY(v)-pt.y, dz=a.getZ(v)-pt.z; if(dx*dx+dy*dy+dz*dz<r2){ parts.push(q); break; } } }));
  const sk=document.getElementById('lySkin'); if(sk.checked) sk.click(); const lb=document.getElementById('lyBone'); if(!lb.checked) lb.click();
  const n=mhHide(parts); focusBox(new THREE.Box3().setFromCenterAndSize(pt,new THREE.Vector3(0.22,0.22,0.22)));
  if(window.toast) toast(tx('bnHidden',new Set(parts.map(q=>q.info)).size)); return n; }
function jointShow(k){ const J=joints().filter(j=>j.k===k).sort((a,b)=>b.p.x-a.p.x)[0]; if(!J) return; if(typeof romOff==='function') romOff(); if(PLAY) endPlay(); orgUnpick(); clearAttach(); nervClear();
  BNPT=J.p.clone(); jointClear(BNPT);
  nowEl.hidden=false; nowEl.dataset.idx=-1; document.getElementById('nowAgain').hidden=true;
  nowTxt.innerHTML=`<b>${esc(tx('joints')[k])}</b> · ${tx('jointL')}<span class="bnbtns">${JROM[k]?`<button type="button" class="vb" data-bn="mv" data-k="${JROM[k]}">${esc(tx('bnMove'))}</button>`:''}</span>${ligJointHtml(k)}`;
  sayCard([sayLine('',tx('joints')[k]), sayLine('',tx('jointL')), ...jointSayLines(k)]); }
function bonesMode(){ if(typeof romOff==='function') romOff(); ['lyMus','lySkin'].forEach(i=>{ const el=document.getElementById(i); if(el.checked) el.click(); }); const lb=document.getElementById('lyBone'); if(!lb.checked) lb.click();
  const ll=document.getElementById('lyLig'); if(ll&&!ll.checked) ll.click(); if(window.toast) toast(tx('bnT')+' '+tx('lgT'),5200); }
nowTxt.addEventListener('click',e=>{ const b=e.target.closest('[data-bn]'); if(!b) return; e.stopPropagation();
  if(b.dataset.bn==='clr'){ jointClear(BNPT); b.remove(); }
  else if(b.dataset.bn==='mv'){ ROMMV='act'; const lm=document.getElementById('lyMus'); if(!lm.checked) lm.click(); romShow(b.dataset.k); if(typeof detSet==='function') detSet(true); } });
/* ================= 11ζ3. Σύνδεσμοι (σχηματικές ταινίες πάνω στα οστά, ακολουθούν την κίνηση) ================= */
// Προσφύσεις κατά Gray's Anatomy, StatPearls (ACL, MCL, Hip), Golanó 2010 (ποδοκνημική), Athwal 2020 (MCL), Physiopedia/Kenhub.
// Συντεταγμένες για τη δεξιά πλευρά του μοντέλου (x<0)· καθρεφτίζονται. Κάθε σημείο «κουμπώνει» στην πλησιέστερη επιφάνεια του οστού.
// [id, άρθρωση, κινήσεις που περιορίζει (ROM), ταινίες: [οστό Α, σημείο Α, οστό Β, σημείο Β, μισό πλάτος, μισό πάχος, κύρτωση]]
const LIGD=[
 ['acl','kne',['kn_ext'],[['tibia',[-0.069,0.452,-0.001],'femur',[-0.081,0.47,-0.034],0.0045,0.0042,0]]],
 ['pcl','kne',['kn_flex'],[['tibia',[-0.072,0.441,-0.041],'femur',[-0.063,0.469,-0.006],0.005,0.0048,0]]],
 ['mcl','kne',['kn_ext'],[['femur',[-0.033,0.482,-0.022],'tibia',[-0.05,0.393,-0.01],0.0055,0.0013,0.006]]],
 ['lcl','kne',['kn_ext'],[['femur',[-0.113,0.478,-0.023],'fibula',[-0.119,0.428,-0.032],0.0024,0.0022,0.004]]],
 ['patl','pf',['kn_flex'],[['patella',[-0.083,0.443,0.012],'tibia',[-0.085,0.414,0.014],0.011,0.0025,0.004]]],
 ['mpfl','pf',[],[['femur',[-0.035,0.49,-0.024],'patella',[-0.065,0.47,0.014],0.004,0.0012,0.006]]],
 ['atfl','ank',['an_pf','an_inv'],[['fibula',[-0.093,0.065,-0.028],'talus',[-0.083,0.062,-0.006],0.0038,0.0013,0.002]]],
 ['cfl','ank',['an_inv','an_df'],[['fibula',[-0.097,0.056,-0.04],'calcaneus',[-0.098,0.03,-0.056],0.003,0.0028,0.004]]],
 ['ptfl','ank',['an_df'],[['fibula',[-0.09,0.068,-0.048],'talus',[-0.072,0.058,-0.05],0.004,0.002,0.002]]],
 ['aitfl','ank',['an_df'],[['tibia',[-0.083,0.092,-0.012],'fibula',[-0.095,0.078,-0.028],0.005,0.0012,0.002]]],
 ['delt','ank',['an_ev'],[['tibia',[-0.047,0.076,-0.024],'calcaneus',[-0.05,0.043,-0.036],0.0042,0.0013,0.003],
   ['tibia',[-0.047,0.077,-0.016],'talus',[-0.056,0.06,0.0],0.004,0.0013,0.003],['tibia',[-0.048,0.076,-0.03],'talus',[-0.058,0.055,-0.045],0.004,0.0013,0.003]]],
 ['ilf','hip',['hip_ext','hip_er'],[['hip bone',[-0.122,0.952,0.022],'femur',[-0.132,0.882,0.0],0.007,0.0025,0.014],['hip bone',[-0.115,0.948,0.025],'femur',[-0.108,0.842,-0.004],0.006,0.0025,0.014]]],
 ['pubf','hip',['hip_abd','hip_ext'],[['hip bone',[-0.078,0.915,0.025],'femur',[-0.103,0.85,-0.01],0.005,0.002,0.012]]],
 ['iscf','hip',['hip_ir'],[['hip bone',[-0.088,0.885,-0.05],'femur',[-0.132,0.895,-0.022],0.006,0.002,0.012]]],
 ['ca','sho',[],[['scapula',[-0.136,1.403,-0.002],'scapula',[-0.157,1.423,-0.022],0.006,0.0012,0.004]]],
 ['chl','sho',['sh_er','sh_ext'],[['scapula',[-0.137,1.4,-0.008],'humerus',[-0.183,1.405,-0.015],0.0045,0.0015,0.008]]],
 ['trapz','ac',[],[['scapula',[-0.133,1.408,-0.01],'clavicle',[-0.138,1.423,-0.03],0.004,0.0018,0.002]]],
 ['conoid','ac',[],[['scapula',[-0.128,1.404,-0.018],'clavicle',[-0.128,1.422,-0.037],0.003,0.0018,0.002]]],
 ['ac','ac',[],[['clavicle',[-0.146,1.431,-0.03],'scapula',[-0.153,1.428,-0.034],0.004,0.0012,0.002]]],
 ['ucl','elb',['el_flex','el_ext'],[['humerus',[-0.18,1.127,-0.03],'ulna',[-0.199,1.098,-0.024],0.003,0.0018,0.003],['humerus',[-0.181,1.124,-0.04],'ulna',[-0.2,1.115,-0.047],0.004,0.0012,0.003]]],
 ['rcl','elb',[],[['humerus',[-0.241,1.13,-0.034],'radius',[-0.243,1.104,-0.03],0.003,0.0012,0.002]]],
 ['lucl','elb',[],[['humerus',[-0.24,1.128,-0.038],'ulna',[-0.222,1.08,-0.04],0.0025,0.0015,0.006]]],
 ['ann','elb',[],'ring'],
 // ---- σπονδυλική στήλη (μέση γραμμή) και άνω αυχενική
 ['all','spn',['neck_ext','tr_ext'],{chain:[['atlas',[0,1.546,-0.0127]],['axis',[0,1.5406,-0.0135]],['third cervical vertebra',[0,1.5157,-0.0122]],['fourth cervical vertebra',[0,1.4995,-0.011]],['fifth cervical vertebra',[0,1.4805,-0.0096]],['sixth cervical vertebra',[0,1.4646,-0.0083]],['seventh cervical vertebra',[0,1.4554,-0.01]],['first thoracic vertebra',[0,1.429,-0.0133]],['second thoracic vertebra',[0,1.4123,-0.0173]],['third thoracic vertebra',[0,1.3906,-0.0234]],['fourth thoracic vertebra',[0,1.3707,-0.0304]],['fifth thoracic vertebra',[0,1.3483,-0.034]],['sixth thoracic vertebra',[0,1.3246,-0.0348]],['seventh thoracic vertebra',[0,1.3006,-0.033]],['eighth thoracic vertebra',[0,1.2747,-0.0281]],['ninth thoracic vertebra',[0,1.2508,-0.0223]],['tenth thoracic vertebra',[0,1.2222,-0.0159]],['eleventh thoracic vertebra',[0,1.1936,-0.0075]],['twelfth thoracic vertebra',[0,1.1675,0.0013]],['first lumbar vertebra',[0,1.1368,0.0095]],['second lumbar vertebra',[0,1.1064,0.0147]],['third lumbar vertebra',[0,1.0666,0.0153]],['fourth lumbar vertebra',[0,1.0409,0.0104]],['fifth lumbar vertebra',[0,0.9967,-0.0009]],['sacrum',[0,0.9741,-0.0186]]],w:0.007,th:0.0013},1],
 ['pll','spn',['neck_flex','tr_flex'],{chain:[['axis',[0,1.5406,-0.0285]],['third cervical vertebra',[0,1.5157,-0.0272]],['fourth cervical vertebra',[0,1.4995,-0.026]],['fifth cervical vertebra',[0,1.4805,-0.0246]],['sixth cervical vertebra',[0,1.4646,-0.0233]],['seventh cervical vertebra',[0,1.4554,-0.025]],['first thoracic vertebra',[0,1.429,-0.0333]],['second thoracic vertebra',[0,1.4123,-0.0373]],['third thoracic vertebra',[0,1.3906,-0.0434]],['fourth thoracic vertebra',[0,1.3707,-0.0584]],['fifth thoracic vertebra',[0,1.3483,-0.062]],['sixth thoracic vertebra',[0,1.3246,-0.0628]],['seventh thoracic vertebra',[0,1.3006,-0.061]],['eighth thoracic vertebra',[0,1.2747,-0.0561]],['ninth thoracic vertebra',[0,1.2508,-0.0503]],['tenth thoracic vertebra',[0,1.2222,-0.0469]],['eleventh thoracic vertebra',[0,1.1936,-0.0385]],['twelfth thoracic vertebra',[0,1.1675,-0.0297]],['first lumbar vertebra',[0,1.1368,-0.0245]],['second lumbar vertebra',[0,1.1064,-0.0193]],['third lumbar vertebra',[0,1.0666,-0.0187]],['fourth lumbar vertebra',[0,1.0409,-0.0236]],['fifth lumbar vertebra',[0,0.9967,-0.0349]],['sacrum',[0,0.975,-0.052]]],w:0.004,th:0.0012},1],
 ['flav','spn',['neck_flex','tr_flex'],[['axis',[0,1.5346,-0.0415],'third cervical vertebra',[0,1.5217,-0.0402],0.0045,0.0014,0],['third cervical vertebra',[0,1.5097,-0.0402],'fourth cervical vertebra',[0,1.5055,-0.039],0.0045,0.0014,0],['fourth cervical vertebra',[0,1.4935,-0.039],'fifth cervical vertebra',[0,1.4865,-0.0376],0.0045,0.0014,0],['fifth cervical vertebra',[0,1.4745,-0.0376],'sixth cervical vertebra',[0,1.4706,-0.0363],0.0045,0.0014,0],['sixth cervical vertebra',[0,1.4586,-0.0363],'seventh cervical vertebra',[0,1.4614,-0.038],0.0045,0.0014,0],['seventh cervical vertebra',[0,1.4494,-0.038],'first thoracic vertebra',[0,1.435,-0.0463],0.0045,0.0014,0],['first thoracic vertebra',[0,1.423,-0.0463],'second thoracic vertebra',[0,1.4183,-0.0503],0.0045,0.0014,0],['second thoracic vertebra',[0,1.4063,-0.0503],'third thoracic vertebra',[0,1.3966,-0.0564],0.0045,0.0014,0],['third thoracic vertebra',[0,1.3846,-0.0564],'fourth thoracic vertebra',[0,1.3767,-0.0714],0.0045,0.0014,0],['fourth thoracic vertebra',[0,1.3647,-0.0714],'fifth thoracic vertebra',[0,1.3543,-0.075],0.0045,0.0014,0],['fifth thoracic vertebra',[0,1.3423,-0.075],'sixth thoracic vertebra',[0,1.3306,-0.0758],0.0045,0.0014,0],['sixth thoracic vertebra',[0,1.3186,-0.0758],'seventh thoracic vertebra',[0,1.3066,-0.074],0.0045,0.0014,0],['seventh thoracic vertebra',[0,1.2946,-0.074],'eighth thoracic vertebra',[0,1.2807,-0.0691],0.0045,0.0014,0],['eighth thoracic vertebra',[0,1.2687,-0.0691],'ninth thoracic vertebra',[0,1.2568,-0.0633],0.0045,0.0014,0],['ninth thoracic vertebra',[0,1.2448,-0.0633],'tenth thoracic vertebra',[0,1.2282,-0.0599],0.0045,0.0014,0],['tenth thoracic vertebra',[0,1.2162,-0.0599],'eleventh thoracic vertebra',[0,1.1996,-0.0515],0.0045,0.0014,0],['eleventh thoracic vertebra',[0,1.1876,-0.0515],'twelfth thoracic vertebra',[0,1.1735,-0.0427],0.0045,0.0014,0],['twelfth thoracic vertebra',[0,1.1615,-0.0427],'first lumbar vertebra',[0,1.1428,-0.0375],0.0045,0.0014,0],['first lumbar vertebra',[0,1.1308,-0.0375],'second lumbar vertebra',[0,1.1124,-0.0323],0.0045,0.0014,0],['second lumbar vertebra',[0,1.1004,-0.0323],'third lumbar vertebra',[0,1.0726,-0.0317],0.0045,0.0014,0],['third lumbar vertebra',[0,1.0606,-0.0317],'fourth lumbar vertebra',[0,1.0469,-0.0366],0.0045,0.0014,0],['fourth lumbar vertebra',[0,1.0349,-0.0366],'fifth lumbar vertebra',[0,1.0027,-0.0479],0.0045,0.0014,0],['fifth lumbar vertebra',[0,0.9907,-0.0479],'sacrum',[0,0.985,-0.066],0.0045,0.0014,0]],1],
 ['ssp','spn',['tr_flex'],{chain:[['seventh cervical vertebra',[0,1.447,-0.0787]],['first thoracic vertebra',[0,1.4308,-0.0827]],['second thoracic vertebra',[0,1.407,-0.0876]],['third thoracic vertebra',[0,1.3822,-0.0986]],['fourth thoracic vertebra',[0,1.3637,-0.0998]],['fifth thoracic vertebra',[0,1.3207,-0.1]],['sixth thoracic vertebra',[0,1.2925,-0.0986]],['seventh thoracic vertebra',[0,1.2672,-0.0991]],['eighth thoracic vertebra',[0,1.2409,-0.0991]],['ninth thoracic vertebra',[0,1.2149,-0.0938]],['tenth thoracic vertebra',[0,1.1836,-0.0922]],['eleventh thoracic vertebra',[0,1.1664,-0.0867]],['twelfth thoracic vertebra',[0,1.1402,-0.0773]],['first lumbar vertebra',[0,1.1081,-0.0708]],['second lumbar vertebra',[0,1.0759,-0.0657]],['third lumbar vertebra',[0,1.051,-0.0704]],['fourth lumbar vertebra',[0,1.0328,-0.0738]]],w:0.0025,th:0.002},1],
 ['nuch','spn',['neck_flex'],{chain:[['occipital bone',[0,1.6036,-0.1145]],['axis',[0,1.5162,-0.063]],['third cervical vertebra',[0,1.4972,-0.0619]],['fourth cervical vertebra',[0,1.4846,-0.0592]],['fifth cervical vertebra',[0,1.4734,-0.0639]],['sixth cervical vertebra',[0,1.4651,-0.0707]],['seventh cervical vertebra',[0,1.447,-0.0787]]],w:0.002,th:0.0035},1],
 ['tla','aa',['neck_flex'],[['atlas',[-0.0105,1.5478,-0.0297],'atlas',[0.0105,1.5478,-0.0297],0.0035,0.0018,0.006,[0,0,-1]]],1],
 ['alar','aa',['neck_rot','neck_lat'],[['axis',[-0.004,1.5555,-0.024],'occipital bone',[-0.0112,1.5581,-0.0205],0.0028,0.0024,0]]],
 // ---- λεκάνη
 ['stub','si',[],[['hip bone',[-0.0404,0.8387,-0.0567],'sacrum',[-0.0104,0.8985,-0.0899],0.006,0.002,0.004],['hip bone',[-0.042,0.842,-0.058],'sacrum',[-0.0368,0.9295,-0.0878],0.005,0.002,0.004]]],
 ['sspn','si',[],[['hip bone',[-0.0551,0.8847,-0.0609],'sacrum',[-0.014,0.885,-0.08],0.005,0.0015,0.002]]],
 ['ilio','si',['tr_lat'],[['fifth lumbar vertebra',[-0.051,1.0217,-0.0433],'hip bone',[-0.0612,1.0187,-0.0723],0.005,0.002,0.003]]],
 ['ingu','',[],[['hip bone',[-0.1279,0.98,0.0378],'hip bone',[-0.0183,0.8808,0.0376],0.003,0.002,0.006]]],
 ['asil','si',[],[['sacrum',[-0.048,0.975,-0.035],'hip bone',[-0.068,0.975,-0.04],0.008,0.0015,0.002]]],
 ['psil','si',[],[['hip bone',[-0.0446,0.9865,-0.0989],'sacrum',[-0.0368,0.9295,-0.0878],0.005,0.002,0.003]]],
 // ---- ώμος / στερνοκλειδική
 ['ghl','sho',['sh_er','sh_abd'],[['scapula',[-0.137,1.401,-0.016],'humerus',[-0.158,1.397,-0.006],0.0035,0.0015,0.004],['scapula',[-0.136,1.388,-0.012],'humerus',[-0.1623,1.3861,-0.0018],0.004,0.0015,0.004],['scapula',[-0.139,1.372,-0.016],'humerus',[-0.165,1.366,-0.012],0.0045,0.0018,0.004]]],
 ['scl','sc',[],[['clavicle',[-0.02,1.41,0.038],'manubrium',[-0.01,1.395,0.045],0.005,0.0015,0.002]]],
 ['ccl','sc',[],[['first rib',[-0.028,1.39,0.035],'clavicle',[-0.03,1.398,0.034],0.005,0.003,0]]],
 // ---- καρπός / αντίχειρας
 ['rcc','wri',['wr_ud'],[['radius',[-0.2774,0.8842,0.0187],'scaphoid',[-0.2729,0.8832,0.0247],0.0025,0.0015,0.001]]],
 ['ucc','wri',['wr_rd'],[['ulna',[-0.2357,0.8833,0.0122],'triquetral',[-0.2322,0.874,0.0248],0.0025,0.0015,0.001]]],
 ['drc','wri',['wr_flex'],[['radius',[-0.258,0.889,0.009],'triquetral',[-0.2377,0.8773,0.0148],0.003,0.0012,0.002]]],
 ['rsc','wri',['wr_ext'],[['radius',[-0.272,0.887,0.026],'capitate',[-0.2553,0.8721,0.0265],0.0028,0.0013,0.003]]],
 ['sl','wri',[],[['scaphoid',[-0.2525,0.882,0.012],'lunate',[-0.2475,0.882,0.011],0.0025,0.0012,0]]],
 ['tucl','mcp1',[],[['first metacarpal bone',[-0.2955,0.843,0.043],'proximal phalanx of thumb',[-0.299,0.836,0.047],0.0022,0.0012,0.001]]],
 // ---- άκρο πόδι
 ['spring','ft',['an_ev'],[['calcaneus',[-0.0551,0.0532,-0.0246],'navicular bone of foot',[-0.0632,0.0495,0.0129],0.005,0.002,0.004]]],
 ['bif','ft',['an_inv'],[['calcaneus',[-0.0886,0.0536,-0.0071],'navicular bone of foot',[-0.0895,0.0692,0.0072],0.0025,0.0012,0.001],['calcaneus',[-0.0886,0.0536,-0.0071],'cuboid bone',[-0.09,0.052,0.004],0.0025,0.0012,0.001]]],
 ['lpl','ft',[],[['calcaneus',[-0.07,0.012,-0.045],'cuboid bone',[-0.1,0.028,0.006],0.006,0.002,0.002],['calcaneus',[-0.072,0.013,-0.04],'fourth metatarsal bone',[-0.112,0.034,0.012],0.004,0.0015,0.002]]],
 ['lisf','tmt',[],[['medial cuneiform bone',[-0.0887,0.0414,0.0324],'second metatarsal bone',[-0.0932,0.0417,0.0248],0.003,0.002,0]]],
 // ---- μηνίσκοι και επιχείλια: τόξα (κέντρο, άξονας, ακτίνες) πάνω στο οστό· δεξιά πλευρά, η αριστερή με κατοπτρισμό του x
 ['alab','hip',[],{arc:{bone:'hip bone',c:[-0.087,0.8894,-0.0211],ax:[-0.836,-0.501,0.223],sph:0.0248,d:-0.002,rx:0.0247,ry:0.0247,a0:0,a1:360,w:0.0032,th:0.0017}}],
 ['glab','sho',[],{arc:{bone:'scapula',c:[-0.1657,1.3926,-0.0257],ax:[-0.908,0.044,0.416],sph:0.0245,d:0.0195,rx:0.0172,ry:0.0128,a0:0,a1:360,w:0.0026,th:0.0015}}],
 ['mmen','kne',['kn_flex'],{arc:{bone:'tibia',c:[-0.0535,0.4478,-0.0185],ax:[0,1,0],u:[1,0,0],rx:0.0142,ry:0.0205,a0:212,a1:508,w:0.0044,th:0.0019,nax:1}}],
 ['lmen','kne',['kn_flex'],{arc:{bone:'tibia',c:[-0.0925,0.4478,-0.0185],ax:[0,1,0],u:[1,0,0],rx:0.0132,ry:0.0172,a0:28,a1:332,w:0.0044,th:0.0019,nax:1}}]];
const LIGBY={}; LIGD.forEach(d=>LIGBY[d[0]]=d);
// μέση γραμμή (σπονδυλική στήλη, εγκάρσιος του άτλαντα): ένα αντίγραφο, χωρίς πλευρά
const LIGMID=new Set(LIGD.filter(d=>d[4]).map(d=>d[0]));
const ligBands=d=>d[3]==='ring'||d[3].arc?[]:Array.isArray(d[3])?d[3]:d[3].chain.slice(0,-1).map((c,i)=>[c[0],c[1],d[3].chain[i+1][0],d[3].chain[i+1][1]]);
G.lig=new THREE.Group(); scene.add(G.lig); G.lig.visible=document.getElementById('lyLig').checked; const LIGM=[]; let ligSel=null;
// ίνες κολλαγόνου κατά μήκος του συνδέσμου, σε δεσμίδες με ελαφρύ κυματισμό
const ligTex=(()=>{ const W=128, H=64, c=document.createElement('canvas'); c.width=W; c.height=H; const g=c.getContext('2d'), D=g.createImageData(W,H); let q=7; const rnd=()=>(q=(q*16807)%2147483647)/2147483647;
  const N=new Float32Array(W); for(const [st,am] of [[16,0.5],[5,0.55],[2,0.45]]) for(let i=0;i<W;i+=st){ const v=(rnd()-0.5)*am; for(let k=0;k<st;k++) for(const d of [0,st>>1]) N[(i+k+d)%W]+=v/2; }
  for(let y=0;y<H;y++){ const w=1.1*Math.sin(y/H*2*Math.PI); for(let x=0;x<W;x++){ const f=x+w+W, i=Math.floor(f), u=f-i, v=N[i%W]*(1-u)+N[(i+1)%W]*u, k=Math.max(0,Math.min(1,0.9+v*0.5)), o=4*(y*W+x); D.data[o]=255*Math.min(1,k*1.0); D.data[o+1]=255*k*0.985; D.data[o+2]=255*k*0.955; D.data[o+3]=255; } }
  g.putImageData(D,0,0); const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(2,1); t.anisotropy=4; t.colorSpace=THREE.SRGBColorSpace; return t; })();
const LIGC=new THREE.Color(0xd5dfe2), LIGT=new THREE.Color(0xff9d3b), LIGS=new THREE.Color(0x5ab8ff);
function ligPart(bone,sg){ const i=BN.info.findIndex((p,i)=>boneBase[i]===bone&&Math.sign(p.c.x)===sg); return i>=0?i:BN.info.findIndex((p,i)=>boneBase[i]===bone&&Math.abs(p.c.x)<0.02); }
const _ta=new THREE.Vector3(), _tb=new THREE.Vector3(), _tc=new THREE.Vector3(), _tq=new THREE.Vector3(), _tri=new THREE.Triangle();
// το δέντρο BVH αναδιατάσσει τα τρίγωνα: τα τρίγωνα κάθε οστού συλλέγονται μία φορά από τις κορυφές του
let LIGTRI=null;
function ligTris(pi){ if(!LIGTRI){ LIGTRI={}; const X=BN.geo.index, need=new Map(); [-1,1].forEach(sg=>LIGD.forEach(d=>{ ligBands(d).forEach(b=>[b[0],b[2]].forEach(n=>{ const i=ligPart(n,sg); if(i>=0) need.set(i,BN.info[i]); })); }));
    need.forEach((I,i)=>LIGTRI[i]=[]); const ent=[...need.entries()];
    for(let k=0;k<X.count;k+=3){ const v=X.getX(k); for(const [i,I] of ent) if(v>=I.v0&&v<I.v0+I.vn){ LIGTRI[i].push(v,X.getX(k+1),X.getX(k+2)); break; } } }
  return LIGTRI[pi]||[]; }
// κορυφές και σφαίρα γύρω από κάθε τρίγωνο (x,y,z,ακτίνα), ώστε τα μακρινά τρίγωνα να προσπερνιούνται χωρίς υπολογισμό
const LIGFL={};
function ligFlat(pi){ if(LIGFL[pi]) return LIGFL[pi]; const P=BN.geo.attributes.position, T=ligTris(pi), n=T.length/3, V=new Float64Array(n*9), S=new Float64Array(n*4);
  for(let k=0;k<n;k++){ for(let c=0;c<3;c++) _ta.fromBufferAttribute(P,T[3*k+c]).toArray(V,9*k+3*c);
    let R=0; for(let a=0;a<3;a++) S[4*k+a]=(V[9*k+a]+V[9*k+3+a]+V[9*k+6+a])/3;
    for(let c=0;c<3;c++) R=Math.max(R,Math.hypot(V[9*k+3*c]-S[4*k],V[9*k+3*c+1]-S[4*k+1],V[9*k+3*c+2]-S[4*k+2])); S[4*k+3]=R+1e-7; }
  return LIGFL[pi]={V,S,n}; }
function ligSnap(pi,t){ const {V,S,n:N}=ligFlat(pi); let bd=1e9, br=Infinity; const best=new THREE.Vector3(), n=new THREE.Vector3();
  for(let k=0;k<N;k++){ const x=S[4*k]-t.x, y=S[4*k+1]-t.y, z=S[4*k+2]-t.z, lim=br+S[4*k+3]; if(x*x+y*y+z*z>lim*lim) continue;
    _ta.fromArray(V,9*k); _tb.fromArray(V,9*k+3); _tc.fromArray(V,9*k+6); _tri.set(_ta,_tb,_tc);
    _tri.closestPointToPoint(t,_tq); const d=_tq.distanceToSquared(t); if(d<bd){ bd=d; br=Math.sqrt(d); best.copy(_tq); _tri.getNormal(n); } }
  return {p:best,n:n.clone()}; }
// ταινία: ελλειπτική διατομή κατά μήκος καμπύλης· ίνες στην υφή, φαρδαίνει λίγο στις προσφύσεις
function ligBand(pts,nrm,w,th,segA,segB,closed,skin){ const N=pts.length, S=12, pos=[], uv=[], si=[], sw=[], idx=[]; const t=new THREE.Vector3(), b=new THREE.Vector3(), n=new THREE.Vector3();
  for(let i=0;i<N;i++){ const u=i/(N-1); if(closed) t.copy(pts[(i+1)%N]).sub(pts[(i-1+N)%N]); else t.copy(pts[Math.min(N-1,i+1)]).sub(pts[Math.max(0,i-1)]); t.normalize();
    n.copy(nrm[i]).addScaledVector(t,-nrm[i].dot(t)).normalize(); b.crossVectors(t,n).normalize(); const fl=closed?1:1+(skin?0.15:0.12)*Math.pow(Math.abs(2*u-1),skin?12:4), wb=closed?0:u*u*(3-2*u);
    // στις προσφύσεις ο σύνδεσμος λεπταίνει, βυθίζεται στο οστό και το περίγραμμά του στρογγυλεύει
    const e=closed?0:Math.pow(Math.abs(2*u-1),7), ed=1-0.8*e, out=(u<0.5?-1:1)*e*w*0.7;
    for(let j=0;j<=S;j++){ const a=j/S*Math.PI*2; const p=pts[i].clone().addScaledVector(b,Math.cos(a)*w*fl).addScaledVector(n,Math.sin(a)*th*(closed?1:(0.75+0.25*fl)*ed)-(closed?0:th*0.75*(1-ed))).addScaledVector(t,out*(1-Math.cos(a)**2));
      pos.push(p.x,p.y,p.z); uv.push(j/S,u*Math.max(1,pts[0].distanceTo(pts[N-1])/0.02)); if(skin){ const k=skin[i]; si.push(k[0],k[1],0,0); sw.push(1-k[2],k[2],0,0); } else { si.push(segA,segB,0,0); sw.push(1-wb,wb,0,0); } } }
  for(let i=0;i<N-1;i++) for(let j=0;j<S;j++){ const a=i*(S+1)+j, c=a+S+1; idx.push(a,c,a+1,a+1,c,c+1); }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4)); g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4)); g.setIndex(idx); g.computeVertexNormals(); return g; }
function ligSeg(pi){ return BN.geo.attributes.skinIndex.getX(BN.info[pi].v0); }
function ligBuild(){ const geos={};
  [-1,1].forEach(sg=>LIGD.forEach(([id,,,bands,mid])=>{ const list=[]; if(mid&&sg<0) return;
    if(bands==='ring'){ const pr=ligPart('radius',sg); if(pr<0) return; const c=new THREE.Vector3(sg<0?-0.2316:0.2316,1.1035,-0.0292);
      const pts=[], nrm=[]; for(let i=0;i<=32;i++){ const a=i/32*Math.PI*2, d=new THREE.Vector3(Math.cos(a),0,Math.sin(a)); pts.push(c.clone().addScaledVector(d,0.0118)); nrm.push(d); }
      list.push(ligBand(pts,nrm,0.0045,0.0011,ligSeg(pr),ligSeg(pr),true)); }
    else if(bands.arc){ const A=bands.arc, pi=ligPart(A.bone,sg); if(pi<0) return; const m=sg<0?1:-1, V=a=>new THREE.Vector3(a[0]*m,a[1],a[2]);
      const c=V(A.c), ax=V(A.ax).normalize(), u=A.u?V(A.u):new THREE.Vector3(0,1,0).addScaledVector(ax,-ax.y); u.addScaledVector(ax,-u.dot(ax)).normalize(); const v=new THREE.Vector3().crossVectors(ax,u).multiplyScalar(m);
      const closed=A.a1-A.a0>=360, K=closed?40:32, pts=[], nrm=[];
      for(let i=0;i<=K;i++){ const a=(A.a0+(A.a1-A.a0)*i/K)*Math.PI/180, r=u.clone().multiplyScalar(Math.cos(a)*A.rx).addScaledVector(v,Math.sin(a)*A.ry);
        if(A.sph){ const dir=r.clone().addScaledVector(ax,-A.d).normalize(); pts.push(c.clone().addScaledVector(dir,A.sph)); nrm.push(r.clone().normalize()); }
        else { pts.push(c.clone().add(r)); nrm.push(A.nax?ax.clone():r.clone().normalize()); } }
      list.push(ligBand(pts,nrm,A.w,A.th,ligSeg(pi),ligSeg(pi),closed)); }
    else if(bands.chain){ const m=sg<0?1:-1, C=bands.chain.map(([bn,p])=>{ const pi=ligPart(bn,sg); if(pi<0) return null; const s=ligSnap(pi,new THREE.Vector3(p[0]*m,p[1],p[2])); return {p:s.p.addScaledVector(s.n,bands.th*0.7),n:s.n,seg:ligSeg(pi)}; }).filter(Boolean);
      if(C.length>1){ const cur=new THREE.CatmullRomCurve3(C.map(c=>c.p),false,'centripetal'), K=6, N=(C.length-1)*K+1, pts=[], nrm=[], sk=[];
        for(let i=0;i<N;i++){ const sp=Math.min(C.length-2,Math.floor(i/K)), f=i/K-sp; pts.push(cur.getPoint(i/(N-1))); nrm.push(C[sp].n.clone().lerp(C[sp+1].n,f).normalize()); sk.push([C[sp].seg,C[sp+1].seg,f*f*(3-2*f)]); }
        list.push(ligBand(pts,nrm,bands.w,bands.th,0,0,false,sk)); } }
    else bands.forEach(([ba,pa,bb,pb,w,th,bu,nmo])=>{ const ia=ligPart(ba,sg), ib=ligPart(bb,sg); if(ia<0||ib<0) return; const m=sg<0?1:-1;
      const A=ligSnap(ia,new THREE.Vector3(pa[0]*m,pa[1],pa[2])), B=ligSnap(ib,new THREE.Vector3(pb[0]*m,pb[1],pb[2]));
      const nA=A.n, nB=B.n.clone(), nm=nmo?new THREE.Vector3(...nmo):nA.clone().add(nB); if(nm.lengthSq()<1e-6) nm.set(0,0,1); nm.normalize();
      const a=A.p.clone().addScaledVector(nA,th*0.7), b=B.p.clone().addScaledVector(nB,th*0.7), mid=a.clone().lerp(b,0.5).addScaledVector(nm,bu);
      const cur=new THREE.QuadraticBezierCurve3(a,mid,b), pts=cur.getPoints(20);
      const wrap=()=>{ for(let i=1;i<20;i++) for(const bi of [ia,ib]){ const q=ligSnap(bi,pts[i]), off=pts[i].clone().sub(q.p); if(off.dot(q.n)<th*1.2) pts[i].copy(q.p).addScaledVector(q.n,th*1.2); } };
      const doWrap=bu>=0.003&&ia!==ib; if(doWrap) wrap();
      const smooth=n=>{ for(let r=0;r<n;r++) for(let i=1;i<20;i++) pts[i].lerp(pts[i-1].clone().add(pts[i+1]).multiplyScalar(0.5),0.4); };
      smooth(3); if(doWrap){ wrap(); smooth(3); wrap(); smooth(1); }
      if(nA.dot(nB)<0) nB.negate();
      const nrm=pts.map((_,i)=>{ const u=i/20; return nA.clone().lerp(nB,u).lerp(nm,Math.sin(Math.PI*u)).normalize(); });
      list.push(ligBand(pts,nrm,w,th,ligSeg(ia),ligSeg(ib),false)); });
    list.forEach(g=>{ const ms=new THREE.SkinnedMesh(g,LIGPM); ms.frustumCulled=false; ms.bind(skeleton); ms.userData={lig:id,sg}; ligPickG.add(ms); LIGM.push(ms); }); }));
  // όλοι οι σύνδεσμοι σε μία mesh· χρώμα και λάμψη ανά κορυφή, ώστε να βάφεται ο καθένας χωριστά
  const {geo,R}=joinGeos(LIGM.map(m=>m.geometry),true); LIGM.forEach((m,k)=>Object.assign(m.userData,R[k])); geo.clearGroups(); LIGM.forEach(m=>{ if(!m.geometry.boundsTree) m.geometry.computeBoundsTree(); });
  const n=geo.attributes.position.count; geo.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3),3)); geo.setAttribute('lemis',new THREE.BufferAttribute(new Float32Array(n*3),3));
  const mk=()=>{ const m=new THREE.MeshStandardMaterial({color:0xffffff,vertexColors:true,map:ligTex,roughness:0.36,metalness:0});
    m.onBeforeCompile=sh=>{ sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 lemis;\nvarying vec3 vLemis;').replace('#include <begin_vertex>','#include <begin_vertex>\nvLemis=lemis;');
      sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vLemis;').replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=vLemis;'); };
    m.customProgramCacheKey=()=>'lig'; return m; };
  ligMesh=new THREE.SkinnedMesh(geo,mk()); ligMesh.frustumCulled=false; ligMesh.bind(skeleton); if(SHADOWS){ ligMesh.castShadow=true; ligMesh.receiveShadow=true; } G.lig.add(ligMesh);
  // ο επιλεγμένος εσωτερικός σύνδεσμος (π.χ. χιαστοί) σχεδιάζεται ξανά πάνω από τα διάφανα οστά
  const xg=new THREE.BufferGeometry(); xg.index=geo.index; xg.attributes=geo.attributes; xg.setDrawRange(0,0);
  const xm=mk(); xm.transparent=true; xm.depthTest=false; ligX=new THREE.SkinnedMesh(xg,xm); ligX.frustumCulled=false; ligX.bind(skeleton); ligX.renderOrder=10; ligX.visible=false; G.lig.add(ligX); }
let ligMesh=null, ligX=null; const LIGPM=new THREE.MeshBasicMaterial(); const ligPickG=new THREE.Group(); ligPickG.visible=false; G.lig.add(ligPickG);
ligBuild(); for(const k in LIGFL) delete LIGFL[k]; // χρειάζονται μόνο στο χτίσιμο
const LIGIN=new Set(['alab','glab','mmen','lmen','acl','pcl','pll','flav','tla','alar','all','ssp','nuch','sspn','asil','sl','ccl','lisf','lpl','spring']);
const _lc=new THREE.Color(), _le=new THREE.Color();
function ligPaint(){ if(!ligMesh) return; const T=ligTen||{}, CA=ligMesh.geometry.attributes.color, EA=ligMesh.geometry.attributes.lemis; let lo=1e9, hi=-1, x0=1e9, x1=-1;
  LIGM.forEach(m=>{ const u=m.userData, id=u.lig, sel=(ligSel&&ligSel.id===id&&ligSel.sg===u.sg)||(ligMulti&&ligMulti.has(id)), k=u.sg>0?(T[id]||0):0;
    _lc.copy(sel?LIGS:ligMulti?REFDIM:LIGC).lerp(LIGT,k); _le.set(sel?0x0a84ff:k>0.05?0x7a3200:0x000000).multiplyScalar(sel?1:k*0.8);
    if(sel&&LIGIN.has(id)){ x0=Math.min(x0,u.i0); x1=Math.max(x1,u.i0+u.in); } // οι χιαστοί σχεδιάζονται πάνω από τα διάφανα οστά
    const key=_lc.getHex()+':'+_le.r.toFixed(4)+','+_le.g.toFixed(4)+','+_le.b.toFixed(4); if(u.pk===key) return; u.pk=key;
    for(let v=u.v0;v<u.v0+u.vn;v++){ CA.setXYZ(v,_lc.r,_lc.g,_lc.b); EA.setXYZ(v,_le.r,_le.g,_le.b); } lo=Math.min(lo,u.v0); hi=Math.max(hi,u.v0+u.vn); });
  if(hi>=0){ [CA,EA].forEach(a=>{ a.clearUpdateRanges(); a.addUpdateRange(lo*3,(hi-lo)*3); a.needsUpdate=true; }); }
  if(x1>=0){ ligX.geometry.setDrawRange(x0,x1-x0); ligX.visible=true; } else ligX.visible=false; }
let ligTen=null; ligPaint();
// στο Εύρος κίνησης: οι σύνδεσμοι που περιορίζουν την κίνηση «τεντώνονται» (πορτοκαλί) όσο πλησιάζει το τέλος της τροχιάς
function ligTension(key,u){ ligTen={}; if(key) LIGD.forEach(d=>{ if(d[2].includes(key)) ligTen[d[0]]=Math.max(0,Math.min(1,(u-0.35)/0.65)); }); ligPaint(); }
const ligT=id=>(tx('lg')||{})[id]||(tx('lg2')||{})[id]||[];
const ligJ=k=>tx('joints')[k]||(tx('lgJ')||{})[k]||'';
function ligsOfJoint(k){ return LIGD.filter(d=>d[1]===k||(k==='kne'&&d[1]==='pf')).map(d=>d[0]); }
function ligChips(ids){ return ids.length?`<span class="lgchips">${ids.map(i=>`<button type="button" class="vb lgc" data-lg="${i}">${esc(ligT(i)[0]||i)}</button>`).join('')}</span>`:''; }
function ligJointHtml(k){ const ids=ligsOfJoint(k); return ids.length?`<span class="lgchips"><span class="lbl">${esc(tx('lgOf'))}</span>${ids.map(i=>`<button type="button" class="vb lgc" data-lg="${i}">${esc(ligT(i)[0]||i)}</button>`).join('')}</span>`:''; }
function ligCard(id,sg){ const L=ligT(id), d=LIGBY[id], J=ligJ(d[1]), H=tx('lgH')||[]; if(LIGMID.has(id)) sg=0;
  const row=(h,v)=>v?`<dt>${esc(h)}</dt><dd>${esc(v)}</dd>`:''; const rk=d[2][0]||JROM[d[1]];
  return `<b>${esc(L[0]||id)}</b>${L[1]?` <span class="en">${esc(L[1])}</span>`:''}${sideTxt(sg)} · ${esc(tx('ligL'))}${J?` · ${tx('jointL')}: <b class="jt">${esc(J)}</b>`:''}
   <dl class="lgd">${row(H[0],L[2])}${row(H[1],L[3])}${row(H[2],L[4])}${row(H[3],L[5])}${row(H[4],L[6])}</dl>
   <span class="bnbtns">${rk?`<button type="button" class="vb" data-bn="mv" data-k="${rk}">${esc(tx('bnMove'))}</button>`:''}</span><p class="sysn">${esc(tx('lgSrc'))}${LIGD.indexOf(d)>=23?' '+esc(tx('lgSrc2')):''}</p>`; }

function ligXray(on){ boneM.transparent=on; boneM.opacity=on?0.42:1; boneM.depthWrite=!on; boneM.needsUpdate=true; }
function ligPick(id,sg,pt){ orgUnpick(); if(PLAY) endPlay(); nervClear(); clearAttach(); ligSel={id,sg}; ligPaint(); ligXray(LIGIN.has(id));
  nowEl.hidden=false; nowEl.dataset.idx=-1; document.getElementById('nowAgain').hidden=true; nowTxt.innerHTML=ligCard(id,sg); if(pt) BNPT=pt.clone();
  if(typeof setHash==='function') setHash('lig='+id);
  sayCard(ligSayLines(id)); }
function ligUnsel(){ if(ligSel){ ligSel=null; ligPaint(); ligXray(false); } }
new MutationObserver(()=>{ if(nowEl.hidden) ligUnsel(); }).observe(nowEl,{attributes:true,attributeFilter:['hidden']});
// από την αναζήτηση/σύνδεσμο: μόνο σκελετός και σύνδεσμοι, εστίαση στον σύνδεσμο
function ligGo(id){ if(!LIGBY[id]) return; if(typeof romOff==='function') romOff(); ['lyMus','lySkin'].concat(LIGMID.has(id)||LIGBY[id][1]==='aa'?['lyNerve','lyPN']:[]).forEach(i=>{ const el=document.getElementById(i); if(el.checked) el.click(); });
  ['lyBone','lyLig'].forEach(i=>{ const el=document.getElementById(i); if(el&&!el.checked) el.click(); });
  const ms=LIGM.filter(m=>m.userData.lig===id&&m.userData.sg>0); const box=new THREE.Box3(); ms.forEach(m=>{ m.geometry.computeBoundingBox(); box.union(m.geometry.boundingBox); });
  const F=LIGF[id]; if(F) box.setFromCenterAndSize(new THREE.Vector3(F[0],F[1],F[2]),new THREE.Vector3(F[3],F[3],F[3]));
  if(!box.isEmpty()){ const c=box.getCenter(new THREE.Vector3()), v=LIGV[id]||'a', dir=new THREE.Vector3(v==='l'?1:v==='m'?-0.9:v==='am'?-0.45:0.35, v==='am'?0.05:0.18, v==='p'?-1:v==='l'||v==='m'?0.35:1).normalize(); if(v==='b') dir.set(0.3,-1,0.2).normalize();
    const d=0.2+box.getSize(new THREE.Vector3()).length()*1.6, t=c.clone(); if(innerWidth<=700) t.y-=d*0.17; // στο κινητό η κάρτα καλύπτει το κάτω μισό
    flyTo(t,t.clone().addScaledVector(dir,d)); ligPick(id,1,c); } }
// οι μακριοί σύνδεσμοι της σπονδυλικής στήλης: εστίαση σε ένα τμήμα (κέντρο x,y,z και μέγεθος)
const LIGF={all:[0,1.08,0,0.09],pll:[0,1.08,-0.02,0.09],flav:[0,1.06,-0.04,0.09],ssp:[0,1.07,-0.07,0.09],nuch:[0,1.53,-0.08,0.09],tla:[0,1.55,-0.027,0.03],alar:[0,1.556,-0.023,0.03]};
// από πού φαίνεται καλύτερα κάθε σύνδεσμος (a εμπρός, p πίσω, l έξω, m έσω)
const LIGV={alab:'l',glab:'l',mmen:'a',lmen:'a',acl:'am',pcl:'p',mcl:'m',lcl:'l',patl:'a',mpfl:'m',atfl:'l',cfl:'l',ptfl:'p',aitfl:'a',delt:'m',ilf:'a',pubf:'a',iscf:'p',ca:'a',chl:'a',trapz:'a',conoid:'p',ac:'a',ucl:'a',rcl:'l',lucl:'l',ann:'l',all:'l',pll:'l',flav:'l',ssp:'l',nuch:'l',tla:'p',alar:'p',stub:'p',sspn:'p',ilio:'p',ingu:'a',asil:'a',psil:'p',ghl:'a',scl:'a',ccl:'a',rcc:'l',ucc:'m',drc:'p',rsc:'a',sl:'p',tucl:'a',spring:'m',bif:'l',lpl:'b',lisf:'a'};
nowTxt.addEventListener('click',e=>{ const b=e.target.closest('[data-lg]'); if(!b) return; e.stopPropagation(); ligGo(b.dataset.lg); });
document.getElementById('detail').addEventListener('click',e=>{ const b=e.target.closest('[data-lg]'); if(!b) return; e.stopPropagation(); const id=b.dataset.lg;
  if(ROM){ ligSel={id,sg:1}; ligPaint(); if(window.toast){ const L=ligT(id); toast((L[0]||id)+': '+(L[4]||''),5000); } } else ligGo(id); });
const ray=new THREE.Raycaster(), ptr=new THREE.Vector2(); let hoverReq=false, lastEv=null, downAt=null;
function pick(ev){ const r=renderer.domElement.getBoundingClientRect();
  ptr.set(((ev.clientX-r.left)/r.width)*2-1, -((ev.clientY-r.top)/r.height)*2+1); ray.setFromCamera(ptr,camera);
  if(PKF!=='all'){ const it=pkList(ev,ev.type!=='pointermove')[0]; return it?pkToH(it):null; }
  const targets=[]; if(G.nerve.visible) targets.push(...nervPickR.children); if(G.mus.visible) targets.push(musMesh); if(G.bone.visible) targets.push(boneMesh); if(orgMesh&&sysM.some(m=>m.visible)) targets.push(orgMesh); if(G.skin.visible) targets.push(skin); const lh=G.lig&&G.lig.visible?ray.intersectObjects(LIGM,false)[0]:null;
  const hits=ray.intersectObjects(targets,false).filter(h=>!(h.object===musMesh&&h.face&&(h.face.materialIndex===3||h.face.materialIndex===8))&&!(h.object===orgMesh&&h.face&&!orgMesh.material[h.face.materialIndex].visible)); { const h0=hits.find(x=>x.object!==skin); if(lh&&(!h0||lh.distance<=h0.distance+0.002)) return {id:null, what:'lig', lig:lh.object.userData.lig, sg:lh.object.userData.sg, pt:lh.point}; } if(!hits.length){ if(G.pn.visible){ const nh=ray.intersectObjects(nervPick.children,false)[0]; if(nh) return {id:null, what:'nerve', nid:nh.object.userData.nerve}; } return null; }
  if(G.pn.visible){ const nh=ray.intersectObjects(nervPick.children,false)[0]; if(nh&&(nh.distance<=hits[0].distance+0.02||(hits[0].object===skin&&nh.distance-hits[0].distance<0.06))) return {id:null, what:'nerve', nid:nh.object.userData.nerve}; }
  const oh=hits.find(x=>x.object===orgMesh); if(oh&&(hits[0].object===orgMesh||hits[0].object===skin&&oh.distance-hits[0].distance<0.25)) return {id:null, what:'org', oi:orgOfFace(oh.faceIndex)};
  const hit=hits[0]; if(hit.object.userData.root) return {id:hit.object.userData.root, what:'root'};
  const mh=hits.find(x=>x.object===musMesh), mp=mh&&(hit.object===musMesh||mh.distance-hit.distance<0.05)?partOfFace(mh.faceIndex):null; PICKT=mp?tendOfFace(mh.faceIndex):null;
  if(hit.object===musMesh) return {id:null, what:'mus', mp};
  if(hit.object===boneMesh) return {id:null, what:'bone', b:boneOfV(BN.geo.index.getX(3*hit.faceIndex)), pt:hit.point};
  if(hit.object===skin&&!G.mus.visible){ const bh=hits.find(x=>x.object===boneMesh); if(bh&&bh.distance-hit.distance<0.08) return {id:null, what:'bone', b:boneOfV(BN.geo.index.getX(3*bh.faceIndex)), pt:bh.point}; }
  const f=hit.face, li=[f.a,f.b,f.c].map(i=>LAB[i]).sort((a,b)=>a-b)[1]; return {id:li>=0?IDS[li]:null, what:'skin', mp}; }
const musTip=p=>{ const mu=p.info, oi=oiT(mu); return `${PICKT?`<b>${tendName(mu,PICKT)}</b><br><i>${tx('belongsL')}</i> `:''}<b>${mu.nm}</b>${enSpan(mu)}${sideTxt(p.sg)}<br>${mu.actT}<br>${oi?`<span class="oi o">${tx('origin')}</span> ${oi[0]}<br><span class="oi i">${tx('insertion')}</span> ${oi[1]}<br>`:''}${mu.roots.length?tx('roots')+' '+rng(mu.roots)+' · ':''}${mu.nerveT}${mu.sch&&!mu.real?`<br><i>${tx('schemTip')}</i>`:''}${mu.anim!=='none'?`<br><i>${tx('tapMove')}</i>`:''}`; };
function hover(){ hoverReq=false; const ev=lastEv; if(!ev||PLAY) return; const h=pick(ev), r=viewerEl.getBoundingClientRect();
  if(!h){ tipEl.style.display='none'; renderer.domElement.style.cursor=''; return; }
  let html=h.what==='lig'?(()=>{ const L=ligT(h.lig); return `<b>${esc(L[0]||h.lig)}</b>${sideTxt(LIGMID.has(h.lig)?0:h.sg)}<br>${esc(L[3]||'')}<br><i>${tx('tapBone')}</i>`; })():h.what==='bone'?(()=>{ const I=boneInfo(h); return `<b>${esc(I.nm)}</b>${sideTxt(I.sg)}${I.J?`<br>${tx('jointL')}: ${esc(tx('joints')[I.J.k])}`:''}<br><i>${tx('tapBone')}</i>`; })():h.what==='nerve'?`<b>${NBY[h.nid].nm}</b><br>${tx('roots')} ${rootsTxt(NBY[h.nid].roots)}<br><i>${tx('tapNerve')}</i>`:h.what==='org'?`<b>${ORG[h.oi].nm}</b>${sideTxt(ORG[h.oi].side)}<br>${SYS[ORG[h.oi].sys][0]}<br><i>${tx('tapSel')}</i>`:h.what==='mus'?musTip(h.mp):h.id?`<b>${byId[h.id].gr}</b> · ${h.what==='root'?tx('spRootL'):tx('dermL')} · ${REG[byId[h.id].plex].name}<br>${tx('tapSel')}`:tx('face');
  if(h.what==='skin'&&h.mp) html+='<hr style="border:0;border-top:1px solid #cfd6de;margin:6px 0">'+tx('beneath')+' '+musTip(h.mp);
  tipEl.innerHTML=html; tipEl.style.display='block'; tipEl.style.left=Math.min(ev.clientX-r.left+14,r.width-270)+'px'; tipEl.style.top=(ev.clientY-r.top+14)+'px';
  renderer.domElement.style.cursor=(h.id||h.mp||h.what==='org'||h.what==='nerve'||h.what==='bone'||h.what==='lig')?'pointer':''; }
renderer.domElement.addEventListener('pointermove',ev=>{ if(ev.pointerType!=='mouse') return; if(ev.buttons){ lastEv=null; tipEl.style.display='none'; return; } lastEv=ev; if(!hoverReq){hoverReq=true; requestAnimationFrame(hover);} });
renderer.domElement.addEventListener('pointerleave',()=>{ tipEl.style.display='none'; lastEv=null; });
renderer.domElement.addEventListener('pointerdown',ev=>{ downAt=[ev.clientX,ev.clientY]; });
// Στο κινητό δεν υπάρχει αναδυόμενη ετικέτα: ό,τι πατήθηκε στο δέρμα γράφεται στην κάρτα κάτω
function skinNow(h){ orgUnpick(); clearAttach(); if(typeof nervCur!=='undefined'&&nervCur) nervClear(); nowEl.hidden=false; nowEl.dataset.idx=-1; document.getElementById('nowAgain').hidden=true;
  const d=h.id&&byId[h.id]; nowTxt.innerHTML=d?`<b>${d.gr}</b> · ${tx('dermL')} · ${REG[d.plex].name}`:tx('face'); }
renderer.domElement.addEventListener('pointerup',ev=>{ if(!downAt) return; const moved=Math.hypot(ev.clientX-downAt[0],ev.clientY-downAt[1]); downAt=null; if(moved>(ev.pointerType==='touch'?12:5)) return; if(document.body.classList.contains('uioff')){ f3dUi(true); return; } if(innerWidth<700){ ['layers','listen'].forEach(id=>{ const L=document.getElementById(id); if(L&&L.open) L.open=false; }); }
  if(LES&&LES[0]==='z'){ const h=pick(ev); if(h&&h.mp) qzTap(h.mp); return; }
  if(LES&&LES[0]==='l'&&LOC.tap!=='off'){ locTap(ev); return; }
  if(PLAY) endPlay(); if(pkTap(ev)) return; const h=pick(ev);
  if(!h||h.what!=='lig') ligUnsel();
  if(h&&h.what==='lig'){ ligPick(h.lig,h.sg,h.pt); return; }
  if(h&&h.what==='nerve'){ nervSelect(h.nid); return; }
  if(h&&h.what==='org'){ orgPick(h.oi); return; }
  if(h&&h.what==='bone'){ bonePick(h); return; }
  if(h&&h.mp){ playTend=PICKT; play(h.mp.info,h.mp.sg||1); playTend=null; return; }
  if(h&&h.id&&h.id!==window.currentRoot()) window.selectRoot(h.id); else if(h){ if(matchMedia('(max-width:700px)').matches) skinNow(h); else { lastEv=ev; hover(); } } else if(document.body.classList.contains('mob')){ if(!nowEl.hidden) document.getElementById('nowClose').click(); else if(detOn()) detSet(false); } else if(document.body.classList.contains('f3d')) f3dUi(); });

/* ================= 13δ3. Εύκολη επιλογή στο 3D ================= */
// «Πάτα σε»: το πάτημα πιάνει μόνο ένα σύστημα (οι μύες γίνονται διάφανοι για οστά, νεύρα, συνδέσμους).
// «Εδώ»: η κάρτα δείχνει ό,τι βρίσκεται κάτω από το δάχτυλο, από έξω προς τα μέσα. Ξανά πάτημα στο ίδιο σημείο = πιο βαθιά.
// Μαγνήτης: αν το δάχτυλο πέσει λίγο δίπλα από νεύρο ή σύνδεσμο, το πιάνει.
// «👆 Όλα» στη μπάρα «Πάτα σε»: κρυμμένο (Mario, 2026-12-06). Βάλε true για να ξαναφανεί.
const PK_ALL=false, PKDEF=PK_ALL?'all':'mus';
let PKF='all', PKGH=null; const PK={last:null};
const PKK={all:['mus','bone','nerve','root','lig','org'],mus:['mus'],bone:['bone'],nerve:['nerve','root'],lig:['lig'],tend:['mus'],disc:['bone'],derm:['skin']};
const PKI={mus:'💪',bone:'🦴',nerve:'⚡',root:'⚡',lig:'🔗',org:'🫀',tend:'〰️',disc:'⚪',derm:'🖐️'};
// «➕ Άλλα»: τένοντες, δίσκοι, δέρμα (δερμοτόμια) και κάθε σύστημα οργάνων (αρτηρίες, φλέβες, καρδιά, …)
const PKSI=['🔴','🔵','❤️','🧠','🫁','🌀','🫘','🧪','👁️'];
SYS.forEach((x,i)=>{ PKK['s'+i]=['org']; PKI['s'+i]=PKSI[i]||'🫀'; });
const PKMORE=['tend','disc','derm',...SYS.map((x,i)=>'s'+i)];
const PKGHOST=m=>m==='bone'||m==='nerve'||m==='lig'||m==='disc'||m[0]==='s';
const pkT=k=>{ const m=/^s(\d)(F?)$/.exec(k); if(m&&SYS[+m[1]]){ const n=SYS[+m[1]][0]; return m[2]&&LANG!=='de'?n.toLocaleLowerCase():n; } return (tx('pk')||{})[k]||k; };
function pkRayAt(x,y){ const r=renderer.domElement.getBoundingClientRect(); ptr.set(((x-r.left)/r.width)*2-1,-((y-r.top)/r.height)*2+1); ray.setFromCamera(ptr,camera); }
// όλες οι δομές κάτω από ένα σημείο της οθόνης, από την πιο κοντινή
function pkCast(kinds){ const out=[], K=new Set(kinds), ghost=PKGHOST(PKF), sy=PKF[0]==='s'?+PKF.slice(1):-1;
  if(K.has('mus')&&G.mus.visible&&!ghost) for(const h of ray.intersectObjects([musMesh],false)){ if(h.face&&(h.face.materialIndex===3||h.face.materialIndex===8)) continue; const mp=partOfFace(h.faceIndex); if(!mp) continue; const t=tendOfFace(h.faceIndex); if(PKF==='tend'&&!t) continue; out.push({k:'mus',mp,t,d:h.distance,key:'m'+MUSC.indexOf(mp.info)+'/'+(mp.sg||0)}); }
  if(K.has('bone')&&G.bone.visible) for(const h of ray.intersectObjects([boneMesh],false)){ const b=boneOfV(BN.geo.index.getX(3*h.faceIndex)); if(PKF==='disc'&&!BN.info[b].disc) continue; out.push({k:'bone',b,pt:h.point,d:h.distance,key:'b'+b}); }
  if(K.has('root')&&G.nerve.visible) for(const h of ray.intersectObjects(nervPickR.children,false)){ const id=h.object.userData.root; if(id) out.push({k:'root',id,d:h.distance,key:'r'+id}); }
  if(K.has('nerve')&&G.pn&&G.pn.visible&&nervPick) for(const h of ray.intersectObjects(nervPick.children,false)){ const nid=h.object.userData.nerve; if(nid&&NBY[nid]) out.push({k:'nerve',nid,d:h.distance-0.004,key:'n'+nid}); }
  if(K.has('lig')&&G.lig&&G.lig.visible) for(const h of ray.intersectObjects(LIGM,false)){ const u=h.object.userData; out.push({k:'lig',lig:u.lig,sg:u.sg,pt:h.point,d:h.distance-0.002,key:'l'+u.lig+'/'+(LIGMID.has(u.lig)?0:u.sg)}); }
  if(K.has('org')&&orgMesh&&sysM.some(m=>m.visible)) for(const h of ray.intersectObjects([orgMesh],false)){ if(h.face&&!orgMesh.material[h.face.materialIndex].visible) continue; const oi=orgOfFace(h.faceIndex); if(sy>=0&&ORG[oi].sys!==sy) continue; out.push({k:'org',oi,d:h.distance,key:'o'+oi}); }
  if(K.has('skin')&&G.skin.visible){ const h=ray.intersectObjects([skin],false)[0]; if(h&&h.face){ const li=[h.face.a,h.face.b,h.face.c].map(i=>LAB[i]).sort((a,b)=>a-b)[1], id=li>=0?IDS[li]:null; if(id) out.push({k:'root',id,d:h.distance,key:'r'+id}); } }
  out.sort((a,b)=>a.d-b.d); const seen=new Set(), L=[]; let d0=null;
  for(const it of out){ const nm=it.k+pkName(it); if(seen.has(it.key)||seen.has(nm)) continue; if(d0==null) d0=it.d; if(it.d-d0>0.11) break; seen.add(it.key); seen.add(nm); L.push(it); if(it.k==='bone'||L.length>=7) break; }
  return L; }
function pkList(ev,fuzzy){ const kinds=PKK[PKF]; pkRayAt(ev.clientX,ev.clientY); let L=pkCast(kinds);
  if(!L.length&&fuzzy){ const R=ev.pointerType==='mouse'?8:16; for(const [rr,n] of [[R*0.5,4],[R,8]]) for(let i=0;i<n&&!L.length;i++){ const a=i/n*Math.PI*2+(rr<R?Math.PI/4:0); pkRayAt(ev.clientX+Math.cos(a)*rr,ev.clientY+Math.sin(a)*rr); L=pkCast(PKF==='all'?['nerve','root','lig']:kinds); } }
  return L; }
function pkToH(it){ PICKT=it.k==='mus'?it.t:null;
  return it.k==='mus'?{id:null,what:'mus',mp:it.mp}:it.k==='bone'?{id:null,what:'bone',b:it.b,pt:it.pt}:it.k==='nerve'?{id:null,what:'nerve',nid:it.nid}:it.k==='root'?{id:it.id,what:'root'}:it.k==='lig'?{id:null,what:'lig',lig:it.lig,sg:it.sg,pt:it.pt}:{id:null,what:'org',oi:it.oi}; }
function pkFromH(h){ if(!h) return null;
  if(h.what==='lig') return {k:'lig',lig:h.lig,sg:h.sg,pt:h.pt,key:'l'+h.lig+'/'+(LIGMID.has(h.lig)?0:h.sg)};
  if(h.what==='nerve') return {k:'nerve',nid:h.nid,key:'n'+h.nid};
  if(h.what==='org') return {k:'org',oi:h.oi,key:'o'+h.oi};
  if(h.what==='bone') return {k:'bone',b:h.b,pt:h.pt,key:'b'+h.b};
  if(h.what==='root'&&h.id) return {k:'root',id:h.id,key:'r'+h.id};
  if(h.mp) return {k:'mus',mp:h.mp,t:PICKT,key:'m'+MUSC.indexOf(h.mp.info)+'/'+(h.mp.sg||0)};
  return null; }
// εικονίδιο κάθε δομής στη λίστα «Εδώ»: τένοντας, δίσκος, ή το σύστημα του οργάνου (🔴 αρτηρία, 👁️ μάτι, …)
function pkIco(it){ if(it.k==='mus'&&it.t) return PKI.tend; if(it.k==='bone'&&BN.info[it.b]&&BN.info[it.b].disc) return PKI.disc; if(it.k==='org'&&ORG&&ORG[it.oi]) return PKSI[ORG[it.oi].sys]||PKI.org; return PKI[it.k]; }
function pkName(it){ try{
  if(it.k==='mus') return it.t?tendName(it.mp.info,it.t):shortNm(it.mp.info);
  if(it.k==='bone') return boneName(BN.info[it.b].name);
  if(it.k==='nerve') return NBY[it.nid].nm;
  if(it.k==='root') return tx('spRootL')+' '+byId[it.id].gr;
  if(it.k==='lig'){ const n=ligT(it.lig)[0]||it.lig; return String(n).split(' (')[0]; }
  if(it.k==='org') return ORG[it.oi].nm; }catch(e){} return '?'; }
function pkSel(it){ if(it.k!=='lig') ligUnsel();
  if(it.k==='mus'){ playTend=it.t||null; play(it.mp.info,it.mp.sg||1); playTend=null; }
  else if(it.k==='bone') bonePick({b:it.b,pt:it.pt});
  else if(it.k==='nerve') nervSelect(it.nid);
  else if(it.k==='root'){ if(it.id!==window.currentRoot()) window.selectRoot(it.id); }
  else if(it.k==='lig') ligPick(it.lig,it.sg,it.pt);
  else if(it.k==='org') orgPick(it.oi); }
// η λίστα «Εδώ» στο τέλος της κάρτας
function pkUnder(P){ nowTxt.querySelectorAll('.pku').forEach(e=>e.remove()); if(!P||P.L.length<2||nowEl.hidden) return;
  const ch=P.L.map((it,i)=>`<button type="button" class="pkc${i===P.i?' on':''}" data-pk="${i}">${pkIco(it)} ${esc(pkName(it))}</button>`).join('<span class="pka">›</span>');
  nowTxt.insertAdjacentHTML('afterbegin',`<div class="pku"><span class="pkh">${esc(pkT('here'))}</span>${ch}</div>`); }
nowTxt.addEventListener('click',e=>{ const b=e.target.closest('[data-pk]'); if(!b) return; e.stopPropagation(); const P=PK.last; if(!P) return; const i=+b.dataset.pk, it=P.L[i]; if(!it) return;
  P.i=i; P.t=0; if(PLAY) endPlay(); pkSel(it); pkUnder(P); });
function pkTap(ev){ const t=performance.now(), P=PK.last;
  // ξανά στο ίδιο σημείο: η επόμενη δομή από κάτω
  if(P&&!nowEl.hidden&&t-P.t>360&&t-P.t<8000&&Math.hypot(ev.clientX-P.x,ev.clientY-P.y)<(ev.pointerType==='mouse'?6:18)&&P.L.length>1){
    P.i=(P.i+1)%P.L.length; P.t=t; pkSel(P.L[P.i]); pkUnder(P); if(P.i===1&&window.toast) toast(pkT('deeper'),2200); return true; }
  let it, L;
  if(PKF==='all'){ const h=pick(ev); it=pkFromH(h);
    if(!h&&ev.pointerType!=='mouse'){ L=pkList(ev,true); it=L[0]; }
    if(!it){ PK.last=null; return false; }
    if(!L) L=pkList(ev,false); }
  else { L=pkList(ev,true); it=L[0]; if(!it){ PK.last=null; if(window.toast) toast(pkT('none').replace('{0}',pkT(PKF+'F')),2600); return true; } }
  let i=L.findIndex(x=>x.key===it.key); if(i<0){ L.unshift(it); i=0; }
  PK.last={t,x:ev.clientX,y:ev.clientY,L,i}; pkSel(it); pkUnder(PK.last); return true; }
// «Πάτα σε»: μπάρα με τα συστήματα
const PKGM=(()=>{ const g=new THREE.MeshStandardMaterial({color:0xd89a8c,roughness:0.55,transparent:true,opacity:0.1,depthWrite:false});
  return [g,g,g,musHide,g,g,musGhost,g,musXr,g]; })();
let PKUND=[];   // ό,τι άνοιξε μόνο του το «Άλλα» (π.χ. ένα σύστημα οργάνων) κλείνει πάλι όταν φύγεις
function pkMode(m,quiet){ if(!PKK[m]||(m==='all'&&!PK_ALL)) m=PKDEF; const was=PKF; PKF=m; PK.last=null; tipEl.style.display='none'; pkMenu(false);
  // νέα επιλογή: η κάρτα και η λίστα «Εδώ» της προηγούμενης κατηγορίας κλείνουν, για να δείχνουν πάντα την τρέχουσα
  if(was!==m){ if(typeof ligUnsel==='function') ligUnsel(); nowTxt.querySelectorAll('.pku').forEach(e=>e.remove()); if(!nowEl.hidden) document.getElementById('nowClose').click(); }
  PKUND.forEach(el=>{ if(el.checked) el.click(); }); PKUND=[];
  const ck=(id,und)=>{ const el=typeof id==='string'?document.getElementById(id):id; if(el&&!el.checked){ el.click(); if(und) PKUND.push(el); } };
  if(m==='mus') ck('lyMus'); if(m==='bone') ck('lyBone'); if(m==='nerve'){ ck('lyPN'); ck('lyNerve'); } if(m==='lig'){ ck('lyLig'); ck('lyBone'); }
  if(m==='tend'){ ck('lyMus'); ck('lyTend'); } if(m==='disc') ck('lyBone'); if(m==='derm'){ ck('lySkin'); ck('lyAll',true); }
  if(m[0]==='s'){ ck(sysBox.querySelector(`input[data-sys="${m.slice(1)}"]`),true); if(!orgMesh&&window.toast) toast(tx('ldOrg'),2200); }
  const ghost=PKGHOST(m);
  if(ghost&&!PKGH){ PKGH={mat:musMesh.material,cast:musMesh.castShadow,lab:musLabs.visible,op:skinM.opacity}; musMesh.material=PKGM; musMesh.castShadow=false; musLabs.visible=false; skinM.opacity=Math.min(skinM.opacity,0.12); skinM.transparent=true; skinM.needsUpdate=true; }
  if(!ghost&&PKGH){ musMesh.material=PKGH.mat; musMesh.castShadow=PKGH.cast; musLabs.visible=document.getElementById('lyMus').checked; if(skinM.opacity<=0.12){ skinM.opacity=PKGH.op; skinM.transparent=PKGH.op<0.99; skinM.needsUpdate=true; } PKGH=null; }
  pkRail.querySelectorAll('[data-pkm]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pkm===m)));
  const mo=PKMORE.includes(m); pkMoreB.setAttribute('aria-pressed',String(mo)); pkMoreB.querySelector('.pki').textContent=mo?PKI[m]:'➕'; 
  document.body.classList.toggle('pkon',m!=='all'); if(!quiet&&was!==m&&m!=='all'&&window.toast) toast(pkT('only').replace('{0}',pkT(m+'F')),2400); window.v3dWake&&window.v3dWake(); }
const pkRail=document.createElement('div'); pkRail.className='pkrail'; pkRail.id='pkRail'; pkRail.setAttribute('role','toolbar'); pkRail.setAttribute('aria-label',pkT('h'));
pkRail.innerHTML=`<span class="pkrh">${esc(pkT('h'))}</span>`+[...(PK_ALL?[['all','👆']]:[]),['mus',PKI.mus],['bone',PKI.bone],['nerve',PKI.nerve],['lig',PKI.lig]].map(([k,i])=>`<button type="button" class="pkb" data-pkm="${k}" aria-pressed="${k==='all'}" title="${esc(pkT(k+'T'))}"><span class="pki">${i}</span><span class="pkl">${esc(pkT(k))}</span></button>`).join('');
pkRail.insertAdjacentHTML('beforeend',`<button type="button" class="pkb pkmore" id="pkMore" aria-pressed="false" aria-haspopup="true" aria-expanded="false" title="${esc(pkT('moreT'))}"><span class="pki">➕</span><span class="pkl">${esc(pkT('more'))}</span></button>`+
  `<div class="pkmenu" id="pkMenu" role="menu" hidden><div class="pkmh">${esc(pkT('moreH'))}</div>`+PKMORE.map(k=>`<button type="button" class="pkmi" role="menuitemradio" data-pkm="${k}" aria-pressed="false"><span class="pki">${PKI[k]}</span><span>${esc(pkT(k))}</span></button>`).join('')+`</div>`);
viewerEl.appendChild(pkRail);
const pkMoreB=pkRail.querySelector('#pkMore'), pkMenuEl=pkRail.querySelector('#pkMenu');
function pkMenu(on){ pkMenuEl.hidden=!on; pkMoreB.setAttribute('aria-expanded',String(on)); }
pkRail.addEventListener('click',e=>{ if(e.target.closest('#pkMore')){ pkMenu(pkMenuEl.hidden); return; } const b=e.target.closest('[data-pkm]'); if(!b) return; pkMode(PKF===b.dataset.pkm&&b.dataset.pkm!==PKDEF?PKDEF:b.dataset.pkm); });
document.addEventListener('pointerdown',e=>{ if(!pkMenuEl.hidden&&!pkRail.contains(e.target)) pkMenu(false); },true);
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&!pkMenuEl.hidden){ pkMenu(false); pkMoreB.focus(); } });
window.pkMode=pkMode;
if(PKDEF!=='all') pkMode(PKDEF,true);

/* ================= 13ζ. Ανδρικό ή γυναικείο σώμα ================= */
// Γυναικείο δέρμα (MakeHuman, CC0) και γυναικεία όργανα (Human Reference Atlas, HuBMAP, CC BY 4.0), μέσω open-anatomy-3d,
// προσαρμοσμένα με ομαλή παραμόρφωση στο σύστημα συντεταγμένων αυτού του μοντέλου.
let femGeo=null; const sexBtn=document.getElementById('sexBtn'), sexNote=document.getElementById('sexNote');
async function buildFemSkin(){ if(femGeo) return femGeo; const X=await loadExtra(); const pm=X.meta.parts.find(q=>q[7]==='skinM'), pp=X.meta.parts.find(q=>q[7]==='skinP');
  const nv=pm[4]; if(nv!==SK.geo.attributes.position.count) throw new Error('ασυμφωνία δέρματος');
  const pos=new Float32Array((nv+pp[4])*3); pos.set(X.pos.subarray(pm[3]*3,(pm[3]+nv)*3)); pos.set(X.pos.subarray(pp[3]*3,(pp[3]+pp[4])*3),nv*3);
  const cut=new Uint8Array(nv); X.meta.cut.forEach(i=>cut[i]=1); const I0=SK.geo.index.array, idx=[];
  for(let k=0;k<I0.length;k+=3){ if(cut[I0[k]]||cut[I0[k+1]]||cut[I0[k+2]]) continue; idx.push(I0[k],I0[k+1],I0[k+2]); }   // χωρίς τα ανδρικά έξω γεννητικά
  for(let k=0;k<pp[6];k++) idx.push(X.qi[pp[5]+k]+nv);
  const geo=new THREE.BufferGeometry(); geo.setAttribute('position',new THREE.BufferAttribute(pos,3)); geo.setIndex(idx); geo.computeVertexNormals();
  geo.setAttribute('color',new THREE.BufferAttribute(new Float32Array(pos.length),3)); weigh(geo); trunkLv(geo); geo.computeBoundsTree(); return femGeo=geo; }
async function setSex(s){ if(s===SEX) return; sexBtn.disabled=true; const old=sexBtn.textContent; sexBtn.textContent=tx('loading');
  try{ const geo=s==='F'?await buildFemSkin():SK.geo; SEX=s; skin.geometry=skinOut(geo);
    posA=geo.attributes.position; colA=geo.attributes.color; nrmA=geo.attributes.normal; labelSkin(); keyPoints(); if(curId) show(curId); else paint();
    syncOrgVis(); sexBtn.setAttribute('aria-pressed',s==='F'); sexBtn.textContent=s==='F'?tx('female'):tx('male');
    sexNote.textContent=s==='F'?tx('femBody')+': '+tx('femDesc'):''; }
  catch(e){ sexBtn.textContent=old; sexNote.textContent=tx('femErr')+e.message; }
  sexBtn.disabled=false; }
sexBtn.addEventListener('click',()=>setSex(SEX==='M'?'F':'M').then(()=>{ if(SEX==='F'){ nowEl.hidden=false; nowEl.dataset.idx=-1; document.getElementById('nowAgain').hidden=true; nowTxt.innerHTML='<b>'+tx('femBody')+'</b> · '+tx('femDesc'); } }));
const lyP=document.getElementById('layers'), lnP=document.getElementById('listen');
[[lyP,lnP],[lnP,lyP]].forEach(([a,b])=>a.addEventListener('toggle',()=>{ if(a.open&&innerWidth<760) b.open=false; }));

/* ================= 13δ. Στρώσεις (ξεφλούδισμα) και τομές ================= */
// Στρώσεις ανάτομης (όπως σε άτλαντα ανατομής): 1 επιφανειακοί, 2 μέσοι, 3 εν τω βάθει
const LAYR=[
 [3,/πτερυγοειδής|Βελονογλωσσικός|Υπερωογλωσσικός|Μυς του αναβολέα|Τείνων το τύμπανο|Υποπλεύριοι|Εν τω βάθει εγκάρσιος|Σφιγκτήρας της ουρήθρας|Αρθρικός|φάρυγγα|φαρυγγικός|μεσόστεο|Προσαγωγός του αντίχειρα|Προσαγωγός του μεγάλου|Βραχύς καμπτήρας του μεγάλου|Βραχύς καμπτήρας του μικρού δακτύλου \(ποδιού\)|Αντιθετικός του μικρού δακτύλου \(ποδιού\)|Οπίσθιος κνημιαίος|Μακρός καμπτήρας των δακτύλων|Μακρός καμπτήρας του μεγάλου|Ιγνυακός|Μικρός γλουτιαίος|Έξω θυροειδής|Εν τω βάθει καμπτήρας|Μακρός καμπτήρας του αντίχειρα|Τετράγωνος πρηνιστής|Υπτιαστής|Εκτείνων τον δείκτη|Υποπλάτιος|Λαγονοπλευρικός|Μακρότατος|Ακανθώδης|Ημιακανθώδης (θώρακα|τραχήλου)|Πολυσχιδής|Στροφείς|Μεσακάνθιοι|[Μμ]εσεγκάρσιοι|Κερατοκρικοειδής|Απαγωγός του 5ου μεταταρσίου|ανελκτήρες των πλευρών|οπίσθιος ορθός κεφαλής|λοξός κεφαλής|Τετράγωνος οσφυϊκός|Εγκάρσιος κοιλιακός|Έσω μεσοπλεύριοι|Εσώτατοι|Εγκάρσιος θωρακικός|Διάφραγμα|ψοΐτης|Λαγόνιος|Ηβοκοκκυγικός|Ηβοορθικός|Λαγονοκοκκυγικός|Κοκκυγικός|Στερνοθυρεοειδής|Θυρεοϋοειδής|Γενειοϋοειδής|Γενειογλωσσικός|Υογλωσσικός|Μακρός κεφαλής|Μακρός τραχήλου|ορθός κεφαλής|κρικο|Κρικο|αρυταινοειδής|Θυρεοαρυταινοειδής|Αρυεπιγλωττιδικός|Φωνητικός|υπερώιο|σταφυλής|οφθαλμού|άνω βλεφάρου/],
 [2,/Ημιυμενώδης|Δικέφαλος μηριαίος – βραχεία|Μέσος πλατύς|Βραχύς προσαγωγός|Μέγας προσαγωγός|Ελάχιστος προσαγωγός|Κτενίτης|Μέσος γλουτιαίος|Απιοειδής|δίδυμος|Έσω θυροειδής|Τετράγωνος μηριαίος|Υποκνημίδιος|Πελματικός|Τρίτος περονιαίος|Μακρός εκτείνων τον μεγάλο|Τετράγωνος πελματικός|σκωληκοειδής \(ποδιού\)|Επιπολής καμπτήρας των δακτύλων|Βραχιόνιος$|Κορακοβραχιόνιος|Τρικέφαλος βραχιόνιος – έσω|Μακρός απαγωγός του αντίχειρα|εκτείνων τον αντίχειρα|Αντιθετικός του αντίχειρα|Αντιθετικός του μικρού δακτύλου \(χεριού\)|Σκωληκοειδείς \(χεριού\)|Υπερακάνθιος|Υπακάνθιος|Ελάσσων στρογγύλος|Ελάσσων θωρακικός|Υποκλείδιος|ρομβοειδής|Ανελκτήρας της ωμοπλάτης|οπίσθιος οδοντωτός|Σπληνοειδής|Ημιακανθώδης κεφαλής|Έσω λοξός κοιλιακός|Έξω μεσοπλεύριοι|Στερνοϋοειδής|Ωμοϋοειδής|Διγάστορας|Βελονοϋοειδής|Μυλοϋοειδής|σκαληνός|Βυκανητής/],
 [1,/./]];
const layerByName=n=>{ for(const [l,re] of LAYR) if(re.test(n)) return l; return 1; };
let MLAY=null;
function computeLayers(){ if(!MLAY){ MLAY={info:new Map()}; MUSC.forEach(info=>MLAY.info.set(info,layerByName(info.name))); } return MLAY; }
const IDX0=MU.geo.index.array.slice();
let peel=0;
function applyPeel(){ const ix=MU.geo.index.array; const L=peel>=2?computeLayers():null;
  MUSC.forEach(info=>{ const l=L?L.info.get(info):9, hide=peel>=4||(peel>=2&&l<peel); for(const p of info.parts){ const g=MU.info[p.gi];
      const hd=hide||(MHID&&MHID.has(p)); if(hd) ix.fill(IDX0[g.i0],g.i0,g.i0+g.in); else ix.set(IDX0.subarray(g.i0,g.i0+g.in),g.i0); if(LODM) lodPart(p.gi,hd); } });
  MU.geo.index.needsUpdate=true; if(LODM) LODM.lod.needsUpdate=true; }
// Απλοποιημένα τρίγωνα των μυών (μακρινή θέα): κρύβονται/φαίνονται μαζί με τα κανονικά
let LODM=null;
function lodPart(gi,hd){ const R=LODM.R, s=R[2*gi], c=R[2*gi+1]; if(!c) return; const a=LODM.lod.array; if(hd) a.fill(LODM.I0[s],s,s+c); else a.set(LODM.I0.subarray(s,s+c),s); }
const PEEL=['Όλα ορατά','Χωρίς δέρμα','Χωρίς τους επιφανειακούς μύες','Χωρίς επιφανειακούς και μέσους μύες (εν τω βάθει)','Χωρίς μύες: σκελετός, νεύρα, όργανα'].map(tr);
const peelEl=document.getElementById('peel'), peelTxt=document.getElementById('peelTxt');
peelEl.addEventListener('input',()=>{ peel=+peelEl.value; const sk=document.getElementById('lySkin'), lm=document.getElementById('lyMus');
  if((peel>=1)===sk.checked) sk.click(); if(peel>=1&&!lm.checked) lm.click();
  applyPeel(); peelTxt.textContent=PEEL[peel]+peelList(); });
function peelList(){ if(peel<1||peel>3) return ''; const L=computeLayers(); const lv=peel;   // ποιοι μύες είναι τώρα στην επιφάνεια
  const ns=MUSC.filter(i=>L.info.get(i)===lv).map(i=>i.nm.split(' (')[0]); return ns.length?' · '+tx('surfNow')+' ('+ns.length+'): '+ns.slice(0,14).join(tx('sep'))+(ns.length>14?'…':''):''; }

/* ================= 13δ2. Ανατομή: «Κρύψε» έναν μυ, στρώση, «Δείξε τον», διαμερίσματα ================= */
var MHID=new Set(); const MHST=[];
const mhBar=document.getElementById('mhBar'), mhTxt=document.getElementById('mhTxt'), nowHide=document.getElementById('nowHide'), nowDig=document.getElementById('nowDig');
nowHide.textContent=tx('mhHide'); nowHide.title=tx('mhHideT'); nowDig.textContent=tx('mhDig'); nowDig.title=tx('mhDigT');
document.getElementById('mhUndo').textContent=tx('mhUndo'); document.getElementById('mhAll').textContent=tx('mhAll');
function mhSync(){ applyPeel(); const n=new Set([...MHID].map(p=>p.info)).size; mhBar.hidden=!n; if(n) mhTxt.textContent=tx('mhN',n); }
function mhHide(parts){ parts=parts.filter(p=>!MHID.has(p)); if(!parts.length) return 0; parts.forEach(p=>MHID.add(p)); MHST.push(parts); mhSync(); return parts.length; }
function mhUnhide(info){ let ch=false; info.parts.forEach(p=>{ if(MHID.delete(p)) ch=true; }); if(ch) mhSync(); }
function mhClear(){ if(!MHID.size) return; MHID.clear(); MHST.length=0; mhSync(); }
document.getElementById('mhUndo').onclick=()=>{ const g=MHST.pop(); if(g) g.forEach(p=>MHID.delete(p)); mhSync(); };
document.getElementById('mhAll').onclick=mhClear;
const layerOf=info=>computeLayers().info.get(info)||1;
const sideParts=(info,sg)=>info.parts.filter(p=>!sg||p.sg===sg||p.sg===0);
function mlayChips(info){ const l=layerOf(info), c=compOf(info);
  return `<span class="cx-lay"> · <span class="mlay">${tx('mhLay')}: ${tx('mhL'+l)}</span>`+(c?`<button type="button" class="cmpc" data-c="${c}">${tx('cmpL')}: ${esc(tx('comp')[c][0])}</button>`:'')+'</span>'; }
function mhNowBtns(info){ nowHide.hidden=false; nowDig.hidden=layerOf(info)<2&&!info.parts.some(p=>MHID.has(p)); }
new MutationObserver(()=>{ if(+nowEl.dataset.idx<0||nowEl.hidden){ nowHide.hidden=true; nowDig.hidden=true; } }).observe(nowEl,{attributes:true,attributeFilter:['data-idx','hidden']});
// ποιοι μύες σκεπάζουν έναν μυ: ακτίνες από τις κορυφές του προς τα έξω (κατά την κάθετο), ως 10 cm
function coversOf(info,sg){ const lt=layerOf(info), own=new Set(info.parts), pos=MU.geo.attributes.position, nrm=MU.geo.attributes.normal, bvh=MU.geo.boundsTree, r=new THREE.Ray(), cnt=new Map(); let ns=0;
  sideParts(info,sg).forEach(p=>{ const g=MU.info[p.gi], st=Math.max(1,Math.floor(g.vn/300));
    for(let v=g.v0;v<g.v0+g.vn;v+=st){ r.origin.fromBufferAttribute(pos,v); r.direction.fromBufferAttribute(nrm,v); if(r.direction.lengthSq()<1e-8) continue; r.direction.normalize(); r.origin.addScaledVector(r.direction,0.0015); ns++;
      const hb=BN.geo.boundsTree.raycastFirst(r,THREE.DoubleSide), far=Math.min(0.1,hb?hb.distance:1);
      const seen=new Set(); for(const h of bvh.raycast(r,THREE.DoubleSide)){ if(h.distance>far) continue; const q=partOfFace(h.faceIndex); if(!q||own.has(q)||seen.has(q)||MHID.has(q)) continue; seen.add(q); cnt.set(q,(cnt.get(q)||0)+1); } } });
  return [...cnt].filter(([q,c])=>c>=Math.max(2,ns*0.03)&&(layerOf(q.info)<lt||c>=ns*0.15)).map(([q])=>q); }
nowHide.addEventListener('click',()=>{ const info=MUSC[+nowEl.dataset.idx]; if(!info) return; const sg=+nowEl.dataset.sg||0;
  document.getElementById('nowClose').click(); mhHide(sideParts(info,sg)); mhTxt.textContent=tx('mhN',new Set([...MHID].map(p=>p.info)).size); tipEl.style.display='none'; });
nowDig.addEventListener('click',()=>{ const info=MUSC[+nowEl.dataset.idx]; if(!info) return; const sg=+nowEl.dataset.sg||0;
  ['lySkin'].forEach(i=>{ const el=document.getElementById(i); if(el.checked) el.click(); }); const lm=document.getElementById('lyMus'); if(!lm.checked) lm.click();
  const cv=coversOf(info,sg), n=mhHide(cv), names=[...new Set(cv.map(q=>shortNm(q.info)))];
  const old=nowTxt.querySelector('.mhmsg'); if(old) old.remove();
  nowTxt.insertAdjacentHTML('beforeend',`<br><i class="mhmsg">${n?esc(tx('mhDug',names.length,names.join(tx('sep')))):esc(tx('mhNone'))}</i>`);
  const b=new THREE.Box3(); sideParts(info,sg).forEach(p=>{ const g=MU.info[p.gi], a=MU.geo.attributes.position; for(let v=g.v0;v<g.v0+g.vn;v+=7) b.expandByPoint(new THREE.Vector3().fromBufferAttribute(a,v)); }); if(!b.isEmpty()){ b.expandByScalar(0.03); focusBox(b); }
  sideParts(info,sg).forEach(p=>setMat(p,1)); HOLD=sideParts(info,sg); nowDig.hidden=true; });
// Διαμερίσματα (Moore, Gray's): κλειδί → κανόνας για το ελληνικό όνομα του μυός· κείμενα στο tx('comp')
const COMP=[['armA',/^(Δικέφαλος βραχιόνιος|Βραχιόνιος$|Κορακοβραχιόνιος)/],['armP',/^(Τρικέφαλος βραχιόνιος|Αγκωνιαίος)/],
 ['faA',/^(Στρογγύλος πρηνιστής|Τετράγωνος πρηνιστής|Κερκιδικός καμπτήρας|Μακρός παλαμικός|Ωλένιος καμπτήρας|Επιπολής καμπτήρας των δακτύλων|Εν τω βάθει καμπτήρας των δακτύλων|Μακρός καμπτήρας του αντίχειρα)/],
 ['faP',/^(Βραχιονοκερκιδικός|Μακρός κερκιδικός εκτείνων|Βραχύς κερκιδικός εκτείνων|Ωλένιος εκτείνων|Εκτείνων τους δακτύλους|Εκτείνων τον μικρό|Εκτείνων τον δείκτη|Υπτιαστής|Μακρός απαγωγός του αντίχειρα|Βραχύς εκτείνων τον αντίχειρα|Μακρός εκτείνων τον αντίχειρα)/],
 ['then',/^(Βραχύς απαγωγός του αντίχειρα|Βραχύς καμπτήρας του αντίχειρα|Αντιθετικός του αντίχειρα)/],['hyp',/μικρού δακτύλου \(χεριού\)$/],
 ['rot',/^(Υπερακάνθιος|Υπακάνθιος|Ελάσσων στρογγύλος|Υποπλάτιος)$/],
 ['glu',/^(Μέγας γλουτιαίος|Μέσος γλουτιαίος|Μικρός γλουτιαίος|Τείνων την πλατεία|Απιοειδής|Έσω θυροειδής|Άνω δίδυμος|Κάτω δίδυμος|Τετράγωνος μηριαίος)/],
 ['thA',/^(Ορθός μηριαίος|Έξω πλατύς|Έσω πλατύς|Μέσος πλατύς|Ραπτικός|Λαγόνιος|Μείζων ψοΐτης)/],['thM',/^(Κτενίτης|Μακρός προσαγωγός|Βραχύς προσαγωγός|Μέγας προσαγωγός|Ελάχιστος προσαγωγός|Ισχνός|Έξω θυροειδής)/],
 ['thP',/^(Δικέφαλος μηριαίος|Ημιτενοντώδης|Ημιυμενώδης)/],['lgA',/^(Πρόσθιος κνημιαίος|Μακρός εκτείνων τους δακτύλους|Μακρός εκτείνων τον μεγάλο|Τρίτος περονιαίος)/],
 ['lgL',/^(Μακρός περονιαίος|Βραχύς περονιαίος)/],['lgS',/^(Γαστροκνήμιος|Υποκνημίδιος|Πελματικός)/],['lgD',/^(Ιγνυακός|Οπίσθιος κνημιαίος|Μακρός καμπτήρας των δακτύλων|Μακρός καμπτήρας του μεγάλου)/],
 ['abd',/^(Ορθός κοιλιακός|Έξω λοξός κοιλιακός|Έσω λοξός κοιλιακός|Εγκάρσιος κοιλιακός)/],['ere',/^(Λαγονοπλευρικός|Μακρότατος|Ακανθώδης)/]];
const compOf=info=>{ const c=COMP.find(([,re])=>re.test(info.name)); return c?c[0]:null; };
const compMembers=k=>{ const re=COMP.find(c=>c[0]===k)[1]; return MUSC.filter(i=>re.test(i.name)); };
const compByName=v=>{ const c=COMP.find(([k])=>tx('comp')[k][0].toLowerCase()===v)||(v.length>4&&COMP.find(([k])=>tx('comp')[k][0].toLowerCase().includes(v))); return c?c[0]:null; };
document.getElementById('musList').insertAdjacentHTML('beforeend',COMP.map(([k])=>`<option value="${esc(tx('comp')[k][0])}"></option>`).join(''));
function compShow(k){ const T=tx('comp')[k], M=compMembers(k); if(!M.length) return; if(PLAY) endPlay(); holdClear(); orgUnpick(); clearAttach(); if(typeof nervCur!=='undefined'&&nervCur) nervClear();
  M.forEach(i=>mhUnhide(i)); const lm=document.getElementById('lyMus'); if(!lm.checked) lm.click(); const sk=document.getElementById('lySkin'); if(sk.checked) sk.click();
  musLabs.clear(); HOLD=[]; const b=new THREE.Box3();
  M.forEach(i=>{ i.parts.forEach(p=>{ if(p.sg>=0){ setMat(p,1); HOLD.push(p); b.expandByPoint(p.c); } }); const p=i.parts.find(q=>q.sg>0)||i.parts[0]; musLabs.add(mkLabel(shortNm(i),'dim mus',p.c)); });
  if(!b.isEmpty()){ b.expandByScalar(0.08); focusBox(b); }
  nowEl.hidden=false; nowEl.dataset.idx=-1; document.getElementById('nowAgain').hidden=true;
  nowTxt.innerHTML=`<b>${esc(T[0])}</b> · ${esc(T[1])} · ${esc(T[2])}<br><span class="mlay">${tx('cmpMem')} (${M.length})</span> ${M.map(i=>esc(shortNm(i))).join(tx('sep'))}`;
  if(voiceOn&&!LN) say([T[0]+'.',T[1]+'.',T[2]+'.']); }
nowTxt.addEventListener('click',e=>{ const b=e.target.closest('.cmpc'); if(b){ e.stopPropagation(); compShow(b.dataset.c); } });

// Τομές: επίπεδο αποκοπής με «γεμισμένη» επιφάνεια ανά ιστό (τεχνική stencil), όπως σε αξονική ή μαγνητική
const clipPlane=new THREE.Plane(new THREE.Vector3(0,-1,0),1.2), CLIPS=[clipPlane]; let clipOn=false;
const CAPS=[['skin',0xe9d49b],['mus',0xb3483d],['org',0xd98b8b],['bone',0xf4ecd8]];
const capGroup=new THREE.Group(); scene.add(capGroup); const capPlanes=[], stMeshes=[];
const stBase={depthWrite:false, depthTest:false, colorWrite:false, stencilWrite:true, stencilFunc:THREE.AlwaysStencilFunc, clippingPlanes:CLIPS};
const stBack=new THREE.MeshBasicMaterial({...stBase, side:THREE.BackSide, stencilFail:THREE.IncrementWrapStencilOp, stencilZFail:THREE.IncrementWrapStencilOp, stencilZPass:THREE.IncrementWrapStencilOp});
const stFront=new THREE.MeshBasicMaterial({...stBase, side:THREE.FrontSide, stencilFail:THREE.DecrementWrapStencilOp, stencilZFail:THREE.DecrementWrapStencilOp, stencilZPass:THREE.DecrementWrapStencilOp});
const stInv=new THREE.MeshBasicMaterial({...stBase, side:THREE.BackSide, stencilFail:THREE.InvertStencilOp, stencilZFail:THREE.InvertStencilOp, stencilZPass:THREE.InvertStencilOp}); // το δέρμα είναι λεπτό κέλυφος: μετράμε μόνο τις πίσω όψεις
const stNone=new THREE.MeshBasicMaterial({visible:false});
function srcOf(k){ return k==='skin'?skin:k==='mus'?musMesh:k==='bone'?boneMesh:orgMesh; }
function visOf(k){ return k==='skin'?G.skin.visible:k==='mus'?G.mus.visible:k==='bone'?G.bone.visible:!!orgMesh&&orgMesh.visible!==false&&sysM.some(m=>m.visible); }
// Υφή στις επιφάνειες της τομής (χωρίς εικόνες): λόβια λίπους, δέσμες μυϊκών ινών, σπογγώδες οστό. Και χρώματα «όπως σε MRI T1» ή «όπως σε CT».
const capU={mode:{value:0}}; let capMode=0;
const CAP_GLSL=`
float h3(vec3 p){ p=fract(p*0.3183099+0.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
float cell(vec3 p){ float v=n3(p); return abs(v-0.5)*2.0; } // φτηνό «κελί»: απόσταση από το μέσο του θορύβου (χωρίς βρόχους)
vec3 capCol(vec3 c, vec3 p, float k, float mode){ // k: 0 λίπος, 1 μυς, 2 όργανο, 3 σπογγώδες οστό, 4 περιτονία, 5 φλοιός, 6 δέρμα
  float a=n3(p*90.0), b=n3(p*420.0);
  if(k<0.5){ float l=cell(p*330.0); c*=0.97+0.04*smoothstep(0.1,0.6,l)+0.03*(a-0.5); c=mix(c*0.95,c,smoothstep(0.02,0.06,l)); }          // λόβια λίπους με λεπτά διαφράγματα
  else if(k<1.5){ float f=cell(p*vec3(520.0,520.0,520.0)); c*=0.92+0.1*smoothstep(0.05,0.7,f)+0.06*(a-0.5)+0.02*(b-0.5); c=mix(mix(c,vec3(0.85,0.72,0.66),0.18),c,smoothstep(0.002,0.008,abs(n3(p*240.0)-0.5))); } // δεσμίδες και λεπτό περιμύιο
  else if(k<2.5){ c*=0.85+0.25*a; }
  else if(k<3.5){ float t=cell(p*300.0); c*=0.88+0.16*smoothstep(0.25,0.55,t)+0.03*(b-0.5); }                                             // σπογγώδες: δοκίδες
  else if(k<4.5){ c*=0.95+0.08*(a-0.5); }
  else if(k<5.5){ c*=0.97+0.05*(b-0.5); }
  else if(k<6.5){ c*=0.92+0.12*(a-0.5); }
  else { float t=cell(p*380.0); c*=0.9+0.14*smoothstep(0.15,0.6,t); }                                                                  // πνεύμονας: κυψελίδες
  if(mode>0.5){ float g;
    if(mode<1.5) g=k<0.5?0.9:k<1.5?0.32:k<2.5?0.45:k<3.5?0.8:k<4.5?0.6:k<5.5?0.06:k<6.5?0.5:0.05;   // MRI T1: λίπος και μυελός φωτεινά, μυς σκούρος, φλοιός μαύρος
    else g=k<0.5?0.2:k<1.5?0.46:k<2.5?0.5:k<3.5?0.78:k<4.5?0.4:k<5.5?0.98:k<6.5?0.48:0.04;          // CT: φλοιός λευκός, λίπος σκούρο
    float tx=k<0.5?cell(p*330.0):k<1.5?cell(p*520.0):k<3.5&&k>2.5?cell(p*300.0):k>6.5?cell(p*380.0)*2.0:0.5;
    c=vec3(pow(clamp(g*(0.9+0.14*(tx-0.5)+0.12*(a-0.5)+0.08*(b-0.5)),0.0,1.0),2.2)); } // γκρι σε γραμμικό χώρο, ώστε να βγαίνει σωστή αντίθεση
  return c; }`;
function capTex(m,k){ m.onBeforeCompile=sh=>{ sh.uniforms.capMode=capU.mode; sh.uniforms.capK={value:k};
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vCW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvCW=(modelMatrix*vec4(position,1.0)).xyz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vCW; uniform float capMode; uniform float capK;'+CAP_GLSL).replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=capCol(diffuseColor.rgb,vCW,capK,capMode);'); };
  m.customProgramCacheKey=()=>'cap'+k; }
function buildCaps(){ CAPS.forEach(([k,col],i)=>{ if(stMeshes[i]) return; const src=srcOf(k); if(!src) return;
    const ms=(k==='skin'?[stInv]:[stBack,stFront]).map((m,j)=>{ const s=new THREE.SkinnedMesh(capGeo(src),m); s.frustumCulled=false; s.bind(skeleton,src.bindMatrix); s.renderOrder=20+i*3+j; s.userData.src=src; s.userData.mat=m; capGroup.add(s); return s; });
    const pm=new THREE.MeshStandardMaterial({color:col, roughness:0.85, metalness:0, side:THREE.DoubleSide, stencilWrite:true, stencilRef:0, stencilFunc:THREE.NotEqualStencilFunc, stencilFail:THREE.ReplaceStencilOp, stencilZFail:THREE.ReplaceStencilOp, stencilZPass:THREE.ReplaceStencilOp, polygonOffset:true, polygonOffsetFactor:-1});
    capTex(pm,i);
    const po=new THREE.Mesh(new THREE.PlaneGeometry(3,3),pm); po.renderOrder=22+i*3; po.onAfterRender=r=>r.clearStencil(); capGroup.add(po);
    stMeshes[i]=ms; capPlanes[i]=po; }); }
const capGeo=src=>src.geometry.userData.full||src.geometry;
function syncCaps(){ CAPS.forEach(([k],i)=>{ const ms=stMeshes[i]; if(!ms) return; const on=clipOn&&visOf(k);
    ms.forEach(s=>{ s.visible=on; { const g=capGeo(s.userData.src); if(s.geometry!==g) s.geometry=g; } const sm=s.userData.src.material; if(on&&Array.isArray(sm)) s.material=sm.map(m=>m.visible===false?stNone:s.userData.mat); });
    const po=capPlanes[i]; po.visible=on; clipPlane.coplanarPoint(po.position); po.lookAt(po.position.clone().sub(clipPlane.normal)); }); }
function applyClip(){ scene.traverse(o=>{ if(!o.material||o.parent===capGroup||o===ground||o===secLine||o===secFill) return; (Array.isArray(o.material)?o.material:[o.material]).forEach(m=>{ const want=clipOn?CLIPS:null; if(m.clippingPlanes!==want){ m.clippingPlanes=want; m.needsUpdate=true; } }); }); }
renderer.localClippingEnabled=true;
const secMode=document.getElementById('secMode'), secPos=document.getElementById('secPos'), secFlip=document.getElementById('secFlip'), secTxt=document.getElementById('secTxt');
const SEC={ax:{n:[0,-1,0],min:0.02,max:1.72,def:1.25,nm:'Εγκάρσια (οριζόντια)'}, sag:{n:[-1,0,0],min:-0.3,max:0.3,def:0.0,nm:'Οβελιαία (μέση γραμμή = 0)'}, cor:{n:[0,0,-1],min:-0.16,max:0.16,def:0.0,nm:'Μετωπιαία'}};
Object.values(SEC).forEach(x=>{ x.nm=tr(x.nm); });
function levelName(y){ const l=LV.find(l=>y<=l.top&&y>=l.bot); return l?tx('axVert',GR(l.id)):(y<0.976&&y>0.86?tx('axSac'):''); }
function updClip(){ const m=secMode.value; clipOn=m!=='off'; secPos.disabled=!clipOn; secFlip.disabled=!clipOn;
  if(clipOn){ buildCaps(); if(!orgMesh&&!orgLoading) loadOrgans().then(()=>{ if(clipOn) secOutline(); }); const s=SEC[m]; const t=+secPos.value/1000, v=s.min+(s.max-s.min)*t, f=secFlip.checked?-1:1;
    clipPlane.normal.set(...s.n).multiplyScalar(f); clipPlane.constant=-clipPlane.normal.dot(new THREE.Vector3(m==='sag'?v:0,m==='ax'?v:0,m==='cor'?v:0));
    let txt=s.nm+' · '; if(m==='ax'){ const lv=levelName(v); txt+=tx('axH',Math.round(v*100))+(lv?' ('+lv+')':''); }
    else { const mm=Math.round(Math.abs(v)*1000); txt+=(m==='sag'?(Math.abs(v)<0.004?tx('midline'):tx(v>0?'leftMm':'rightMm',mm)):tx(v>=0?'frontMm':'backMm',mm)); }
    const cut=cutMuscles(m,v); secTxt.textContent=txt+(cut.length?' · '+tx('musCut')+' ('+cut.length+'): '+cut.slice(0,16).join(tx('sep'))+(cut.length>16?'…':''):''); }
  else secTxt.textContent='';
  applyClip(); syncCaps(); if(typeof secOutline==='function') secOutline(); }

// Περίγραμμα κάθε μυός πάνω στην τομή (σαν περιτονία) και το όνομά του, ώστε να ξεχωρίζουν οι μύες μεταξύ τους
const secLine=new THREE.LineSegments(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:0xf6e9dc,transparent:true,opacity:0.9,depthWrite:false}));
secLine.renderOrder=40; secLine.frustumCulled=false; secLine.visible=false; scene.add(secLine);
const secLabs=new THREE.Group(); G.lab.add(secLabs); let secOT=0;
// Εικόνα της τομής (όπως σε MRI): κάθε μυς γεμίζει από το δικό του περίγραμμα και «φουσκώνει» λίγα mm ώστε οι μύες να ακουμπούν μεταξύ τους με λεπτές περιτονίες.
// Το υποδόριο λίπος μένει μόνο κάτω από το δέρμα, και τα οστά/όργανα δεν καλύπτονται. Δουλεύει σε κάθε ύψος και επίπεδο, και όταν το πλέγμα ενός μυός δεν είναι κλειστό.
const secTex=new THREE.DataTexture(new Uint8Array(4),1,1); secTex.colorSpace=THREE.SRGBColorSpace; secTex.magFilter=secTex.minFilter=THREE.LinearFilter;
const secTis={value:null};
const secFillM=new THREE.MeshStandardMaterial({map:secTex,alphaTest:0.5,roughness:0.85,metalness:0,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2});
secFillM.onBeforeCompile=sh=>{ sh.uniforms.capMode=capU.mode; sh.uniforms.tTis=secTis;
  sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vCW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvCW=(modelMatrix*vec4(position,1.0)).xyz;');
  sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vCW; uniform float capMode; uniform sampler2D tTis;'+CAP_GLSL).replace('#include <color_fragment>','#include <color_fragment>\n{ float tk=floor(texture2D(tTis,vMapUv).r*255.0+0.5); diffuseColor.rgb=capCol(diffuseColor.rgb,vCW,tk,capMode); }'); };
secFillM.customProgramCacheKey=()=>'secimg';
const secFill=new THREE.Mesh(new THREE.BufferGeometry(),secFillM); secFill.renderOrder=39; secFill.frustumCulled=false; secFill.visible=false; scene.add(secFill);
const SECMC=new THREE.Color(0xb3483d), _hc=new THREE.Color();
const nameHue=t=>{ let h=0; for(let i=0;i<t.length;i++) h=(h*31+t.charCodeAt(i))|0; return ((h>>>0)%1000)/1000; };
function secLoops(seg){ // seg: [x0,y0,x1,y1,...] στο επίπεδο → κλειστοί βρόχοι (ενώνει και ανοιχτές αλυσίδες, γιατί πολλά πλέγματα μυών δεν είναι κλειστά)
  const Q=2e4, K=(x,y)=>Math.round(x*Q)+','+Math.round(y*Q), adj=new Map(), n=seg.length/4, used=new Uint8Array(n);
  for(let i=0;i<n;i++){ for(const e of [0,1]){ const k=K(seg[i*4+e*2],seg[i*4+e*2+1]); let a=adj.get(k); if(!a) adj.set(k,a=[]); a.push(i*2+e); } }
  const walk=(L)=>{ for(let g=0;g<n;g++){ const last=L[L.length-1], cand=adj.get(K(last[0],last[1]))||[]; let nx=-1; for(const c of cand){ if(!used[c>>1]){ nx=c; break; } } if(nx<0) return;
      const si=nx>>1, o=1-(nx&1); used[si]=1; L.push([seg[si*4+o*2],seg[si*4+o*2+1]]); } };
  const ch=[]; for(let i=0;i<n;i++){ if(used[i]) continue; used[i]=1; const L=[[seg[i*4],seg[i*4+1]],[seg[i*4+2],seg[i*4+3]]]; walk(L); L.reverse(); walk(L); ch.push(L); }
  const len=L=>{ let s=0; for(let i=1;i<L.length;i++) s+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]); return s; };
  const gap=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1]), closed=L=>gap(L[0],L[L.length-1])<1e-4;
  // ενώνουμε ανοιχτές αλυσίδες με την πιο κοντινή άκρη άλλης αλυσίδας (έως 6 mm)
  let open=ch.filter(L=>!closed(L)); const out=ch.filter(closed);
  while(open.length){ const L=open.pop(); for(let guard=0;guard<200&&open.length;guard++){ const e=L[L.length-1]; let best=-1,bd=0.006,rev=false;
      open.forEach((M,j)=>{ const d0=gap(e,M[0]), d1=gap(e,M[M.length-1]); if(d0<bd){ bd=d0; best=j; rev=false; } if(d1<bd){ bd=d1; best=j; rev=true; } });
      if(best<0||gap(e,L[0])<bd) break; const M=open.splice(best,1)[0]; if(rev) M.reverse(); for(const q of M) L.push(q); }
    const g=gap(L[0],L[L.length-1]), pl=len(L); if(pl>0.01&&(g<0.015||g<pl*0.3)) out.push(L); }
  return out.filter(L=>L.length>=4); }

function cutUV(geo,n,c,O,U,V,out,t0=0,t1){ const P=geo.attributes.position.array, ix=geo.index&&geo.index.array, cnt=t1??(ix?ix.length:P.length/3), nx=n.x,ny=n.y,nz=n.z;
  const ox=O.x,oy=O.y,oz=O.z, q=[0,0,0,0,0,0]; let k;
  const ed=(a,b,da,db)=>{ const t=da/(da-db), x=P[a]+(P[b]-P[a])*t-ox, y=P[a+1]+(P[b+1]-P[a+1])*t-oy, z=P[a+2]+(P[b+2]-P[a+2])*t-oz; q[k++]=x*U.x+y*U.y+z*U.z; q[k++]=x*V.x+y*V.y+z*V.z; };
  for(let t=t0;t<cnt;t+=3){ const a=(ix?ix[t]:t)*3, b=(ix?ix[t+1]:t+1)*3, e=(ix?ix[t+2]:t+2)*3;
    const da=nx*P[a]+ny*P[a+1]+nz*P[a+2]+c, db=nx*P[b]+ny*P[b+1]+nz*P[b+2]+c, dc=nx*P[e]+ny*P[e+1]+nz*P[e+2]+c;
    if((da>0&&db>0&&dc>0)||(da<0&&db<0&&dc<0)||a===b) continue; k=0;
    if((da>0)!==(db>0)) ed(a,b,da,db); if((db>0)!==(dc>0)) ed(b,e,db,dc); if(k<4&&(dc>0)!==(da>0)) ed(e,a,dc,da); if(k>=4) out.push(q[0],q[1],q[2],q[3]); }
  return out; }
function rasLoop(L,buf,W,H,u0,v0,cs,val){ // γέμισμα βρόχου (even-odd) στο πλέγμα
  const X=L.map(q=>(q[0]-u0)/cs), Y=L.map(q=>(q[1]-v0)/cs); let y0=1e9,y1=-1e9; Y.forEach(y=>{ if(y<y0) y0=y; if(y>y1) y1=y; });
  const xs=[], m=L.length; for(let r=Math.max(0,Math.floor(y0)); r<=Math.min(H-1,Math.ceil(y1)); r++){ const yc=r+0.5; xs.length=0;
    for(let i=0,j=m-1;i<m;j=i++){ const ya=Y[j], yb=Y[i]; if((ya<=yc)!==(yb<=yc)) xs.push(X[j]+(yc-ya)/(yb-ya)*(X[i]-X[j])); }
    xs.sort((p,q)=>p-q); for(let i=0;i+1<xs.length;i+=2){ const x0=Math.max(0,Math.ceil(xs[i]-0.5)), x1=Math.min(W-1,Math.floor(xs[i+1]-0.5)); for(let x=x0;x<=x1;x++) buf[r*W+x]=val; } } }
function rasSegs(sg,buf,W,H,u0,v0,cs,val=1){ // even-odd με όλα τα τμήματα μαζί (όπως το stencil): σωστό για πολλούς κλειστούς βρόχους χωρίς να τους ενώσουμε
  const rows=Array.from({length:H},()=>[]);
  for(let i=0;i<sg.length;i+=4){ const xa=(sg[i]-u0)/cs, ya=(sg[i+1]-v0)/cs, xb=(sg[i+2]-u0)/cs, yb=(sg[i+3]-v0)/cs; if(ya===yb) continue;
    const r0=Math.max(0,Math.ceil(Math.min(ya,yb)-0.5)), r1=Math.min(H-1,Math.floor(Math.max(ya,yb)-0.5));
    for(let r=r0;r<=r1;r++){ const yc=r+0.5; if((ya<=yc)!==(yb<=yc)) rows[r].push(xa+(yc-ya)/(yb-ya)*(xb-xa)); } }
  rows.forEach((xs,r)=>{ xs.sort((p,q)=>p-q); for(let i=0;i+1<xs.length;i+=2){ const x0=Math.max(0,Math.ceil(xs[i]-0.5)), x1=Math.min(W-1,Math.floor(xs[i+1]-0.5)); for(let x=x0;x<=x1;x++) buf[r*W+x]=val; } }); }
function bodyMask(sg,W,H,u0,v0,cs){ // εσωτερικό του δέρματος: «τοίχος» από τα τμήματα του δέρματος και γέμισμα από έξω (αντέχει και σε μικρά ανοίγματα του πλέγματος)
  const N=W*H, wall=new Uint8Array(N), T=2;
  for(let i=0;i<sg.length;i+=4){ const xa=(sg[i]-u0)/cs, ya=(sg[i+1]-v0)/cs, xb=(sg[i+2]-u0)/cs, yb=(sg[i+3]-v0)/cs, st=Math.ceil(Math.max(Math.abs(xb-xa),Math.abs(yb-ya)))+1;
    for(let k=0;k<=st;k++){ const x=Math.round(xa+(xb-xa)*k/st), y=Math.round(ya+(yb-ya)*k/st); for(let dy=-T;dy<=T;dy++) for(let dx=-T;dx<=T;dx++){ const X=x+dx, Y=y+dy; if(X>=0&&Y>=0&&X<W&&Y<H) wall[Y*W+X]=1; } } }
  const out=new Uint8Array(N), q=[]; const push=i=>{ if(!wall[i]&&!out[i]){ out[i]=1; q.push(i); } };
  for(let x=0;x<W;x++){ push(x); push((H-1)*W+x); } for(let y=0;y<H;y++){ push(y*W); push(y*W+W-1); }
  while(q.length){ const i=q.pop(), x=i%W; if(x>0) push(i-1); if(x<W-1) push(i+1); if(i>=W) push(i-W); if(i<N-W) push(i+W); }
  const body=new Uint8Array(N); for(let i=0;i<N;i++) body[i]=out[i]?0:1; return body; }
function distIn(seed,pass,W,H,maxD){ // ευκλείδεια απόσταση (σε px) από τα seed μέσα στα pass, έως maxD
  const N=W*H, d=new Float32Array(N).fill(1e9), src=new Int32Array(N), NB=[1,-1,W,-W,W+1,W-1,-W+1,-W-1]; let q=[];
  for(let i=0;i<N;i++) if(seed[i]){ d[i]=0; src[i]=i; q.push(i); }
  for(let s=0; s<maxD*1.5+2 && q.length; s++){ const nq=[]; for(const i of q) for(const o of NB){ const j=i+o; if(j<0||j>=N||!pass[j]||d[j]<1e9) continue; const k=src[i], dx=j%W-k%W, dy=((j/W)|0)-((k/W)|0), e=Math.sqrt(dx*dx+dy*dy); if(e>maxD) continue; d[j]=e; src[j]=k; nq.push(j); } q=nq; }
  return d; }
// Χρώματα οργάνων στην τομή (όπως σε ανατομική τομή): πνεύμονας ροζ-γκρι σπογγώδης, ήπαρ καφέ, καρδιά σκούρο κόκκινο, αγγεία με αίμα
const ORGC=[[150,40,36],[92,52,78],[140,44,48],[214,196,184],[214,184,176],[178,118,92],[204,160,110],[150,64,80],[232,226,210]];
const orgCol=i=>{ const p=ORG[i]; if(p.mi===10) return [222,168,170]; if(/Ήπαρ/.test(p.name)) return [128,58,44]; if(/Σπλήνας/.test(p.name)) return [120,40,60]; if(/Νεφρ/.test(p.name)) return [150,70,60]; return ORGC[p.sys]||[200,150,140]; };
// Ιστοί της εικόνας: 0 τίποτα, 1 λίπος, 2 μυς, 3 σπογγώδες οστό, 4 περιτονία, 5 φλοιός οστού, 6 δέρμα (ίδιοι κωδικοί με το capCol)
const TISK={fat:0,mus:1,bone:3,fas:4,cor:5,skn:6};
function secImage(SG,n,c,O,U,V,fine){ const t0=performance.now();
  const SKS=G.skin.visible?cutUV(SK.geo,n,c,O,U,V,[]):[], BS=G.bone.visible?cutUV(BN.geo,n,c,O,U,V,[]):[], OG=[];
  if(orgMesh){ const g=orgMesh.geometry, ord=ORG.map((p,i)=>i).sort((a,b)=>(ORG[a].mi===10?-1:ORG[a].sys<2?1:0)-(ORG[b].mi===10?-1:ORG[b].sys<2?1:0)); // πρώτα πνεύμονες, στο τέλος τα αγγεία
    ord.forEach(i=>{ const gr=g.groups[i]; if(ORG[i].mi===11&&SEX!=='F'||ORG[i].mi===12&&SEX!=='M') return; const sg=cutUV(g,n,c,O,U,V,[],gr.start,gr.start+gr.count); if(sg.length) OG.push([i,sg]); }); }
  let u0=1e9,v0=1e9,u1=-1e9,v1=-1e9; const ext=s=>{ for(let i=0;i<s.length;i+=2){ const u=s[i],v=s[i+1]; if(u<u0)u0=u; if(u>u1)u1=u; if(v<v0)v0=v; if(v>v1)v1=v; } };
  SG.forEach(s=>ext(s)); ext(SKS); ext(BS); if(u1<=u0) return null;
  const MAXP=fine?(COARSE?1700:2600):(COARSE?640:1024), cs=Math.max(fine?(COARSE?0.0005:0.00035):(COARSE?0.0008:0.00055),Math.max(u1-u0,v1-v0)/MAXP); u0-=cs*6; v0-=cs*6;
  const W=Math.ceil((u1-u0)/cs)+12, H=Math.ceil((v1-v0)/cs)+12, N=W*H;
  const bone=new Uint8Array(N), org=new Uint8Array(N), lab=new Int32Array(N); let body; if(SKS.length) body=bodyMask(SKS,W,H,u0,v0,cs); else { body=new Uint8Array(N); body.fill(1); }
  if(BS.length) rasSegs(BS,bone,W,H,u0,v0,cs); const orgL=new Int16Array(N); OG.forEach(([i,sg])=>rasSegs(sg,orgL,W,H,u0,v0,cs,i+1)); for(let i=0;i<N;i++) if(orgL[i]&&!bone[i]) org[i]=1;
  const names=[], nIx=new Map(); const keyN=[]; [...SG.keys()].forEach(gi=>{ const pt=GROUP2PART[gi], nm=pt.info.name, ky=nm+'|'+pt.sg; let j=nIx.get(ky); if(j==null){ j=names.length; names.push(nm); keyN.push(ky); nIx.set(ky,j); } secLoops(SG.get(gi)).forEach(L=>rasLoop(L,lab,W,H,u0,v0,cs,j+1)); }); // ένας μυς = μία περιοχή, ακόμη κι αν έχει πολλά κομμάτια
  for(let i=0;i<N;i++){ if(bone[i]||org[i]) lab[i]=0; if(!SKS.length&&!lab[i]&&!bone[i]) body[i]=0; }
  // απόσταση από το δέρμα: δέρμα ~1,5 mm, υποδόριο λίπος ~7 mm όπου οι μύες δεν «φουσκώνουν»
  const outM=new Uint8Array(N); for(let i=0;i<N;i++) outM[i]=body[i]?0:1;
  const S=0.007/cs, R=0.014/cs, dO=distIn(outM,body,W,H,S+2);
  // «φούσκωμα» των μυών μέχρι R στο ελεύθερο εσωτερικό (όχι σε οστά, όργανα, υποδόριο)
  { const NB=[1,-1,W,-W,W+1,W-1,-W+1,-W-1], src=new Int32Array(N); let q=[]; for(let i=0;i<N;i++) if(lab[i]){ src[i]=i; q.push(i); }
    for(let s=0; s<R*1.5+2 && q.length; s++){ const nq=[]; for(const i of q){ const L=lab[i]; for(const o of NB){ const j=i+o; if(j<0||j>=N||lab[j]||bone[j]||org[j]||!body[j]||dO[j]<S) continue; const k=src[i], dx=j%W-k%W, dy=((j/W)|0)-((k/W)|0); if(dx*dx+dy*dy>R*R) continue; lab[j]=L; src[j]=k; nq.push(j); } } q=nq; } }
  // πνεύμονες (δεν υπάρχουν ως πλέγμα): το ελεύθερο βαθύ εσωτερικό του θώρακα, από Θ1 έως Θ10, μέσα στο πλάτος του θωρακικού κλωβού
  const lung=new Uint8Array(N); { const T1=LV.find(l=>l.id==='T1'), T10=LV.find(l=>l.id==='T10'); if(T1&&T10){ const yT=T1.top+0.01, yB=T10.bot, dm=0.012/cs;
    for(let i=0;i<N;i++){ if(!body[i]||lab[i]||bone[i]||org[i]||dO[i]<dm) continue; const u=u0+(i%W+0.5)*cs, v=v0+(((i/W)|0)+0.5)*cs, x=O.x+U.x*u+V.x*v, y=O.y+U.y*u+V.y*v;
      if(y<yT&&y>yB&&Math.abs(x)<0.165) lung[i]=1; } } }
  // φλοιός οστού: τα πρώτα ~1,5 mm από την άκρη του οστού
  const nonB=new Uint8Array(N); for(let i=0;i<N;i++) nonB[i]=bone[i]?0:1; const CT=Math.max(1.5,0.002/cs), dB=distIn(nonB,bone,W,H,CT+1);
  const col=names.map(nm=>{ _hc.copy(SECMC).offsetHSL((nameHue(nm)-0.5)*0.05,(nameHue(nm+'s')-0.5)*0.25,(nameHue(nm+'l')-0.5)*0.12); const h=_hc.getHex(); return [h>>16&255,h>>8&255,h&255]; });
  const C={fat:[232,203,128],fas:[236,222,208],cor:[250,248,240],bone:[204,138,102],skn:[206,150,122]};
  const img=new Uint8Array(N*4), tis=new Uint8Array(N), SK1=Math.max(1,0.0015/cs);
  for(let i=0;i<N;i++){ const o=i*4; let cc, t;
    if(org[i]){ const oc=orgCol(orgL[i]-1); img[o]=oc[0]; img[o+1]=oc[1]; img[o+2]=oc[2]; img[o+3]=255; tis[i]=ORG[orgL[i]-1].mi===10?7:2; continue; }
    if(!body[i]&&!bone[i]&&!lab[i]){ cc=C.fat; t=0; img[o]=cc[0]; img[o+1]=cc[1]; img[o+2]=cc[2]; img[o+3]=0; tis[i]=0; continue; }
    if(bone[i]){ if(dB[i]<=CT){ cc=C.cor; t=TISK.cor; } else { cc=C.bone; t=TISK.bone; } }
    else if(lab[i]){ const L=lab[i], x=i%W; let edge=false; if(x>0&&x<W-1&&i>=W&&i<N-W){ for(let k=0;k<4;k++){ const l2=lab[i+[1,-1,W,-W][k]]; if(l2&&l2!==L){ edge=true; break; } } }
      if(edge){ cc=C.fas; t=TISK.fas; } else { cc=col[L-1]; t=TISK.mus; } }
    else if(lung[i]){ cc=[222,168,170]; t=7; }
    else if(dO[i]<=SK1){ cc=C.skn; t=TISK.skn; } else { cc=C.fat; t=TISK.fat; }
    img[o]=cc[0]; img[o+1]=cc[1]; img[o+2]=cc[2]; img[o+3]=255; tis[i]=t; }
  { const b=new Uint8Array(img); for(let y=1;y<H-1;y++) for(let x=1;x<W-1;x++){ const i=y*W+x; if(!img[i*4+3]) continue; for(let ch=0;ch<3;ch++){ let sm=0,w=0; for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++){ const j=(i+dy*W+dx)*4; if(!img[j+3]) continue; const k=(dx||dy)?1:4; sm+=img[j+ch]*k; w+=k; } b[i*4+ch]=sm/w; } } img.set(b); }
  { const A=new Uint8Array(N); for(let i=0;i<N;i++) A[i]=img[i*4+3]; for(let y=1;y<H-1;y++) for(let x=1;x<W-1;x++){ const i=y*W+x; img[i*4+3]=(A[i]*4+A[i-1]*2+A[i+1]*2+A[i-W]*2+A[i+W]*2+A[i-W-1]+A[i-W+1]+A[i+W-1]+A[i+W+1])/16; } } // απαλές (anti-aliased) άκρες και περίγραμμα σώματος
  // θέση ονόματος: το «πιο εσωτερικό» σημείο κάθε μυός (μέγιστη απόσταση από το όριό του), όχι το κέντρο του περιγράμματος που μπορεί να πέσει έξω από τον μυ (π.χ. ημισεληνοειδής μικρός γλουτιαίος πάνω στο λαγόνιο)
  const lp={}; { const D=new Float32Array(N), INF=1e9; for(let i=0;i<N;i++){ const L=lab[i], x=i%W; D[i]=(!L||x===0||x===W-1||i<W||i>=N-W||lab[i-1]!==L||lab[i+1]!==L||lab[i-W]!==L||lab[i+W]!==L)?0:INF; }
    for(let i=W+1;i<N;i++){ if(D[i]) D[i]=Math.min(D[i],D[i-1]+1,D[i-W]+1,D[i-W-1]+1.414,D[i-W+1]+1.414); }
    for(let i=N-W-2;i>=0;i--){ if(D[i]) D[i]=Math.min(D[i],D[i+1]+1,D[i+W]+1,D[i+W+1]+1.414,D[i+W-1]+1.414); }
    const best=new Float32Array(names.length), bi=new Int32Array(names.length).fill(-1); for(let i=0;i<N;i++){ const L=lab[i]; if(L&&D[i]>best[L-1]){ best[L-1]=D[i]; bi[L-1]=i; } }
    keyN.forEach((k,j)=>{ if(bi[j]>=0) lp[k]=[u0+(bi[j]%W+0.5)*cs, v0+(((bi[j]/W)|0)+0.5)*cs, best[j]*cs]; }); }
  return {img,tis,W,H,u0,v0,cs,lp,ms:Math.round(performance.now()-t0)}; }

let secFT=0; function secOutline(){ clearTimeout(secOT); clearTimeout(secFT); secOT=setTimeout(()=>{ secOutlineNow(false); secFT=setTimeout(()=>secOutlineNow(true),COARSE?450:300); },COARSE?140:60); } // πρόχειρη όσο σύρετε, υψηλή ανάλυση μόλις σταματήσετε
function secOutlineNow(fine){ secLabs.clear(); secLine.visible=false; secFill.visible=false; if(!clipOn||!G.mus.visible||PLAY||ROM) return;
  const pos=MU.geo.attributes.position, ix=MU.geo.index.array, n=clipPlane.normal, c=clipPlane.constant, P=[], acc=new Map(), A=new THREE.Vector3(), B=new THREE.Vector3(), C=new THREE.Vector3(), off=n.clone().multiplyScalar(-0.0012);
  const d=v=>n.dot(v)+c, cut=(p,q,dp,dq)=>p.clone().lerp(q,dp/(dp-dq));
  const hid=new Set([...MHID].map(p=>p.gi)), U=new THREE.Vector3(), V=new THREE.Vector3(); U.set(Math.abs(n.y)<0.9?0:1,Math.abs(n.y)<0.9?1:0,0).cross(n).normalize(); V.crossVectors(n,U); const O=n.clone().multiplyScalar(-c), SG=new Map();
  MU.info.forEach((inf,gi)=>{ const part=GROUP2PART[gi]; if(!part||hid.has(gi)) return; const bb=mbox[gi]; if(!bb.intersectsPlane(clipPlane)) return;
    for(let t=inf.i0;t<inf.i0+inf.in;t+=3){ const a=ix[t],b=ix[t+1],e=ix[t+2]; if(a===b) continue; A.fromBufferAttribute(pos,a); B.fromBufferAttribute(pos,b); C.fromBufferAttribute(pos,e);
      const da=d(A),db=d(B),dc=d(C); if((da>0&&db>0&&dc>0)||(da<0&&db<0&&dc<0)) continue; const pts=[];
      if((da>0)!==(db>0)) pts.push(cut(A,B,da,db)); if((db>0)!==(dc>0)) pts.push(cut(B,C,db,dc)); if((dc>0)!==(da>0)) pts.push(cut(C,A,dc,da)); if(pts.length<2) continue;
      { let sg2=SG.get(gi); if(!sg2) SG.set(gi,sg2=[]); const a0=pts[0].clone().sub(O), a1=pts[1].clone().sub(O); sg2.push(a0.dot(U),a0.dot(V),a1.dot(U),a1.dot(V)); }
      pts[0].add(off); pts[1].add(off); P.push(pts[0].x,pts[0].y,pts[0].z,pts[1].x,pts[1].y,pts[1].z);
      const L=pts[0].distanceTo(pts[1]), info=part.info, sg=part.sg, key=info.name+'|'+sg; let o=acc.get(key); if(!o) acc.set(key,o={info,sg,l:0,x:0,y:0,z:0}); o.l+=L; o.x+=(pts[0].x+pts[1].x)/2*L; o.y+=(pts[0].y+pts[1].y)/2*L; o.z+=(pts[0].z+pts[1].z)/2*L; } });
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(P,3)); secLine.geometry.dispose(); secLine.geometry=g; secLine.visible=P.length>0;
  let secLP=null; { const R=secImage(SG,n,c,O,U,V,fine); if(R){ secLP=R.lp; const {img,W,H,u0,v0,cs}=R, o2=n.clone().multiplyScalar(-0.0006), u1=u0+W*cs, v1=v0+H*cs;
      const pt=(u,v)=>[O.x+U.x*u+V.x*v+o2.x,O.y+U.y*u+V.y*v+o2.y,O.z+U.z*u+V.z*v+o2.z];
      const fg=new THREE.BufferGeometry(); fg.setAttribute('position',new THREE.Float32BufferAttribute([...pt(u0,v0),...pt(u1,v0),...pt(u1,v1),...pt(u0,v1)],3));
      fg.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,1,0,1,1,0,1],2)); fg.setAttribute('normal',new THREE.Float32BufferAttribute(Array(4).fill([-n.x,-n.y,-n.z]).flat(),3)); fg.setIndex([0,1,2,0,2,3]);
      const tx2=new THREE.DataTexture(img,W,H); tx2.colorSpace=THREE.SRGBColorSpace; tx2.magFilter=tx2.minFilter=THREE.LinearFilter; tx2.needsUpdate=true;
      if(secFillM.map&&secFillM.map!==secTex) secFillM.map.dispose(); secFillM.map=tx2; const tt=new THREE.DataTexture(R.tis,W,H,THREE.RedFormat); tt.magFilter=tt.minFilter=THREE.NearestFilter; tt.needsUpdate=true; if(secTis.value) secTis.value.dispose(); secTis.value=tt; secFill.geometry.dispose(); secFill.geometry=fg; secFill.visible=true; secLine.visible=false; } }
  const L=[...acc.values()].filter(o=>o.l>0.012).sort((a,b)=>b.l-a.l).slice(0,COARSE?10:18);
  L.forEach(o=>{ const P2=secLP&&secLP[o.info.name+'|'+o.sg]; const q=P2?O.clone().addScaledVector(U,P2[0]).addScaledVector(V,P2[1]).add(off):new THREE.Vector3(o.x/o.l,o.y/o.l,o.z/o.l).add(off); secLabs.add(mkLabel(shortNm(o.info),'mus seclab',q)); });
  if(window.v3dWake) v3dWake(); }
const mbox=MU.info.map(p=>{ const b=new THREE.Box3(), q=new THREE.Vector3(), a=MU.geo.attributes.position; for(let v=p.v0;v<p.v0+p.vn;v+=3) b.expandByPoint(q.fromBufferAttribute(a,v)); return b; });
function cutMuscles(m,v){ const ax=m==='ax'?'y':m==='sag'?'x':'z', out=new Set(); MUSC.forEach(info=>{ if(info.parts.some(p=>{ const b=mbox[p.gi]; return b.min[ax]<v&&b.max[ax]>v&&MU.geo.index.array[MU.info[p.gi].i0]!==MU.geo.index.array[MU.info[p.gi].i0+1]; })) out.add(info.nm.split(' (')[0]); }); return [...out]; }
secMode.addEventListener('change',()=>{ const s=SEC[secMode.value]; if(s) secPos.value=Math.round((s.def-s.min)/(s.max-s.min)*1000); updClip(); });
secPos.addEventListener('input',updClip); secFlip.addEventListener('change',updClip);
document.getElementById('secLook').addEventListener('click',()=>{ const m=secMode.value; if(m==='off') return; const p=new THREE.Vector3(); clipPlane.coplanarPoint(p);
  if(m!=='ax') p.y=controls.target.y; const n=clipPlane.normal.clone().negate(); flyTo(p.clone(),p.clone().addScaledVector(n,m==='ax'?1.1:1.6).add(m==='ax'?new THREE.Vector3(0,0,0.05):new THREE.Vector3())); });

/* ================= 13ε. Φωνή: εκφώνηση στα ελληνικά και ακρόαση χωρίς χέρια ================= */
const SS=window.speechSynthesis||null; let voiceOn=false, elVoice=null, vRate=1;
const vNote=document.getElementById('vNote'), vSel=document.getElementById('vVoice');
const SPL=SPEECH_LANG.toLowerCase(), SPP=SPL.split('-')[0];
function loadVoices(){ if(!SS) return; const vl=v=>String(v.lang||'').toLowerCase().replace('_','-'); const vs=SS.getVoices().filter(v=>vl(v).split('-')[0]===SPP);
  const score=v=>(/natural|neural|premium|enhanced|online/i.test(v.name)?4:0)+(/google/i.test(v.name)?2:0)+(vl(v)===SPL?3:0)+(/melina|nikos|athina|stefanos/i.test(v.name)?1:0)+(v.localService?0:1);
  vs.sort((a,b)=>score(b)-score(a)); vSel.innerHTML=vs.map((v,i)=>`<option value="${i}">${v.name}</option>`).join(''); vSel._v=vs;
  if(!elVoice||!vs.includes(elVoice)) elVoice=vs[0]||null;
  vNote.textContent=vs.length?'':tx('noVoice'); }
if(SS){ loadVoices(); SS.addEventListener?.('voiceschanged',loadVoices); } else vNote.textContent=tx('noTTS');
vSel.addEventListener('change',()=>{ elVoice=vSel._v[+vSel.value]||null; say(tx('voiceTest')); });
document.getElementById('vRate').addEventListener('input',e=>{ vRate=+e.target.value/100; });
// Κείμενο για εκφώνηση: συντομογραφίες και ρίζες σε ολόκληρες λέξεις
const RN={C:['αυχενική','αυχενικές'],T:['θωρακική','θωρακικές'],L:['οσφυϊκή','οσφυϊκές'],S:['ιερή','ιερές'],Co:['κοκκυγική','κοκκυγικές']};
function spokenRoots(ids,bare){ if(!ids.length) return ''; const g={}; ids.forEach(id=>{ const m=id.match(/^([A-Za-z]+?)(\d+)$/); if(!m) return; (g[m[1]]=g[m[1]]||[]).push(+m[2]); });
  const AND=tx('and'), TO=tx('to');
  const parts=Object.entries(g).map(([k,ns])=>{ const el=LANG==='el', w=el?(RN[k]||[k,k]):[k,k], c=n=>el?n:k+n, last=ns[ns.length-1], h=n=>el?w[ns.length>1?1:0]+' ':''; if(ns.length===1) return h()+c(ns[0]); if(ns.length>2&&last-ns[0]===ns.length-1) return h()+c(ns[0])+' '+TO+' '+c(last); return h()+ns.slice(0,-1).map(c).join(tx('sep'))+' '+AND+' '+c(last); });
  const body=parts.join(' '+AND+' '); return bare?body:tx(ids.length>1?'rootsLbl':'rootLbl')+': '+body+'.'; }
const clean=s=>{ const F=tx('frac')||{}; return (s||'').replace(/(\d+)°\s*[–-]\s*(\d+)°/g,(m,a,b)=>tx('clRange',a,b)).replace(/(\d+)°/g,(m,a)=>tx('clDeg',a)).replace(/\b[123]\/[234]\b/g,m=>F[m]||m).replace(/[(（]([^)）]*)[)）]/g,' $1 ').replace(/–/g,', ').replace(/\s*\/\s*/g,' '+tx('or')+' ').replace(/\s+,/g,',').replace(/,\s*,/g,',').replace(/\bκ\.ά\./g,'και άλλα').trim(); };
function musText(info){ const oi=oiT(info), out=[clean(info.nm)+'.'];
  if(info.act&&info.act!=='—') out.push(tx('spAct')+': '+clean(info.actT)+'.');
  if(oi){ out.push(tx('origin')+': '+clean(oi[0])+'.'); out.push(tx('insertion')+': '+clean(oi[1])+'.'); }
  if(info.nerve&&info.nerve!=='—') out.push(tx('spNerve')+': '+clean(info.nerveT)+'.'); const r=spokenRoots(info.roots); if(r) out.push(r);
  const bl=window.BLD&&BLD.of(info.name); if(bl&&bl.length) out.push(tx('bldL')+': '+clean(bl.join(tx('sep')))+'.'); return out; }
// Φράση για εκφώνηση με τελεία στο τέλος (για τις κάρτες συνδέσμων, οστών, Οδηγού και αποκατάστασης)
const sayLine=(lbl,v)=>{ v=clean(String(v||'').replace(/[.。]?\s*\|\s*/g,'. ').replace(/💡\s*/g,'')); if(!v||v==='—') return ''; return (lbl?lbl+': ':'')+v+(/[.!?;。！？]$/.test(v)?'':'.'); };
function sayCard(lines){ if(voiceOn&&!LN&&spkReady) say(lines.filter(Boolean)); }
function ligNames(ids){ return ids.map(i=>ligT(i)[0]).filter(Boolean); }
function ligSayLines(id){ const L=ligT(id), d=LIGBY[id], J=d?ligJ(d[1]):'', H=tx('lgH')||[];
  return [sayLine('',L[0]||id), J?sayLine(tx('jointL'),J):'', ...[2,3,4,5,6].map((k,i)=>sayLine(H[i],L[k]))]; }
function jointSayLines(k){ const ls=typeof ligsOfJoint==='function'?ligNames(ligsOfJoint(k)):[]; return ls.length?[sayLine(tx('lgOf').replace(/[:：]\s*$/,''),ls.join(tx('sep')))]:[]; }
// Εκφώνηση σε μικρές προτάσεις (ο Chrome κόβει τα μεγάλα κείμενα)
let sayId=0;
function say(text,{rate}={}){ return new Promise(res=>{ if(!SS){ res(); return; } const my=++sayId; SS.cancel();
  const chunks=[].concat(text).flatMap(t=>String(t).split(/(?<=[.;!;?؟])\s+|(?<=[。！？；])/)).filter(s=>s&&s.trim()); let i=0;
  const next=()=>{ if(my!==sayId||i>=chunks.length){ res(); return; } const u=new SpeechSynthesisUtterance(chunks[i++]); u.lang=SPEECH_LANG; if(elVoice) u.voice=elVoice; u.rate=(rate||1)*vRate;
    u.onend=next; u.onerror=next; SS.speak(u); }; next(); }); }
function hush(){ sayId++; SS&&SS.cancel(); }
const vBtn=document.getElementById('voiceBtn');
const vLbl=()=>{ vBtn.textContent=voiceOn?tx('sndOn'):tx('sndOff'); vBtn.setAttribute('aria-pressed',voiceOn); };
vBtn.addEventListener('click',()=>{ voiceOn=!voiceOn; vLbl(); try{ localStorage.setItem('v3dVoice',voiceOn?'1':'0'); }catch(e){}
  if(voiceOn){ loadVoices(); say(tx('sndHello')); } else hush(); });
try{ if(localStorage.getItem('v3dVoice')==='1') voiceOn=true; }catch(e){} vLbl();
let spkReady=false; addEventListener('pointerdown',()=>{ spkReady=true; },{once:true,capture:true});
function speakSel(kind,arg){ if(!voiceOn||LN||!spkReady||!SS) return;
  if(kind==='root'){ const d=byId[arg]; if(!d) return; say([tx('spinalRoot')+' '+spokenRoots([arg],true)+'.', d.move?tx('spMove')+': '+clean(d.move)+'.':'', d.derm?tx('spDerm')+': '+clean(d.derm)+'.':'', d.reflex?tx('spReflex')+': '+clean(d.reflex)+'.':''].filter(Boolean)); }
  else if(kind==='nerve'){ const n=NBY[arg]; if(!n) return; const ms=musclesOf(arg), names=[...new Set(ms.map(m=>shortNm(m)))];
    say([clean(n.nm)+'.', spokenRoots(parseRoots(n.roots)), names.length?tx('innervates',names.length)+': '+names.slice(0,10).join(tx('sep'))+(names.length>10?' '+tx('andMore')+'.':'.'):''].filter(Boolean)); }
  else if(kind==='org'){ const p=ORG[arg]; if(!p) return; say([clean(p.nm)+(p.side>0?', '+tx('left'):p.side<0?', '+tx('right'):'')+'.', SYS[p.sys][0]+'.']); } }

// Περιοχές για ακρόαση (από τη θέση του μυός στο μοντέλο, με διορθώσεις για ώμο και ισχίο)
const LREG=[['head','Κεφαλή και πρόσωπο'],['neck','Τράχηλος'],['shoulder','Ώμος και ωμική ζώνη'],['arm','Βραχίονας'],['forearm','Αντιβράχιο'],['hand','Άκρα χείρα'],['trunk','Θώρακας και κοιλιά'],['back','Ράχη'],['hip','Πύελος, ισχίο και γλουτός'],['thigh','Μηρός'],['leg','Κνήμη'],['foot','Άκρος πόδας']];
LREG.forEach(x=>{ x[1]=tr(x[1]); });
const SHO=/Τραπεζοειδής|Δελτοειδής|ρομβοειδής|Ανελκτήρας της ωμοπλάτης|Υπερακάνθιος|Υπακάνθιος|στρογγύλος$|Υποπλάτιος|Πρόσθιος οδοντωτός|Ελάσσων θωρακικός|Υποκλείδιος|Πλατύς ραχιαίος|Μείζων θωρακικός/;
const HIPR=/γλουτιαίος|Τείνων την πλατεία|Απιοειδής|δίδυμος|θυροειδής|Τετράγωνος μηριαίος|ψοΐτης|Λαγόνιος$|Ηβο|Λαγονοκοκκυγικός|Κοκκυγικός|πρωκτού|περινέου|σηραγγώδης|ουρήθρας|Κρεμαστήρας|Πυραμοειδής κοιλιακός|Ελάσσων ψοΐτης/;
const NECKR=/φάρυγγ|υοειδής|ϋοειδής|Διγάστορας|σκαληνός|Μακρός τραχήλου|Μακρός κεφαλής|λοξός κεφαλής|ορθός κεφαλής|Σπληνοειδής|Ημιακανθώδης κεφαλής|Ημιακανθώδης τραχήλου/, FAR=/Εκτείνων τους δακτύλους$|Μακρός εκτείνων τον αντίχειρα|Μακρός παλαμικός/, LEGR=/Μακρός καμπτήρας των δακτύλων \(ποδιού\)/;
function regionOf(info){ const n=info.name; if(SHO.test(n)) return 'shoulder'; if(HIPR.test(n)) return 'hip'; if(NECKR.test(n)) return 'neck'; if(FAR.test(n)) return 'forearm'; if(LEGR.test(n)) return 'leg';
  const p=info.parts.find(q=>q.sg>=0)||info.parts[0], c=p.c, s=segOf(c.x,c.y,c.z).replace(/[RL]$/,'');
  return {head:'head',neck:'neck',sh:'arm',el:'forearm',wr:'hand',fi:'hand',th:'hand',hip:'thigh',kn:'leg',an:'foot'}[s]||(c.z<-0.035?'back':'trunk'); }
const regSel=document.getElementById('lnReg'); regSel.innerHTML=`<option value="all">${tx('allBody')}</option>`+LREG.map(([k,n])=>`<option value="${k}">${n} (${MUSC.filter(i=>regionOf(i)===k).length})</option>`).join('');
// Αναγνώριση φωνής (προαιρετική· λειτουργεί μόνο αν ο φυλλομετρητής επιτρέπει μικρόφωνο σε αυτή τη σελίδα)
const SR=window.SpeechRecognition||window.webkitSpeechRecognition||null;
const norm=s=>s.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replace(/ς/g,'σ').replace(/[^\p{L}\p{N} ]/gu,' ');
function listen(ms){ return new Promise(res=>{ if(!SR||!document.getElementById('lnMic').checked){ setTimeout(()=>res(null),ms); return; }
  let r; try{ r=new SR(); }catch(e){ setTimeout(()=>res(null),ms); return; } r.lang=SPEECH_LANG; r.interimResults=false; r.maxAlternatives=3; let out=null, done=false;
  const fin=()=>{ if(done) return; done=true; clearTimeout(to); try{ r.stop(); }catch(e){} res(out); };
  r.onresult=e=>{ out=[...e.results].map(x=>[...x].map(a=>a.transcript).join(' | ')).join(' '); fin(); };
  r.onerror=e=>{ if(e.error==='not-allowed'||e.error==='service-not-allowed'){ document.getElementById('lnMic').checked=false; lnStat(tx('micDenied')); } setTimeout(fin, done?0:Math.max(0,ms-1500)); };
  r.onend=()=>{ if(!done) setTimeout(fin,200); }; const to=setTimeout(fin,ms+2500); try{ r.start(); }catch(e){ fin(); } }); }
const CMD=Object.fromEntries(Object.entries(tx('cmd')).map(([k,v])=>[k,new RegExp(v)]));
const cmdOf=t=>{ if(!t) return null; const n=norm(t); for(const k in CMD) if(CMD[k].test(n)) return k; return null; };
function matchScore(heard,answer){ const stop=new Set(norm(tx('stopw')).split(/\s+/));
  const w=LANG==='zh'?s=>{ const c=[...norm(s).replace(/\s+/g,'')]; return c.slice(0,-1).map((x,i)=>x+c[i+1]); }:s=>norm(s).split(/\s+/).filter(x=>x.length>3&&!stop.has(x)).map(x=>x.slice(0,5)); const A=new Set(w(answer)), H=new Set(w(heard)); if(!A.size) return 0; let k=0; A.forEach(x=>{ if(H.has(x)) k++; }); return k/A.size; }
// Ερωτήσεις κουίζ
function quizOf(info){ const oi=oiT(info), nm=clean(info.nm), Q=[];
  if(info.nerve&&info.nerve!=='—') Q.push([tx('qNerve',nm),tx('spNerve')+': '+clean(info.nerveT)+'.',info.nerveT]);
  if(info.act&&info.act!=='—') Q.push([tx('qAct',nm),tx('spAct')+': '+clean(info.actT)+'.',info.actT]);
  if(oi){ Q.push([tx('qOri',nm),tx('origin')+': '+clean(oi[0])+'.',oi[0]]); Q.push([tx('qIns',nm),tx('insertion')+': '+clean(oi[1])+'.',oi[1]]); }
  if(info.roots.length) Q.push([tx('qRoots',nm),spokenRoots(info.roots),info.roots.join(' ')]);
  return Q; }
// Ο βρόχος της ακρόασης
let LN=null, wakeLock=null;
const lnStatEl=document.getElementById('lnStat'), lnStat=t=>{ lnStatEl.textContent=t; };
async function keepAwake(on){ try{ if(on&&'wakeLock' in navigator&&!wakeLock){ wakeLock=await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release',()=>{ wakeLock=null; }); } else if(!on&&wakeLock){ await wakeLock.release(); wakeLock=null; } }catch(e){} }
document.addEventListener('visibilitychange',()=>{ if(LN&&document.visibilityState==='visible') keepAwake(true); });
function showMus(info){ const p=info.parts.find(q=>q.sg>=0)||info.parts[0]; const back=p.c.z<-0.02, c=p.c.clone();
  flyTo(c, c.clone().add(new THREE.Vector3(0.12*(p.sg||0),0.05,back?-0.95:0.95))); try{ play(info,p.sg>=0?p.sg:1); }catch(e){} }
const shuffle=a=>{ for(let i=a.length-1;i>0;i--){ const j=Math.random()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]]; } return a; };
async function lnRun(){ const my=LN; const mode=document.getElementById('lnMode').value, think=+document.getElementById('lnThink').value*1000;
  while(LN===my&&my.i<my.list.length){ const info=my.list[my.i]; lnStat(`${my.i+1} / ${my.list.length} · ${info.nm}`); showMus(info); my.again=false;
    if(mode==='learn'){ await say(musText(info)); if(LN!==my) return; const c=cmdOf(await listen(1600)); if(c==='stop'){ lnStop(); return; } if(c==='again') continue; }
    else { const Q=quizOf(info); if(!Q.length){ my.i++; continue; } const [q,a,raw]=Q[Math.random()*Q.length|0]; await say(q); if(LN!==my) return;
      lnStat(`${my.i+1} / ${my.list.length} · ${tx('thinkAns')}`); const heard=await listen(think); if(LN!==my) return; const c=cmdOf(heard);
      if(c==='stop'){ lnStop(); return; } if(c==='again') continue; if(c==='next'){ my.i++; continue; }
      if(heard){ const sc=matchScore(heard,raw); await say((sc>=0.5?tx('qRight'):sc>0?tx('qAlmost'):tx('qWrong'))+' '+a); } else await say(tx('theAns')+' '+a);
      if(LN!==my) return; await new Promise(r=>setTimeout(r,900)); }
    my.i++; if(my.i%10===0&&my.i<my.list.length){ await say(tx('progress',my.i,my.list.length)); } }
  if(LN===my){ await say(tx('doneSay')); lnStop(); } }
const lnBtn=document.getElementById('lnStart');
function lnStop(){ LN=null; hush(); keepAwake(false); lnBtn.textContent=tx('start'); lnBtn.setAttribute('aria-pressed','false'); lnStat(tx('stopped')); }
lnBtn.addEventListener('click',()=>{ if(LN){ lnStop(); return; } if(!SS){ lnStat(tx('noTTS')); return; } loadVoices();
  const r=regSel.value; let list=MUSC.filter(i=>r==='all'||regionOf(i)===r); if(document.getElementById('lnShuf').checked) shuffle(list=list.slice());
  LN={list,i:0}; lnBtn.textContent=tx('stop'); lnBtn.setAttribute('aria-pressed','true'); keepAwake(true);
  const mode=document.getElementById('lnMode').value; say([tx('startSay',(r==='all'?tx('allBodyL'):LREG.find(x=>x[0]===r)[1]),list.length), mode==='quiz'?tx('quizIntro'):'']).then(()=>{ if(LN&&LN.list===list) lnRun(); }); });
document.getElementById('lnNext').addEventListener('click',()=>{ if(!LN) return; const my=LN; LN={list:my.list,i:my.i+1}; hush(); lnRun(); });
document.getElementById('lnPrev').addEventListener('click',()=>{ if(!LN) return; const my=LN; LN={list:my.list,i:Math.max(0,my.i-1)}; hush(); lnRun(); });
if(!SR) document.getElementById('lnMicL').title=tx('noSR');

/* ================= 15. Βρόχος ================= */
let VW=1, VH=1;
function resize(){ const w=viewerEl.clientWidth, h=viewerEl.clientHeight; VW=w; VH=h; renderer.setSize(w,h,false); labelR.setSize(w,h); camera.aspect=w/h; camPadSet(w,h); }
// Στο κινητό οι γραμμές εργαλείων σκεπάζουν πάνω και κάτω μέρος του 3D: το κέντρο της εικόνας μετακινείται στο ελεύθερο κομμάτι
function camPadSet(w,h){ camPad.top=camPad.bot=0;
  if(w<=700&&!document.body.classList.contains('uioff')){ const V=viewerEl.getBoundingClientRect(), tb=viewerEl.querySelector('.tb.views'), ly=document.getElementById('layers');
    if(tb){ const r=tb.getBoundingClientRect(); if(r.height) camPad.top=Math.max(0,Math.min(h*0.35,r.bottom-V.top)); }
    const sm=ly&&ly.querySelector('summary'); if(sm){ const r=sm.getBoundingClientRect(); if(r.height) camPad.bot=Math.max(0,Math.min(h*0.2,V.bottom-r.top)); } }
  if(document.body.classList.contains('mdet')){ const V=viewerEl.getBoundingClientRect(), d=document.getElementById('detail').getBoundingClientRect(); if(d.height) camPad.bot=Math.max(camPad.bot,Math.min(h*0.6,V.bottom-d.top)); }
  else if(w<=700){ const nw=document.getElementById('now'); if(nw&&!nw.hidden){ const V=viewerEl.getBoundingClientRect(), d=nw.getBoundingClientRect(); if(d.height&&d.top<V.bottom) camPad.bot=Math.max(camPad.bot,Math.min(h*0.45,V.bottom-d.top)); } }
  { const pc=document.getElementById('patCard'); if(pc&&!pc.hidden){ const V=viewerEl.getBoundingClientRect(), d=pc.getBoundingClientRect(); if(d.height&&d.top<V.bottom&&w<=900) camPad.bot=Math.max(camPad.bot,Math.min(h*0.55,V.bottom-d.top)); } }
  const dy=(camPad.top-camPad.bot)/2; if(Math.abs(dy)>2) camera.setViewOffset(w,h,0,-dy,w,h); else camera.clearViewOffset(); camera.updateProjectionMatrix(); }
const ro=new ResizeObserver(resize); ro.observe(viewerEl); { const nw=document.getElementById('now'); if(nw) new ResizeObserver(()=>resize()).observe(nw); } resize();
const clock=new THREE.Clock(); let clipTick=0;
/* Ετικέτες χωρίς επικάλυψη: κρατάμε τις πιο σημαντικές (ρίζα, έκφυση/κατάφυση, ASIA) και κρύβουμε
   όσες πέφτουν πάνω τους ή κάτω από μπάρες και κάρτες (αναζήτηση, κάρτα κινητού, κάτω μπάρα). */
const labHost=document.getElementById('labels'); let declN=0;
const labPri=el=>{ const c=el.classList; return c.contains('main')?0:c.contains('att')?1:c.contains('lz-pin')?2:!c.contains('dim')&&!c.contains('derm')?3:c.contains('derm')?4:c.contains('mus')?6:5; };
function declutter(){ const els=[...labHost.querySelectorAll('.lab')].filter(e=>e.style.display!=='none'); if(!els.length) return;
  const B=[]; const add=e=>{ if(!e) return; const r=e.getBoundingClientRect(); if(r.width&&r.height) B.push(r); };
  document.querySelectorAll('#viewer .srow, #viewer .tb.views, #tabBar').forEach(e=>{ if(getComputedStyle(e).visibility!=='hidden') add(e); });
  const now=document.getElementById('now'); if(now&&!now.hidden) add(now);
  if(document.body.classList.contains('mdet')) add(document.getElementById('detail'));
  const ly=document.getElementById('layers'); if(ly&&ly.open) add(ly);
  const R=els.map(e=>({e,p:labPri(e),r:e.getBoundingClientRect()})).sort((a,b)=>a.p-b.p), kept=[];
  const hit=(a,b,m)=>a.left<b.right+m&&a.right>b.left-m&&a.top<b.bottom+m&&a.bottom>b.top-m;
  R.forEach(o=>{ const hide=B.some(b=>hit(o.r,b,0))||kept.some(k=>hit(o.r,k,2)); o.e.classList.toggle('lhid',hide); if(!hide) kept.push(o.r); }); }
/* Σχεδίαση κατ' απαίτηση: πλήρης ρυθμός μόνο όταν κάτι κινείται ή ο χρήστης αγγίζει την οθόνη·
   αλλιώς λίγα καρέ το δευτερόλεπτο (κρατούν τους παλμούς ASIA ζωντανούς), ώστε το κινητό να μη ζεσταίνεται. */
let actT=performance.now(), drawT=0, movT=0; const wake=()=>{ actT=performance.now(); }; window.v3dWake=wake;
// Αγγίγματα στο ίδιο το 3D: πλήρης ρυθμός. Κύλιση σε κάρτες/λίστες δεν ξυπνά το 3D (έκανε την κύλιση να κολλάει)·
// ένα πάτημα κουμπιού δίνει λίγο πλήρη ρυθμό για να φανεί η αλλαγή.
const on3d=ev=>ev.target===renderer.domElement||ev.target===viewerEl;
const wakeShort=()=>{ actT=Math.max(actT,performance.now()-1200); };
['pointerdown','pointermove','pointerup','wheel','touchstart','touchmove'].forEach(ev=>addEventListener(ev,e=>{ if(on3d(e)) wake(); else if(ev==='pointerdown') wakeShort(); },{passive:true,capture:true}));
['keydown','input','change','click'].forEach(ev=>addEventListener(ev,wakeShort,{passive:true,capture:true}));
controls.addEventListener('change',()=>{ wake(); movT=performance.now(); }); controls.addEventListener('start',wake);
/* Ταχύτητα 3D χωρίς να χάνεται εικόνα:
   1. Μακρινή θέα (όλο το σώμα): οστά (σφάλμα 0,5 mm) και μύες (0,1 mm: οι λεπτοί μύες του προσώπου ακουμπούν στο κόκαλο) με απλοποιημένα τρίγωνα, μικρότερο από μισό pixel. Κοντά: τα κανονικά. Όσο γυρίζει η εικόνα, το όριο μπαίνει νωρίτερα (σφάλμα έως περίπου ένα pixel). Σε συσκευή που δεν προλαβαίνει ούτε στη χαμηλότερη ανάλυση, σχεδόν παντού.
   2. Όσο κινείται η εικόνα και η συσκευή δεν προλαβαίνει: λίγο χαμηλότερη ανάλυση· μόλις σταματήσει, ξανά πλήρης. */
const PR0=renderer.getPixelRatio(), PRL=[1,0.8,0.66]; let prLvl=0, prLvlT=0, prNow=PR0, frT=0, ema=16;
function prSet(p){ if(Math.abs(p-prNow)<0.01) return; prNow=p; renderer.setPixelRatio(p); }
const LODS=[]; let lodOn=false;
function lodSet(on){ on=!!on&&LODS.length>0; if(on===lodOn) return; lodOn=on; for(const L of LODS){ L.rg.index=on?L.lod:L.full; L.rg.userData.lodOn=on; } }
function lodStart(){ if(LODS.length||typeof Worker==='undefined') return; let w; try{ w=new Worker('js/lodw.js?v=148'); }catch(e){ return; }
  const f32=a=>a&&a.array instanceof Float32Array&&a.itemSize===3&&!a.isInterleavedBufferAttribute;
  if(!f32(BN.geo.attributes.position)||!f32(MU.geo.attributes.position)) { w.terminate(); return; }
  const U=a=>a instanceof Uint32Array?a:Uint32Array.from(a), mg=new Uint32Array(MU.info.length*2); MU.info.forEach((g,i)=>{ mg[2*i]=g.i0; mg[2*i+1]=g.in; });
  // λεπτά σχηματικά φύλλα (πρόσωπο κ.ά.): 0,1 mm για να μην τα διαπερνά το οστό· κλειστά πλέγματα: 0,35 mm, κάτω από μισό pixel στην απόσταση που μπαίνει το LOD· 0 = μένει ως έχει (οι τενόντιες εγγραφές του ορθού θα χάνονταν)
  const lodErr=Float32Array.from(MU.info,g=>g.name==='Ορθός κοιλιακός'?0:g.src!=null&&g.vn>150&&!/intercostal|diaphragm/i.test(g.name)?0.0004:0.0001);
  // νεύρα, ρίζες και σύνδεσμοι: λεπτοί σωλήνες με πολλά τρίγωνα (το πάτημα γίνεται σε δικά τους, ξεχωριστά πλέγματα)
  const EX=RGEO.slice(1); if(ligMesh&&!ligMesh.geometry.groups.length){ const rg=rgeoOf(ligMesh.geometry); rg.userData.lg=null; ligMesh.geometry=rg; EX.push(rg); }
  let left=2+EX.length; w.onerror=()=>w.terminate();
  w.onmessage=e=>{ const d=e.data; if(--left<=0) w.terminate(); if(d.error){ console.warn('LOD',d.error); return; }
    if(d.id[0]==='x'){ const rg=EX[+d.id.slice(1)]; if(rg.userData.lg) rg.userData.lodR=d.ranges; LODS.push({rg,full:rg.index,lod:new THREE.BufferAttribute(d.idx,1)}); if(lodOn){ lodOn=false; lodSet(true); } wake(); return; }
    const lod=new THREE.BufferAttribute(d.idx,1);
    // το πάτημα/η αναζήτηση στο 3D μετρά πάντα στα πλήρη τρίγωνα (ίδια αποτελέσματα με ή χωρίς LOD)
    const exact=(m,full)=>{ const rc=m.raycast; m.raycast=function(r,i){ const g=this.geometry; this.geometry=full; try{ rc.call(this,r,i); } finally{ this.geometry=g; } }; };
    if(d.id==='bone') exact(boneMesh,BN.geo); else exact(musMesh,MU.geo);
    if(d.id==='bone'){ const rg=rgeoOf(BN.geo); rg.userData.lg=null; boneMesh.geometry=rg; LODS.push({rg,full:BN.geo.index,lod}); }
    else { const rg=RGEO[0]; LODM={lod,I0:d.idx.slice(),R:d.ranges}; rg.userData.lodR=d.ranges; LODS.push({rg,full:MU.geo.index,lod}); if(peel||(MHID&&MHID.size)) applyPeel(); }
    if(lodOn){ lodOn=false; lodSet(true); } wake(); };
  w.postMessage({id:'bone',pos:BN.geo.attributes.position.array,idx:U(BN.geo.index.array),groups:null,err:0.0005,permissive:false});
  w.postMessage({id:'mus',pos:MU.geo.attributes.position.array,idx:IDX0,groups:mg,err:lodErr,permissive:true});
  EX.forEach((rg,k)=>{ const g=rg.userData.lg?rg.userData.lg.groups:[], a=new Uint32Array(g.length*2); g.forEach((q,i)=>{ a[2*i]=q.start; a[2*i+1]=q.count; }); w.postMessage({id:'x'+k,pos:rg.attributes.position.array,idx:U(rg.index.array),groups:a,err:0.0002,permissive:false}); }); }
// Λιγότερη μνήμη στα κινητά: βάρη και κάθετες σε 16 bit, δείκτες άρθρωσης σε 8 bit. Οι τιμές διαβάζονται όπως πριν (getX/getComponent).
function packGeo(g){ const A=g.attributes, n=A.position.count, w=A.skinWeight, si=A.skinIndex, nr=A.normal;
  if(w&&w.array instanceof Float32Array){ const o=new Uint16Array(n*4), a=w.array; for(let i=0;i<n;i++){ let m=0, t=0; for(let k=0;k<4;k++){ const v=Math.round(a[4*i+k]*65535); o[4*i+k]=v; t+=v; if(a[4*i+k]>a[4*i+m]) m=k; } o[4*i+m]+=65535-t; } g.setAttribute('skinWeight',new THREE.BufferAttribute(o,4,true)); }
  if(si&&si.array instanceof Uint16Array&&BL.length<256) g.setAttribute('skinIndex',new THREE.BufferAttribute(Uint8Array.from(si.array),4));
  if(nr&&nr.array instanceof Float32Array&&nr.itemSize===3){ const o=new Int16Array(n*4), a=nr.array; for(let i=0;i<n;i++) for(let k=0;k<3;k++) o[4*i+k]=Math.round(Math.max(-1,Math.min(1,a[3*i+k]))*32767); g.setAttribute('normal',new THREE.BufferAttribute(o,4,true)); } }
[BN.geo,MU.geo,nervGeo,ligMesh&&ligMesh.geometry].forEach(g=>g&&packGeo(g));
setTimeout(lodStart,1200);
const TANF=Math.tan(camera.fov*Math.PI/360);
renderer.setAnimationLoop(()=>{ const now=performance.now();
  const romRun=typeof ROM!=='undefined'&&ROM&&ROM.raf; // το «Παίξε» στο εύρος κίνησης θέλει κάθε καρέ, και χωρίς άγγιγμα
  const busy=anim||PLAY||romRun||(NP&&!NP.done)||ATTP.length||clipOn||controls.autoRotate||now-actT<1800;
  const pz=pulse.length&&!RM&&now-actT<12000; // οι παλμοί ASIA κινούνται 12 δλ. μετά το τελευταίο άγγιγμα, μετά μένουν σταθεροί (μπαταρία)
  if(!busy&&now-drawT<(pz?66:700)) return;
  if(VW<2||VH<2){ frT=0; return; } // το 3D δεν φαίνεται: τίποτα να σχεδιαστεί
  // ρυθμός καρέ όσο κινείται η εικόνα → ανάλυση
  const moving=anim||PLAY||(NP&&!NP.done)||controls.autoRotate||now-movT<180||romRun;
  if(moving){ if(frT&&now-frT<1000) ema=ema*0.85+Math.min(now-frT,80)*0.15; frT=now;
    if(ema>23&&prLvl<PRL.length-1&&now-prLvlT>400){ prLvl++; prLvlT=now; ema=17; } else if(ema<13&&prLvl>0&&now-prLvlT>2500){ prLvl--; prLvlT=now; }
    prSet(Math.max(0.7,PR0*PRL[prLvl])); }
  else { frT=0; prSet(PR0); }
  drawT=now;
  const t=clock.getElapsedTime(); cullDermLabs();
  if(anim){ const u=anim.ms?Math.min(1,(performance.now()-anim.t0)/anim.ms):1, e=u<0.5?4*u*u*u:1-((-2*u+2)**3)/2;
    controls.target.lerpVectors(anim.fromT,anim.toT,e); camera.position.lerpVectors(anim.fromP,anim.toP,e); if(u>=1) anim=null; }
  if(pz) pulse.forEach(r=>{ const s=1+((t*0.9)%1)*1.6; r.scale.setScalar(s); r.material.opacity=0.85*(1-((t*0.9)%1)); });
  if(PLAY) stepPlay(); if(ATTP.length) attSync(); if(NP&&!NP.done) npStep();
  const dist=camera.position.distanceTo(controls.target); staticLabs.visible=dist<1.6&&!clipOn; musLabs.visible=G.mus.visible&&dist<1.1&&!clipOn&&!BV; dynLabs.visible=!BV;
  if(clipOn){ if(++clipTick%30===0) applyClip(); syncCaps(); }
  controls.update(); { const px=dist*2*TANF/(VH*PR0); lodSet(!clipOn&&px>(moving?(prLvl===PRL.length-1?0.0002:romRun?0.00035:lodOn?0.00045:0.00055):(lodOn?0.0009:0.0011))); } lightsFollow(); headDecorSync(); for(const rg of RGEO) compactGroups(rg); renderer.render(scene,camera); if(G.lab.visible){ labelR.render(scene,camera); if(++declN%(moving?4:2)===0) declutter(); } });
loadEl.remove();
/* ================= 13η. Μεγάλο 3D: πάνελ που μαζεύει, πλήρης οθόνη ================= */
// Πάνελ επιλογής με 3 θέσεις (μικρό, μισό, πλήρες): σύρσιμο ή πάτημα στη λαβή. Πλήρης οθόνη 3D· πάτημα σε κενό σημείο κρύβει/δείχνει τα κουμπιά.
const LS={get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }};
const grab=document.getElementById('nowGrab'), fsBtn=document.getElementById('fsBtn'), detBtn=document.getElementById('detBtn'), f3dTip=document.getElementById('f3dTip');
const SHS=['peek','half','full'];
function sheet(s){ if(!SHS.includes(s)) s='half'; nowEl.dataset.s=s; LS.set('v3dSheet',s); grab.setAttribute('aria-label',tx(s==='full'?'shLess':'shMore')); grab.title=grab.getAttribute('aria-label'); if(s!=='full') nowEl.scrollTop=0; }
sheet(LS.get('v3dSheet')||'half');
{ let y0=null,h0=0,moved=false;
  let s0='half', hNow=0;
  grab.addEventListener('pointerdown',e=>{ y0=e.clientY; h0=nowEl.getBoundingClientRect().height; hNow=h0; moved=false; s0=nowEl.dataset.s; try{ grab.setPointerCapture(e.pointerId); }catch(_){} });
  grab.addEventListener('pointermove',e=>{ if(y0==null) return; const dy=e.clientY-y0; if(Math.abs(dy)>8) moved=true; if(!moved) return;
    const top=nowEl.getBoundingClientRect().top>viewerEl.getBoundingClientRect().top+viewerEl.clientHeight/2; // πάνελ κάτω: σύρε πάνω για μεγάλο
    if(!nowEl.classList.contains('drag')){ nowEl.classList.add('drag'); nowEl.dataset.s='full'; }
    hNow=Math.min(viewerEl.clientHeight-80,Math.max(48,h0+(top?-dy:dy))); nowEl.style.maxHeight=hNow+'px'; nowEl.style.overflow='hidden'; });
  const end=e=>{ if(y0==null) return; const dy=e.clientY-y0; y0=null; nowEl.classList.remove('drag');
    if(!moved){ nowEl.style.maxHeight=''; nowEl.style.overflow=''; const i=SHS.indexOf(s0); sheet(SHS[(i+1)%3]); return; }
    const r=hNow/viewerEl.clientHeight; nowEl.style.maxHeight=''; nowEl.style.overflow='';
    if(r<.07&&dy>0){ sheet('peek'); document.getElementById('nowClose').click(); return; }
    sheet(r<.16?'peek':r<.5?'half':'full'); };
  grab.addEventListener('pointerup',end); grab.addEventListener('pointercancel',end); }
// Πάνελ πληροφοριών (δεξιά στον υπολογιστή, πάνω από το 3D στην πλήρη οθόνη)
function detSet(on){ const f=document.body.classList.contains('f3d');
  if(document.body.classList.contains('mob')){ document.body.classList.toggle('mdet',!!on); if(on) ['layers','listen'].forEach(id=>{ const d=document.getElementById(id); if(d&&d.open) d.open=false; }); setTimeout(()=>{ if(typeof resize==='function') resize(); },40); } else if(f) document.body.classList.toggle('f3ddet',on); else { document.body.classList.toggle('detc',!on); LS.set('v3dDet',on?'1':'0'); }
  detBtn.setAttribute('aria-pressed',on); const t=tx(on?'detHide':'detShow'); detBtn.title=t; detBtn.setAttribute('aria-label',t); }
function detOn(){ if(document.body.classList.contains('mob')) return document.body.classList.contains('mdet'); return document.body.classList.contains('f3d')?document.body.classList.contains('f3ddet'):!document.body.classList.contains('detc'); }
detBtn.addEventListener('click',()=>detSet(!detOn()));
// Στο κινητό σε πλήρη οθόνη το πάνελ της ρίζας κάθεται πάνω από την κάρτα: όταν πατηθεί κάτι νέο, το πάνελ κατεβαίνει για να φανεί η κάρτα (το 📋 το ξαναφέρνει)
{ let nowKey=''; new MutationObserver(()=>{ const k=nowEl.hidden?'':nowTxt.innerHTML.replace(/<span id="nowPhase"[^>]*>.*?<\/span>/,'').slice(0,160); const was=nowKey; nowKey=k;
  if(!k||k===was||!matchMedia('(max-width:700px)').matches||!document.body.classList.contains('f3ddet')) return;
  if((typeof ROM!=='undefined'&&ROM)||(typeof LES!=='undefined'&&LES)||(typeof PRN!=='undefined'&&PRN)) return; detSet(false); }).observe(nowEl,{attributes:true,attributeFilter:['hidden'],childList:true,subtree:true}); }
if(LS.get('v3dDet')==='0') detSet(false); else detSet(true);
// Τα εργαλεία που ζουν στο πάνελ (εύρος κίνησης, εξάσκηση, φυλλάδια) το ανοίγουν μόνα τους
new MutationObserver(()=>{ if((typeof ROM!=='undefined'&&ROM)||(typeof LES!=='undefined'&&LES)||(typeof PRN!=='undefined'&&PRN)){ if(!detOn()) detSet(true); } }).observe(document.getElementById('detail'),{childList:true});
let tipT=0;
function f3dUi(on){ const b=document.body; if(on==null) on=b.classList.contains('uioff'); b.classList.toggle('uioff',!on);  resize(); }
function fsLbl(){ const on=document.body.classList.contains('f3d'); fsBtn.textContent=on?'✕':'⛶'; fsBtn.setAttribute('aria-pressed',on); const t=tx(on?'fsOff':'fsOn'); fsBtn.title=t; fsBtn.setAttribute('aria-label',t); }
function f3d(on){ const b=document.body; if(on===b.classList.contains('f3d')) return;
  if(on){ b.classList.add('f3d'); b.classList.remove('uioff','f3ddet');
    const de=document.documentElement; if(de.requestFullscreen&&window.top===window) de.requestFullscreen({navigationUI:'hide'}).catch(()=>{});
    if(!LS.get('v3dF3dTip')){ f3dTip.textContent=tx('f3dTip'); f3dTip.hidden=false; f3dTip.style.opacity=1; clearTimeout(tipT); tipT=setTimeout(()=>{ f3dTip.style.opacity=0; setTimeout(()=>f3dTip.hidden=true,450); },3200); LS.set('v3dF3dTip','1'); } }
  else { b.classList.remove('f3d','uioff','f3ddet'); if(document.fullscreenElement&&document.exitFullscreen) document.exitFullscreen().catch(()=>{}); }
  fsLbl(); detSet(on?false:LS.get("v3dDet")!=="0"); }
document.getElementById('uiBtn').addEventListener('click',()=>f3dUi(false));
{ const u=document.getElementById('uiBtn'); u.title=tx('uiHide'); u.setAttribute('aria-label',tx('uiHide')); }
fsBtn.addEventListener('click',()=>f3d(!document.body.classList.contains('f3d')));
document.addEventListener('fullscreenchange',()=>{ if(!document.fullscreenElement&&document.body.classList.contains('f3d')) f3d(false); });
addEventListener('keydown',e=>{ if(e.key==='Escape'&&document.body.classList.contains('f3d')&&!document.fullscreenElement) f3d(false); });
fsLbl();

/* ================= 13θ. Έκδοση Pro: τι μένει δωρεάν, τι κλειδώνει, αγορά ================= */
// Δωρεάν: όλη η ανατομία (3D, μύες, νεύρα, ρίζες, οστά, σύνδεσμοι, χάρτες, εύρος κίνησης).
// Pro: αποκατάσταση, κλινικά τεστ, εντοπισμός βλάβης, εξάσκηση (βλάβες, περιστατικά, κουίζ, ακρόαση), Ιπποκράτης: βιβλιοθήκη ερευνών και ερωτήσεις AI (όριο στον server).
// Εφαρμογή κινητού: αγορές μέσω RevenueCat (Google Play / App Store).
// Ιστοσελίδα: πληρωμή με κάρτα (Viva / Revolut) στον server PRO_CFG.pay, βλ. WEB πιο κάτω. webFree:true = όλα ανοιχτά για όλους, χωρίς πληρωμή.
// ?free=1 στη διεύθυνση δείχνει τη δωρεάν έκδοση για δοκιμή.
const PRO_CFG={ webFree:false, pay:'https://fitnutriplans-api.mariostrouthos.workers.dev', webTerms:'terms.html', rcApple:'appl_rkmwxAdxnglVoKygjrOYpLSHbcF', rcGoogle:'goog_socSyVKaXPsXmWaxsMJXXeEqpdV', ent:'pro', month:'9 €', year:'49 €', life:'199 €', // εφάπαξ «για πάντα»: ξανά σε πώληση από 26/12/2026, σε νέα τιμή
 
  ios:'https://apps.apple.com/app/id6840547473', play:'', terms:'https://www.apple.com/legal/internet-services/itunes/dev/stdeula/', privacy:'privacy.html',
  freeLes:new Set(['n:rad','r:C5','r:L5']), freeCases:3, freeQuiz:10,
  freeTst:new Set(['spur','slr','lach','neer','phal','thomp']), freeRhb:new Set(['neckpain','lbp','ank']),
  freeClx:new Set(['Υπερακάνθιος','Πρόσθιος οδοντωτός','Πλατύς ραχιαίος']) };
const NATIVE=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform());
// Χωρίς bundler: το πρόσθετο RevenueCat φτάνει από τη γέφυρα του Capacitor (registerPlugin), με το ίδιο όνομα «Purchases».
const RC=NATIVE?((window.Capacitor.Plugins&&window.Capacitor.Plugins.Purchases)||(window.Capacitor.registerPlugin&&window.Capacitor.registerPlugin('Purchases'))||null):null;
// Android: όροι του Google Play αντί της Apple, και κουμπί «πίσω» του κινητού: κλείνει πρώτα ό,τι είναι ανοιχτό.
if(NATIVE&&window.Capacitor.getPlatform()==='android'){ PRO_CFG.terms='https://play.google.com/about/play-terms/';
  const AP=(window.Capacitor.Plugins&&window.Capacitor.Plugins.App)||(window.Capacitor.registerPlugin&&window.Capacitor.registerPlugin('App'));
  if(AP&&AP.addListener) AP.addListener('backButton',ev=>{ const d=[...document.querySelectorAll('dialog[open]')].pop();
    if(d){ d.close(); return; }
    if(document.body.classList.contains('f3d')||document.fullscreenElement){ document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true})); window.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'})); return; }
    if(ev&&ev.canGoBack) history.back(); else if(AP.minimizeApp) AP.minimizeApp(); }); }
let PROON=NATIVE&&LS.get('v3dPro')==='1', PKG={month:null,year:null,life:null};
const FREEDEMO=/[?&]free=1\b/.test(location.search);
const isPro=()=>PROON||(!NATIVE&&PRO_CFG.webFree&&!FREEDEMO);
window.__rhbLock=id=>!isPro()&&!PRO_CFG.freeRhb.has(id);
function proSet(on){ PROON=!!on; LS.set('v3dPro',on?'1':'0'); proUi(); }
function proUi(){ const on=isPro(); document.body.classList.toggle('pro',on); const c=document.getElementById('proChip'); if(c){ c.textContent=on?'PRO ✓':'PRO'; c.classList.toggle('on',on); c.title=tx(on?'proHave':'mrPro'); } }
{ const c=document.getElementById('proChip'); if(c) c.onclick=()=>paywall(''); proUi(); }
function proActive(ci){ try{ return !!(ci&&ci.entitlements&&ci.entitlements.active&&ci.entitlements.active[PRO_CFG.ent]); }catch(e){ return false; } }
// Πακέτα και δωρεάν δοκιμή έρχονται από το κατάστημα: τιμή ή δοκιμή που δεν επιβεβαίωσε το κατάστημα δεν εμφανίζεται ποτέ.
let TRIAL={}, RCOK=null;
const trialOf=k=>{ const i=k&&k.product&&k.product.introPrice; if(!i||i.price!==0||!i.periodNumberOfUnits) return null;
  let n=i.periodNumberOfUnits*(i.cycles||1), u=String(i.periodUnit||'').toLowerCase(); if(u==='week'){ n*=7; u='day'; } if(!['day','month','year'].includes(u)) return null;
  try{ return new Intl.NumberFormat(LANG,{style:'unit',unit:u,unitDisplay:'long'}).format(n); }catch(e){ return null; } };
async function pkgLoad(){ const o=await RC.getOfferings(), cur=o&&(o.current||(o.all&&Object.values(o.all)[0]));
  (cur&&cur.availablePackages||[]).forEach(k=>{ if(k.packageType==='MONTHLY') PKG.month=k; else if(k.packageType==='ANNUAL') PKG.year=k; else if(k.packageType==='LIFETIME') PKG.life=k; });
  const T={}; ['year','month'].forEach(k=>{ T[k]=trialOf(PKG[k]); });
  // iPhone: η δοκιμή δίνεται μία φορά ανά λογαριασμό· τη δείχνουμε μόνο αν η Apple λέει «δικαιούται» (2)
  if(window.Capacitor.getPlatform()==='ios'&&(T.year||T.month)){ let E={}; try{ E=await RC.checkTrialOrIntroductoryPriceEligibility({productIdentifiers:['year','month'].filter(k=>T[k]).map(k=>PKG[k].product.identifier)})||{}; }catch(e){}
    ['year','month'].forEach(k=>{ if(T[k]&&(E[PKG[k].product.identifier]||{}).status!==2) T[k]=null; }); }
  TRIAL=T; }
function proInit(){ if(!RC) return Promise.resolve(); const key=window.Capacitor.getPlatform()==='ios'?PRO_CFG.rcApple:PRO_CFG.rcGoogle; if(!key) return Promise.resolve();
  if(!RCOK) RCOK=Promise.resolve(RC.configure({apiKey:key})).catch(e=>{ RCOK=null; throw e; });
  return RCOK.then(()=>Promise.all([RC.getCustomerInfo().then(r=>proSet(proActive(r.customerInfo||r))).catch(e=>console.warn('pro',e)),pkgLoad()])).catch(e=>console.warn('pro',e)); }
proInit();
/* Αγορά στην ιστοσελίδα: σύνδεση με κωδικό στο email, μία πληρωμή με κάρτα (1 μήνας ή 1 χρόνος, χωρίς αυτόματη ανανέωση).
   Στη συσκευή μένουν το κλειδί σύνδεσης και ως πότε ισχύει το Pro, ώστε να δουλεύει και χωρίς ίντερνετ. */
const WEB=(()=>{ if(NATIVE||PRO_CFG.webFree||!PRO_CFG.pay) return null;
  const W=tx('web');
  let R={}; try{ R=JSON.parse(LS.get('v3dWeb')||'{}')||{}; }catch(e){}
  let plan='y', S=null, mail='', sent=false, more=false;
  const f=(t,x)=>t.replace('{0}',x), NAMES={viva:'Viva Wallet',rev:'Revolut'};
  const live=()=>!!R.life||(R.until||0)>Date.now();
  const save=()=>{ LS.set('v3dWeb',JSON.stringify(R)); PROON=live(); proUi(); };
  const call=async(p,body)=>{ const h={}, tok=R.tok; if(body) h['content-type']='application/json'; if(R.tok) h.authorization='Bearer '+R.tok;
    const r=await fetch(PRO_CFG.pay+p,{method:body?'POST':'GET',headers:h,body:body?JSON.stringify(body):undefined}); const j=await r.json().catch(()=>({}));
    if(r.status===401&&tok&&tok===R.tok){ R={}; S=null; save(); } return {ok:r.ok,s:r.status,j,tok}; };
  const take=({j,tok})=>{ if(tok!==R.tok) return; S=j; // αποσυνδέθηκε στο μεταξύ: η παλιά απάντηση δεν ισχύει
    R.life=!!j.life; R.until=j.until||0; save(); };
  const sync=async()=>{ if(!R.tok) return; try{ const r=await call('/a3d'); if(r.ok) take(r); }catch(e){} };
  const money=c=>{ try{ return new Intl.NumberFormat(LANG,{style:'currency',currency:(S&&S.price.currency)||'EUR'}).format(c/100); }catch(e){ return (c/100).toFixed(2)+' €'; } };
  const LOCAL={m:PRO_CFG.month,y:PRO_CFG.year,l:PRO_CFG.life}, price=k=>S?S.price[k]&&money(S.price[k]):LOCAL[k];
  function html(){
    if(/github\.io$/.test(location.hostname)) return `<p class="pw-t"><a href="https://anatomy3d-ultimate.pages.dev/">${esc(W.gh)} anatomy3d-ultimate.pages.dev</a></p>`; // ο server δέχεται πληρωμές μόνο από εκεί
    const ycent=S?S.price.y:4900, per=ycent?tx('pwPer',money(ycent/12)):'';
    if(R.life) return `<p class="pw-t">${esc(W.ever)} · ${esc(f(W.who,R.mail||''))}</p><button type="button" class="pw-r" data-a="out">${esc(W.out)}</button>`;
    const top=live()?`<p class="pw-t">${esc(f(W.till,new Date(R.until).toLocaleDateString(LANG)))}. ${esc(W.add)}:</p>`:'';
    const form=!R.tok?(sent?`<label class="pw-f"><span>${esc(W.code)}</span><input id="pwC" inputmode="numeric" autocomplete="one-time-code" maxlength="7"></label><button type="button" class="pw-go" data-a="verify">${esc(W.ok)}</button><p class="pw-t">${esc(mail)} · <button type="button" class="pw-r" data-a="chg">${esc(W.chg)}</button></p>`
        :`<label class="pw-f"><span>${esc(W.mail)}</span><input id="pwE" type="email" autocomplete="email" value="${esc(mail)}"></label><button type="button" class="pw-go" data-a="send">${esc(W.send)}</button><p class="pw-t">${esc(W.have)}</p>`)
      :`${!S?'<p class="pw-t">…</p>':!S.providers.length?`<p class="pw-t">${esc(W.soon)}</p>`:S.providers.map(p=>`<button type="button" class="pw-go" data-p="${p}">💳 ${esc(f(W.pay,NAMES[p]))} · ${esc(price(plan))}</button>`).join('')}
        <p class="pw-t">${esc(f(W.who,R.mail||''))} · <button type="button" class="pw-r" data-a="out">${esc(W.out)}</button></p>`;
    const buy=planHtml({y:price('y'),m:price('m'),l:price('l')},plan,{y:per})+`<p class="pw-t pw-one">✓ ${esc(W.one)}</p>`+form;
    // με πάνω από έναν μήνα μπροστά του, ο συνδρομητής δεν βλέπει πρώτα ξανά πληρωμή
    if(live()&&R.until-Date.now()>31*864e5) return `<p class="pw-t">${esc(f(W.till,new Date(R.until).toLocaleDateString(LANG)))}</p><details class="pw-more"${more?' open':''}><summary>${esc(W.add)}</summary>${buy}</details>`;
    return top+buy; }
  function mount(box,msg,done){ const was=live(), draw=()=>{ const o=box.querySelector('.pw-more'); if(o) more=o.open; box.innerHTML=html(); bind(); };
    const legal=()=>{ const l=box.parentElement.querySelector('.pw-leg'); if(l) l.innerHTML=`<p class="pw-t">${esc(W.leg)}</p><p class="pw-lg"><a href="${esc(PRO_CFG.webTerms)}" target="_blank" rel="noopener">${esc(tx('proTermsL'))}</a> · <a href="${esc(PRO_CFG.privacy)}" target="_blank" rel="noopener">${esc(tx('proPrivL'))}</a></p>`; };
    const run=async(b,fn)=>{ if(b.disabled) return; b.disabled=true; msg('…'); try{ await fn(); }catch(e){ msg(W.net); } b.disabled=false; };
    const bind=()=>{ box.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{ const e=box.querySelector('#pwE'); if(e) mail=e.value; plan=b.dataset.w; draw(); const n=box.querySelector(`[data-w="${plan}"]`); if(n) n.focus({preventScroll:true}); });
      box.querySelectorAll('input').forEach(i=>i.onkeydown=e=>{ if(e.key==='Enter'){ e.preventDefault(); box.querySelector('.pw-go').click(); } });
      box.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>run(b,async()=>{ const r=await call('/a3d/buy',{p:b.dataset.p,plan}); if(r.ok&&r.j.url){ LS.set('v3dWant',PWH||''); location.href=r.j.url; return; } if(r.s===401) draw(); msg(W.net); }));
      box.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>run(b,async()=>{ const a=b.dataset.a;
        if(a==='send'){ mail=box.querySelector('#pwE').value.trim(); const r=await call('/auth/start',{email:mail,lang:LANG}); if(r.ok){ sent=true; draw(); msg(W.sent); box.querySelector('#pwC').focus(); } else msg(r.s===400?W.em:r.s===429?W.lim:W.net); }
        else if(a==='chg'){ sent=false; draw(); msg(''); }
        else if(a==='verify'){ const r=await call('/auth/verify',{email:mail,code:box.querySelector('#pwC').value}); if(!r.ok){ msg(r.s===429?W.lim:r.s===400?W.bad:W.net); return; } R={tok:r.j.token,mail:r.j.email}; sent=false; save(); await sync(); msg(''); if(live()&&!was) done(); else draw(); }
        else { await call('/auth/logout',{}).catch(()=>{}); R={}; S=null; sent=false; save(); draw(); msg(''); } })); };
    legal(); draw(); if(R.tok) sync().then(()=>{ if(!box.isConnected) return; if(live()&&!was) done(); else draw(); }); }
  // Επιστροφή από Viva (?vp=1&t=…&s=…) ή Revolut (#pro-paid)
  function back(){ const q=new URLSearchParams(BOOT_URL.q), v=q.get('vp')==='1', h=/^#pro-paid/.test(BOOT_URL.h); if(!v&&!h) return false;
    history.replaceState(null,'',location.pathname+(h&&/^#pro-paid/.test(location.hash)?'':location.hash));
    // Δικό του μήνυμα πάνω από όλα: το πάνελ ξαναζωγραφίζεται όσο φορτώνει η εφαρμογή
    const n=document.createElement('div'); n.className='pw-note'; n.setAttribute('role','status'); n.innerHTML='<span></span><button type="button" aria-label="OK">✕</button>'; n.lastChild.onclick=()=>n.remove(); const say=t=>{ n.firstChild.textContent=t; }; document.body.appendChild(n); say(W.chk);
    const go=async()=>{ let ok=false; for(let i=0;i<4&&!ok;i++){ if(i) await new Promise(r=>setTimeout(r,2500));
        try{ const r=v&&q.get('t')?await call('/a3d/viva',{t:q.get('t'),s:q.get('s')||''}):await call('/a3d/check',{}); if(r.ok){ take(r); ok=r.j.pro; } }catch(e){} }
      say(ok?tx('proOk'):W.no); if(ok){ setTimeout(()=>n.remove(),12000); const h=LS.get('v3dWant'); LS.set('v3dWant',''); if(h) setTimeout(()=>{ try{ goHash(h); }catch(e){} },300); } };
    go(); return true; }
  PROON=live();
  // πότε λήγει ή έληξε, για την υπενθύμιση στην Αρχική (δεν υπάρχει αυτόματη ανανέωση)
  const exp=()=>{ if(R.life||!R.until) return null; const d=new Date(R.until).toLocaleDateString(LANG); return R.until<=Date.now()?{end:1,d}:R.until-Date.now()<7*864e5?{soon:1,d}:null; };
  return {mount,sync,back,exp,key:()=>R.tok||''}; })();

// Βαθμολογία στο App Store: μόνο στην εφαρμογή iOS/Android, μετά από ≥3 διαφορετικές μέρες χρήσης και ≥4 ανοίγματα,
// αφού ο χρήστης δουλέψει ≥90 δ. σε αυτό το άνοιγμα, το πολύ μία φορά ανά 120 μέρες. Το πότε θα φανεί το αποφασίζει η Apple (έως 3 φορές τον χρόνο).
// Store rating prompt (native only): ≥3 distinct days, ≥4 launches, ≥90 s into this session, at most once per 120 days.
if(NATIVE){ try{
  const d=new Date().toISOString().slice(0,10), days=new Set((LS.get('v3dRvD')||'').split(',').filter(Boolean)); days.add(d);
  LS.set('v3dRvD',[...days].slice(-10).join(',')); const n=(+LS.get('v3dRvN')||0)+1; LS.set('v3dRvN',String(n));
  const last=+LS.get('v3dRvT')||0;
  if(days.size>=3&&n>=4&&Date.now()-last>120*864e5) setTimeout(()=>{
    if(document.hidden||document.querySelector('dialog[open]')) return;
    const R=(window.Capacitor.Plugins&&window.Capacitor.Plugins.InAppReview)||(window.Capacitor.registerPlugin&&window.Capacitor.registerPlugin('InAppReview'));
    if(R&&R.requestReview){ LS.set('v3dRvT',String(Date.now())); R.requestReview().catch(()=>{}); }
  },90000);
}catch(e){} }
// Μετρητές δωρεάν χρήσης ανά ημέρα
function freeUse(k,add){ let u={}; try{ u=JSON.parse(LS.get('v3dFree')||'{}'); }catch(e){} const d=new Date().toISOString().slice(0,10); if(u.d!==d) u={d};
  if(add){ u[k]=(u[k]||0)+1; LS.set('v3dFree',JSON.stringify(u)); } return u[k]||0; }
// Τα πλάνα (ιστοσελίδα και εφαρμογή): χρόνος και μήνας δίπλα δίπλα, από κάτω το εφάπαξ. P: τιμές, S: μικρό κείμενο κάτω από την τιμή
const planHtml=(P,on,S)=>`<div class="pw-plans" role="group" aria-label="${esc(tx('pwPlan'))}">${['y','m','l'].filter(k=>P[k]).map(k=>`<button type="button" class="pw-pl${k==='l'&&P.y&&P.m?' pw-pll':''}" data-w="${k}" aria-pressed="${on===k}">${k==='y'&&(P.m||P.l)?`<i class="pw-tag">${esc(tx('proBest'))}</i>`:''}<span>${esc(tx({y:'pwY',m:'pwM',l:'pwL'}[k]))}</span><b>${esc(P[k])}</b><small>${esc(k==='l'?tx('pwLs'):S&&S[k]||'')}</small></button>`).join('')}</div>`;
// Τι υπάρχει πίσω από την κλειδαριά: ο πραγματικός τίτλος και το περίγραμμα αυτού που πάτησε ο χρήστης
function pwPrev(why,c){ let t=c.t||'', s=c.s||'', L=[]; const id=c.id;
  try{ if(why==='rhb'&&id&&window.RHB_TX&&RHB_TX.p[id]){ const P=RHB_TX.p[id], m=RHBBY[id]; t=P.t; s=[tx('pwPh',P.ph.length),tx('pwEx',P.ph.reduce((n,f)=>n+f[3].length,0)),tx('pwSr',m[4].filter(k=>RHB_SRC[k]).length)].join(' · '); L=P.ph.map((f,i)=>`${i+1}. ${f[0]} (${f[1]})`); }
    else if(why==='tst'&&id&&window.STX){ const T=stT(id); t=T[0]; s=T[1]; }
    else if(why==='les'&&id) t=clean(lesTitle(id));
    else if(why==='clx'){ L=(tx('clxF')||[]).slice(0,6); } }catch(e){}
  if(!t) return ''; const more=L.length>4;
  return `<div class="pw-prev"><b>🔒 ${esc(t)}</b>${s?`<span>${esc(s)}</span>`:''}${L.length?`<ul>${L.slice(0,more?3:4).map(x=>`<li>${esc(x)}</li>`).join('')}${more?'<li>…</li>':''}</ul>`:''}</div>`; }
// PWH: τι να ανοίξει μόλις ξεκλειδώσει το Pro (και μετά την επιστροφή από την πληρωμή)
let PWH='', pwPlan='year';
// Άνοιγμα από διεύθυνση, και σωστή επιστροφή: ποτέ πίσω σε κλειδωμένο ή σε όριο που τελείωσε
function goHash(h){ if(window.goTo) window.goTo(h); else applyHash(h); }
function pwFrom(h,why){ if(['case','quiz'].includes(why)) return ''; let v; try{ v=decodeURIComponent(h); }catch(e){ v=h; } const i=v.indexOf('='), k=i<0?v:v.slice(0,i), a=i<0?'':v.slice(i+1);
  if(k==='rhb') return a&&window.__rhbLock(a)?'rhb':h; if(k==='test') return a&&!PRO_CFG.freeTst.has(a)?'test=spur':h; if(k==='les') return PRO_CFG.freeLes.has(a)?h:'';
  if(/^(prob|mcase|osce|appr|ref)$/.test(k)) return k; return ['m','n','lig','loc','rom','maps'].includes(k)?h:''; }
function paywall(why,c){ c=c||{}; const from=c.from!=null?c.from:pwFrom(location.hash.slice(1),why); PWH=c.h||'';
  if(ROM) romExit(); if(LES) lesExit(); if(typeof rhbOff==='function') rhbOff(); if(PRN){ PRN=false; prnBtn.setAttribute('aria-pressed','false'); }
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  const el=document.getElementById('detail'), have=isPro(), pkgs=!!(PKG.month||PKG.year||PKG.life);
  const store=[PRO_CFG.ios&&`<a class="pw-st" href="${esc(PRO_CFG.ios)}" target="_blank" rel="noopener"> App Store</a>`,PRO_CFG.play&&`<a class="pw-st" href="${esc(PRO_CFG.play)}" target="_blank" rel="noopener">▶ Google Play</a>`].filter(Boolean).join('');
  const legal=`<p class="pw-lg"><a href="${esc(PRO_CFG.terms)}" target="_blank" rel="noopener">${esc(tx('proTermsL'))}</a> · <a href="${esc(PRO_CFG.privacy)}" target="_blank" rel="noopener">${esc(tx('proPrivL'))}</a></p>`;
  const restore=`<button class="pw-r" type="button" id="pwR">${esc(tx('proRestore'))}</button>`;
  const prev=have?'':pwPrev(why,c), WH=Object.assign({},tx('proWhy'),tx('pwWhy2'))[why]||'';
  // τα οφέλη με σειρά: πρώτα αυτό που πάτησε, μετά όσα ταιριάζουν στον ρόλο του
  const PT=tx('proPts'), hit={prob:0,rhb:1,tst:2,pat:3,loc:4,les:4,mcase:5,osce:5,case:5,quiz:5,ref:6,clx:6,appr:6,ask:7,ln:7}[why], ro={ortho:[0,2,6,1],physio:[1,0,3,2],neuro:[4,2,1,0],stud:[5,6,2,4]}[LS.get('v3dRole')]||[];
  const ord=[...new Set([hit,...ro,...PT.keys()].filter(i=>i!=null))];
  if(pkgs&&!PKG[pwPlan]) pwPlan=PKG.year?'year':PKG.month?'month':'life';
  const nat=()=>{ const P=PKG[pwPlan], pr=P.product.priceString, tr=TRIAL[pwPlan], y=pwPlan==='year', pm=PKG.year&&PKG.year.product.pricePerMonthString;
    return planHtml({y:PKG.year&&PKG.year.product.priceString,m:PKG.month&&PKG.month.product.priceString,l:PKG.life&&PKG.life.product.priceString},pwPlan[0],{y:TRIAL.year?tx('pwTryD',TRIAL.year):pm?tx('pwPer',pm):'',m:TRIAL.month?tx('pwTryD',TRIAL.month):''})
      +`<button class="pw-go" type="button" id="pwGo">${esc(tx(tr?'pwTry':'pwGo'))}</button><p class="pw-t pw-one">${esc(tx(pwPlan==='life'?'pwAutoL':(tr?'pwThen':'pwAuto')+(y?'Y':'M'),pr))}</p>`; };
  el.innerHTML=`<div class="pw" data-tall><div class="pw-h"><span class="pw-b">PRO</span><h2>${esc(tx(have?'mrPro':'pwHead'))}</h2><button class="vb" id="pwX" type="button" aria-label="${esc(tx('proLater'))}">✕</button></div>
   ${have?`<p class="pw-ok">✓ ${esc(tx('proHave'))}</p>`:prev||(WH?`<p class="pw-why">🔒 ${esc(WH)}</p>`:'')}
   ${WEB?'<div class="pw-web" id="pwWeb"></div>':have?(RC?restore:'')
   :RC?(pkgs?'<div class="pw-web" id="pwNat"></div>':`<p class="pw-t">${esc(tx('proSoon'))}</p><button class="pw-go" type="button" id="pwRe">↻ ${esc(tx('pwRetry'))}</button>`)
   :store?`<div class="pw-sts">${store}</div>`:''}
   <p class="pw-msg" id="pwMsg" aria-live="polite"></p>
   ${prev&&WH?`<p class="pw-t">${esc(WH)}</p>`:''}
   <h3 class="pw-lh">${esc(tx('pwAll'))}</h3>
   <ul class="pw-l">${ord.map(i=>PT[i]).map(x=>`<li><i aria-hidden="true">${x[0]}</i><span><b>${esc(x[1])}</b><small>${esc(x[2])}</small></span></li>`).join('')}</ul>
   ${have?'':`<p class="pw-free">🎁 ${esc(tx('proFree'))}</p>`}
   ${RC&&!have?`<p class="pw-t">${esc(tx('proTerms'))}</p>${restore}${legal}`:''}<div class="pw-leg"></div>
   <button class="pw-later" type="button" id="pwL">${esc(tx(have?'mrClose':'proLater'))}</button></div>`;
  nowEl.hidden=true; if(typeof detOn==='function'&&!detOn()) detSet(true);
  const close=()=>{ if(from){ goHash(from); return; } const r=window.currentRoot(); if(r) select(r); if(document.body.classList.contains('mob')) detSet(false); };
  const won=()=>{ const h=PWH; if(h){ PWH=''; if(window.toast) toast(tx('proOk'),5000); goHash(h); } else { paywall('',{from}); const m=document.getElementById('pwMsg'); if(m) m.textContent=tx('proOk'); } };
  el.querySelector('#pwX').onclick=close; el.querySelector('#pwL').onclick=close;
  const msg=t=>{ const m=el.querySelector('#pwMsg'); if(!m) return; m.textContent=t; if(t) m.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'}); };
  if(WEB) WEB.mount(el.querySelector('#pwWeb'),msg,won);
  const box=el.querySelector('#pwNat'), draw=()=>{ box.innerHTML=nat();
    box.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{ pwPlan={y:'year',m:'month',l:'life'}[b.dataset.w]; draw(); box.querySelector(`[data-w="${b.dataset.w}"]`).focus({preventScroll:true}); });
    const g=box.querySelector('#pwGo'); g.onclick=async()=>{ g.disabled=true; msg('');
      try{ const r=await RC.purchasePackage({aPackage:PKG[pwPlan]}); proSet(proActive(r.customerInfo||r)); if(isPro()) won(); else msg(tx('proErr')); }
      catch(e){ msg(e&&(e.userCancelled||e.code==='1')?'':tx('proErr')); } g.disabled=false; }; };
  if(box) draw();
  // χωρίς πακέτα (π.χ. άνοιξε χωρίς ίντερνετ): ξαναρωτά το κατάστημα μόνο του, και με το κουμπί
  const re=el.querySelector('#pwRe'); if(re){ const again=async()=>{ re.disabled=true; await proInit(); if(!re.isConnected) return; re.disabled=false; if(PKG.month||PKG.year||PKG.life||isPro()) paywall(why,Object.assign({},c,{from})); }; re.onclick=again; again(); }
  const rb=el.querySelector('#pwR'); if(rb) rb.onclick=async()=>{ rb.disabled=true; msg('…'); try{ const r=await RC.restorePurchases(); proSet(proActive(r.customerInfo||r)); if(isPro()&&!have) won(); else msg(tx(isPro()?'proOk':'proNone')); }catch(e){ msg(tx('proErr')); } rb.disabled=false; };
  el.scrollTop=0; el.scrollIntoView({block:'nearest',behavior:RM?'auto':'smooth'}); }
if(WEB){ proUi(); if(!WEB.back()) WEB.sync(); }
// «Δωρεάν σήμερα: απομένουν …» κάτω από τα κουίζ και τα περιστατικά
const fuHtml=(k,max)=>isPro()?'':`<p class="fu">🎁 ${esc(tx('fuLeft',Math.max(0,max-freeUse(k)),max))}</p>`;
window.paywall=paywall;
document.addEventListener('click',e=>{ const t=e.target.closest&&e.target.closest('tr[data-root]'); if(t){ window.selectRoot(t.dataset.root); document.getElementById('stage').scrollIntoView({behavior:RM?'auto':'smooth'}); } });
// Κλειδώματα
{ const _les=lesApply; lesApply=function(key,quiet){ if(!isPro()&&!quiet&&!PRO_CFG.freeLes.has(key)){ paywall('les',{id:key,h:'les='+key}); return; } const r=_les.apply(this,arguments);
    if(!isPro()){ const sel=document.getElementById('lesSel'); if(sel) [...sel.options].forEach(o=>{ if(!PRO_CFG.freeLes.has(o.value)&&!o.text.endsWith('🔒')) o.text+=' 🔒'; }); } return r; };
  if(!isPro()&&!PRO_CFG.freeLes.has(lesLast)) lesLast='n:rad';
  const _case=caseShow; caseShow=function(){ if(!isPro()){ if(freeUse('c')>=PRO_CFG.freeCases){ paywall('case',{h:'case'}); return; } } return _case.apply(this,arguments); };
  const _qn=qzNext; qzNext=function(){ if(!isPro()&&freeUse('q')>=PRO_CFG.freeQuiz){ QZ.target=null; setTimeout(()=>paywall('quiz',{h:'quiz'}),0); return; } return _qn.apply(this,arguments); };
  const _st=stApply; stApply=function(id){ if(!isPro()&&!PRO_CFG.freeTst.has(id)){ paywall('tst',{id,h:'test='+id}); return; } return _st.apply(this,arguments); };
  if(!isPro()&&!PRO_CFG.freeTst.has(ST.id)) ST.id='spur';
  const _rhb=rhbShow; rhbShow=function(id){ if(id&&window.__rhbLock(id)){ paywall('rhb',{id,h:'rhb='+id}); return; } return _rhb.apply(this,arguments); };
  
  lnBtn.addEventListener('click',e=>{ if(!isPro()&&!LN){ e.stopImmediatePropagation(); paywall('ln'); } },true); }

/* ================= 13ι. Beta: κουμπί προτάσεων ================= */
// Τα μηνύματα στέλνονται μέσω Web3Forms (FB_CFG.web3) ή ανοίγουν email (FB_CFG.mailto). Χωρίς σύνδεση μένουν στη συσκευή και στέλνονται αργότερα.
const APP_VER='0.9.0-beta', FB_CFG={ beta:true, web3:'a32adc73-8623-44e0-9a32-4fb180357529', mailto:'' };
{ const dlg=document.getElementById('fbDlg'), f=id=>document.getElementById(id), stat=t=>{ f('fbStat').textContent=t||''; };
  if(!FB_CFG.beta){ f('betaTag').hidden=true; }
  f('betaTag').title=tx('fbBeta');
  const C=tx('fbCats'); f('fbCat').innerHTML=Object.keys(C).map(k=>`<option value="${k}">${esc(C[k])}</option>`).join('');
  f('fbBtn').innerHTML='💬<span class="fbl"> '+esc(tx('fbBtn'))+'</span>'; f('fbBtn').title=tx('fbT'); f('fbBtn').setAttribute('aria-label',tx('fbT')); f('fbT').textContent=tx('fbT'); f('fbIntro').textContent=tx('fbIntro'); f('fbCatL').textContent=tx('fbCat'); f('fbMsgL').textContent=tx('fbMsg');
  f('fbMsg').placeholder=tx('fbPh'); f('fbMailL').textContent=tx('fbMail'); f('fbCtxL').textContent=tx('fbCtx'); f('fbCancel').textContent=tx('fbCancel'); f('fbSend').textContent=tx('fbSend');
  const ctx=()=>{ const sel=(nowEl.hidden?'':(nowTxt.querySelector('b')||{}).textContent)||''; return { ver:APP_VER, lang:LANG, view:location.hash.slice(1)||'-', selected:sel, root:window.currentRoot()||'-',
    screen:innerWidth+'x'+innerHeight+'@'+(devicePixelRatio||1), app:NATIVE?window.Capacitor.getPlatform():'web', pro:isPro(), ua:navigator.userAgent.slice(0,160), time:new Date().toISOString() }; };
  const queue=()=>{ try{ return JSON.parse(LS.get('v3dFbQ')||'[]'); }catch(e){ return []; } };
  async function post(m){ const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({access_key:FB_CFG.web3, subject:`[3D Anatomy ${APP_VER}] ${m.cat}`, from_name:'Anatomy 3D beta', email:m.mail||undefined, message:m.msg+(m.ctx?'\n\n---\n'+Object.entries(m.ctx).map(([k,v])=>k+': '+v).join('\n'):'')})});
    const j=await r.json().catch(()=>({})); if(!r.ok||j.success===false) throw new Error('fb '+r.status); }
  async function flush(){ if(!FB_CFG.web3||!navigator.onLine) return; let Q=queue(); while(Q.length){ try{ await post(Q[0]); Q.shift(); LS.set('v3dFbQ',JSON.stringify(Q)); }catch(e){ break; } } }
  addEventListener('online',flush); setTimeout(flush,4000);
  f('fbBtn').addEventListener('click',()=>{ stat(''); f('fbSend').disabled=false; if(dlg.showModal) dlg.showModal(); else dlg.setAttribute('open',''); setTimeout(()=>f('fbMsg').focus(),50); });
  f('fbCancel').addEventListener('click',()=>dlg.close());
  f('fbForm').addEventListener('submit',async e=>{ e.preventDefault(); const msg=f('fbMsg').value.trim(); if(!msg){ stat(tx('fbEmpty')); f('fbMsg').focus(); return; }
    const m={cat:f('fbCat').selectedOptions[0].text, msg, mail:f('fbMail').value.trim(), ctx:f('fbCtx').checked?ctx():null}; f('fbSend').disabled=true;
    const done=t=>{ stat(t); f('fbMsg').value=''; setTimeout(()=>{ if(dlg.open) dlg.close(); },1800); };
    if(FB_CFG.web3){ try{ await post(m); done(tx('fbOk')); }catch(err){ const Q=queue(); Q.push(m); LS.set('v3dFbQ',JSON.stringify(Q)); done(tx('fbQueued')); } return; }
    if(FB_CFG.mailto){ const body=m.msg+(m.ctx?'\n\n---\n'+Object.entries(m.ctx).map(([k,v])=>k+': '+v).join('\n'):''); location.href='mailto:'+FB_CFG.mailto+'?subject='+encodeURIComponent('[3D Anatomy '+APP_VER+'] '+m.cat)+'&body='+encodeURIComponent(body); done(tx('fbOk')); return; }
    const Q=queue(); Q.push(m); LS.set('v3dFbQ',JSON.stringify(Q)); done(tx('fbSaved')); });
}

/* ================= 13λ. Ιπποκράτης: ερώτηση με κείμενο ή φωνή ================= */
// Σειρά απαντήσεων: 1) βιβλιοθήκη ερευνών (clinic/hip-*.js), όταν ταιριάζουν η πάθηση ΚΑΙ το ζητούμενο, 2) το περιεχόμενο της εφαρμογής,
// 3) σχετικές ερωτήσεις της βιβλιοθήκης, 4) το AI του server, που χρεώνεται: ποτέ μόνο του όταν υπάρχει κάτι από τα παραπάνω.
// Offline: ψάχνει μύες, νεύρα, ρίζες, κλινικά τεστ και πρωτόκολλα της εφαρμογής. Online (ASK_CFG.url): ο server του βοηθού (assistant-server/)
// ρωτά το AI μόνο σε έγκυρες πηγές και απαντά με παραπομπές. Νέες online απαντήσεις μπαίνουν σε λίστα έγκρισης· οι εγκεκριμένες (GET /approved)
// αποθηκεύονται στη συσκευή και απαντώνται μετά και χωρίς ίντερνετ. Το κλειδί του AI δεν υπάρχει ποτέ μέσα στην εφαρμογή.
/* Ξεχωριστή εφαρμογή γυμναστικής & διατροφής (beta). Όσο το url είναι κενό, η γραμμή «Also try…» στο ☰ δεν φαίνεται. */
// Κουμπί «Κατέβασε στο App Store» στο μενού (μόνο στο web· στην εφαρμογή iOS δεν χρειάζεται).
const IOS_GET={el:'Κατέβασε την εφαρμογή για iPhone',en:'Get the iPhone app',de:'iPhone-App laden',fr:'Télécharger l’app iPhone',es:'Descarga la app para iPhone',it:'Scarica l’app per iPhone',pt:'Baixe o app para iPhone',ru:'Скачать приложение для iPhone',tr:'iPhone uygulamasını indir',ar:'نزّل تطبيق iPhone',zh:'下载 iPhone 应用'};
const iosGet=()=>IOS_GET[window.LANG]||IOS_GET.en;
const FIT_APP={ name:'Fit&NutriPlans', url:'https://fitnutriplans.pages.dev' };
const ASK_CFG={ url:'https://anatomy3d-assistant.mariostrouthos.workers.dev' };
// Το ραβδί του Ασκληπιού (ένα φίδι), σύμβολο του Ιπποκράτη σε όλη την εφαρμογή
const HIP_V=3, HIP_LANGS=['el','en','es','fr','de','it','pt','ru','tr','ar','zh'];
const ROD='<svg class="ico rod" viewBox="0 0 32 32" aria-hidden="true"><path d="M16 5v25" stroke="#c9962f" stroke-width="2.6" stroke-linecap="round"/><circle cx="16" cy="3.6" r="2.3" fill="#e0b04a"/><path d="M10.2 8.6C12 5.6 23.4 6.4 23.4 11.2c0 5-14.2 3.6-14.2 8.4 0 4.4 11.4 3 11.4 6.6 0 2.4-3.6 2.8-5.8 2.6" fill="none" stroke="#17a08c" stroke-width="2.7" stroke-linecap="round"/><path d="M11.4 7.2c-1.8-.9-4.2-.2-5 1.4 1.2 1.3 3.6 1.7 5.2.7z" fill="#17a08c"/><circle cx="9" cy="8.1" r=".6" fill="#fff"/></svg>';
if((tx('hm')||{}).ask) tx('hm').ask[0]=ROD; tx('proPts').forEach(x=>{ if(x[0]==='⚕️') x[0]=ROD; });
{ const f=id=>document.getElementById(id), dlg=f('askDlg'), log=f('askLog'), inp=f('askIn'), micB=f('askMic'), readC=f('askRead');
  const AI=tx('askInt'), STOPA=new Set(norm(tx('askStop')+' '+tx('stopw')).split(/\s+/).filter(Boolean));
  const tok=s=>{ const n=norm(s); if(LANG==='zh'){ const out=(n.match(/[a-z]{3,}/g)||[]).filter(w=>!STOPA.has(w)); (n.match(/[^\sa-z\p{N}]+/gu)||[]).forEach(r=>{ const c=[...r]; if(c.length<2) out.push(r); else for(let i=0;i<c.length-1;i++) out.push(c[i]+c[i+1]); }); return out; }
    return n.split(/\s+/).map(w=>LANG==='ar'?w.replace(/^(وال|بال|فال|لل|ال)/,''):LANG==='tr'?w.replace(/ı/g,'i'):w).filter(w=>w.length>2&&!STOPA.has(w)); };
  // Ίδια ρίζα λέξης: κοινή αρχή (5 έως 7 γράμματα, ανάλογα με το μήκος, ώστε thoracic ≠ thoracodorsal)· μια σύντομη λέξη ταιριάζει μόνο με λέξη λίγο μεγαλύτερη (ώμου ≠ ωμοϋοειδής)
  const hit=(a,b)=>{ if(a===b) return true; if(LANG==='zh'&&/[^a-z]/.test(a+b)) return false; if(a.length>=5&&b.length>=5){ const n=Math.min(7,Math.max(5,Math.min(a.length,b.length)-2)); return a.slice(0,n)===b.slice(0,n); } const [s,l]=a.length<b.length?[a,b]:[b,a]; return s.length>=3&&l.startsWith(s)&&l.length<=s.length+2; };
  const overlap=(N,Q)=>{ if(!N.length) return 0; let m=0; N.forEach(x=>{ if(Q.some(y=>hit(x,y))) m++; }); return m; };
  const plain=s=>String(s||'').replace(/<[^>]+>/g,'');
  // Ευρετήριο ονομάτων (φτιάχνεται την πρώτη φορά)
  let IDX=null;
  function index(){ const E=[]; const add=(type,id,names,ref)=>{ names.filter(Boolean).forEach(n=>{ const N=[...new Set(tok(String(n).split(/ \(|（/)[0]))]; if(N.length) E.push({type,id,N,ref}); }); };
    MUSC.forEach(i=>add('m',i.name,[i.nm,shortNm(i),i.en,LANG!=='el'?i.name:''],i));
    Object.values(NBY).forEach(n=>add('n',n.id,[n.nm],n));
    if(window.STX) Object.keys(STX.t).forEach(id=>add('t',id,[STX.t[id][0]],id));
    if(window.RHB_TX) Object.keys(RHB_TX.p).forEach(id=>add('r',id,[RHB_TX.p[id].t],id));
    if(typeof LIGD!=='undefined') LIGD.forEach(d=>{ const L=ligT(d[0]); add('l',d[0],[L[0],L[1]],d[0]); });
    if(window.REF_TX&&REF_TX.E&&window.REF_META) REF_META.E.forEach(e=>{ const t=REF_TX.E[e[0]]; add('g',e[0],[t&&t[0],LANG==='el'?e[3]:e[4]],e[0]); });
    return E; }
  const idxKey=()=>[!!window.STX,!!window.RHB_TX,!!(window.REF_TX&&REF_TX.E&&window.REF_META)].join();
  const isInt=w=>Object.values(AI).some(r=>{ try{ return (r instanceof RegExp?r:new RegExp(r)).test(w); }catch(e){ return false; } });
  const intents=q=>{ const n=norm(q), o={}; for(const k in AI){ try{ o[k]=(AI[k] instanceof RegExp?AI[k]:new RegExp(AI[k])).test(n); }catch(e){} } return o; };
  const RL={C:'C',T:'T',L:'L',S:'S','Α':'C','Θ':'T','Ο':'L','Ι':'S','А':'C'};
  function rootIn(q){ const m=String(q).match(/(?:^|[^\p{L}])([CTLSΑΘΟΙ])\s?-?(\d{1,2})(?!\d)/iu); if(!m) return null; const id=(RL[m[1].toUpperCase()]||m[1].toUpperCase())+m[2]; return byId[id]?id:null; }
  // Η καλύτερη οντότητα για την ερώτηση
  function best(q,I){ if(!IDX||IDX.tz!==idxKey()){ IDX=index(); IDX.tz=idxKey(); }
    const Q=tok(q), Qc=Q.filter(w=>!isInt(w)); let b=null;
    IDX.forEach(e=>{ const m=overlap(e.N,Q); if(!m) return;
      if(LANG!=='zh'&&Qc.length>1&&overlap(Qc,e.N)/Qc.length<0.5) return; /* η ερώτηση μιλά κυρίως για κάτι άλλο (π.χ. thoracic outlet ≠ θωρακοραχιαίο νεύρο) */ let s=m/e.N.length+m*0.04; if(e.type==='t'&&I.test) s+=0.15; if(e.type==='r'&&I.rehab) s+=0.15; if(e.type==='n'&&I.nerve&&!I.which) s+=0.05; if(e.type==='g') s*=0.9; /* ο Οδηγός μετά από μυ, νεύρο ή σύνδεσμο με το ίδιο όνομα */
      if(!b||s>b.s) b={...e,s,m}; });
    return b&&(b.s>=0.62||(b.m>=2&&b.s>=0.55))?b:null; }
  const line=(lbl,val)=>val?`<p><b>${esc(lbl)}:</b> ${esc(val)}</p>`:'';
  const mList=ms=>{ const u=[...new Set(ms.map(shortNm))]; return u.slice(0,14).join(tx('sep'))+(u.length>14?' '+tx('andMore'):''); };
  const rootsTxt=ids=>ids.map(GR).join(tx('sep'));
  const mAct=i=>({l:tx('askShow')+' · '+shortNm(i),f:()=>applyHash('m='+mslug(i))});
  // Απάντηση από το περιεχόμενο της εφαρμογής
  function local(q){ const I=intents(q), rid=rootIn(q), e0=rid?{type:'root',id:rid,s:1}:best(q,I), e=e0&&(e0.type==='t'||e0.type==='r')&&I.which&&I.muscles&&!I.test&&!I.rehab?null:e0;
    if(e&&e.type==='m'){ const i=e.ref, any=I.nerve||I.roots||I.origin||I.insertion||I.action, sib=MUSC.filter(m=>shortNm(m)===shortNm(i)), grp=sib.length>1&&sib.length<=5&&tok(shortNm(i)).length===e.N.length?sib:[i]; let h='';
      grp.forEach(i=>{ const oi=oiT(i); h+=`<p class="ask-e">${esc(i.nm)}</p>`;
      if(!any||I.action) h+=line(tx('spAct'),i.act!=='—'?i.actT:'');
      if(oi&&(!any||I.origin)) h+=line(tx('origin'),oi[0]); if(oi&&(!any||I.insertion)) h+=line(tx('insertion'),oi[1]);
      if(!any||I.nerve) h+=line(tx('spNerve'),i.nerve!=='—'?i.nerveT:''); if(!any||I.nerve||I.roots) h+=line(tx('rootsLbl'),rootsTxt(i.roots)); });
      const acts=[mAct(i)]; if(window.rhbFor){ const rh=(RHB_META||[]).filter(m=>m[3].includes(i.name)).slice(0,2); if(I.rehab&&window.RHB_TX) rh.forEach(m=>acts.push({l:'🏋️ '+RHB_TX.p[m[0]].t,f:()=>applyHash('rhb='+m[0])})); }
      return {h,acts,say:[plain(h.replace(/<\/p>/g,'. '))]}; }
    if(e&&e.type==='n'){ const n=e.ref, ms=musclesOf(n.id), les=LES_UL.includes(n.id)||LES_LL.includes(n.id);
      const h=`<p class="ask-e">${esc(n.nm)}</p>`+line(tx('rootsLbl'),rootsTxt(parseRoots(n.roots)))+(ms.length?line(tx('askMus')+' ('+new Set(ms.map(shortNm)).size+')',mList(ms)):'');
      const acts=[{l:tx('askShow')+' · '+shortNm({nm:n.nm}),f:()=>applyHash('n='+n.id)}]; if(les) acts.push({l:'🩺 '+tx('askLes'),f:()=>applyHash('les=n:'+n.id)});
      return {h,acts,say:[n.nm+'.',spokenRoots(parseRoots(n.roots)),ms.length?tx('innervates',ms.length)+': '+mList(ms)+'.':'']}; }
    if(e&&e.type==='root'){ const d=byId[e.id], ms=MUSC.filter(i=>i.roots.includes(e.id)), any=I.derm||I.reflex||(I.muscles&&!I.action);
      const h=`<p class="ask-e">${esc(tx('spinalRoot'))} ${esc(GR(e.id))}</p>`+((!any)?line(tx('spMove'),tr(d.move)):'')+((!any||I.derm)?line(tx('spDerm'),tr(d.derm)):'')+((!any||I.reflex)?line(tx('spReflex'),d.reflex&&d.reflex!=='—'?tr(d.reflex):''):'')+((!any||I.muscles)&&ms.length?line(tx('askMus'),mList(ms)):'');
      return {h,acts:[{l:tx('askShow')+' · '+GR(e.id),f:()=>{ window.selectRoot(e.id); const b=document.querySelector('[data-view="focus"]'); if(b) b.click(); }}],say:[plain(h).replace(/:/g,'.')]}; }
    if(e&&e.type==='t'){ const t=stT(e.id); const h=`<p class="ask-e">${esc(t[0])}</p>`+line(tx('askTcond'),t[1])+line(tx('askThow'),t[2])+line(tx('askTpos'),t[3])+(t[4]?`<p class="ask-n">${esc(t[4])}</p>`:'');
      return {h,acts:[{l:'🩺 '+tx('askOpen')+' · '+t[0],f:()=>applyHash('test='+e.id)}],say:[t[0]+'.',t[2],t[3]]}; }
    if(e&&e.type==='r'){ const P=RHB_TX.p[e.id]; const h=`<p class="ask-e">${esc(P.t)}</p><p>${esc(P.s||'')}</p><ol class="ask-ph">${P.ph.map(p=>`<li><b>${esc(p[0])}</b> · ${esc(p[1])}</li>`).join('')}</ol>`;
      return {h,acts:[{l:'🏋️ '+tx('askOpen')+' · '+P.t.split(' (')[0],f:()=>applyHash('rhb='+e.id)}],say:[P.t+'.',P.s||'']}; }
    if(e&&e.type==='l'){ const L=ligT(e.id), d=LIGBY[e.id], J=d?ligJ(d[1]):'', H=tx('lgH')||[];
      const h=`<p class="ask-e">${esc(L[0]||e.id)}</p>`+line(tx('jointL'),J)+[2,3,4,5,6].map((k,i)=>line(H[i],L[k])).join('');
      return {h,acts:[{l:tx('askShow')+' · '+(L[0]||e.id),f:()=>{ const ll=document.getElementById('lyLig'); if(ll&&!ll.checked) ll.click(); applyHash('lig='+e.id); }}],say:ligSayLines(e.id)}; }
    if(e&&e.type==='g'){ const t=REF_TX.E[e.id]||[], F=REF_TX.ui.f||[], nm=t[0]||e.id, fl=i=>String(t[i]||'').replace(/\s*\|\s*/g,'; ').replace(/💡\s*/g,'');
      const h=`<p class="ask-e">📖 ${esc(nm)}</p>`+line(F[0],fl(1))+line(F[5],fl(6));
      return {h,acts:[{l:'📖 '+tx('askOpen')+' · '+nm,f:()=>applyHash('ref='+e.id)}],say:[sayLine('',nm),sayLine(F[0],t[1]),sayLine(F[5],t[6])]}; }
    // «Ποιοι μύες κάνουν …»: αναζήτηση στις κινήσεις των μυών
    if(I.which||I.action){ const Q=tok(q).filter(w=>!isInt(w)); if(Q.length){
      let sc=MUSC.filter(i=>i.act&&i.act!=='—').map(i=>{ const A=tok(i.actT); return [i,Math.max(overlap(Q,A)/Q.length,LANG==='zh'&&A.length?overlap(A,Q)/A.length:0),Q.filter(w=>A.includes(w)).length]; }).filter(x=>x[1]>=0.99||(Q.length>2&&x[1]>=0.66)).sort((a,b)=>b[1]-a[1]||b[2]-a[2]);
      if(sc.some(x=>x[2])) sc=sc.filter(x=>x[2]); /* ακριβής λέξη πρώτα (Schulterabduktion ≠ Schulter…) */
      if(sc.length){ const ms=sc.slice(0,12).map(x=>x[0]); return {h:`<p class="ask-e">${esc(tx('askMus'))} (${sc.length})</p><ul class="ask-ml">${ms.map(i=>`<li><b>${esc(shortNm(i))}</b> · ${esc(i.actT)}</li>`).join('')}</ul>`,acts:ms.slice(0,6).map(mAct),say:[tx('askMus')+': '+mList(ms)+'.']}; } } }
    return null; }
  // Βιβλιοθήκη ερευνών (clinic/hip/). Στο άνοιγμα φορτώνουν μόνο η δομή και οι ερωτήσεις της γλώσσας· οι απαντήσεις και οι πηγές κάθε περιοχής όταν χρειαστούν.
  // HIP_META.q[id]=[περιοχή, βαθμός τεκμηρίωσης 0–2, κουμπιά, πηγές, δωρεάν, βασική ερώτηση], HIP_TX.q[id]=ερώτηση, HIP_TX.a[id]=[σύντομη απάντηση, σημεία, στην πράξη].
  let hipP=null, HX=null; const hipB={};
  const hipAdd=n=>new Promise((ok,no)=>{ const s=document.createElement('script'); s.src='clinic/hip/'+n+'.js?v='+HIP_V; s.onload=ok; s.onerror=no; document.head.appendChild(s); });
  function hipLoad(){ if(window.HIP_TX&&window.HIP_META) return Promise.resolve(true); if(!HIP_LANGS.includes(LANG)) return Promise.resolve(false);
    return hipP||(hipP=Promise.all([hipAdd('meta'),hipAdd(LANG)]).then(()=>true).catch(()=>{ hipP=null; return false; })); }
  function hipBody(id){ const r=HIP_META.q[id][0]; return hipB[r]||(hipB[r]=Promise.all([hipAdd('src-'+r),hipAdd(LANG+'-'+r)]).then(()=>true).catch(()=>{ hipB[r]=null; return false; })); }
  // Μετά το πρώτο άνοιγμα κατεβαίνουν σιγά σιγά και οι υπόλοιπες περιοχές, ώστε η βιβλιοθήκη να δουλεύει χωρίς ίντερνετ.
  let hipR=false;
  async function hipRest(){ if(hipR||!(isPro()||HIP_PRE)||!navigator.onLine||(navigator.connection||{}).saveData) return; hipR=true; await new Promise(r=>setTimeout(r,4000)); const seen=new Set(); for(const id in HIP_META.q){ const r=HIP_META.q[id][0]; if(HIP_TX.q[id]&&!seen.has(r)){ seen.add(r); if(!await hipBody(id)){ hipR=false; return; } } } }
  // Αναζήτηση: κάθε ερώτηση γίνεται έννοιες (HIP_TX.c, συνώνυμα: μέση = οσφυαλγία) και υπόλοιπες λέξεις. Οι σπάνιες λέξεις μετράνε περισσότερο.
  function hipIndex(){ const C=Object.entries(HIP_TX.c||{}), Z=(HIP_TX.c&&HIP_TX.c.z||'').split(/\s+/).filter(Boolean).map(norm);
    // «α+β»: και οι δύο λέξεις· «α+»: ολόκληρη λέξη· αλλιώς αρχή λέξης
    const K=C.filter(c=>c[0]!=='z').map(([k,v])=>[k,v.split(/\s+/).filter(Boolean).map(a=>{ const p=a.split('+'), x=p.length===2&&!p[1]; return {x,p:p.filter(Boolean).map(w=>norm(w).trim())}; })]);
    const zh=LANG==='zh', isZ=w=>Z.some(z=>z.length<5?w===z:w.startsWith(z));
    const feat=q=>{ let n=norm(q).replace(/\s+/g,' ').trim(); const W=n.split(' ').flatMap(w=>{ const m=LANG==='ar'&&(w.match(/^[وفبك]?(?:ال|لل)(.{2,})$/)||w.match(/^[وفبكل](.{3,})$/)); return m?[m[1]]:[w]; }), c=new Set(), used=new Set();
      K.forEach(([k,A])=>A.forEach(a=>{ const m=a.p.map(p=>zh?(n.includes(p)?[p]:[]):W.filter(w=>a.x?w===p:w.startsWith(p)||LANG==='de'&&p.length>4&&w.includes(p))); if(m.every(x=>x.length)){ c.add(k); m.flat().forEach(x=>used.add(x)); } }));
      if(zh){ [...used,...Z].sort((a,b)=>b.length-a.length).forEach(u=>{ n=n.split(u).join(' '); }); return {c,w:[...new Set(tok(n))]}; }
      return {c,w:[...new Set(W.filter(w=>w.length>1&&!used.has(w)&&!isZ(w)&&!STOPA.has(w)))]}; };
    const D=Object.keys(HIP_META.q).filter(id=>HIP_TX.q[id]).map(id=>({id,q:norm(HIP_TX.q[id]).replace(/\s+/g,' ').trim(),...feat(HIP_TX.q[id])}));
    const N=D.length, idf=n=>Math.log(1+N/(1+n)), dc={}, dw={}, key=w=>zh?w:w.slice(0,6);
    D.forEach(d=>{ d.c.forEach(k=>{ dc[k]=(dc[k]||0)+1; }); new Set(d.w.map(key)).forEach(k=>{ dw[k]=(dw[k]||0)+1; }); });
    D.forEach(d=>{ d.t=[...d.c].reduce((a,k)=>a+idf(dc[k]),0)+d.w.reduce((a,w)=>a+idf(dw[key(w)]),0)||1; });
    return {D,feat,idf,dc,dw,key}; }
  function hipFind(q){ if(!window.HIP_TX||!window.HIP_META) return {hit:null,near:[]}; if(!HX) HX=hipIndex();
    // Ζητά δοκιμασίες, ασκήσεις ή αποκατάσταση και η ερώτηση της βιβλιοθήκης δεν τις έχει (miss): απαντά η εφαρμογή με τα δικά της τεστ και πρωτόκολλα, η βιβλιοθήκη μόνο προτείνει.
    const {D,feat,idf,dc,dw,key}=HX, n=norm(q).replace(/\s+/g,' ').trim(), F=feat(q), T={};
    let tot=0; F.c.forEach(k=>{ T[k]=idf(dc[k]||0); tot+=T[k]; });
    const S=new Map(D.map(d=>[d,{a:0,b:0}])); F.c.forEach(k=>D.forEach(d=>{ if(d.c.has(k)){ const s=S.get(d); s.a+=T[k]; s.b+=T[k]; } }));
    F.w.forEach(w=>{ const M=D.map(d=>[d,d.w.find(x=>hit(x,w))]).filter(x=>x[1]), t=idf(Math.max(M.length,8)); tot+=t; M.forEach(([d,x])=>{ const s=S.get(d); s.a+=t; s.b+=idf(dw[key(x)]); }); });
    // a: πόσο από την ερώτηση του χρήστη καλύπτεται, b: πόσο από την ερώτηση της βιβλιοθήκης
    const R=[...S].map(([d,s])=>({id:d.id,same:d.q===n,miss:['test','rehab','ex'].some(k=>F.c.has(k)&&!d.c.has(k)),a:tot?s.a/tot:0,b:Math.min(1,s.b/d.t)})).map(x=>({...x,s:x.same?2:0.6*x.a+0.4*x.b+(HIP_META.q[x.id][5]?0.1:0)})).filter(x=>x.same||x.a>=0.4).sort((a,b)=>b.s-a.s);
    const top=R[0], core=top&&HIP_META.q[top.id][5], n1=F.c.size+F.w.length===1, gap=top?top.s-(R[1]?R[1].s:0):0;
    const ok=top&&(top.same||!top.miss&&(n1?core&&top.b>=0.9:top.a>=0.75&&top.b>=0.4||core&&top.a>=0.6&&top.b>=0.45&&gap>=0.07));
    return {hit:ok?top.id:null, near:R.slice(ok?1:0).filter(x=>x.s>=(top.same?0:top.s*0.6)).slice(0,8).map(x=>x.id)}; }
  // Στις δοκιμαστικές διευθύνσεις (πίσω από το Cloudflare Access) ανοίγει όλη η βιβλιοθήκη, για να ελεγχθεί πριν από τη δημοσίευση.
  const HIP_PRE=!FREEDEMO&&/^v\d+-[0-9a-f]{7,}\.anatomy3d-ultimate\.pages\.dev$/.test(location.hostname);
  const hipFree=id=>isPro()||HIP_PRE||!!HIP_META.q[id][4];
  function hipAct(k){ const [t,id]=[k[0],k.slice(2)];
    if(t==='r'&&window.RHB_TX&&RHB_TX.p[id]) return {l:'🏋️ '+tx('askOpen')+' · '+RHB_TX.p[id].t.split(' (')[0],f:()=>applyHash('rhb='+id)};
    if(t==='t'&&window.STX&&STX.t[id]) return {l:'🧪 '+tx('askOpen')+' · '+STX.t[id][0],f:()=>applyHash('test='+id)};
    return null; }
  async function hipShow(id,near){ const M=HIP_META.q[id], q=HIP_TX.q[id];
    if(!hipFree(id)){ answer({kind:'lib',badge:'📚 '+tx('hipLib'),h:`<p class="ask-e">${esc(q)}</p><p>🔒 ${esc(tx('hipLock'))}</p>`,near,pro:true}); return; }
    if(!await hipBody(id)){ answer({kind:'err',badge:'📡',h:`<p>${esc(tx('askNoReach'))}</p>`}); return; }
    const T=HIP_TX.a[id], rev=new Date(HIP_META.rev+'T12:00:00').toLocaleDateString(LANG,{month:'long',year:'numeric'});
    answer({kind:'lib',badge:'📚 '+tx('hipLib'),h:`<p class="ask-e">${esc(q)}</p><span class="hip-ev e${M[1]}"><i aria-hidden="true"></i>${esc(tx('hipEv')[M[1]])}</span><p class="hip-a">${esc(T[0])}</p><ul class="ask-ml">${T[1].map(x=>`<li>${esc(x)}</li>`).join('')}</ul><p class="hip-p"><b>${esc(tx('hipPr'))}:</b> ${esc(T[2])}</p>`,
      sources:M[3].map(k=>({title:HIP_META.s[k],url:'https://pubmed.ncbi.nlm.nih.gov/'+k+'/'})), foot:tx('hipRev',rev)+'. '+tx('hipDisc'), acts:M[2].map(hipAct).filter(Boolean), near, more:q, say:[T[0],...T[1],tx('hipPr')+'. '+T[2]]}); }
  const HIP_N=12; // πόσες ερωτήσεις μιας περιοχής φαίνονται πριν από το «+»
  function hipList(r,all){ const B=f('hipLib'); if(!B) return; const ok=!!(window.HIP_TX&&window.HIP_META); B.hidden=!ok; if(!ok) return;
    const ids=Object.keys(HIP_META.q).filter(id=>HIP_TX.q[id]), RG=Object.keys(HIP_TX.r).filter(k=>ids.some(id=>HIP_META.q[id][0]===k)); r=r||B.dataset.r||RG[0]; B.dataset.r=r;
    const x=(B.querySelector('.hip-r')||{}).scrollLeft||0, L=ids.filter(id=>HIP_META.q[id][0]===r).sort((a,b)=>HIP_META.q[b][4]-HIP_META.q[a][4]), V=all?L:L.slice(0,HIP_N);
    B.innerHTML=`<h3>📚 ${esc(tx('hipLib'))} <small>${ids.length.toLocaleString(LANG)}</small></h3><div class="hip-r">${RG.map(k=>`<button type="button" class="vb" data-r="${k}" aria-pressed="${k===r}">${esc(HIP_TX.r[k])}</button>`).join('')}</div><div class="hip-q">${V.map(qBtn).join('')}${V.length<L.length?`<button type="button" class="vb hip-m2" data-all="${r}">${esc(tx('hipMore',L.length-V.length))}</button>`:''}</div>`;
    B.querySelector('.hip-r').scrollLeft=x; }
  const qBtn=id=>`<button type="button" class="vb" data-h="${id}">${hipFree(id)?'':'🔒 '}${esc(HIP_TX.q[id])}</button>`;
  function hipPick(id){ sugg(''); bubble('me',esc(HIP_TX.q[id])); hipShow(id,hipFind(HIP_TX.q[id]).near.filter(x=>x!==id)); }
  // Προτάσεις όσο γράφει ο χρήστης
  function sugg(v){ const S=f('hipSug'); let ids=[]; if(v.trim().length>2&&window.HIP_TX&&window.HIP_META){ const h=hipFind(v); ids=[h.hit,...h.near].filter(Boolean).slice(0,3); } S.innerHTML=ids.map(qBtn).join(''); S.hidden=!ids.length; }
  // Αποθηκευμένες απαντήσεις: εγκεκριμένες (για όλους) και όσες ρώτησε αυτή η συσκευή
  const J=k=>{ try{ return JSON.parse(LS.get(k)||'null'); }catch(e){ return null; } };
  let APR=J('v3dAskA')||{t:0,a:[]}, MINE=J('v3dAskC')||{};
  const qkey=q=>LANG+'|'+norm(q).replace(/\s+/g,' ').trim();
  function similar(q,list){ const Q=tok(q); let b=null; list.forEach(x=>{ if(x.lang&&x.lang!==LANG) return; const A=tok(x.q); if(!A.length) return; const s=Math.min(overlap(A,Q)/A.length,overlap(Q,A)/Math.max(1,Q.length)); if(s>=0.75&&(!b||s>b.s)) b={x,s}; }); return b&&b.x; }
  async function syncApproved(){ if(!ASK_CFG.url||!navigator.onLine||Date.now()-APR.t<6*3600e3) return; try{ const r=await fetch(ASK_CFG.url+'/approved?lang='+LANG); if(r.ok){ APR={t:Date.now(),a:await r.json()}; LS.set('v3dAskA',JSON.stringify(APR)); } }catch(e){} }
  const dev=()=>{ let d=LS.get('v3dDev'); if(!d){ d=(crypto.randomUUID?crypto.randomUUID():String(Math.random()).slice(2)+Date.now()); LS.set('v3dDev',d); } return d; };
  // Απόδειξη συνδρομής για τον server του βοηθού: ο ανώνυμος κωδικός του RevenueCat (κινητό) ή το κλειδί σύνδεσης (ιστοσελίδα)
  async function proof(){ if(WEB) return {web:WEB.key()}; if(!RC) return {}; try{ return {rcId:(await RC.getAppUserID()).appUserID,os:window.Capacitor.getPlatform()}; }catch(e){ return {}; } }
  // Δομές που αναφέρει μια online απάντηση → κουμπιά για το 3D
  function structActs(st){ return (st||[]).map(s=>{ if(s.type==='root'&&byId[s.name]) return {l:tx('askShow')+' · '+GR(s.name),f:()=>window.selectRoot(s.name)};
      if(s.type==='nerve'&&NBY[s.name]) return {l:tx('askShow')+' · '+shortNm({nm:NBY[s.name].nm}),f:()=>applyHash('n='+s.name)};
      if(s.type==='muscle'){ const n=String(s.name).toLowerCase().replace(/\s+muscles?$/,''), i=MUSC.find(i=>(i.en||'').toLowerCase()===n)||MUSC.find(i=>(i.en||'').toLowerCase().startsWith(n))||MUSC.find(i=>i.nm.toLowerCase()===n); if(i) return mAct(i); }
      return null; }).filter(Boolean); }
  // Εμφάνιση
  const scroll=()=>{ log.scrollTop=log.scrollHeight; };
  function bubble(cls,html){ const d=document.createElement('div'); d.className='ask-m '+cls; d.innerHTML=html; log.appendChild(d); f('askEx').hidden=true; scroll(); return d; }
  function speak(t){ hush(); say([].concat(t).filter(Boolean).map(x=>clean(plain(x)))); }
  function answer(o){ const src=(o.sources||[]).filter(s=>/^https:\/\//.test(s.url));
    const d=bubble('bot',`<div class="ask-b ${o.kind}">${esc(o.badge)}</div>${o.h}${o.note?`<p class="ask-n">${esc(o.note)}</p>`:''}${src.length?`<div class="ask-s"><b>${esc(tx('askSrc'))}</b><ol>${src.map(s=>`<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title||s.url)}</a></li>`).join('')}</ol></div>`:''}${o.foot?`<p class="ask-n">${esc(o.foot)}</p>`:''}<div class="ask-a"></div>${o.near&&o.near.length?`<div class="hip-n"><b>${esc(tx('hipNear'))}</b>${o.near.slice(0,3).map(qBtn).join('')}</div>`:''}<div class="ask-a ask-z"></div>`);
    const btn=(l,fn,c)=>{ const b=document.createElement('button'); b.type='button'; b.className='vb'+(c?' '+c:''); b.textContent=l; b.onclick=fn; d.querySelector(c?'.ask-z':'.ask-a').appendChild(b); return b; };
    (o.acts||[]).forEach(a=>btn(a.l,()=>{ dlg.close(); setTimeout(a.f,60); }));
    if(SS&&o.say) btn('🔊 '+tx('askSay'),()=>speak(o.say));
    if(o.more) btn(tx('askMore'),e=>{ e.currentTarget.remove(); online(o.more,true); },'go');
    if(o.pro) btn('PRO',()=>{ dlg.close(); paywall('ask'); },'go');
    if(readC.checked&&o.say) speak(o.say); log.scrollTop=d.offsetTop-log.offsetTop-6; /* η αρχή της απάντησης, όχι το τέλος */ }
  const fromItem=(x,kind)=>({kind, badge:tx(kind==='ok'?'askOk':'askAi'), h:esc(x.answer).replace(/\n+/g,'<br>').replace(/^/,'<p>')+'</p>', note:kind==='ai'?tx('askAiNote'):'', sources:x.sources, acts:structActs(x.structures), say:[x.answer]});
  async function online(q,manual){ if(!ASK_CFG.url){ answer({kind:'err',badge:'ℹ️',h:`<p>${esc(manual?tx('askNoSrv'):tx('askNone')+' '+tx('askNoSrv'))}</p>`}); return; }
    const k=qkey(q); if(MINE[k]){ answer(fromItem(MINE[k],'ai')); return; }
    if(!isPro()){ answer({kind:'err',badge:'🔒',h:`<p>${esc((manual?'':tx('askNone')+' ')+tx('proWhy').ask)}</p>`,pro:true}); return; } // online ερωτήσεις μόνο με ενεργή συνδρομή
    if(!navigator.onLine){ answer({kind:'err',badge:'📴',h:`<p>${esc((manual?'':tx('askNone')+' ')+tx('askNoNet'))}</p>`}); return; }
    const w=bubble('bot wait',`<span class="ask-dots" aria-hidden="true"><i></i><i></i><i></i></span> ${esc(tx('askWait'))}`);
    let r, j={}; try{ r=await fetch(ASK_CFG.url+'/ask',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({q,lang:LANG,device:dev(),pro:isPro(),...await proof()})}); j=await r.json().catch(()=>({})); }catch(e){ r=null; }
    w.remove();
    if(!r){ answer({kind:'err',badge:'📡',h:`<p>${esc(tx('askNoReach'))}</p>`}); return; }
    if(j.error==='limit'){ answer({kind:'err',badge:'🔒',h:`<p>${esc(tx('askLimit',j.limit))}</p>`,pro:!isPro()}); return; }
    if(j.error==='busy'){ answer({kind:'err',badge:'⏳',h:`<p>${esc(tx('askBusy'))}</p>`}); return; }
    if(j.error==='refused'){ answer({kind:'err',badge:'ℹ️',h:`<p>${esc(tx('askRef'))}</p>`}); return; }
    if(!r.ok||!j.answer){ answer({kind:'err',badge:'⚠️',h:`<p>${esc(tx('askErr'))}</p>`}); return; }
    MINE[k]=j; const ks=Object.keys(MINE); if(ks.length>200) delete MINE[ks[0]]; LS.set('v3dAskC',JSON.stringify(MINE));
    if(j.limit!=null&&j.left!=null){ f('askQuota').textContent=tx('askLeft',j.left,j.limit); }
    answer(fromItem(j,'ai')); }
  let chain=Promise.resolve();
  function ask(q){ q=String(q||'').trim(); if(!q) return; inp.value=''; sugg(''); chain=chain.then(()=>askNow(q)).catch(e=>{ console.error('ask',e); answer({kind:'err',badge:'⚠️',h:'<p>'+esc(tx('askErr'))+'</p>'}); }); }
  async function askNow(q){ bubble('me',esc(q));
    if(!window.STX||!window.RHB_TX) await new Promise(res=>{ let n=0; const done=()=>{ if(++n===2) res(); }; stLoad(done); rhbLoad(done); setTimeout(res,2500); });
    await hipLoad(); const lib=hipFind(q); if(lib.hit){ await hipShow(lib.hit,lib.near); return; }
    const ap=similar(q,APR.a); if(ap){ answer(fromItem(ap,'ok')); return; }
    const o=local(q); if(o){ answer({kind:'off',badge:tx('askOff'),...o,near:lib.near,more:q}); return; }
    const mine=MINE[qkey(q)]; if(mine){ answer(fromItem(mine,'ai')); return; }
    if(lib.near.length){ answer({kind:'lib',badge:'📚 '+tx('hipLib'),h:`<p>${esc(tx('askNone'))}</p>`,near:lib.near,more:q}); return; }
    online(q,false); }
  // Μικρόφωνο: μιλάς, το κείμενο γράφεται στο πεδίο και η ερώτηση στέλνεται μόλις σταματήσεις
  let rec=null;
  function micStop(){ if(rec){ try{ rec.stop(); }catch(e){} } }
  micB.addEventListener('click',()=>{ if(rec){ micStop(); return; } if(!SR){ f('askStat').textContent=tx('askMicNo'); return; } hush();
    try{ rec=new SR(); }catch(e){ f('askStat').textContent=tx('askMicNo'); return; } rec.lang=SPEECH_LANG; rec.interimResults=true; rec.maxAlternatives=1; let fin='';
    micB.classList.add('on'); micB.setAttribute('aria-pressed','true'); f('askStat').textContent=tx('askMicOn'); inp.placeholder=tx('askMicOn');
    rec.onresult=e=>{ let t=''; fin=''; for(const x of e.results){ if(x.isFinal) fin+=x[0].transcript; else t+=x[0].transcript; } inp.value=(fin+' '+t).trim(); };
    rec.onerror=e=>{ if(e.error==='not-allowed'||e.error==='service-not-allowed') f('askStat').textContent=tx('askMicDen'); };
    rec.onend=()=>{ rec=null; micB.classList.remove('on'); micB.setAttribute('aria-pressed','false'); inp.placeholder=tx('askPh'); if(f('askStat').textContent===tx('askMicOn')) f('askStat').textContent=''; const v=inp.value.trim(); if(v&&fin) ask(v); };
    try{ rec.start(); }catch(e){ rec=null; micB.classList.remove('on'); } });
  // Κείμενα και άνοιγμα
  const btn=f('askBtn'); btn.innerHTML=ROD+'<span class="fbl"> '+esc(tx('askBtn'))+'</span>'; btn.title=tx('askT'); btn.setAttribute('aria-label',tx('askT'));
  f('askT').textContent=tx('askT'); f('askSub').textContent=tx('askSub'); inp.placeholder=tx('askPh'); inp.setAttribute('aria-label',tx('askPh'));
  f('askGo').setAttribute('aria-label',tx('askSend')); f('askGo').title=tx('askSend'); micB.setAttribute('aria-label',tx('askMic')); micB.title=SR?tx('askMic'):tx('askMicNo');
  f('askReadL').textContent=tx('askRead'); f('askX').setAttribute('aria-label',tx('obClose')); f('askClr').textContent=tx('askClear');
  f('askRod').innerHTML=ROD;
  const ex=f('askEx'); ex.innerHTML=`<ol class="hip-how">${tx('hipHow').map(x=>`<li><span aria-hidden="true">${x[0]}</span><div><b>${esc(x[1])}</b><p>${esc(x[2])}</p></div></li>`).join('')}</ol><p class="hip-d">${esc(tx('hipDisc'))}</p><section id="hipLib" hidden></section><p>${esc(tx('askTry'))}</p>`+tx('askEx').map(q=>`<button type="button" class="vb">${esc(q)}</button>`).join('')+`<button type="button" class="vb" data-ln="1">${esc(tx('askVoiceQ'))}</button>`;
  log.addEventListener('click',e=>{ const b=e.target.closest('[data-h]'); if(b) hipPick(b.dataset.h); });
  f('hipSug').addEventListener('click',e=>{ const b=e.target.closest('[data-h]'); if(b){ inp.value=''; hipPick(b.dataset.h); } });
  inp.addEventListener('input',()=>sugg(inp.value));
  ex.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.r){ hipList(b.dataset.r); return; } if(b.dataset.all){ hipList(b.dataset.all,true); return; } if(b.dataset.h){ hipPick(b.dataset.h); return; } if(b.dataset.ln){ dlg.close(); if(document.body.classList.contains('mob')) detSet(false); const l=f('listen'); l.open=true; const m=f('lnMode'); m.value='quiz'; l.scrollIntoView({block:'nearest',behavior:'smooth'}); return; } ask(b.textContent); });
  readC.checked=LS.get('v3dAskRead')!=null?LS.get('v3dAskRead')==='1':voiceOn; readC.addEventListener('change',()=>{ LS.set('v3dAskRead',readC.checked?'1':'0'); if(!readC.checked) hush(); });
  if(!SS) f('askReadW').hidden=true;
  f('askForm').addEventListener('submit',e=>{ e.preventDefault(); micStop(); ask(inp.value); });
  f('askX').addEventListener('click',()=>dlg.close()); dlg.addEventListener('close',()=>{ micStop(); hush(); });
  f('askClr').addEventListener('click',()=>{ log.innerHTML=''; ex.hidden=false; hipList(); ex.scrollTop=0; });
  btn.addEventListener('click',()=>{ if(dlg.showModal) dlg.showModal(); else dlg.setAttribute('open',''); stLoad(()=>{}); rhbLoad(()=>{}); hipLoad().then(ok=>{ hipList(); if(ok) hipRest(); }); if(window.refLoad) window.refLoad().catch(()=>{}); syncApproved(); if(!matchMedia('(max-width:700px)').matches) setTimeout(()=>inp.focus(),50); });
  window.askOpen=q=>{ btn.click(); if(q) ask(q); };
  window.__hip={find:hipFind,load:hipLoad}; // για τους ελέγχους
  setTimeout(syncApproved,8000); }

/* ================= 13κ. Οδηγός δυνατοτήτων (❓) και ξενάγηση πρώτης χρήσης ================= */
// Ο οδηγός δείχνει κάρτες που ανοίγουν κατευθείαν κάθε εργαλείο. Η ξενάγηση φωτίζει ένα ένα τα βασικά κουμπιά· εμφανίζεται μόνο την πρώτη φορά (v3dOb) και ξανά από τον οδηγό.
{ const f=id=>document.getElementById(id), dlg=f('obDlg'), btn=f('obBtn');
  btn.innerHTML='❓<span class="fbl"> '+esc(tx('obBtn'))+'</span>'; btn.title=tx('obBtnT'); btn.setAttribute('aria-label',tx('obBtnT'));
  f('obT').textContent=tx('obT'); f('obSub').textContent=tx('obSub'); f('obFoot').textContent=tx('obFoot'); f('obClose').textContent=tx('obClose'); f('obTourBtn').textContent='▶ '+tx('obTour');
  const openD=id=>{ const d=f(id); if(d){ d.open=true; d.scrollIntoView({block:'nearest'}); } };
  const ACT={ root:()=>{ const c=document.querySelector('#chips [data-id="L5"]'); if(c) c.click(); }, mus:()=>{ const i=MUSC.find(i=>/^biceps brachii/i.test(i.en||''))||MUSC.find(i=>/deltoid/i.test(i.en||'')); if(i) applyHash('m='+mslug(i)); }, nerve:()=>applyHash('n=rad'), rom:()=>applyHash('rom=sh_abd'), les:()=>applyHash('les=n:rad'),
    loc:()=>locShow(), case:()=>caseShow(), quiz:()=>qzShow(true), test:()=>stShow('slr'), rhb:()=>rhbShow(null), prn:()=>prnShow(), lay:()=>openD('layers'), listen:()=>openD('listen') };
  const F=tx('obF');
  f('obGrid').innerHTML=Object.keys(ACT).filter(k=>F[k]).map(k=>`<button type="button" class="obc" data-k="${k}"><span class="oi" aria-hidden="true">${F[k][0]}</span><b>${esc(F[k][1])}</b><span>${esc(F[k][2])}</span></button>`).join('');
  f('obGrid').addEventListener('click',e=>{ const b=e.target.closest('.obc'); if(!b) return; dlg.close(); if(innerWidth<=700) f('viewer').scrollIntoView({block:'start'}); try{ ACT[b.dataset.k](); }catch(err){} });
  btn.addEventListener('click',()=>{ tourEnd(); if(dlg.showModal) dlg.showModal(); else dlg.setAttribute('open',''); });
  f('obClose').addEventListener('click',()=>dlg.close());
  f('obTourBtn').addEventListener('click',()=>{ dlg.close(); tourStart(); });

  const STEPS=[['view','#viewer'],['chips','#rootBtn|#tbMore'],['search','#musSearch'],['rom','#romBtn|#tbMore'],['prac','#lesBtn|#tbPrac'],['rhb','#rhbBtn|#tbRhb'],['prn','#prnBtn|#tbMaps'],['layers','#layers > summary'],['help','#obBtn']];
  const qv=s=>{ for(const x of s.split('|')){ const e=document.querySelector(x); if(vis(e)) return e; } return null; };
  let T=null;
  const vis=el=>{ if(!el) return false; const r=el.getBoundingClientRect(); return r.width>0&&r.height>0&&getComputedStyle(el).visibility!=='hidden'; };
  function ui(){ if(T) return T; const o=document.createElement('div'); o.id='obTour'; o.innerHTML='<div class="obcatch"></div><div class="obs"></div><div class="obx" role="dialog" aria-modal="true" aria-live="polite"></div>'; document.body.appendChild(o);
    T={o,s:o.querySelector('.obs'),x:o.querySelector('.obx'),i:0,list:[]}; o.querySelector('.obcatch').addEventListener('click',()=>{ if(T&&T.list.length) go(T.i+1); });
    addEventListener('resize',place); addEventListener('scroll',place,true); addEventListener('keydown',e=>{ if(!T||!T.o.isConnected) return; if(e.key==='Escape') tourEnd(); else if(e.key==='ArrowRight'&&T.list.length) go(T.i+1); else if(e.key==='ArrowLeft'&&T.list.length) go(T.i-1); });
    return T; }
  function place(){ if(!T||!T.o.isConnected) return; const x=T.x, W=innerWidth, H=innerHeight, m=12, el=T.el; const xw=x.offsetWidth, xh=x.offsetHeight;
    if(!el){ T.s.className='obs none'; Object.assign(T.s.style,{left:W/2+'px',top:H/2+'px',width:'0',height:'0'}); x.style.left=Math.max(m,(W-xw)/2)+'px'; const tb=document.getElementById('tabBar'), tbh=tb&&tb.offsetHeight||0; x.style.top=Math.max(m,W<=700?H-xh-tbh-16:(H-xh)/2)+'px'; return; }
    const r=el.getBoundingClientRect(), p=6, L=Math.max(4,r.left-p), Tp=Math.max(4,r.top-p), R=Math.min(W-4,r.right+p), B=Math.min(H-4,r.bottom+p);
    T.s.className='obs'; Object.assign(T.s.style,{left:L+'px',top:Tp+'px',width:Math.max(0,R-L)+'px',height:Math.max(0,B-Tp)+'px'});
    let top; if(B-Tp>H*.5) top=Math.min(H-xh-m,B-xh-m); else if(B+m+xh<=H) top=B+m; else if(Tp-m-xh>=0) top=Tp-m-xh; else top=H-xh-m;
    let left=Math.min(W-xw-m,Math.max(m,(L+R)/2-xw/2)); x.style.left=left+'px'; x.style.top=Math.max(m,top)+'px'; }
  function hscroll(el){ scrollTo(0,0); for(let p=el.parentElement;p&&p!==document.body;p=p.parentElement){ const o=getComputedStyle(p).overflowX; if((o==='auto'||o==='scroll')&&p.scrollWidth>p.clientWidth+2){ const pr=p.getBoundingClientRect(), r=el.getBoundingClientRect(); p.scrollLeft+=(r.left+r.width/2)-(pr.left+pr.width/2); } } }
  function show1(title,text,btns){ const t=ui(); t.x.innerHTML=`<h3>${esc(title)}</h3><p>${esc(text)}</p><div class="obn">${btns}</div>`; requestAnimationFrame(place); }
  function go(i){ const t=T; if(i<0) i=0; if(i>=t.list.length){ tourEnd(); return; } t.i=i; const [k,sel]=t.list[i], el=qv(sel);
    if(k==='layers'&&el&&el.parentElement.open&&innerWidth<=700) el.parentElement.open=false;
    t.el=el; hscroll(el); const r=el.getBoundingClientRect(); if(r.bottom>innerHeight||r.top<0) scrollTo(0,0); const S=tx('obS')[k]||['',''];
    show1(S[0],S[1],`<span class="k">${esc(tx('obStep',i+1,t.list.length))}</span>${i?`<button type="button" class="vb" data-a="p">${esc(tx('obPrev'))}</button>`:`<button type="button" class="vb" data-a="x">${esc(tx('obSkip'))}</button>`}<button type="button" class="vb fbgo" data-a="n">${esc(tx(i===t.list.length-1?'obDone':'obNext'))}</button>`);
    t.x.querySelectorAll('button').forEach(b=>b.onclick=()=>{ const a=b.dataset.a; if(a==='n') go(t.i+1); else if(a==='p') go(t.i-1); else tourEnd(); });
    setTimeout(()=>{ const n=t.x.querySelector('[data-a="n"]'); if(n) n.focus({preventScroll:true}); },60); setTimeout(place,350); }
  function tourStart(){ LS.set('v3dOb','1'); const t=ui(); if(!t.o.isConnected) document.body.appendChild(t.o); if(PLAY) endPlay();
    t.list=STEPS.filter(([k,s])=>qv(s)); go(0); }
  function tourEnd(){ LS.set('v3dOb','1'); if(T&&T.o.isConnected) T.o.remove(); }
  function welcome(){ const t=ui(); t.list=[]; t.el=null; show1(tx('obWT'),tx('obW'),`<span class="k"></span><button type="button" class="vb" data-a="x">${esc(tx('obLater'))}</button><button type="button" class="vb fbgo" data-a="g">${esc(tx('obGo'))}</button>`);
    t.x.querySelectorAll('button').forEach(b=>b.onclick=()=>{ if(b.dataset.a==='g') tourStart(); else { tourEnd(); setTimeout(()=>{ if(window.homeOpen&&!document.querySelector('dialog[open]')) window.homeOpen(); },250); } }); }
  // πρώτο άνοιγμα: «Τι σε περιγράφει;» και τρία δωρεάν πράγματα για δοκιμή (13μ)· αν λείπουν τα κείμενα, η παλιά πρόταση ξενάγησης
  const first=()=>{ const ok=()=>!LS.get('v3dOb')&&!document.querySelector('dialog[open]')&&!document.getElementById('obTour'); if(!ok()) return;
    if(window.firstRun&&window.clnLoad) window.clnLoad().then(()=>{ if(ok()) window.firstRun(); }).catch(()=>{ if(ok()) welcome(); }); else welcome(); };
  window.obTour=tourStart; window.obGuide=()=>btn.click();
  if(!LS.get('v3dOb')&&!window.__deep&&!/[?&](notour|shot)=/.test(location.search)) setTimeout(first,900);
}

/* ================= 13μ. Κινητό και ευκολία: μπάρα κάτω, πάνελ από κάτω, Περισσότερα, αναζήτηση για όλα, Βιβλιοθήκη, αρχική, αγαπημένα, θέμα και γράμματα ================= */
{ const $=id=>document.getElementById(id), body=document.body, mq=matchMedia('(max-width:700px)'), H=document.documentElement;
  const fold=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ς/g,'σ');
  const toastEl=$('toast'); let toT=0;
  window.toast=(t,ms=2800)=>{ toastEl.textContent=t; toastEl.hidden=false; toastEl.style.opacity=1; clearTimeout(toT); toT=setTimeout(()=>{ toastEl.style.opacity=0; setTimeout(()=>{ toastEl.hidden=true; },300); },ms); };
  const dlgOpen=d=>{ document.querySelectorAll('dialog[open]').forEach(x=>{ if(x!==d) x.close(); }); if(!d.open){ if(d.showModal) d.showModal(); else d.setAttribute('open',''); } };
  ['moreDlg','homeDlg','favDlg','libDlg'].forEach(id=>$(id).addEventListener('click',e=>{ if(e.target===e.currentTarget) e.currentTarget.close(); }));
  const mob=()=>body.classList.contains('mob');
  const sheetUp=()=>{ if(mob()&&!detOn()) detSet(true); };

  // ---- θέμα και μέγεθος γραμμάτων ----
  function themeSet(t){ LS.set('v3dTheme',t); if(t==='light'||t==='dark') H.dataset.theme=t; else delete H.dataset.theme; }
  function fsSet(f){ LS.set('v3dFs',f); if(f&&f!=='m') H.dataset.fs=f; else delete H.dataset.fs; }

  // ---- κάτω πάνελ (στο κινητό): μισό / όλη η οθόνη, σύρσιμο για κλείσιμο ----
  const dG=$('dGrab'), dX=$('dX'), dM=$('dMore'); let dFull=false, dAuto=false, dNo=''; const hk=()=>location.hash.split('=')[0]||'#';
  const dh=full=>{ dFull=full; dAuto=false; document.body.style.setProperty('--dh',full?'calc(100dvh - var(--tbh) - 4px)':'46dvh'); dM.setAttribute('aria-label',tx(full?'shLess':'shMore')); setTimeout(resize,40); };
  window.detFull=dh; window.detIsFull=()=>dFull; dh(false); dX.setAttribute('aria-label',tx('mrClose')); dX.onclick=()=>detSet(false); dM.onclick=()=>{ dNo=dFull?hk():''; dh(!dFull); };
  { let y0=null; dG.addEventListener('pointerdown',e=>{ if(e.target===dX) return; y0=e.clientY; try{ dG.setPointerCapture(e.pointerId); }catch(_){} });
    const up=e=>{ if(y0==null) return; const dy=e.clientY-y0; y0=null; if(Math.abs(dy)<12) return; if(dy>60) { if(dFull){ dNo=hk(); dh(false); } else if(ROM) romMini(true); else detSet(false); } else if(dy<-40) dh(true); };
    dG.addEventListener('pointerup',up); dG.addEventListener('pointercancel',()=>{ y0=null; }); }
  // κάθε νέο περιεχόμενο στο πάνελ ξεκινά από πάνω. Στο κινητό: ό,τι έχει data-tall (Pro, λίστες, αναπάντητο περιστατικό) ανοίγει ψηλό και μετά το πάνελ
  // ξαναμικραίνει, εκτός αν το άλλαξε ο χρήστης (dNo: το μίκρυνε ο ίδιος, δεν ξαναψηλώνει)· κουίζ και περιστατικά δείχνουν πρώτα την ερώτηση ή την απάντηση, και το panTo() κρατά ένα σημείο
  // στην κορυφή όσο ξαναγράφεται η ίδια σελίδα (ώσπου ο χρήστης να αγγίξει το πάνελ).
  const det=$('detail'); let anc='', ancT=0;
  const ancGo=()=>{ const t=mob()&&(anc&&det.querySelector(anc)||(det.querySelector('.case-opts~.case-res')||det.querySelector('.case-v'))); det.scrollTop=+det.dataset.keepy||(t?det.scrollTop+t.getBoundingClientRect().top-det.getBoundingClientRect().top-42:0); };
  window.panTo=q=>{ anc=q; clearTimeout(ancT); ancT=setTimeout(()=>{ anc=''; },2500); ancGo(); };
  ['pointerdown','wheel'].forEach(e=>det.addEventListener(e,()=>{ anc=''; },{passive:true}));
  new MutationObserver(()=>{ const tall=mob()&&!!det.querySelector('[data-tall]');
    if(!tall) dNo=''; if(tall&&!dFull&&dNo!==hk()){ dh(true); dAuto=true; } else if(!tall&&dAuto){ dAuto=false; if(!/^#sheet/.test(location.hash)) dh(false); }
    ancGo(); }).observe(det,{childList:true});

  // ---- «Η εφαρμογή μου»: τι φαίνεται και με ποια σειρά (v3dMy, μένει στη συσκευή) ----
  // h: κρυμμένα κλειδιά · x: όσα είναι κλειστά από την αρχή και τα άνοιξε ο χρήστης · f: τα πρώτα εργαλεία της Αρχικής ανά ρόλο
  // t: τα κουμπιά της κάτω μπάρας · ly: στρώματα στο ξεκίνημα · p: «Απλή», ώσπου να αλλάξει κάτι με το χέρι
  // Κρύβονται μόνο οι δρόμοι προς ένα εργαλείο: η αναζήτηση, τα «Περισσότερα», οι πηγές, οι προειδοποιήσεις και το Pro μένουν πάντα.
  const TABDEF=['maps','prac','rhb'], TABMAX=3, FMAX=8;
  const TOOLG=[['learn',['root','mus','bones','rom','maps','ref','lib','listen']],['prac',['prac','mcase','osce']],['clin',['prob','test','rhb','sheet','appr','loc','ask']],['view',['fav','lay','sec','vw','pat']]];
  const TOOLS=TOOLG.flatMap(g=>g[1]), TOOLX=['case','les'], ANYT=new Set([...TOOLS,...TOOLX]);   // case, les: μόνο για την Αρχική και την κάτω μπάρα
  const PARTS={ rail:'#pkRail',rBone:'#pkRail>[data-pkm=bone]',rNerve:'#pkRail>[data-pkm=nerve]',rLig:'#pkRail>[data-pkm=lig]',rMore:'#pkMore',
    views:'.vbs [data-view]',voice:'#voiceBtn',spin:'#spinBtn',sex:'#sexBtn',det:'#detBtn',ob:'#obBtn',fb:'#fbBtn',hint:'.viewer>.hint',intro:'.top p,.top .legend',secs:'.wrap>.sec',
    nBone:'#nowBone',nHide:'#nowHide,#nowDig',nAgain:'#nowAgain',nLink:'#nowLink',
    cEn:'#nowTxt .en',cAct:'#nowTxt .cx-act',cRoots:'#nowTxt .cx-roots',cNerve:'#nowTxt .cx-nerve',cOi:'#nowTxt .cx-oi',cBld:'#nowTxt .cx-bld',cLay:'#nowTxt .cx-lay',cRom:'#nowTxt .cx-rom',cSt:'#nowTxt .st-c',cClx:'#nowTxt .clx',
    root:'#rootBtn',rom:'#romBtn',prac:'#lesBtn',maps:'#prnBtn',rhb:'#rhbBtn',ref:'#refBtn',ask:'#askBtn',fav:'#favBtn',lay:'#layers:not([open])',listen:'#listen:not([open])',hDay:'',hCont:'',hFav:'' };
  const MYOFF=new Set(['hFav']), MYLY=['lySkin','lyMus','lyTend','lyBone','lyLig','lyNerve','lyPN','lyPath','lyLab'];
  const myRead=t=>{ let o={}; try{ o=JSON.parse(t||'{}'); }catch(e){} o=o&&typeof o==='object'&&!Array.isArray(o)?o:{}; const A=(v,ok)=>[...new Set(Array.isArray(v)?v:[])].filter(ok), O=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{}, key=k=>k in PARTS||ANYT.has(k);
    const f={}, ly={}; Object.entries(O(o.f)).forEach(([r,l])=>{ if(Array.isArray(l)) f[r]=A(l,k=>ANYT.has(k)).slice(0,FMAX); }); Object.entries(O(o.ly)).forEach(([k,v])=>{ if(MYLY.includes(k)) ly[k]=v?1:0; });
    return {h:A(o.h,key),x:A(o.x,k=>MYOFF.has(k)),f,t:Array.isArray(o.t)?A(o.t,k=>ANYT.has(k)).slice(0,TABMAX):null,ly,p:o.p==='simple'?'simple':''}; };
  let MY=myRead(LS.get('v3dMy'));
  const shown=k=>MYOFF.has(k)?MY.x.includes(k):!MY.h.includes(k);
  const myTabs=()=>MY.t||TABDEF;
  const myCss=document.createElement('style'); myCss.id='myCss'; document.head.appendChild(myCss);
  function myPaint(){ const L=MY.h.map(k=>PARTS[k]).filter(Boolean); myCss.textContent=L.length?L.join(',')+'{display:none!important}':'';
    if(!shown('rail')&&PKF!==PKDEF||{bone:'rBone',nerve:'rNerve',lig:'rLig'}[PKF]&&!shown({bone:'rBone',nerve:'rNerve',lig:'rLig'}[PKF])||PKMORE.includes(PKF)&&!shown('rMore')) pkMode(PKDEF,true); setTimeout(resize,40); }
  const myDirty=()=>!!(MY.h.length||MY.x.length||MY.t||Object.keys(MY.f).length||Object.keys(MY.ly).length);
  const mySave=()=>{ LS.set('v3dMy',myDirty()?JSON.stringify(MY):''); myPaint(); tabDraw(); };
  myPaint();
  // τα στρώματα που διάλεξε ο χρήστης, όταν δεν ανοίγει σύνδεσμος που δείχνει κάτι συγκεκριμένο
  const myLayers=()=>MYLY.forEach(id=>{ const el=$(id), v=MY.ly[id]!=null?!!MY.ly[id]:el.defaultChecked; if(el.checked!==v) el.click(); });
  if(Object.keys(MY.ly).length&&(!window.__deep||byId[window.__deep.slice(1)])&&!/[?&](pat|shot)=/.test(location.search)) myLayers();

  // ---- μπάρα κάτω ----
  let tabLast=''; const exitAll=keep=>{ tabLast=''; if(window.refOff&&keep!=='ref') window.refOff(); if(window.clnOff) window.clnOff(); if(PRN&&keep!=='maps') prnExit(); if(LES&&keep!=='prac') lesExit(); if(RHB&&keep!=='rhb') rhbExit(); if(ROM&&keep!=='rom') romExit(); };
  const tabBar=$('tabBar');
const TABI={view:'🧍',maps:'🗺️',prac:'🩺',rhb:'🏋️',more:'☰'};
  // στενά κουμπιά: τα δικά της ονόματα η μπάρα, σύντομα ονόματα (my.s) για όσα βάζει ο χρήστης
  const shortNmT=k=>TABI[k]?tx('tb_'+k):k==='ask'?$('askBtn').textContent.replace(/^[^\p{L}]+/u,'').trim():((tx('my')||{}).sn||{})[k]||k;
  function tabDraw(){ const L=['view',...myTabs(),'more']; tabBar.style.gridTemplateColumns=`repeat(${L.length},minmax(0,1fr))`;
    tabBar.innerHTML=L.map(k=>`<button type="button" id="tb${k[0].toUpperCase()+k.slice(1)}" data-k="${k}"><span class="ti" aria-hidden="true">${TABI[k]||toolInfo(k)[0]}</span><span class="tl">${esc(shortNmT(k))}</span></button>`).join(''); tabSync(); requestAnimationFrame(tabFit); }
  function tabGo(k){ document.querySelectorAll('dialog[open]').forEach(d=>d.close()); ['layers','listen'].forEach(id=>{ const d=$(id); if(d.open) d.open=false; });
    if(k==='more'){ moreOpen(); return; }
    if(k==='view'){ if(detOn()) detSet(false); else { exitAll(); detSet(false); } tabSync(); return; }
    if(!TABI[k]){ if(tabLast===k&&detOn()){ detSet(false); tabSync(); return; } homeDo(k); tabLast=k; tabSync(); return; }
    if(tabLast) exitAll(); // άλλο εργαλείο της μπάρας είναι ανοιχτό: κλείσε το πρώτα
    const on=k==='maps'?PRN:k==='prac'?LES:RHB;
    if(on){ detSet(!detOn()); tabSync(); return; }
    exitAll(k); (k==='maps'?prnBtn:k==='prac'?lesBtn:rhbBtn).click(); detSet(true); tabSync(); }
  tabBar.addEventListener('click',e=>{ const b=e.target.closest('button'); if(b) tabGo(b.dataset.k); });
  // μεγάλες λέξεις (π.χ. «Αποκατάσταση») μικραίνουν όσο χρειάζεται για να χωρέσουν ολόκληρες
  const tabFit=()=>{ if(!mob()) return; tabBar.querySelectorAll('.tl').forEach(t=>{ t.style.fontSize=''; const w=t.clientWidth, sw=t.scrollWidth; if(sw>w){ const f=parseFloat(getComputedStyle(t).fontSize); t.style.fontSize=Math.max(8,Math.floor(f*w/sw*0.96*10)/10)+'px'; } }); };
  addEventListener('resize',()=>requestAnimationFrame(tabFit)); setTimeout(tabFit,0); if(document.fonts&&document.fonts.ready) document.fonts.ready.then(tabFit);
  function tabSync(){ const has=k=>myTabs().includes(k), k=$('moreDlg').open?'more':tabLast&&has(tabLast)&&(detOn()||body.classList.contains('mdet'))?tabLast:PRN&&has('maps')?'maps':LES&&has('prac')?'prac':RHB&&has('rhb')?'rhb':'view'; tabBar.querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.dataset.k===k)); }
  [lesBtn,prnBtn,rhbBtn].forEach(b=>new MutationObserver(tabSync).observe(b,{attributes:true,attributeFilter:['aria-pressed']}));
  window.tabSync=tabSync;

  function mobSet(){ const on=mq.matches; if(on===mob()) return;
    if(on){ if(body.classList.contains('f3d')) f3d(false); body.classList.add('mob'); body.classList.remove('detc'); body.classList.toggle('mdet',!!(ROM||LES||PRN||RHB)); }
    else { body.classList.remove('mob','mdet'); detSet(LS.get('v3dDet')!=='0'); }
    tabSync(); setTimeout(resize,60); }
  mq.addEventListener?mq.addEventListener('change',mobSet):mq.addListener(mobSet); mobSet();

  // ---- Περισσότερα ----
  const moreDlg=$('moreDlg'), moreW=$('moreW');
  $('moreBtn').textContent='☰ '+tx('tb_more');
  const tile=(k,i,t,pr)=>`<button type="button" class="mrt" data-m="${k}"${pr!=null?` aria-pressed="${!!pr}"`:''}><span class="oi" aria-hidden="true">${i}</span><span>${esc(t)}</span></button>`;
  const clnT=()=>window.clnUi&&window.clnUi('tl');
  // «Είμαι»: η ίδια επιλογή ρόλου στην Αρχική και πάνω πάνω στα «Περισσότερα»
  const roleBar=()=>{ const CU=window.clnUi, RL=CU&&CU('roles'), role=LS.get('v3dRole'); return RL?`<div class="hmr" role="group" aria-label="${esc(CU('role'))}"><span>${esc(CU('role'))}:</span>${Object.keys(HROLE).map(k=>`<button type="button" data-role="${k}" aria-pressed="${role===k}">${esc(RL[k])}</button>`).join('')}</div>`:''; };
  const roleSet=k=>{ LS.set('v3dRole',LS.get('v3dRole')===k?'':k); if(MY.p==='simple'){ MY=mySimple(); mySave(); } };
  // κάθε εργαλείο: [εικονίδιο, όνομα, μία γραμμή]
  function toolInfo(k){ const F=tx('obF')||{}, X={ref:['📖',window.refLabel?window.refLabel():tx('my').sn.ref],lib:['📚',tx('mrLib')],listen:['🎧',tx('mrListen')],fav:['⭐',tx('mrFav')],lay:['🧱',tx('mrLay')],sec:['✂️',tx('secTile')],vw:['📸',tx('vwH')],pat:['👤',tx('pat').h],case:F.case,les:F.les};
    return X[k]||homeTx()[k]||[{prob:'🩹',sheet:'📄',mcase:'📋',osce:'⏱',appr:window.icoScalpel||'🔪',test:'🧪'}[k]||'•',shortNmT(k),'']; }
  // τα πρώτα εργαλεία: όσα έβαλε ο χρήστης, αλλιώς του ρόλου του
  const myRole=()=>LS.get('v3dRole')||'any', myOwn=()=>MY.f[myRole()], myFirst=()=>(myOwn()||HROLE[LS.get('v3dRole')]||[]).filter(k=>shown(k));
  const CLNK=['prob','sheet','mcase','osce','appr'];
  // γραμμή Pro στην Αρχική και στα «Περισσότερα»: τι ανοίγει, ή ότι λήγει / έληξε (ιστοσελίδα, χωρίς αυτόματη ανανέωση)
  const proRow=()=>{ const x=WEB&&WEB.exp(); if(isPro()&&!(x&&x.soon)) return ''; const t=x?tx(x.end?'pxEnd':'pxSoon',x.d):'';
    return `<button type="button" class="pxr${x?' al':''}" data-px="1"><span class="pw-b">PRO</span><span><b>${esc(t||tx('pxCard'))}</b>${t?'':`<small>${esc(tx('pxSub'))}</small>`}</span><i aria-hidden="true">›</i></button>`; };
  const shareApp=async()=>{ const url=NATIVE&&window.Capacitor.getPlatform()==='ios'?PRO_CFG.ios:'https://anatomy3d-ultimate.pages.dev/', d={title:tx('appTitle'),text:tx('shTxt'),url};
    try{ if(navigator.share){ await navigator.share(d); return; } }catch(e){ if(e&&e.name==='AbortError') return; }
    try{ await navigator.clipboard.writeText(d.text+' '+url); toast(tx('shOk')); }catch(e){ prompt(tx('shApp'),url); } };
  function moreOpen(){ const v=[...document.querySelectorAll('.vbs [data-view]')], th=LS.get('v3dTheme')||'auto', fs=LS.get('v3dFs')||'m';
    if(!clnT()&&window.clnLoad) window.clnLoad().then(()=>{ if(moreDlg.open) moreOpen(); }).catch(()=>{});
    // με ρόλο: πρώτα τα δικά του εργαλεία, και στην «κλινική» μόνο όσα δεν φάνηκαν ήδη
    const mine=clnT()?myFirst():[], rest=CLNK.filter(k=>!mine.includes(k)&&shown(k)), T=(k,...a)=>shown(k)&&!mine.includes(k)?tile(k,...a):'', my=tx('my');
    moreW.innerHTML=`<h2 id="moreT" tabindex="-1" autofocus>${esc(tx('tb_more'))}</h2>${roleBar()}${proRow()}
    <div class="mrg">${tile('home','🏠',tx('mrHome'))}${T('fav','⭐',tx('mrFav'))}${tile('my','🎛️',my.t)}</div>
    ${mine.length?`<h3>${esc(window.clnUi('forYou'))}</h3><div class="mrg">${mine.map(k=>tile('r:'+k,toolInfo(k)[0],toolInfo(k)[1])).join('')}</div>`:''}
    ${clnT()&&rest.length?`<h3>${esc((tx('hmG')||{}).clin||'')}</h3><div class="mrg">${rest.map(k=>tile(k,clnT()[k][0],clnT()[k][1])).join('')}</div>`:''}
    <h3>${esc((tx('hmG')||{}).learn||tx('mrTools'))}</h3><div class="mrg">${T('bones','🦴',tx('mrBones'))}${T('rom','📐',tx('mrRom'),!!ROM)}${T('ref','📖',window.refLabel?window.refLabel():'📖')}${T('lib','📚',tx('mrLib'))}${T('ask',ROD,tx('askT'))}${T('listen','🎧',tx('mrListen'))}${window.progShow?tile('prog','💪',window.progLabel?window.progLabel():'💪'):''}${tile('src','📑',window.srcLabel?window.srcLabel():'Sources')}</div>
    <h3>${esc(tx('mrView'))}</h3><div class="mrc">${v.map((b,i)=>`<button type="button" data-v="${i}">${esc(b.textContent)}</button>`).join('')}</div>${posSeg('mrpos')}
    <div class="mrg">${T('lay','🧱',tx('mrLay'))}${T('sec','✂️',tx('secTile'),secMode.value!=='off')}${T('vw','📸',tx('vwH'))}${T('pat','👤',tx('pat').h)}${tile('spin','🔄',$('spinBtn').textContent,$('spinBtn').getAttribute('aria-pressed')==='true')}${tile('sex','🚻',$('sexBtn').textContent)}${tile('voice','🔊',$('voiceBtn').textContent.replace(/^\S+\s/,''),$('voiceBtn').getAttribute('aria-pressed')==='true')}${tile('ui','👁',tx('uiHide'))}${mob()?'':tile('fs','⛶',tx('fsOn'))}</div>
    <h3>${esc(tx('mrSet'))}</h3>
    <div class="seg mrl"><span>🌐 ${esc(tx('mrLang'))}</span><select id="mrLang">${$('langSel').innerHTML}</select></div>
    <div class="seg" id="mrTh"><span>🌓 ${esc(tx('mrTheme'))}</span>${['auto','light','dark'].map(k=>`<button type="button" data-th="${k}" aria-pressed="${th===k}">${esc(tx('th_'+k))}</button>`).join('')}</div>
    <div class="seg" id="mrFs"><span>🔠 ${esc(tx('mrSize'))}</span>${[['s','A−'],['m','A'],['l','A+'],['xl','A++']].map(([k,t])=>`<button type="button" data-fs="${k}" aria-pressed="${fs===k}">${t}</button>`).join('')}</div>
    <div class="mrg">${isPro()?tile('pro','💎',tx('mrPro')):''}${tile('share','📣',tx('shApp'))}${tile('guide','❓',tx('obT'))}${tile('tour','▶',tx('obTour'))}${tile('fb','💬',tx('mrFb'))}</div>
    ${!NATIVE&&PRO_CFG.ios?`<a class="iosapp" href="${esc(PRO_CFG.ios)}" target="_blank" rel="noopener">📱 ${esc(iosGet())} · App Store ↗</a>`:''}
    ${FIT_APP.url?`<a class="fitapp" href="${esc(FIT_APP.url)}" target="_blank" rel="noopener">🏃 ${esc(tx('fitApp'))}${FIT_APP.name?` <b>${esc(FIT_APP.name)}</b>`:''} ↗</a>`:''}
    ${MY.h.length?`<button type="button" class="myn" data-m="my">🎛️ ${esc(tx('my').n.replace('{0}',MY.h.length))} ›</button>`:''}
    <div class="fbbtns"><button type="button" class="vb" data-m="close">${esc(tx('mrClose'))}</button></div>`;
    moreW.querySelector('#mrLang').value=$('langSel').value;
    dlgOpen(moreDlg); tabSync(); }
  moreDlg.addEventListener('close',tabSync);
  $('moreBtn').addEventListener('click',moreOpen);
  moreW.addEventListener('change',e=>{ if(e.target.id==='mrLang'){ const ls=$('langSel'); ls.value=e.target.value; ls.dispatchEvent(new Event('change',{bubbles:true})); } });
  moreW.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.px){ paywall(''); return; }
    if(b.dataset.v!=null){ const v=[...document.querySelectorAll('.vbs [data-view]')][+b.dataset.v]; moreDlg.close(); if(v) v.click(); return; }
    if(b.dataset.role){ const k=b.dataset.role; roleSet(k); moreOpen(); moreW.querySelector(`[data-role=${k}]`).focus({preventScroll:true}); return; }
    if(b.dataset.th){ themeSet(b.dataset.th); moreW.querySelectorAll('[data-th]').forEach(x=>x.setAttribute('aria-pressed',x===b)); return; }
    if(b.dataset.fs){ fsSet(b.dataset.fs); moreW.querySelectorAll('[data-fs]').forEach(x=>x.setAttribute('aria-pressed',x===b)); return; }
    const m=b.dataset.m; if(!m) return; moreDlg.close();
    if(m.startsWith('r:')||CLNK.includes(m)){ homeDo(m.replace('r:','')); return; }
    MOREDO[m](); });
  const MOREDO={ my:()=>myOpen(), vw:()=>{ favOpen(); setTimeout(()=>{ const i=$('vwName'); if(i&&!COARSE) i.focus(); },50); }, pat:()=>patOn(), sec:()=>{ if(secMode.value!=='off') secSet('off'); else { detSet(false); secSet('ax'); const lb=$('lyBone'); if(!lb.checked) lb.click(); } },
      rom:()=>{ exitAll('rom'); if(ROM) romExit(); else { romShow(romLast); detSet(true); } }, bones:()=>{ exitAll(); bonesMode(); }, ask:()=>$('askBtn').click(), ref:()=>{ exitAll(); window.refShow&&window.refShow(null); }, prog:()=>{ exitAll(); window.progShow&&window.progShow(); detSet(true); }, src:()=>window.srcShow&&window.srcShow(), lib:libOpen, fav:favOpen,
       lay:()=>{ detSet(false); $('layers').open=true; }, pro:()=>paywall(''), share:shareApp, listen:()=>{ detSet(false); $('listen').open=true; }, home:homeOpen,
       spin:()=>$('spinBtn').click(), sex:()=>$('sexBtn').click(), voice:()=>$('voiceBtn').click(), ui:()=>{ detSet(false); f3dUi(false); }, fs:()=>fsBtn.click(),
       guide:()=>$('obBtn').click(), tour:()=>window.obTour&&window.obTour(), fb:()=>$('fbBtn').click(), close:()=>{} };

  // ---- Βιβλιοθήκη: οι κανόνες και οι πίνακες που ζούσαν κάτω από το 3D ----
  const libDlg=$('libDlg'), libB=$('libB'), libToc=$('libToc');
  const LIBN=[...document.querySelectorAll('.wrap>.sec, .wrap>.foot')].map(n=>{ const ph=document.createComment('lib'); n.before(ph); return [n,ph]; });
  function tblLabels(){ document.querySelectorAll('.tbl-wrap table').forEach(t=>{ const hd=[...t.querySelectorAll('thead th')].map(th=>th.textContent.trim());
    t.querySelectorAll('tbody tr').forEach(tr=>[...tr.children].forEach((td,i)=>{ if(td.tagName==='TD'&&!td.colSpan||td.colSpan===1){ if(hd[i]) td.dataset.l=hd[i]; } })); }); }
  function libOpen(){ $('libT').textContent=tx('mrLib'); $('libX').setAttribute('aria-label',tx('mrClose'));
    LIBN.forEach(([n])=>libB.appendChild(n)); tblLabels();
    libToc.innerHTML=LIBN.filter(([n])=>n.querySelector('h2')).map(([n],i)=>`<button type="button" data-i="${i}">${esc(n.querySelector('h2').textContent)}</button>`).join('');
    dlgOpen(libDlg); libB.scrollTop=0; }
  libToc.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; const n=LIBN[+b.dataset.i][0]; libB.scrollTo({top:n.offsetTop-libB.offsetTop-8,behavior:'smooth'}); });
  libDlg.addEventListener('close',()=>LIBN.forEach(([n,ph])=>ph.after(n)));
  $('libX').onclick=()=>libDlg.close();
  libB.addEventListener('click',e=>{ const r=e.target.closest('tr[tabindex],.k[data-id],[data-root]'); if(r) setTimeout(()=>{ libDlg.close(); sheetUp(); },0); });
  window.libOpen=libOpen;

  // ---- Αγαπημένα και πρόσφατα ----
  const jget=k=>{ try{ return JSON.parse(LS.get(k)||'[]'); }catch(e){ return []; } };
  let FAV=jget('v3dFav'), REC=jget('v3dRec');
  const save=()=>{ LS.set('v3dFav',JSON.stringify(FAV)); LS.set('v3dRec',JSON.stringify(REC)); };
  const KI={root:'🧬',m:'💪',n:'⚡',rom:'📐',rhb:'🏋️',test:'🧪',maps:'🗺️',print:'🗺️',les:'🩺',case:'🩺',quiz:'🎯',loc:'🧭',prob:'🩹',appr:'🔪',mcase:'📋',osce:'⏱'};
  function hashLabel(h){ let v; try{ v=decodeURIComponent(h); }catch(e){ v=h; } if(!v) return null;
    if(byId[v]) return {k:'root',l:byId[v].gr+(byId[v].gr!==v?' ('+v+')':'')+' · '+ordName(v).trim()};
    const [k,...r]=v.split('='), a=r.join('=');
    try{
      if(k==='m'){ const i=MUSC.find(i=>mslug(i)===a); return i&&{k,l:i.nm}; }
      if(k==='n'&&NBY[a]) return {k,l:NBY[a].nm};
      if(k==='lig'&&LIGBY[a]) return {k,l:ligT(a)[0]||a};
      if(k==='rom'&&ROMBY[a]){ const R=ROMBY[a]; return {k,l:tx('romJ')[R.j]+': '+tx('romM')[R.m]}; }
      if(['prob','appr','mcase','osce'].includes(k)&&window.clnLabel){ const l=window.clnLabel(k,a); return l&&{k,l}; }
      if(k==='rhb') return {k,l:a&&window.RHB_TX&&RHB_TX.p[a]?RHB_TX.p[a].t:tx('tb_rhb')};
      if(k==='test') return {k,l:stT(a)[0]||a};
      if(k==='maps'||k==='print') return {k,l:tx('tb_maps')+(a&&tx('mapT')[a]?': '+tx('mapT')[a]:'')};
      const F=tx('obF')||{}; if(k==='case'||k==='quiz'||k==='loc') return {k,l:(F[k]||[0,k])[1]};
      if(k==='les'){ const nm=nowEl.hidden?'':(nowTxt.querySelector('b')||{}).textContent; return {k,l:(F.les||[0,''])[1]+(nm?': '+nm:'')}; }
    }catch(e){}
    return null; }
  let recT=0;
  window.__recNote=h=>{ clearTimeout(recT); recT=setTimeout(()=>{ favSync(); const L=hashLabel(h); if(!L) return; REC=REC.filter(x=>x.h!==h); REC.unshift({h,l:L.l,k:L.k}); REC=REC.slice(0,15); save(); },700); };
  const favBtn=$('favBtn');
  function favSync(){ const h=location.hash.slice(1), on=!!h&&FAV.some(x=>x.h===h); favBtn.setAttribute('aria-pressed',on); favBtn.textContent=on?'★':'☆'; const t=tx(on?'favDel':'favAdd'); favBtn.title=t; favBtn.setAttribute('aria-label',t); }
  favBtn.addEventListener('click',()=>{ const h=location.hash.slice(1); const L=h&&hashLabel(h); if(!L){ toast(tx('favNone')); return; }
    if(FAV.some(x=>x.h===h)){ FAV=FAV.filter(x=>x.h!==h); toast(tx('favRm')); } else { FAV.unshift({h,l:L.l,k:L.k}); toast(tx('favSaved')+': '+L.l); } save(); favSync(); });
  addEventListener('hashchange',favSync); favSync();
  function go(h){ document.querySelectorAll('dialog[open]').forEach(d=>d.close()); let v; try{ v=decodeURIComponent(h); }catch(e){ v=h; }
    if(byId[v]){ exitAll(); window.selectRoot(v); setHash(v); sheetUp(); return; }
    const k=v.split('=')[0]; if(['m','n'].includes(k)) exitAll(); applyHash(h); if(['rom','rhb','test','maps','print','les','case','quiz','loc','prob','appr','mcase','osce'].includes(k)) sheetUp(); tabSync(); }
  window.goTo=go;
  const favDlg=$('favDlg'), favW=$('favW');
  const row=(x,rm)=>`<div class="fvi"><button type="button" class="go" data-h="${esc(x.h)}">${x.k==='appr'&&window.icoScalpel||KI[x.k]||'•'} ${esc(x.l)}</button>${rm?`<button type="button" class="rm" data-rm="${esc(x.h)}" aria-label="${esc(tx('favDel'))}">✕</button>`:''}</div>`;
  function favOpen(){ favW.innerHTML=`<h2 id="favT">${esc(tx('mrFav'))}</h2>${vwHtml()}<h3>${esc(tx('favH'))}</h3><div class="fvl">${FAV.length?FAV.map(x=>row(x,1)).join(''):`<p class="fvn">${esc(tx('favNone'))}</p>`}</div>
    <h3>${esc(tx('recH'))}</h3><div class="fvl">${REC.length?REC.map(x=>row(x,0)).join(''):`<p class="fvn">${esc(tx('recNone'))}</p>`}</div><div class="fbbtns"><button type="button" class="vb" data-x="1">${esc(tx('mrClose'))}</button></div>`; dlgOpen(favDlg); }
  favW.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.x){ favDlg.close(); return; } if(vwClick(b)) return;
    if(b.dataset.rm){ FAV=FAV.filter(x=>x.h!==b.dataset.rm); save(); favSync(); favOpen(); return; } if(b.dataset.h) go(b.dataset.h); });
  window.favOpen=favOpen;

  // ---- Αρχική: «Τι θέλεις να κάνεις;» ----
  const homeDlg=$('homeDlg'), homeW=$('homeW');
  const HMG=[['learn',['root','mus','bones','rom','maps']],['prac',['prac','mcase','osce']],['clin',['test','rhb','sheet','appr','loc','ask']]];
  // ανά ρόλο: τα εργαλεία που χρησιμοποιεί πιο συχνά, πρώτα
  const HROLE={ortho:['prob','appr','test','rhb','mcase','rom'],physio:['prob','rhb','sheet','test','rom','osce'],neuro:['loc','case','root','maps','les','test','rhb','prob'],stud:['prob','mcase','osce','mus','root','prac']};
  // το πρώτο, μεγάλο κουμπί: ο εντοπισμός βλάβης για τον νευρολόγο, ο οδηγός ανά πρόβλημα για τους υπόλοιπους
  const HTOP={neuro:'loc'};
  // για τον νευρολόγο: ειδικά κουμπιά για περιστατικά, ρίζες και προσομοίωση βλάβης, με τα κείμενα του οδηγού ❓
  const obT=role=>{ const F=role==='neuro'&&tx('obF'); return F?{case:F.case,root:F.root,les:F.les}:{}; };
  const homeTx=()=>Object.assign({},tx('hm')||{},clnT()||{},obT(LS.get('v3dRole')));
  // Περιστατικό της ημέρας: ένα από τα μυοσκελετικά περιστατικά, δωρεάν για όλους (js/clinic.js)
  const dayRow=()=>{ if(!shown('hDay')||!shown('mcase')) return ''; const d=window.clnDay&&window.clnDay(); if(!d) return ''; return `<button type="button" class="hmd${d.done?' ok':''}" data-day="${esc(d.id)}"><span class="oi" aria-hidden="true">${d.done?'✅':'📅'}</span><span><small>${esc(tx('dyT'))}</small><b>${esc(d.t)}</b><small>${esc([d.done?tx('dyDone'):isPro()?'':tx('dyS'),d.n>1?'🔥 '+tx('dyRow',d.n):''].filter(Boolean).join(' · '))}</small></span></button>`; };
  function homeOpen(){ homeW.classList.remove('w1'); const HM=homeTx(), CU=k=>window.clnUi&&window.clnUi(k), last=REC.find(x=>x.h!==location.hash.slice(1))||REC[0];
    if(!clnT()&&window.clnLoad) window.clnLoad().then(()=>{ if(homeDlg.open) homeOpen(); }).catch(()=>{});
    const role=LS.get('v3dRole'), RL=CU('roles'), t=k=>{ const I=toolInfo(k); return `<button type="button" class="hmt" data-a="${k}"><span class="oi" aria-hidden="true">${I[0]}</span><b>${esc(I[1])}</b><span>${esc(I[2]||'')}</span></button>`; };
    const grid=ks=>`<div class="hmg">${ks.filter(k=>(HM[k]||own&&own.includes(k))&&shown(k)).map(t).join('')}</div>`, own=myOwn(), mine=RL&&(own||HROLE[role])&&myFirst(), top=own?mine&&mine[0]:shown(HTOP[role]||'prob')?HTOP[role]||'prob':'', TP=top==='prob'?['🩹',...(CU('hmProb')||[])]:top&&toolInfo(top);
    const all=HMG.filter(([g,ks])=>ks.some(k=>HM[k]&&shown(k))).map(([g,ks])=>`<h3 class="hmh">${esc((tx('hmG')||{})[g]||g)}</h3>${grid(ks)}`).join('');
    homeW.innerHTML=`<h2 id="homeT" tabindex="-1" autofocus>${esc(tx('hmT'))}</h2>${RL?roleBar():`<p class="fbi">${esc(tx('hmSub'))}</p>`}
    ${last&&shown('hCont')?`<button type="button" class="hmc" data-h="${esc(last.h)}">↩ ${esc(tx('hmCont',last.l))}</button>`:''}
    ${(x=>x&&WEB&&WEB.exp()?x:'')(proRow())}${dayRow()}
    ${RL&&top?`<button type="button" class="hmp" data-a="${top}"><span class="oi" aria-hidden="true">${TP[0]}</span><span><b>${esc(TP[1])}</b><small>${esc(TP[2])}</small></span></button>`:''}
    ${shown('hFav')&&(FAV.length||VWS.length)?`<h3 class="hmh">${esc(tx('my').hFav)}</h3><div class="fvl">${FAV.slice(0,6).map(x=>row(x,0)).join('')}${VWS.slice(0,3).map((x,i)=>`<div class="fvi"><button type="button" class="go" data-vw="${i}">📸 ${esc(x.n)}</button></div>`).join('')}</div>`:''}
    ${mine?`${mine.some(k=>k!==top)?`<h3 class="hmh">${esc(CU('forYou'))}</h3>${grid(mine.filter(k=>k!==top))}`:''}<details class="hma"><summary>${esc(CU('everything'))}</summary>${all}</details>`:all}
    ${WEB&&WEB.exp()?'':proRow()}
    <button type="button" class="myn" data-my="1">🎛️ <b>${esc(tx('my').t)}</b><small>${esc(tx('my').hs)}</small><i aria-hidden="true">›</i></button>
    <label class="hmf"><input type="checkbox" id="hmShow"${LS.get('v3dHome')==='0'?'':' checked'}> ${esc(tx('hmShow'))}</label>
    <div class="fbbtns"><button type="button" class="vb" data-x="1">${esc(tx('mrClose'))}</button></div>`; dlgOpen(homeDlg); }
  homeW.addEventListener('change',e=>{ if(e.target.id==='hmShow') LS.set('v3dHome',e.target.checked?'1':'0'); });
  homeW.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; if(b.dataset.x){ homeDlg.close(); return; } if(b.dataset.my){ myOpen(); return; } if(b.dataset.vw!=null){ vwClick(b); homeDlg.close(); return; } if(b.dataset.h){ go(b.dataset.h); return; }
    if(b.dataset.px){ paywall(''); return; } if(b.dataset.day){ go('mcase='+b.dataset.day); return; }
    if(b.dataset.w1!=null){ firstAct(b.dataset.w1); return; }
    if(b.dataset.role){ roleSet(b.dataset.role); homeOpen(); return; }
    const a=b.dataset.a; if(!a) return; homeDlg.close(); homeDo(a); });
  // ανοίγει ένα εργαλείο της Αρχικής
  function homeDo(a){
    if(CLNK.includes(a)){ exitAll(); window.clnShow(a,null); detSet(true); return; }
    const HOMEDO={ test:()=>{ exitAll('prac'); stShow(); detSet(true); }, root:()=>$('rootBtn').click(), mus:()=>setTimeout(()=>{ srIn.focus(); },80), bones:()=>{ exitAll(); bonesMode(); }, rom:()=>{ exitAll('rom'); romShow(romLast); detSet(true); },
       case:()=>{ exitAll('prac'); caseShow(); detSet(true); }, les:()=>{ exitAll('prac'); lesApply(lesLast); detSet(true); }, prac:()=>tabGo('prac'), loc:()=>{ exitAll('prac'); locShow(); detSet(true); }, maps:()=>tabGo('maps'), rhb:()=>tabGo('rhb'), ask:()=>$('askBtn').click() }; (HOMEDO[a]||MOREDO[a])(); }
  window.homeOpen=homeOpen;
  // ---- Οθόνη «Η εφαρμογή μου» ----
  const myDlg=document.createElement('dialog'), myW=document.createElement('div'); myDlg.id='myDlg'; myDlg.className='fbd mored myd'; myDlg.setAttribute('aria-labelledby','myT'); myW.className='mw'; myDlg.appendChild(myW); body.appendChild(myDlg);
  myDlg.addEventListener('click',e=>{ if(e.target===myDlg) myDlg.close(); });
  let myUndo='', myOpenS=null;
  const txtOf=id=>$(id).textContent.replace(/^[^\p{L}]+/u,'').trim();
  function myDraw(){ const M=tx('my'), first=myOwn()||HROLE[LS.get('v3dRole')]||[], P=k=>pkT(k);
    if(!myOpenS) myOpenS=new Set([mob()?'t':'f']);
    const sw=(k,i,t)=>`<label class="mys"><span aria-hidden="true">${i}</span><span>${esc(t)}</span><input type="checkbox" role="switch" data-sw="${k}"${shown(k)?' checked':''}></label>`;
    const sec=(id,i,t,s,h)=>`<details class="myx" data-s="${id}"${myOpenS.has(id)?' open':''}><summary><span aria-hidden="true">${i}</span><b>${esc(t)}</b></summary>${s?`<p class="fbi">${esc(s)}</p>`:''}${h}</details>`;
    // λίστα με σειρά: πιο πάνω, βγάλε, πρόσθεσε
    const pick=(id,L,max)=>`<ol class="myl">${L.map((k,i)=>{ const I=toolInfo(k); return `<li><span class="oi" aria-hidden="true">${I[0]}</span><span>${esc(I[1])}</span><button type="button" class="vb ico" data-up="${id}:${k}"${i?'':' disabled'} aria-label="${esc(M.up+': '+I[1])}" title="${esc(M.up)}">↑</button><button type="button" class="vb ico" data-rm="${id}:${k}" aria-label="${esc(M.rm+': '+I[1])}" title="${esc(M.rm)}">✕</button></li>`; }).join('')}</ol>`
      +(L.length<max?`<p class="myh">${esc(M.add)}</p><div class="myc">${[...ANYT].filter(k=>!L.includes(k)).map(k=>`<button type="button" data-add="${id}:${k}">${toolInfo(k)[0]} ${esc(id==='t'?shortNmT(k):toolInfo(k)[1])}</button>`).join('')}</div>`:'');
    const tools=TOOLG.map(([g,ks])=>`<h3 class="hmh">${esc(g==='view'?tx('mrView'):(tx('hmG')||{})[g])}</h3>${ks.map(k=>sw(k,toolInfo(k)[0],toolInfo(k)[1])).join('')}`).join('');
    const lay=MYLY.map(id=>`<label class="mys"><span aria-hidden="true"></span><span>${esc($(id).parentElement.textContent.trim())}</span><input type="checkbox" role="switch" data-ly="${id}"${(MY.ly[id]!=null?MY.ly[id]:$(id).defaultChecked)?' checked':''}></label>`).join('');
    const rail=sw('rail','👆',P('h'))+(shown('rail')?[['rBone','bone'],['rNerve','nerve'],['rLig','lig']].map(([k,p])=>sw(k,PKI[p],P('h')+': '+P(p))).join('')+sw('rMore','➕',P('h')+': '+P('more')):'');
    const scr=rail+(mob()?'':sw('views','🧍',M.views)+sw('voice','🔊',M.voice)+sw('spin','🔄',txtOf('spinBtn'))+sw('sex','🚻',M.sex)+sw('det','📋',M.det)+sw('ob','❓',tx('obT'))+sw('fb','💬',tx('mrFb'))+sw('intro','📝',M.intro)+sw('hint','🖱️',M.hint)+sw('secs','📚',M.secs));
    const card=[['cEn','🔤',M.en],['cAct','🏃',M.act],['cRoots','🧬',M.roots],['cNerve','⚡',M.nerve],['cOi','📍',tx('origin')+', '+tx('insertion')],['cBld','🩸',tx('bldL')],['cLay','🧱',M.lay],['cRom','📐',M.rom],['cSt','🧪',tx('stRel')],['cClx','🩺',tx('clxT').replace(/^[^\p{L}]+/u,'')],['nBone','🦴',M.nBone],['nHide','✂️',M.nHide],['nAgain','🔁',txtOf('nowAgain')],['nLink','🔗',tx('linkTip')]].map(a=>sw(...a)).join('');
    const home=sw('hDay','📅',tx('dyT'))+sw('hCont','↩',M.hCont)+sw('hFav','⭐',M.hFav);
    const st=myW.scrollTop, st2=myDlg.scrollTop, plain=!myDirty();
    myW.innerHTML=`<h2 id="myT" tabindex="-1" autofocus>🎛️ ${esc(M.t)}</h2><p class="fbi">${esc(M.s)}</p>
    <div class="myq"><button type="button" data-q="simple" aria-pressed="${MY.p==='simple'}"><b>${esc(M.simple)}</b><small>${esc(M.simpleS)}</small></button><button type="button" data-q="all" aria-pressed="${plain}"><b>${esc(M.all)}</b><small>${esc(M.allS)}</small></button></div>
    ${myUndo?`<button type="button" class="vb" data-q="undo">↶ ${esc(M.undo)}</button>`:''}
    ${roleBar()}
    ${mob()?sec('t','📱',M.tabs,M.tabsS.replace('{0}',TABMAX),pick('t',myTabs(),TABMAX)):''}
    ${sec('f','🏠',M.first,M.firstS,pick('f',first,FMAX)+home)}
    ${sec('o','🧰',M.tools,M.toolsS,tools)}
    ${sec('l','🧍',M.d3,M.d3S,lay)}
    ${sec('b','🔘',M.btns,'',scr)}
    ${sec('c','💪',M.card,'',card)}
    <p class="fbi">${esc(M.dev)}</p>
    <div class="fbbtns"><button type="button" class="vb fbgo" data-q="done">${esc(M.done)}</button></div>`;
    myW.scrollTop=st; myDlg.scrollTop=st2; }
  function myOpen(){ if(!clnT()&&window.clnLoad) window.clnLoad().then(()=>{ if(myDlg.open) myDraw(); }).catch(()=>{}); if(!myDlg.open){ myUndo=''; myOpenS=null; } myDraw(); dlgOpen(myDlg); myDlg.scrollTop=myW.scrollTop=0; }
  // «Απλή»: τα τέσσερα πρώτα εργαλεία του ρόλου και τα βασικά, χωρίς τις λεπτομέρειες
  function mySimple(){ const r=(HROLE[LS.get('v3dRole')]||['mus','root','bones','rhb']).slice(0,4), keep=new Set([...r,'mus','bones','ask','fav','lay']);
    const t=[...TABDEF,...r,'mus'].filter((k,i,a)=>keep.has(k)&&a.indexOf(k)===i).slice(0,TABMAX);
    return myRead(JSON.stringify({p:'simple',h:[...TOOLS.filter(k=>!keep.has(k)),'rMore','spin','sex','voice','fb','intro','hint','secs','cEn','cBld','cLay','cRom'],f:{[myRole()]:r},t})); }
  // σβήσιμο ή άναμμα εργαλείου: ό,τι κρύβεται φεύγει και από την κάτω μπάρα και από τα πρώτα, ό,τι μπαίνει εκεί ξαναφαίνεται
  function mySet(k,on){ if(MYOFF.has(k)){ MY.x=MY.x.filter(x=>x!==k); if(on) MY.x.push(k); return; } MY.h=MY.h.filter(x=>x!==k); if(on) return; MY.h.push(k);
    if(ANYT.has(k)){ if(myTabs().includes(k)) MY.t=myTabs().filter(x=>x!==k); Object.keys(MY.f).forEach(r=>{ MY.f[r]=MY.f[r].filter(x=>x!==k); }); } }
  const myList=(id,fn)=>{ if(id==='t') MY.t=fn([...myTabs()]); else MY.f[myRole()]=fn([...(myOwn()||HROLE[LS.get('v3dRole')]||[])]); };
  myW.addEventListener('toggle',e=>{ const s=e.target.dataset&&e.target.dataset.s; if(s) myOpenS[e.target.open?'add':'delete'](s); },true);
  myW.addEventListener('change',e=>{ const i=e.target, k=i.dataset.sw, l=i.dataset.ly; if(!k&&!l) return; MY.p=''; myUndo='';
    if(l){ if(i.checked===$(l).defaultChecked) delete MY.ly[l]; else MY.ly[l]=i.checked?1:0; if($(l).checked!==i.checked) $(l).click(); } else mySet(k,i.checked);
    mySave(); myDraw(); const n=myW.querySelector(k?`[data-sw=${k}]`:`[data-ly=${l}]`); if(n) n.focus({preventScroll:true}); });
  myW.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return; const D=b.dataset;
    if(D.q==='done'){ myDlg.close(); return; }
    if(D.role){ roleSet(D.role); myDraw(); myW.querySelector(`[data-role=${D.role}]`).focus({preventScroll:true}); return; }
    if(D.q){ const was=JSON.stringify(MY); if(D.q==='undo'){ MY=myRead(myUndo); myUndo=''; } else { MY=D.q==='simple'?mySimple():myRead(''); myUndo=was; } mySave(); myLayers(); myDraw(); myW.querySelector('[data-q=simple]').focus({preventScroll:true}); return; }
    const a=D.up||D.rm||D.add; if(!a) return; const [id,k]=a.split(':'); MY.p=''; myUndo='';
    myList(id,L=>{ const i=L.indexOf(k); if(D.add) L.push(k); else if(D.rm) L.splice(i,1); else if(i>0) L.splice(i-1,2,k,L[i-1]); return L; }); if(D.add) mySet(k,true);
    mySave(); myDraw(); const n=myW.querySelector(D.rm?`[data-add="${a}"]`:`[data-up="${a}"]:not([disabled]),[data-rm="${a}"]`); if(n) n.focus({preventScroll:true}); });
  window.myOpen=myOpen;
  tabDraw();
  if(myTabs().includes('appr')) addEventListener('load',()=>tabDraw()); // το νυστέρι ζωγραφίζεται στο js/clinic.js

  // ---- Πρώτο άνοιγμα: ρόλος και μετά τρία πράγματα για άμεση δοκιμή, όλα δωρεάν ----
  const W1={ortho:['sh','dp','lach'],physio:['sh','neck','abd'],neuro:['loc','rad','maps'],stud:['quiz','mus','day'],any:['mus','abd','bones']};
  const W1GO={sh:'prob=sh',neck:'rhb=neckpain',abd:'rom=sh_abd',dp:'appr=dp',lach:'test=lach',rad:'les=n:rad',maps:'maps=derm',quiz:'quiz'};
  function firstRun(role){ const RL=window.clnUi('roles')||{}, IC={ortho:'🦴',physio:'🏋️',neuro:'🧠',stud:'🎓'}, T=tx('w2');
    homeW.classList.add('w1');
    homeW.innerHTML=role?`<h2 id="homeT" tabindex="-1" autofocus>${esc(tx('w2T'))}</h2><p class="fbi">${esc(tx('w2S'))}</p>
      <div class="w1l">${W1[role].map(k=>`<button type="button" class="w1b" data-w1="go:${k}"><span class="oi" aria-hidden="true">${k==='dp'&&window.icoScalpel||T[k][0]}</span><span><b>${esc(T[k][1])}</b><small>${esc(T[k][2])}</small></span></button>`).join('')}</div>
      <div class="w1f"><button type="button" class="vb" data-w1="back">‹ ${esc(tx('w2Back'))}</button><button type="button" class="vb" data-w1="tour">▶ ${esc(tx('obTour'))}</button><button type="button" class="vb" data-w1="view">🧍 ${esc(tx('w2View'))}</button></div>`
    :`<p class="w1a">${esc(tx('appTitle'))}</p><h2 id="homeT" tabindex="-1" autofocus>${esc(tx('w1T'))}</h2><h3 class="w1q">${esc(tx('w1Q'))}</h3>
      <div class="w1g">${Object.keys(HROLE).map(k=>`<button type="button" class="w1r" data-w1="${k}"><span class="oi" aria-hidden="true">${IC[k]}</span><b>${esc(RL[k])}</b></button>`).join('')}</div>
      <button type="button" class="w1any" data-w1="any">${esc(tx('w1Any'))} ›</button><p class="fbi">${esc(tx('w1S'))}</p>`;
    dlgOpen(homeDlg); homeW.scrollTop=homeDlg.scrollTop=0; }
  function firstAct(a){ if(a==='back'){ firstRun(); return; } if(W1[a]){ LS.set('v3dRole',a==='any'?'':a); firstRun(a); return; }
    homeDlg.close(); if(a==='tour'){ window.obTour(); return; } if(a==='view') return;
    const k=a.slice(3); if(W1GO[k]){ go(W1GO[k]); return; }
    if(k==='bones') homeDo('bones'); else if(k==='day'){ const d=window.clnDay(); if(d) go('mcase='+d.id); }
    else if(k==='mus'){ const i=MUSC.find(i=>/^biceps brachii/i.test(i.en||'')); if(i) go('m='+mslug(i)); }
    else if(k==='loc'){ go('loc'); setTimeout(()=>{ const e=document.querySelector('#detail .lz-e'); if(e) e.click(); },400); } }
  homeDlg.addEventListener('close',()=>{ if(homeW.classList.contains('w1')) LS.set('v3dOb','1'); });
  window.firstRun=firstRun;
  if(LS.get('v3dOb')&&LS.get('v3dHome')!=='0'&&!window.__deep&&!/[?&](notour|shot|nohome)=/.test(location.search)) setTimeout(()=>{ if(!document.querySelector('dialog[open]')&&!document.getElementById('obTour')) homeOpen(); },1400);

  // ---- Αναζήτηση για όλα: ρίζες, μύες, νεύρα, τένοντες, διαμερίσματα, οστά, αρθρώσεις, κινήσεις, τεστ, αποκατάσταση, χάρτες, εργαλεία ----
  const srIn=$('musSearch'), srRes=$('srRes'); srIn.placeholder=tx('srPh'); srIn.setAttribute('aria-label',tx('srPh')); srIn.removeAttribute('list');
  let IDX=null, idxT=0, srSel=-1, srList=[];
  const K=k=>k==='cln'?(window.clnUi&&window.clnUi('srK'))||'':k==='lig'?tx('srKlig'):k==='les'?tx('srKles'):(tx('srK')||{})[k]||k;
  /* Έξυπνη αναζήτηση: αγγλικά ονόματα νεύρων, παθήσεις και συνώνυμα σε όλες τις γλώσσες, greeklish,
     και πάντα μια διέξοδος προς τον βοηθό ή τον εντοπισμό βλάβης όταν η ερώτηση μοιάζει με σύμπτωμα. */
  const NEN={lfc:'lateral femoral cutaneous nerve meralgia paresthetica',gfn:'genitofemoral nerve',pfc:'posterior femoral cutaneous nerve',icn:'inferior cluneal nerves',scn:'superior cluneal nerves',mcn:'middle cluneal nerves',sur:'sural nerve',acc:'accessory nerve cranial nerve XI spinal accessory',bpl:'brachial plexus',phr:'phrenic nerve',dsc:'dorsal scapular nerve',lth:'long thoracic nerve',ssc:'suprascapular nerve',pec:'pectoral nerves',tdo:'thoracodorsal nerve',sub:'subscapular nerves',ax:'axillary nerve',mc:'musculocutaneous nerve',med:'median nerve',uln:'ulnar nerve',rad:'radial nerve',pin:'posterior interosseous nerve',srad:'superficial radial nerve',lspl:'lumbosacral plexus',ilh:'iliohypogastric ilioinguinal nerve',fem:'femoral nerve',saph:'saphenous nerve',obt:'obturator nerve',sgl:'superior gluteal nerve',igl:'inferior gluteal nerve',sci:'sciatic nerve',tib:'tibial nerve',mpl:'medial plantar nerve',lpl:'lateral plantar nerve',cpn:'common peroneal fibular nerve',dpn:'deep peroneal fibular nerve',spn:'superficial peroneal fibular nerve',pud:'pudendal nerve'};
  const LEN={'p:erb':'erb duchenne palsy upper trunk','p:klu':'klumpke palsy lower trunk','p:bpl':'brachial plexus injury'};
  const SALI=[ // [μοτίβο (μετά το fold), στόχοι]
    [/^(sciatica|sciatique|ciatica|ischias|sciatalgia|ишиас|siyatik|عرق النسا|坐骨神经痛|ισχιαλγ|ischialg)/,['les:r:L5','les:r:S1','nerve:sci','test:slr','test:slump']],
    [/(herni|κηλη|δισκοκηλ|bandscheib|ernia|грыж|fitik|fıtık|انزلاق|椎间盘|disc prol|slipped disc|disk)/,['les:r:L5','les:r:S1','les:r:C6','les:r:C7','test:slr','test:spur']],
    [/(rotator|στροφικ|manguito|coiffe|rotatorenmansch|cuffia|вращательн|rotator manset|الكفة|肩袖)/,['comp:rot','rhb:rcr','rhb:rct','test:drop','test:belly']],
    [/(supraspinat|υπερακανθ|supraespinos|sus-epineu|supraspinat|sovraspinos|надостн|supraspinat|فوق الشوك|冈上)/,['rhb:sspp','rhb:sspf','rhb:mrcr','rhb:rcr','test:ecan']],
    [/(menisc|μηνισκ|menisk|мениск|menisk|半月板|الغضروف الهلالي|bucket|λαβη καδου)/,['rhb:menr','rhb:aclmr','rhb:mbh','rhb:mroot','rhb:menx','rhb:mendeg','rhb:mat','test:mcm','test:thes']],
    [/(gird|throw|ριψ|lanzad|lanceur|werfer|lanciator|arremess|метател|atici|رمي|投掷)/,['rhb:gird','rhb:throw','rhb:uclir','rhb:capocd']],
    [/(wrist ?drop|πτωση καρπ|mano caida|main tombante|fallhand|mano cadente|punho caido|свисающая кисть|dusuk el|腕下垂)/,['les:n:rad','nerve:rad']],
    [/(foot ?drop|πτωση (ποδ|ακρου)|pie caido|pied tombant|fallfu|piede cadente|pe caido|свисающая стопа|dusuk ayak|足下垂)/,['les:n:cpn','les:r:L5','nerve:cpn']],
    [/(winging|πτερυγοειδ|escapula alada|scapula alata|omoplate ailee|scapula alata|крыловидн)/,['les:n:lth','nerve:lth']],
    [/(carpal|καρπιαι|carpiano|carpien|karpaltunnel|carpale|carpo|запястн|karpal)/,['les:n:med','rhb:cts','test:phal','test:durk','rhb:ctr']],
    [/(tennis|τενιστ|tenista|tennisellbogen|epicondylite lat|теннисн|tenisci)/,['rhb:le','rhb:lesurg','test:cozen']],
    [/(golfer|γκολφερ|golfista|golfellbogen|гольфист|golfcu)/,['rhb:me']],
    [/(achill|αχιλλ|aquiles|achille|ахилл|asil)/,['rhb:acht','rhb:achn','rhb:achr','test:thomp']],
    [/(frozen|παγωμεν|συμφυτικ|capsulite|kapsulitis|capsulitis|frozen shoulder|adhesiv|адгезивн|замороженн|donuk omuz)/,['rhb:frozen','rhb:shrel']],
    [/(ankle sprain|διαστρεμμα (αστραγαλ|ποδοκνημ)|στραμπουληγμα|esguince de tobillo|entorse de la cheville|sprunggelenk|distorsione della caviglia|entorse de tornozelo|растяжение.*голеност|ayak bilegi burk)/,['rhb:ank','rhb:cai']],
    [/^(τενοντιτιδ|tendinit|tendonit|tendinite)/,['rhb:acht','rhb:le','rhb:rct']],
    [/^(trapezi|τραπεζι)/,['mus:τραπεζοειδησ']],
    [/(torticol|ραιβοκραν|tortícolis|torticolis|schiefhals|torcicollo|кривошея|tortikolli|الصعر|斜颈)/,['rhb:tort']],
    [/(coccy|κοκκυγ|coxis|coccyx|steiß|steiss|coccige|копчик|koksiks|العصعص|尾骨)/,['rhb:cocc']],
    [/(calf|γαμπα|γαστροκνημ|gemelo|mollet|wade|polpaccio|panturrilha|икр|baldır|بطة الساق|小腿)/,['rhb:calf','rhb:achn','test:thomp']],
    [/(prolap|προπτωσ|prolaps|пролапс|هبوط|脱垂)/,['rhb:pop','rhb:pfloor']],
    [/(prostat|προστατ|простат|البروستات|前列腺)/,['rhb:prost']],
    [/(osteochondrit|οστεοχονδριτ|ocd\b)/,['rhb:kocd','rhb:capocd','rhb:olt']],
    [/(avascular|οστεονεκρ|ασηπτη νεκρ|osteonecros|nekrose|остеонекроз|نخر|坏死)/,['rhb:hipavn']],
    [/^(acl|προσθιος χιαστ|πχσ|lca|vkb|ligamento cruzado anterior|передн.. крестообр|on capraz)/,['lig:acl','test:lach','test:pdk','rhb:acl','rhb:aclmr','rhb:aclmx','rhb:aclrev','rhb:aclnon','rhb:aclped','rhb:aclmcl']],
  ];
  const SYMP=/(πον|αλγ|μουδι|αδυνα|μυρμηγκ|pain|ache|numb|tingl|weak|dolor|entumec|debil|douleur|engourd|faibless|schmerz|taub|schwach|dolore|intorpid|debolez|dor|dorm|fraquez|боль|онем|слабост|agri|uyusm|guçsuz|güçsüz|ألم|خدر|ضعف|痛|麻|无力)/;
  const GLK=[['th','θ'],['ch','χ'],['ps','ψ'],['ks','ξ'],['ou','ου'],['mp','μπ'],['nt','ντ'],['a','α'],['b','μπ'],['c','κ'],['d','δ'],['e','ε'],['f','φ'],['g','γ'],['h','η'],['i','ι'],['j','τζ'],['k','κ'],['l','λ'],['m','μ'],['n','ν'],['o','ο'],['p','π'],['q','κ'],['r','ρ'],['s','σ'],['t','τ'],['u','υ'],['v','β'],['w','ω'],['x','χ'],['y','υ'],['z','ζ']];
  const glk=t=>{ let o=''; for(let i=0;i<t.length;){ const m=GLK.find(([a])=>t.startsWith(a,i)); if(m){ o+=m[1]; i+=m[0].length; } else { o+=t[i]; i++; } } return o; };
  const pf=t=>t.replace(/ει|οι|η|υ/g,'ι').replace(/ω/g,'ο').replace(/αι/g,'ε').replace(/ου/g,'υ');
  function build(){ const out=[], add=(k,ic,t,sub,go,alt,id)=>out.push({k,ic,t,sub,go,id,f:fold(t+' '+(alt||''))});
    IDS.forEach(id=>{ const d=byId[id]; add('root','🧬',d.gr+(d.gr!==id?' ('+id+')':''),ordName(id).trim(),()=>{ exitAll(); window.selectRoot(id); setHash(id); sheetUp(); },id); });
    MUSC.forEach(i=>add('mus','💪',i.nm,K('mus'),()=>{ exitAll(); window.__srchGo(i.nm); },(i.en||'')+' '+enOf(i),'mus:'+fold(i.nm).split(/[ –(]/)[0]));
    Object.values(NBY).forEach(n=>add('nerve','⚡',n.nm,K('nerve'),()=>{ exitAll(); window.__srchGo(n.nm); },NEN[n.id]||'','nerve:'+n.id));
    [...LES_UL.map(i=>'n:'+i),'p:erb','p:klu','p:bpl',...LES_LL.map(i=>'n:'+i),...LES_R.map(i=>'r:'+i),...LES_SC.map(i=>'c:'+i)].forEach(key=>{ const t=lesTitle(key); if(t) add('les','🩺',t,tx('srKles'),()=>{ exitAll('prac'); lesApply(key); detSet(true); },(LEN[key]||(key[0]==='n'?NEN[key.slice(2)]:key[0]==='r'?key.slice(2)+' radiculopathy':key[0]==='c'?'spinal cord injury '+key.slice(2):'')),'les:'+key); });
    (window.__TSRCH||[]).forEach(t=>add('tend','🦵',t[3],K('tend'),()=>{ exitAll(); window.__srchGo(t[3]); }));
    COMP.forEach(([k])=>add('comp','🧩',tx('comp')[k][0],K('comp'),()=>{ exitAll(); compShow(k); },'','comp:'+k));
    const seen=new Set(); BN.info.forEach((bi,ix)=>{ const nm=boneName(bi.name); if(!nm||seen.has(nm)) return; seen.add(nm); add('bone','🦴',nm,K('bone'),()=>boneGo(ix),bi.name.replace(/\b(right|left) ?/gi,'')); });
    Object.entries(tx('joints')||{}).forEach(([k,t])=>add('joint','🦴',t,K('joint'),()=>{ exitAll(); jointShow(k); }));
    LIGD.forEach(d=>{ const L=ligT(d[0]); if(L[0]) add('lig','🔗',L[0],K('lig')+(ligJ(d[1])?' · '+ligJ(d[1]):''),()=>{ exitAll(); ligGo(d[0]); },L[1],'lig:'+d[0]); });
    ROMS.forEach(r=>add('rom','📐',tx('romJ')[r[1]]+': '+tx('romM')[r[2]],K('rom'),()=>{ exitAll('rom'); romShow(r[0]); detSet(true); }));
    if(window.STX) STESTS.forEach(t=>{ const x=stT(t[0]); add('test','🧪',x[0],K('test')+(x[1]?' · '+x[1]:''),()=>{ exitAll('prac'); stShow(t[0]); detSet(true); },x[1],'test:'+t[0]); });
    if(window.RHB_TX) RHB_META.forEach(m=>add('rhb','🏋️',RHB_TX.p[m[0]].t,K('rhb'),()=>{ exitAll('rhb'); rhbShow(m[0]); detSet(true); },'','rhb:'+m[0]));
    Object.entries(tx('mapT')||{}).forEach(([k,t])=>add('map','🗺️',t,K('map'),()=>{ exitAll('maps'); prnShow(k); detSet(true); }));
    const F=tx('obF')||{}, TA={loc:()=>{ exitAll('prac'); locShow(); }, case:()=>{ exitAll('prac'); caseShow(); }, quiz:()=>{ exitAll('prac'); qzShow(true); }, les:()=>{ exitAll('prac'); lesBtn.click(); }, listen:()=>{ detSet(false); $('listen').open=true; }, lay:()=>{ detSet(false); $('layers').open=true; }};
    Object.keys(TA).forEach(k=>{ if(F[k]) add('tool',F[k][0],F[k][1],F[k][2],()=>{ TA[k](); if(['loc','case','quiz','les'].includes(k)) detSet(true); }); });
    if(clnT()&&window.CLN_META){ const T=clnT(), G=k=>T[k][1], C=window.CLN_META, go2=(k,id)=>()=>{ exitAll(); window.clnShow(k,id); detSet(true); };
      Object.keys(T).filter(k=>k!=='test').forEach(k=>add('cln',T[k][0],T[k][1],T[k][2],go2(k,null)));
      C.R.forEach(r=>{ add('cln','🩹',window.clnLabel('prob',r),G('prob'),go2('prob',r),'','prob:'+r); add('cln','⏱',window.clnLabel('osce',r),G('osce'),go2('osce',r)); });
      C.A.forEach(x=>add('cln',window.icoScalpel,window.clnLabel('appr',x[0]),G('appr'),go2('appr',x[0]),'approach')); }
    ['root','bones','rom','maps','rhb','ref','lib','fav','sec','vw','pat','prac','ask'].forEach(k=>{ const I=toolInfo(k); add('tool',I[0],I[1],K('tool'),()=>homeDo(k),shortNmT(k)); });
    add('tool','🎛️',tx('my').t,K('tool'),myOpen,tx('my').alt);
    if(LANG==='el') out.forEach(it=>it.p=pf(it.f));
    return out; }
  const ORDK=['cln','root','mus','nerve','bone','joint','lig','rom','test','les','rhb','map','tend','comp','tool'];
  function score(f,ws,txt){ if(txt.startsWith(f)) return 0; if(txt.includes(' '+f)||txt.includes('('+f)) return 1; if(txt.includes(f)) return 2; if(ws.length>1&&ws.every(w=>txt.includes(w))) return 3; return -1; }
  function find(q){ const f=fold(q).trim(); if(!f) return []; const ws=f.split(/\s+/);
    const gr=LANG==='el'&&/[a-z]/.test(f)&&!/[α-ω]/.test(f)?pf(glk(f)):null, grs=gr&&gr.split(/\s+/), gp=LANG==='el'&&/[α-ω]/.test(f)?pf(f):null, gps=gp&&gp.split(/\s+/);
    const al=new Map(); SALI.forEach(([re,ids])=>{ if(re.test(f)) ids.forEach((id,j)=>{ if(!al.has(id)) al.set(id,j); }); });
    const sc=[]; for(const it of IDX){ let s=score(f,ws,it.f); if(s<0&&gr&&it.p&&f.length>=3){ const g=score(gr,grs,it.p); if(g>=0) s=g+1; } if(s<0&&gp&&it.p&&f.length>=4){ const g=score(gp,gps,it.p); if(g>=0) s=g+1; }
      if(it.id&&al.has(it.id)) s=-2+al.get(it.id)/100; if(s!==-1) sc.push([s,ORDK.indexOf(it.k),it.t.length,it]); }
    sc.sort((a,b)=>a[0]-b[0]||(a[0]<0?0:a[1]-b[1])||a[2]-b[2]); const res=sc.slice(0,40).map(x=>x[3]);
    if(!res.some(it=>it.ic!==ROD)&&ws.length>1){ const seen=new Set(); ws.filter(w=>w.length>=4).sort((a,b)=>b.length-a.length).forEach(w=>find(w).filter(it=>it.id!==undefined||it.k!=='tool').slice(0,4).forEach(it=>{ if(!seen.has(it)){ seen.add(it); res.push(it); } })); }
    if(SYMP.test(f)) res.splice(res.length&&res[0].k==='cln'?1:0,0,{k:'tool',ic:'🧭',t:tx('srLoc'),go:()=>{ exitAll('prac'); locShow(); detSet(true); }});
    if(f.length>=3) res.push({k:'tool',ic:ROD,t:tx('srAsk',q.trim()),go:()=>askWith(q.trim())});
    return res; }
  function askWith(q){ $('askBtn').click(); setTimeout(()=>{ const i=$('askIn'); if(i){ i.value=q; const g=$('askGo'); if(g) g.click(); } },120); }
  function render(){ const q=srIn.value; if(!q.trim()){ srRes.hidden=true; srIn.setAttribute('aria-expanded','false'); return; } if(!IDX) IDX=build();
    srList=find(q); srSel=srList.length?0:-1;
    const real=srList.some(it=>it.ic!==ROD&&it.ic!=='🧭'), btns=srList.map((it,i)=>`<button type="button" class="sri${i===srSel?' on':''}" role="option" data-i="${i}"><span class="si" aria-hidden="true">${it.ic}</span><span>${esc(it.t)}</span><small>${esc(K(it.k))}</small></button>`).join('');
    srRes.innerHTML=(real?'':`<div class="srno">${esc(tx('srNone'))}</div>`)+btns;
    srRes.hidden=false; srIn.setAttribute('aria-expanded','true'); }
  function pickIt(i){ const it=srList[i]; if(!it) return; srRes.hidden=true; srIn.value=''; srIn.blur(); document.querySelectorAll('dialog[open]').forEach(d=>d.close()); try{ it.go(); }catch(e){ console.warn(e); } tabSync(); }
  srIn.addEventListener('focus',()=>{ stLoad(()=>{ IDX=null; if(srIn.value) render(); }); rhbLoad(()=>{ IDX=null; if(srIn.value) render(); }); if(srIn.value) render(); });
  srIn.addEventListener('input',()=>{ clearTimeout(idxT); idxT=setTimeout(render,60); });
  srIn.addEventListener('keydown',e=>{ if(e.key==='ArrowDown'||e.key==='ArrowUp'){ if(!srList.length) return; e.preventDefault(); srSel=(srSel+(e.key==='ArrowDown'?1:-1)+srList.length)%srList.length; srRes.querySelectorAll('.sri').forEach((b,i)=>b.classList.toggle('on',i===srSel)); const on=srRes.querySelector('.sri.on'); if(on) on.scrollIntoView({block:'nearest'}); }
    else if(e.key==='Enter'){ e.preventDefault(); if(!srList.length&&srIn.value) render(); if(srList.length) pickIt(Math.max(0,srSel)); else if(srIn.value) window.__srchGo(srIn.value); }
    else if(e.key==='Escape'){ srRes.hidden=true; srIn.blur(); } });
  srRes.addEventListener('pointerdown',e=>e.preventDefault());
  srRes.addEventListener('click',e=>{ const b=e.target.closest('.sri'); if(b) pickIt(+b.dataset.i); });
  srIn.addEventListener('blur',()=>setTimeout(()=>{ srRes.hidden=true; srIn.setAttribute('aria-expanded','false'); },150));
  document.addEventListener('langchange',()=>{ IDX=null; });
  function boneGo(ix){ exitAll(); const bi=BN.info[ix]; ['lyMus','lySkin'].forEach(i=>{ const el=$(i); if(el.checked) el.click(); }); const lb=$('lyBone'); if(!lb.checked) lb.click();
    const a=BN.geo.attributes.position, b=new THREE.Box3(), q=new THREE.Vector3(); for(let v=bi.v0;v<bi.v0+bi.vn;v+=3) b.expandByPoint(q.fromBufferAttribute(a,v));
    focusBox(b.expandByScalar(0.03)); bonePick({b:ix,pt:b.getCenter(new THREE.Vector3())}); }

  // ---- κινήσεις αφής: διπλό πάτημα για ζουμ εκεί, μικρή δόνηση στην επιλογή ----
  { let last=null; renderer.domElement.addEventListener('pointerup',ev=>{ if(ev.pointerType==='mouse') return; const t=performance.now();
      if(last&&t-last.t<320&&Math.hypot(ev.clientX-last.x,ev.clientY-last.y)<30){ last=null; const r=renderer.domElement.getBoundingClientRect();
        ptr.set(((ev.clientX-r.left)/r.width)*2-1,-((ev.clientY-r.top)/r.height)*2+1); ray.setFromCamera(ptr,camera);
        const tg=[G.mus.visible&&musMesh,G.bone.visible&&boneMesh,G.skin.visible&&skin].filter(Boolean), h=ray.intersectObjects(tg,false)[0];
        if(h){ const d=camera.position.clone().sub(controls.target); const dist=Math.max(0.35,d.length()*0.5); flyTo(h.point.clone(),h.point.clone().addScaledVector(d.normalize(),dist),500); } return; }
      last={t,x:ev.clientX,y:ev.clientY}; }); }
  if(navigator.vibrate&&COARSE){ let was=true; new MutationObserver(()=>{ if(was&&!nowEl.hidden){ try{ navigator.vibrate(8); }catch(e){} } was=nowEl.hidden; }).observe(nowEl,{attributes:true,attributeFilter:['hidden']}); }

  /* ================= 13ν. Θέση σώματος, αποθηκευμένες προβολές, λειτουργία για τον ασθενή, γρήγορη μπάρα τομών ================= */
  // Θέσεις: το μοντέλο δεν περιστρέφεται (σημεία, ετικέτες και κινήσεις μένουν ίδια)· αλλάζει το «πάνω» της κάμερας, οπότε το σώμα φαίνεται ξαπλωμένο.
  // Ο ασθενής κοιτά προς +z, η αριστερή του πλευρά είναι στο +x.
  const POSU={stand:[0,1,0],sup:[0,0,1],prone:[0,0,-1],sideR:[1,0,0],sideL:[-1,0,0]}, POSK=Object.keys(POSU);
  let POS='stand';
  function posSet(k,fly=true){ if(!POSU[k]) k='stand'; POS=k; const U=v3(POSU[k]);
    camera.up.copy(U); controls._quat.setFromUnitVectors(camera.up,new THREE.Vector3(0,1,0)); controls._quatInverse.copy(controls._quat).invert();
    ground.visible=k==='stand'; body.classList.toggle('lying',k!=='stand');
    if(fly){ const t=new THREE.Vector3(0,0.9,0); if(k==='stand') flyTo(t,v3(VIEWS.front[1]));
      else flyTo(t,t.clone().addScaledVector(U,2.1).add(new THREE.Vector3(0,-1.5,0)).add(k.startsWith('side')?new THREE.Vector3(0,0,0.35):new THREE.Vector3(0.35,0,0))); }
    else { camera.lookAt(controls.target); controls.update(); }
    if(window.v3dWake) v3dWake(); posSync(); }
  function posSync(){ document.querySelectorAll('[data-pos]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.pos===POS)); }
  const posSeg=cls=>`<div class="seg pos ${cls||''}"><span>🛏 ${esc(tx('posL'))}</span>${POSK.map(k=>`<button type="button" data-pos="${k}" aria-pressed="${POS===k}">${esc(tx('pos')[k])}</button>`).join('')}</div>`;
  document.addEventListener('click',e=>{ const b=e.target.closest('[data-pos]'); if(b){ e.preventDefault(); posSet(b.dataset.pos); } });
  // οι όψεις (πρόσθια, οπίσθια…) και το εύρος κίνησης δουλεύουν με το σώμα όρθιο
  document.querySelector('.vbs').addEventListener('click',e=>{ if(e.target.closest('[data-view]')&&POS!=='stand') posSet('stand',false); },true);
  { const _rs=romShow; romShow=function(){ if(POS!=='stand') posSet('stand',false); return _rs.apply(this,arguments); }; }
  window.posSet=posSet;

  // ---- Γρήγορη μπάρα τομών πάνω στο 3D (ίδια ρύθμιση με το «Στρώματα → Τομές») ----
  const secBar=document.createElement('div'); secBar.className='secbar'; secBar.id='secBar'; secBar.hidden=true; viewerEl.appendChild(secBar);
  secBar.innerHTML=`<div class="sbr">${['ax','sag','cor'].map(m=>`<button type="button" class="vb" data-sm="${m}">${esc(tx('secM')[m])}</button>`).join('')}<button type="button" class="vb ico" data-sf="1" title="${esc(tx('secFlipT'))}" aria-label="${esc(tx('secFlipT'))}">⇅</button><button type="button" class="vb ico" data-sx="1" aria-label="${esc(tx('secOff'))}" title="${esc(tx('secOff'))}">✕</button></div>
    <div class="sbr sbc"><span>🎨</span>${['an','mri','ct'].map((k,i)=>`<button type="button" class="vb" data-sc="${i}" aria-pressed="${i===0}">${esc(tx('secCol')[k])}</button>`).join('')}<button type="button" class="vb" data-sr="1" aria-pressed="false">📷 ${esc(tx('realB'))}</button></div>
    <input type="range" min="0" max="1000" id="secBarPos" aria-label="${esc(tx('secPosL'))}"><div class="sbt" id="secBarTxt"></div>`;
  const sbPos=secBar.querySelector('#secBarPos'), sbTxt=secBar.querySelector('#secBarTxt');
  // Πραγματική τομή ανθρώπου (Visible Human Project, NLM: δημόσιο κτήμα) στο ίδιο ύψος, δίπλα στην τομή του μοντέλου
  const realCard=document.createElement('figure'); realCard.className='realc'; realCard.hidden=true;
  realCard.innerHTML=`<img alt="" decoding="async"><p class="realax" hidden>${esc(tx('realAx'))}</p><figcaption><b>${esc(tx('realCap'))}</b><span class="realn">${esc(tx('realNote'))}</span><small>${esc(tx('realCr'))}</small></figcaption>`;
  viewerEl.appendChild(realCard); const realImg=realCard.querySelector('img'), realAx=realCard.querySelector('.realax'); let realOn=false, realIx=-1;
  const REALN=376, MODEL_TOP=1.75; // εικόνες 1–375 (κορυφή κεφαλιού → πέλματα), λείπουν οι 285–286 (όριο τεμαχίων)
  function realSync(){ const m=secMode.value, show=realOn&&m!=='off'; realCard.hidden=!show; secBar.querySelector('[data-sr]').setAttribute('aria-pressed',realOn); if(!show) return;
    const ax=m==='ax'; realImg.hidden=!ax; realAx.hidden=ax; if(!ax) return;
    const s=SEC.ax, y=s.min+(s.max-s.min)*(+secPos.value/1000), ix0=Math.max(1,Math.min(REALN-1,1+Math.round((MODEL_TOP-y)/MODEL_TOP*(REALN-2)))), ix=ix0===285?284:ix0===286?287:ix0;
    if(ix!==realIx){ realIx=ix; realImg.src='vhp/ax/'+String(ix).padStart(3,'0')+'.jpg'; [ix-1,ix+1].forEach(k=>{ if(k>=0&&k<REALN){ const im=new Image(); im.src='vhp/ax/'+String(k).padStart(3,'0')+'.jpg'; } }); } }
  realImg.addEventListener('click',()=>realCard.classList.toggle('big'));
  [secMode,secPos,secFlip].forEach(el=>{ el.addEventListener('change',realSync); el.addEventListener('input',realSync); });
  function secBarSync(){ const m=secMode.value; secBar.hidden=m==='off'||body.classList.contains('pat')&&!PATSEC; sbPos.value=secPos.value; secBar.querySelectorAll('[data-sm]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.sm===m));
    secBar.querySelector('[data-sf]').setAttribute('aria-pressed',secFlip.checked); sbTxt.textContent=(secTxt.textContent||'').split(' · ').slice(0,2).join(' · '); }
  let PATSEC=false;
  function secSet(m){ secMode.value=m; secMode.dispatchEvent(new Event('change')); secBarSync(); }
  secBar.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return;
    if(b.dataset.sm){ secSet(b.dataset.sm); if(b.dataset.sm==='ax'){ const lb=$('lyBone'); if(!lb.checked) lb.click(); } }
    else if(b.dataset.sf){ secFlip.checked=!secFlip.checked; secFlip.dispatchEvent(new Event('change')); secBarSync(); }
    else if(b.dataset.sx) secSet('off');
    else if(b.dataset.sr){ realOn=!realOn; realCard.classList.remove('big'); realSync(); }
    else if(b.dataset.sc!=null){ capU.mode.value=+b.dataset.sc; secBar.querySelectorAll('[data-sc]').forEach(x=>x.setAttribute('aria-pressed',x===b)); if(window.v3dWake) v3dWake(); } });
  sbPos.addEventListener('input',()=>{ secPos.value=sbPos.value; secPos.dispatchEvent(new Event('input')); sbTxt.textContent=(secTxt.textContent||'').split(' · ').slice(0,2).join(' · '); });
  [secMode,secPos,secFlip].forEach(el=>el.addEventListener('change',secBarSync)); secPos.addEventListener('input',()=>{ if(document.activeElement!==sbPos) secBarSync(); });

  // ---- Αποθηκευμένες προβολές: ό,τι βλέπεις (κάμερα, στρώματα, τομή, θέση, κρυμμένοι μύες, επιλογή) με όνομα, και σύνδεσμος για να τη στείλεις ----
  const LYIDS=['lySkin','lyAll','lyMus','lyMusOnly','lyTend','lyBone','lyLig','lyNerve','lyPN','lyPath','lyLab'];
  const r3=x=>Math.round(x*1000)/1000;
  const sysIn=()=>[...document.querySelectorAll('#sysList input[type=checkbox]')];
  function vwGet(){ const h=location.hash.slice(1);
    return {c:camera.position.toArray().map(r3),t:controls.target.toArray().map(r3),p:POS,l:LYIDS.map(id=>$(id)&&$(id).checked?1:0).join(''),o:+op.value,pe:+peelEl.value,
      s:[secMode.value,+secPos.value,secFlip.checked?1:0],x:SEX,h:/^v=/.test(h)?'':h,m:[...MHID].map(p=>p.gi),y:sysIn().map(i=>i.checked?1:0).join(''),r:RHB&&RHB.id?[RHB.id,RHBS.ph[RHB.id]||0]:null}; }
  const b64e=o=>btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
  const b64d=s=>{ try{ s=s.replace(/-/g,'+').replace(/_/g,'/'); while(s.length%4) s+='='; return JSON.parse(decodeURIComponent(escape(atob(s)))); }catch(e){ return null; } };
  const vwSleep=ms=>new Promise(r=>setTimeout(r,ms));
  async function vwApply(st){ if(!st||!Array.isArray(st.c)) return false; exitAll(); document.querySelectorAll('dialog[open]').forEach(d=>d.close());
    try{ if(st.x&&st.x!==SEX) await setSex(st.x); }catch(e){}
    const h=st.h||''; let v=h; try{ v=decodeURIComponent(h); }catch(e){}
    if(h&&!(PAT&&/^rhb=/.test(v))){ if(byId[v]){ window.selectRoot(v); setHash(v); } else applyHash(h); }
    if(st.r&&RHBBY[st.r[0]]) RHBS.ph[st.r[0]]=st.r[1]>0?st.r[1]|0:0;
    if(st.pe!=null&&+peelEl.value!==st.pe){ peelEl.value=st.pe; peelEl.dispatchEvent(new Event('input')); }
    (st.l||'').split('').forEach((c,i)=>{ const el=$(LYIDS[i]); if(el&&el.checked!==(c==='1')) el.click(); });
    if(st.o!=null){ op.value=st.o; op.dispatchEvent(new Event('input')); }
    if(st.y&&/1/.test(st.y)){ try{ await loadOrgans(); }catch(e){} await vwSleep(50); sysIn().forEach((el,i)=>{ const want=st.y[i]==='1'; if(el.checked!==want) el.click(); }); }
    else sysIn().forEach(el=>{ if(el.checked) el.click(); });
    mhClear(); if(st.m&&st.m.length) mhHide(st.m.map(g=>GROUP2PART[g]).filter(Boolean));
    if(st.s&&SEC[st.s[0]]||st.s&&st.s[0]==='off'){ secMode.value=st.s[0]; secPos.value=st.s[1]; secFlip.checked=!!st.s[2]; updClip(); secBarSync(); }
    posSet(st.p||'stand',false);
    const go=()=>{ anim=null; flyTo(v3(st.t),v3(st.c),RM?0:700); }; if(h) setTimeout(go,RM?0:1100); else go();
    return true; }
  let VWS=jget('v3dViews');
  const vwSave=()=>LS.set('v3dViews',JSON.stringify(VWS.slice(0,40)));
  const vwName=()=>{ const h=location.hash.slice(1), L=h&&!/^v=/.test(h)&&hashLabel(h); return L?L.l:tx('vwDef',VWS.length+1); };
  const vwUrl=(st,n,pat)=>shareUrl().replace(/[?#].*$/,'')+(pat?'?pat=1':'')+'#v='+b64e(Object.assign({n},st));
  async function vwShare(u,title){ if(navigator.share&&COARSE){ try{ await navigator.share({url:u,title}); return; }catch(e){ if(e&&e.name==='AbortError') return; } }
    try{ await navigator.clipboard.writeText(u); toast(tx('linkCopied')); }catch(e){ toast(u,8000); } }
  function vwHtml(){ return `<h3>📸 ${esc(tx('vwH'))}</h3><p class="fvn vwi">${esc(tx('vwIntro'))}</p>
    <div class="vwadd"><input type="text" id="vwName" maxlength="60" placeholder="${esc(vwName())}" aria-label="${esc(tx('vwNameL'))}"><button type="button" class="vb fbgo" data-va="1">📸 ${esc(tx('vwSave'))}</button></div>
    <div class="fvl">${VWS.length?VWS.map((x,i)=>`<div class="fvi vwr"><button type="button" class="go" data-vw="${i}">📸 ${esc(x.n)}<small>${esc(new Date(x.d).toLocaleDateString(LANG))}</small></button><button type="button" class="rm" data-vs="${i}" aria-label="${esc(tx('vwShare'))}" title="${esc(tx('vwShare'))}">🔗</button><button type="button" class="rm" data-vd="${i}" aria-label="${esc(tx('favDel'))}">✕</button></div>`).join(''):`<p class="fvn">${esc(tx('vwNone'))}</p>`}</div>`; }
  function vwClick(b){ if(b.dataset.va){ const inp=$('vwName'), n=(inp&&inp.value.trim())||vwName(); VWS.unshift({n,d:Date.now(),s:vwGet()}); vwSave(); toast(tx('vwSaved',n)); favOpen(); return true; }
    if(b.dataset.vw!=null){ const x=VWS[+b.dataset.vw]; if(x){ favDlg.close(); vwApply(x.s); toast('📸 '+x.n); } return true; }
    if(b.dataset.vs!=null){ const x=VWS[+b.dataset.vs]; if(x) vwShare(vwUrl(x.s,x.n),x.n); return true; }
    if(b.dataset.vd!=null){ VWS.splice(+b.dataset.vd,1); vwSave(); favOpen(); return true; }
    return false; }
  window.__vwOpen=a=>{ const st=b64d(a); if(!st) return; setTimeout(()=>vwApply(st).then(()=>{ if(st.n&&!PAT) toast('📸 '+st.n); if(PAT){ if(st.r&&st.r[0]&&RHBBY[st.r[0]]){ patRid=st.r[0]; RHBS.ph[patRid]=st.r[1]>0?st.r[1]|0:0; } patDraw(); } }),0); };

  // ---- Λειτουργία για τον ασθενή: καθαρή οθόνη, μεγάλες ετικέτες, απλή κάρτα και ασκήσεις του πρωτοκόλλου ----
  const PATLINK=/[?&]pat=1\b/.test(location.search);
  const patEl=document.createElement('div'); patEl.id='patCard'; patEl.className='patc'; patEl.hidden=true; patEl.setAttribute('role','region'); document.body.appendChild(patEl);
  let PAT=false, patT=0;
  function patOn(){ if(!PATLINK&&!isPro()){ paywall('pat'); return; } const rk=RHB&&RHB.id; exitAll(); if(rk){ patRid=rk; patHiId=null; setHash('rhb='+rk); } try{ window.scrollTo(0,0); }catch(e){} document.querySelectorAll('dialog[open]').forEach(d=>d.close()); PAT=true; body.classList.add('pat'); patEl.hidden=false; secBarSync(); patDraw(); setTimeout(resize,60); }
  function patOff(){ if(PATLINK){ location.href=location.pathname; return; } PAT=false; patHiId=null; body.classList.remove('pat'); patEl.hidden=true; patHi(null); secBarSync(); setTimeout(resize,60); }
  let PHI=null; // μύες του πρωτοκόλλου τονισμένοι στο 3D
  function patHi(list){ if(PHI) PHI.forEach(i=>i.parts.forEach(p=>setMat(p,0))); PHI=list&&list.length?list:null; musLabs.clear();
    if(PHI){ const b=new THREE.Box3(); PHI.forEach(i=>i.parts.forEach(p=>{ setMat(p,1); b.expandByPoint(p.c); })); PHI.forEach(i=>{ const p=i.parts.find(q=>q.sg>0)||i.parts[0]; musLabs.add(mkLabel(shortNm(i),'mus pt',p.c)); }); return b; } return null; }
  function patSel(){ const h=location.hash.slice(1); let v=h; try{ v=decodeURIComponent(h); }catch(e){} const P=tx('pat');
    if(byId[v]) return {t:byId[v].gr+' · '+ordName(v).trim(),d:[[P.root,tr(byId[v].derm||'')]].filter(x=>x[1])};
    const [k,...r]=v.split('='), a=r.join('=');
    if(k==='m'){ const i=MUSC.find(i=>mslug(i)===a); if(i) return {t:shortNm(i),d:[[P.does,i.actT],[P.nerve,i.nerveT]]}; }
    if(k==='n'&&NBY[a]){ const ms=musclesOf(a).map(i=>i.nm.split(' – ')[0]); return {t:NBY[a].nm,d:[[P.nerveMus,ms.length?[...new Set(ms)].slice(0,8).join(tx('sep')):tx('sensory')]]}; }
    if(k==='lig'){ const L=ligT(a); if(L[0]) return {t:L[0],d:[[P.does,L[3]||'']]}; }
    const b=!nowEl.hidden&&nowTxt.querySelector('b'); if(b) return {t:b.textContent,d:[]};
    return null; }
  function patRhb(id){ if(!window.RHB_TX){ rhbLoad(()=>patDraw()); return `<p class="sysn">${esc(tx('loading'))}</p>`; }
    const P=RHB_TX.p[id], m=RHBBY[id]; if(!P||!m) return ''; const n=P.ph.length, k=Math.min(RHBS.ph[id]||0,n-1), f=P.ph[k];
    return `<div class="pat-rx"><div class="pat-rt">🏋️ ${esc(P.t.split(' (')[0])}</div><div class="pat-ph"><button type="button" class="vb ico" data-pp="-1" ${k?'':'disabled'} aria-label="${esc(rhbU('prev'))}">◀</button><b>${esc(rhbU('phase'))} ${k+1}/${n}: ${esc(f[0])}</b><button type="button" class="vb ico" data-pp="1" ${k<n-1?'':'disabled'} aria-label="${esc(rhbU('next'))}">▶</button></div>
      <span class="lbl">${esc(rhbU('ex'))}</span><ol class="pat-ex">${f[3].map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${f[5]?`<p class="pat-w">⚠️ ${esc(f[5])}</p>`:''}</div>`; }
  let patRid=null, patHiId=null;
  function patDraw(){ if(!PAT) return; const P=tx('pat'), h=location.hash.slice(1); let v=h; try{ v=decodeURIComponent(h); }catch(e){}
    const rid=/^rhb=/.test(v)?v.slice(4):/^(m|n|lig)=/.test(v)?null:(RHB&&RHB.id)||patRid; const s=rid?null:patSel();
    if(rid&&RHBBY[rid]&&rid!==patHiId){ patRid=patHiId=rid; rhbLoad(()=>{ const b=patHi(RHBBY[rid][3].flatMap(rhbMusAll).filter(Boolean)); if(b&&!b.isEmpty()) focusBox(b.expandByScalar(0.05)); }); }
    patEl.innerHTML=`<div class="pat-h"><span class="lbl">👤 ${esc(P.h)}</span><button type="button" class="vb ico" data-px="1" aria-label="${esc(P.exit)}" title="${esc(P.exit)}">✕</button></div>
      ${rid&&RHBBY[rid]?patRhb(rid):s?`<h2 class="pat-t">${esc(s.t)}</h2>${s.d.filter(x=>x[1]).map(([l,t])=>`<p class="pat-d"><b>${esc(l)}:</b> ${esc(t)}</p>`).join('')}`:`<p class="pat-d">${esc(P.none)}</p>`}
      <div class="pat-b"><button type="button" class="vb" data-pv="front">${esc(P.front)}</button><button type="button" class="vb" data-pv="back">${esc(P.back)}</button><button type="button" class="vb" data-pspin="1" aria-pressed="${controls.autoRotate}">🔄</button>${PATLINK?'':`<button type="button" class="vb fbgo" data-psh="1">🔗 ${esc(P.send)}</button>`}<button type="button" class="vb" data-px="1">${esc(PATLINK?P.full:P.exit)}</button></div>
      ${posSeg('pat-pos')}`;
    posSync(); }
  patEl.addEventListener('click',e=>{ const b=e.target.closest('button'); if(!b) return;
    if(b.dataset.px) patOff();
    else if(b.dataset.pv){ if(POS!=='stand') posSet('stand',false); flyTo(v3(VIEWS[b.dataset.pv][0]),v3(VIEWS[b.dataset.pv][1])); }
    else if(b.dataset.pspin){ spinBtn.click(); b.setAttribute('aria-pressed',controls.autoRotate); }
    else if(b.dataset.psh){ const st=vwGet(), s=patSel(), n=s?s.t:(patRid&&window.RHB_TX&&RHB_TX.p[patRid]?RHB_TX.p[patRid].t:tx('pat').h); if(patRid){ const p=window.RHB_TX&&RHB_TX.p[patRid], k=p?Math.min(RHBS.ph[patRid]||0,p.ph.length-1):0, f=p&&p.ph[k]; st.r=[patRid,k]; st.h='rhb='+patRid; if(f) st.ph=[f[0],f[3],f[5]||'']; /* το κείμενο της φάσης: το θέλει επόμενη έκδοση, όπου ο ασθενής δεν θα έχει τα πρωτόκολλα Pro */ } vwShare(vwUrl(st,n,true),n); }
    else if(b.dataset.pp){ const id=patRid; if(!id) return; const n=RHB_TX.p[id].ph.length; RHBS.ph[id]=Math.max(0,Math.min(n-1,(RHBS.ph[id]||0)+ +b.dataset.pp)); patDraw(); } });
  new MutationObserver(()=>{ if(!PAT) return; clearTimeout(patT); patT=setTimeout(()=>{ if(/^(m|n|lig)=/.test(location.hash.slice(1))){ patRid=null; if(patHiId){ patHiId=null; patHi(null); } } patDraw(); },120); }).observe(nowTxt,{childList:true,subtree:true,characterData:true});
  new ResizeObserver(()=>{ if(PAT) resize(); }).observe(patEl);
  window.patOn=patOn;
  if(PATLINK) setTimeout(()=>{ patOn(); const st=b64d((location.hash.match(/^#v=(.+)$/)||[])[1]||''); if(st&&st.r&&RHBBY[st.r[0]]){ patRid=null; RHBS.ph[st.r[0]]=st.r[1]>0?st.r[1]|0:0; history.replaceState(null,'','#rhb='+st.r[0]); patDraw(); } },0);

}

window.V3D={show};
if(/[?&]dbg=1/.test(location.search)) window.__dbg={THREE,renderer,labelR,lod:()=>({n:LODS.length,on:lodOn,pr:prNow,lvl:prLvl}),lodSet,LODS,busy:()=>({act:performance.now()-actT,mov:performance.now()-movT,draw:performance.now()-drawT}),scene,camera,controls,MU,MUSC,skin,BN,NBY,LV,ROOT,v3,rp,LP,BP,capPlanes,secFill,secLine,G,org:()=>({ORG,orgMesh})};
show(window.currentRoot()||'C5'); ready=true; if(lastBox) focusBox(lastBox);
applyHash(window.__deep); addEventListener('hashchange',()=>applyHash(location.hash));
{ const b=document.getElementById('nowLink'); b.title=tx('linkTip'); b.setAttribute('aria-label',tx('linkTip'));
  b.addEventListener('click',async()=>{ const u=shareUrl(), done=()=>{ const t=document.createElement('span'); t.className='copied'; t.textContent=' · '+tx('linkCopied'); nowTxt.appendChild(t); setTimeout(()=>t.remove(),2500); };
    if(navigator.share&&COARSE){ try{ await navigator.share({url:u,title:document.title}); return; }catch(e){ if(e&&e.name==='AbortError') return; } }
    try{ await navigator.clipboard.writeText(u); done(); }catch(e){ const t=document.createElement('input'); t.value=u; t.readOnly=true; t.className='linkbox'; nowTxt.appendChild(t); t.select(); setTimeout(()=>t.remove(),8000); } }); }

