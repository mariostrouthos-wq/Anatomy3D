/* Κλινικά εργαλεία: οδηγός ανά πρόβλημα (#prob), μυοσκελετικά περιστατικά (#mcase), εξάσκηση OSCE (#osce),
   χειρουργικές προσπελάσεις (#appr) και φύλλο ασκήσεων για τον ασθενή (#sheet). Την οθόνη του ασθενή τη ζωγραφίζει το js/sheet.js.
   Δεδομένα: clinic/meta.js (δομές, σύνδεσμοι, πηγές) και clinic/<γλώσσα>.js (κείμενα· ό,τι λείπει έρχεται από τα αγγλικά).
   Το 3D το χειρίζεται η γέφυρα window.__ref του js/app.js. Δεν ζητούνται ούτε αποθηκεύονται στοιχεία ασθενών. */
(function(){
const V=7, HAVE=['el','en','es','fr','de','it','pt','ru','tr','ar','zh'];
const LANG=String(window.LANG||document.documentElement.lang||'el').slice(0,2);
const R=()=>window.__ref, D=()=>document.getElementById('detail');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let TX=null, M=null, ON=null;
const U=(k,...a)=>{ const v=TX&&TX.ui[k]; return typeof v==='string'?v.replace(/\{(\d)\}/g,(_,i)=>a[i]):v; };
// νυστέρι: δεν υπάρχει emoji, γι’ αυτό μπαίνει δικό μας σχέδιο στη θέση του 🔪 των αρχείων κειμένου
const SCALPEL=window.icoScalpel='<svg class="ico" viewBox="0 0 32 32" aria-hidden="true"><g transform="rotate(135 16 16)"><rect x="1" y="13.6" width="17" height="4.8" rx="2.2" fill="#4d7fc4"/><path d="M5 16h9" stroke="#c9dcf5" stroke-width="1.2" stroke-linecap="round"/><path d="M17.5 13.4H24c4.2 0 7 2.4 7.6 5.2H17.5z" fill="#b9c4d0" stroke="#6b7a8a" stroke-width=".9" stroke-linejoin="round"/></g></svg>';
const LS={ get(){ try{ return JSON.parse(localStorage.getItem('v3dCln'))||{}; }catch(e){ return {}; } }, set(o){ try{ localStorage.setItem('v3dCln',JSON.stringify(o)); }catch(e){} } };
const PRG=Object.assign({c:{},o:{}},LS.get()); const save=()=>LS.set(PRG);

// ---- φόρτωση κειμένων ----
const add=src=>new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=no; document.head.appendChild(s); });
const merge=(a,b)=>{ if(!b||typeof b!=='object'||Array.isArray(b)) return b===undefined?a:b; const o=Object.assign({},a); Object.keys(b).forEach(k=>{ o[k]=a&&a[k]&&typeof a[k]==='object'&&!Array.isArray(a[k])?merge(a[k],b[k]):b[k]; }); return o; };
let loading=null;
function load(){ if(loading) return loading; loading=(async()=>{
  if(!window.CLN_META) await add('clinic/meta.js?v='+V);
  const l=HAVE.includes(LANG)?LANG:'en', chain=l==='el'||l==='en'?[l]:['en',l]; let T={};
  for(const x of chain){ window.CLN_TX=null; try{ await add('clinic/'+x+'.js?v='+V); }catch(e){ if(x==='en'||x==='el') throw e; } if(window.CLN_TX) T=merge(T,window.CLN_TX); }
  PROC.cln=T; await new Promise(ok=>PROC.then(ok));
  M=window.CLN_META; TX=T; if(TX.ui&&TX.ui.tl&&TX.ui.tl.appr) TX.ui.tl.appr=[SCALPEL,...TX.ui.tl.appr.slice(1)]; })().catch(e=>{ loading=null; throw e; }); return loading; }
// βίντεο άσκησης στις σελίδες των πρωτοκόλλων (js/app.js)
const shT=k=>U('sh')[k]||k;
window.clnVid=(keys,q)=>load().then(()=>SHT.player(SHT.vids(keys),q,shT));
window.clnLoad=load; window.clnUi=k=>TX?U(k):null;

// ---- σύνδεσμοι και 3D ----
const links=s=>String(s||'').split(/\s*;\s*/).filter(Boolean);
const sel=L=>{ const o={m:[],b:[],l:[],n:[],o:[],only:false}; L.forEach(x=>{ if(o[x[0]]) o[x[0]].push(x.slice(2)); }); return o; };
function name(l){ const t=l[0], a=l.slice(2), r=R(); try{ return t==='m'?'💪 '+r.musNm(a):t==='b'?'🦴 '+(U('bones')[a]||a):t==='l'?'🔗 '+r.ligNm(a):t==='n'?'⚡ '+r.nervNm(a):t==='o'?(/φλέβα/.test(a)?'🟦 ':/αρτηρία|καρωτίδα|τόξο/.test(a)?'🟥 ':'🫁 ')+r.orgNm(a):t==='t'?'🧪 '+r.testNm(a):t==='h'?'🏋️ '+r.rhbNm(a):a; }catch(e){ return a; } }
let cur3=null, lastAt=null;
// F: πού κοιτά η κάμερα σε κάθε περιοχή ή προσπέλαση (clinic/meta.js)
function show3(s,go,at){ const L=links(s); if(!L.length) return; cur3=s; at=lastAt=at||lastAt; const f=M.F[at]&&{c:M.F[at][0],r:M.F[at][1],d:M.F[at][2]}; const b=L.filter(x=>x[0]==='b').map(x=>x.slice(2));
  // τα ονόματα των οστών στις ετικέτες του 3D στη γλώσσα του χρήστη
  window.__boneNm=n=>U('bones')&&U('bones')[n]; try{ R().cat('',b,Object.assign(sel(L),{at:f})); }catch(e){ console.warn('cln3d',e); } if(go) R().view(); }
const chips=(lbl,arr)=>arr.length?`<div class="cl-ch"><span class="lbl">${esc(lbl)}</span><div class="rhb-m">${arr.map(l=>`<button type="button" data-l="${esc(l)}">${esc(name(l))}</button>`).join('')}</div></div>`:'';
const legend=s=>`<div class="cl-3d"><button type="button" class="vb fbgo" data-3="${esc(s)}">🧍 ${esc(U('see3d'))}</button><div class="cl-lg">${links(s).map(l=>`<span>${esc(name(l))}</span>`).join('')}</div></div>`;
const pm=c=>'https://pubmed.ncbi.nlm.nih.gov/?term='+encodeURIComponent(c.replace(/\.\s*[^.]*\d{4};.*$/,'').replace(/[.:,;«»"]/g,' ').replace(/\s+/g,' ').trim().slice(0,200));
const srcOf=k=>{ const s=M.S[k]||(window.RHB_SRC||{})[k]; if(!s) return null; return [s[0],s[1]==='p'?pm(s[0]):s[1]||'https://search.worldcat.org/search?q='+encodeURIComponent(s[0].slice(0,160))]; };
const srcHtml=K=>{ const L=K.map(srcOf).filter(Boolean); return L.length?`<span class="lbl cl-sl">${esc(U('src'))}</span><ol class="rhb-src">${L.map(([c,u])=>`<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(c)}</a></li>`).join('')}</ol>`:''; };
window.clnSources=()=>load().then(()=>[...new Map(Object.keys(M.S).map(srcOf).map(s=>[s[1],s])).values()]);

// ---- πλαίσιο ----
const FREE={prob:['sh'],appr:['dp'],mcase:['c_rad','c_scaph','c_acl'],osce:['sh']};
const locked=(k,id)=>{ try{ return !R().isPro()&&!FREE[k].includes(id)&&!(k==='mcase'&&id===dayId()); }catch(e){ return false; } };
// Περιστατικό της ημέρας: ίδιο για όλους μέσα στην ίδια (τοπική) μέρα, με τη σειρά μέσα από όσα δεν είναι ήδη δωρεάν.
// v3dDay: ποια μέρα λύθηκε τελευταία φορά και πόσες στη σειρά· μένει μόνο στη συσκευή.
const dayN=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
function dayId(){ const L=M.C.filter(c=>!FREE.mcase.includes(c[0])); return L[dayN()*7%L.length][0]; }
const dayGet=()=>{ try{ return JSON.parse(localStorage.getItem('v3dDay'))||{}; }catch(e){ return {}; } };
function dayDone(){ const d=dayGet(), t=dayN(); if(d.d===t) return; try{ localStorage.setItem('v3dDay',JSON.stringify({d:t,n:d.d===t-1?(d.n||0)+1:1})); }catch(e){} }
window.clnDay=()=>{ if(!TX) return null; const id=dayId(), d=dayGet(), t=dayN(); return {id,t:TX.C[id][0],done:d.d===t,n:d.d>=t-1?d.n||0:0}; };
// το φύλλο θέλει χώρο: στο κινητό ανοίγει σε όλη την οθόνη και το πάνελ ξαναμικραίνει όταν φύγει
let tall=false; const room=on=>{ if(on===tall) return; tall=on; window.detFull&&window.detFull(on); };
function off(){ if(!ON) return; room(false); stopT(); ON=null; if(cur3){ cur3=null; try{ R().clear(); }catch(e){} } }
window.clnOff=off;
function exit(){ off(); try{ R().setHash(''); }catch(e){} const d=D(); if(d&&d.querySelector('.cln')) d.innerHTML=''; R().view(); }
const head=(ic,t)=>`<div class="les-h"><h3>${ic} ${esc(t)}</h3><button type="button" class="nb" data-x="1" aria-label="${esc(U('close'))}">✕</button></div>`;
const back=(k,t)=>`<button type="button" class="rhb-back" data-go="${k}">${esc(t||U('back'))}</button>`;
const lock=(k,id)=>locked(k,id)?' 🔒':'';
// στις λίστες πρώτα ό,τι ανοίγει δωρεάν
const free1=(k,L,id)=>[...L].sort((a,b)=>!!locked(k,id(a))-!!locked(k,id(b)));
const regBar=(cur,onlyWith)=>`<div class="rhb-f" role="group">${['',...M.R].filter(r=>!r||!onlyWith||onlyWith(r)).map(r=>`<button type="button" data-reg="${r}" aria-pressed="${cur===r}">${esc(r?U('reg')[r]:U('all'))}</button>`).join('')}</div>`;
const VIEW={};
// Pro χωρίς το κείμενο στη συσκευή ακόμη: στη θέση της κάρτας κατεβαίνει το πακέτο (js/pro.js)
const wait=(el,k,id,ic,t,v)=>{ if(!PROC.stub(v)) return false; el.innerHTML=`<div class="cln">${head(ic,t)}${back(k)}<div class="cl-w"></div></div>`; PROC.need(el.querySelector('.cl-w'),()=>show(k,id)); return true; };
function show(k,id){ const r=R(); if(!r){ setTimeout(()=>show(k,id),300); return; }
  stopT(); const same=ON&&ON.k===k&&ON.id===id; r.prep(); ON={k,id:id||null}; r.setHash(k+(id?'='+id:'')); const el=D(); if(!el) return;
  if(!TX){ el.innerHTML='<div class="cln"><p class="sysn">…</p></div>'; load().then(()=>{ if(ON&&ON.k===k) show(k,id); }).catch(()=>{ el.innerHTML='<div class="cln"><p class="sysn">⚠️</p></div>'; }); return; }
  if(k!=='sheet') room(false);
  let need=0; if(!window.STX&&!show.st){ show.st=1; need++; r.stLoad(()=>again(k,id)); } if(!window.RHB_TX&&!show.rh){ show.rh=1; need++; r.rhbLoad(()=>again(k,id)); }
  VIEW[k](el,id||null); if(!same) el.scrollTop=0; if(window.tabSync) window.tabSync(); }
// όταν φορτώσουν τα ονόματα τεστ και πρωτοκόλλων, ξαναγράφονται μόνο τα κουμπιά τους
const again=(k,id)=>{ if(!ON||ON.k!==k||ON.id!==(id||null)) return; const d=D(); d&&d.querySelectorAll('.cln [data-l]').forEach(b=>{ b.textContent=name(b.dataset.l); }); if(k==='sheet'&&!SH.rid) VIEW.sheet(d,null); };
window.clnShow=show;
window.clnLabel=(k,a)=>{ if(!TX) return null; const t=(U('tl')||{})[k]; const nm=k==='prob'&&a?U('pain')[a]:k==='appr'&&a&&TX.A[a]?TX.A[a].t:k==='mcase'&&a&&TX.C[a]?TX.C[a][0]:k==='osce'&&a?U('osceT')[a]:''; return t?(nm||t[1]):null; };

document.addEventListener('click',e=>{ const b=e.target.closest('.cln button'); if(!b||!ON||!D()||!D().contains(b)) return; const d=b.dataset;
  if(d.x) exit(); else if(d.go) show(d.go,d.id||null); else if(d[3]) show3(d[3],true);
  else if(d.l){ const l=d.l; if('th'.includes(l[0])) off(); R().go(l); }
  else if(d.pro) R().paywall('prob',{t:U('pain')[ON.id],h:'prob='+ON.id,from:'prob'}); });

// ================= 1. Οδηγός ανά πρόβλημα =================
VIEW.prob=(el,id)=>{ if(!M.P[id]) id=null;
  if(!id){ el.innerHTML=`<div class="cln" data-tall>${head('🩹',U('h'))}<p class="cl-i">${esc(U('probI'))}</p>
    <div class="cl-regs">${free1('prob',M.R,r=>r).map(r=>`<button type="button" class="rhb-it" data-go="prob" data-id="${r}"><span>${esc(U('pain')[r])}<small>${esc(Object.values(TX.P[r].c).slice(0,3).map(c=>c[0].split(' (')[0]).join(' · '))}…</small></span><span class="rhb-k cons">${lock('prob',r)||'›'}</span></button>`).join('')}</div>
    <p class="rhb-d">${esc(U('disc'))}</p></div>`; return; }
  if(!locked('prob',id)&&wait(el,'prob',id,'🩹',U('pain')[id],TX.P[id])) return;
  const P=M.P[id], T=TX.P[id], lk=locked('prob',id), n=(i,t)=>`<h4 class="cl-n"><i>${i}</i>${esc(t)}</h4>`;
  const rh=[...new Set(P.c.flatMap(c=>c[3]))];
  el.innerHTML=`<div class="cln">${head('🩹',U('pain')[id])}${back('prob')}
   <section class="cl-red">${n(1,U('s1'))}<ul>${T.rf.map(([a,b])=>`<li><b>${esc(a)}</b><span>${esc(b)}</span></li>`).join('')}</ul></section>
   ${lk?`<div class="cl-lock"><p>${esc(U('lockP'))}</p><button type="button" class="vb fbgo" data-pro="1">💎 ${esc(U('unlock'))}</button></div>`:`
   <section>${n(2,U('s2'))}<ul class="cl-q">${T.q.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>
   <section>${n(3,U('s3'))}${P.c.map(([k,ln,ts,hs])=>`<details class="cl-c"><summary><span>${esc(T.c[k][0])}</span></summary><div><p>${esc(T.c[k][1])}</p>${legend(ln)}${chips(U('tests'),ts.map(x=>'t:'+x))}${chips(U('rhb'),hs.map(x=>'h:'+x))}</div></details>`).join('')}</section>
   <section>${n(4,U('s4'))}<ol class="cl-t">${T.t.map((x,i)=>`<li><p>${esc(x)}</p>${P.t[i].length?`<div class="rhb-m">${P.t[i].map(q=>`<button type="button" data-l="t:${q}">${esc(name('t:'+q))}</button>`).join('')}</div>`:''}</li>`).join('')}</ol></section>
   <section>${n(5,U('s5'))}<ul class="cl-q">${T.im.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>
   <section>${n(6,U('s6'))}<div class="rhb-m">${rh.map(x=>`<button type="button" data-l="h:${x}">${esc(name('h:'+x))}</button>`).join('')}</div></section>
   <section class="cl-more"><span class="lbl">${esc(U('more'))}</span><div class="rhb-m"><button type="button" data-go="mcase" data-id="reg:${id}">📋 ${esc(U('cases'))}</button><button type="button" data-go="osce" data-id="${id}">⏱ ${esc(U('osceT')[id])}</button>${M.A.some(a=>a[1]===id)?`<button type="button" data-go="appr" data-id="reg:${id}">${SCALPEL} ${esc(U('appr'))}</button>`:''}</div></section>
   ${srcHtml(P.src)}`}<p class="rhb-d">${esc(U('disc'))}</p></div>`;
  show3(P.b.map(x=>'b:'+x).join('; '),false,id);
  el.querySelectorAll('.cl-c').forEach((d,i)=>d.addEventListener('toggle',()=>{ if(d.open){ el.querySelectorAll('.cl-c').forEach(x=>{ if(x!==d) x.open=false; }); show3(P.c[i][1],false,M.V[P.c[i][0]]||id); } })); };

// ================= 3α. Μυοσκελετικά περιστατικά =================
const CS={reg:'',ans:{}};
VIEW.mcase=(el,id)=>{ if(id&&id.startsWith('reg:')){ CS.reg=id.slice(4); id=null; }
  const i=id?M.C.findIndex(c=>c[0]===id):-1; if(i<0) id=null;
  const L=free1('mcase',M.C.filter(c=>!CS.reg||c[1]===CS.reg),c=>c[0]);
  if(!id){ const v=Object.values(PRG.c);
    el.innerHTML=`<div class="cln" data-tall>${head('📋',U('cases'))}<p class="cl-i">${esc(U('casesI'))}</p>${v.length?`<p class="cl-sc">${esc(U('score',v.filter(x=>x===1).length,v.length))}</p>`:''}${regBar(CS.reg)}
    <div class="rhb-l">${L.map(c=>`<button type="button" class="rhb-it" data-go="mcase" data-id="${c[0]}"><span>${esc(TX.C[c[0]][0])}<small>${esc(U('reg')[c[1]])}${c[0]===dayId()?' · 📅 '+esc(R().tx('dyT')):''}</small></span><span class="rhb-k cons">${lock('mcase',c[0])||(PRG.c[c[0]]!=null?'✓ '+esc(U('solved')):'›')}</span></button>`).join('')}</div><p class="rhb-d">${esc(U('disc'))}</p></div>`;
    el.querySelectorAll('[data-reg]').forEach(b=>b.onclick=()=>{ CS.reg=b.dataset.reg; VIEW.mcase(el,null); }); return; }
  if(locked('mcase',id)){ R().paywall('mcase',{t:TX.C[id][0],s:TX.C[id][1],h:'mcase='+id,from:'mcase'}); return; }
  const c=M.C[i], T=TX.C[id], got=CS.ans[id], done=got!=null, k=L.indexOf(c), nx=L[(k+1)%L.length]||M.C[(i+1)%M.C.length];
  el.innerHTML=`<div class="cln">${head('📋',T[0])}${back('mcase')}<p class="cl-sc">${k>=0?esc(U('caseN',k+1,L.length))+' · ':''}${esc(U('reg')[c[1]])}</p>
   <p class="cl-story">${esc(T[1])}</p><div class="case-opts"${done?'':' data-tall'}>${T[2].map((o,j)=>`<button type="button" class="case-o${done&&j===c[2]?' ok':done&&j===got?' bad':''}" data-a="${j}"${done?' disabled':''}>${esc(o)}</button>`).join('')}</div>
   ${done?`<div class="cl-res" role="status"><p><b>${esc(got===c[2]?U('ok'):U('bad'))}</b></p><span class="lbl">${esc(U('why'))}</span><p>${esc(T[3])}</p><span class="lbl">${esc(U('next'))}</span><p>${esc(T[4])}</p></div>
   ${legend(c[3])}${chips(U('tests'),c[4].map(x=>'t:'+x))}${chips(U('rhb'),c[5].map(x=>'h:'+x))}
   <button type="button" class="vb case-next" data-go="mcase" data-id="${nx[0]}">${esc(U('nextC'))}</button>${srcHtml(c[6])}`:''}<p class="rhb-d">${esc(U('disc'))}</p></div>`;
  el.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>{ const a=+b.dataset.a; CS.ans[id]=a; if(PRG.c[id]==null){ PRG.c[id]=a===c[2]?1:0; save(); } if(id===dayId()) dayDone(); VIEW.mcase(el,id); if(window.panTo) window.panTo('.cl-res'); const r=el.querySelector('.cl-res'); if(r&&!document.body.classList.contains('mob')) r.scrollIntoView({block:'nearest',behavior:'smooth'}); });
  if(done) show3(c[3],false,M.V[id]||c[1]); else if(cur3){ cur3=null; R().clear(); } };

// ================= 3β. OSCE =================
const OS={min:8,left:0,run:0,t:null,sc:{},hide:false};
function stopT(){ if(OS.t){ clearInterval(OS.t); OS.t=null; } OS.run=0; }
VIEW.osce=(el,id)=>{ if(!M.O[id]) id=null;
  if(!id){ el.innerHTML=`<div class="cln" data-tall>${head('⏱',U('osce'))}<p class="cl-i">${esc(U('osceI'))}</p><div class="rhb-l">${free1('osce',M.R,r=>r).map(r=>`<button type="button" class="rhb-it" data-go="osce" data-id="${r}"><span>${esc(U('osceT')[r])}<small>${PRG.o[r]!=null?esc(U('best'))+': '+PRG.o[r]+'%':TX.O[r].g.reduce((s,g)=>s+g[1].length,6)+' ✓'}</small></span><span class="rhb-k cons">${lock('osce',r)||'›'}</span></button>`).join('')}</div><p class="rhb-d">${esc(U('osceN'))}</p></div>`; return; }
  if(locked('osce',id)){ R().paywall('osce',{t:U('osceT')[id],s:TX.O[id].task,h:'osce='+id,from:'osce'}); return; }
  if(wait(el,'osce',id,'⏱',U('osceT')[id],TX.O[id])) return;
  const O=M.O[id], T=TX.O[id], G=[[U('oI'),U('oIi')],...T.g,[U('oE'),U('oEi')]], N=G.reduce((s,g)=>s+g[1].length,0);
  if(OS.id!==id){ OS.id=id; OS.sc={}; OS.left=OS.min*60; OS.hide=false; }
  const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`; let x=0;
  el.innerHTML=`<div class="cln">${head('⏱',U('osceT')[id])}${back('osce')}
   <div class="cl-task"><span class="lbl">${esc(U('taskL'))}</span><p>${esc(T.task)}</p></div>
   <div class="cl-tm"><output id="osT" role="timer">${fmt(OS.left)}</output><button type="button" class="vb fbgo" id="osGo">${esc(U('start'))}</button><button type="button" class="vb" id="osRe">${esc(U('reset'))}</button></div>
   <div class="cl-or"><select id="osMin" aria-label="${esc(U('min'))}">${[5,6,8,10,12,15].map(m=>`<option value="${m}"${m===OS.min?' selected':''}>${m} ${esc(U('min'))}</option>`).join('')}</select><button type="button" class="case-o cl-hd" id="osHd">${esc(U(OS.hide?'showL':'hide'))}</button></div>
   <div id="osL"${OS.hide?' hidden':''}>${G.map(([h,I])=>`<h4 class="cl-g">${esc(h)}</h4>${I.map(t=>{ const j=x++; return `<div class="cl-it"><span id="os${j}">${esc(t)}</span><div role="group" aria-labelledby="os${j}">${[0,1,2].map(v=>`<button type="button" data-j="${j}" data-v="${v}" aria-pressed="${OS.sc[j]===v}">${v}</button>`).join('')}</div></div>`; }).join('')}`).join('')}</div>
   <div id="osR" class="cl-res" role="status" hidden></div>
   ${legend(O.l)}${chips(U('tests'),O.t.map(q=>'t:'+q))}${srcHtml(O.src)}<p class="rhb-d">${esc(U('osceN'))}</p></div>`;
  const $=q=>el.querySelector(q), all=G.flatMap(g=>g[1]), sum=()=>Object.values(OS.sc).reduce((a,b)=>a+b,0);
  const res=()=>{ const n=Object.keys(OS.sc).length, b=$('#osR'); if(!b) return; b.hidden=!n; if(!n) return; const pc=Math.round(sum()/(2*N)*100), full=n===N, over=OS.left<=0; const miss=all.filter((_,j)=>OS.sc[j]===0||(over&&OS.sc[j]==null));
    if((full||over)&&!(PRG.o[id]>=pc)){ PRG.o[id]=pc; save(); }
    b.innerHTML=`<p><b>${esc(U('total'))}: ${sum()}/${2*N} (${pc}%)</b></p>${(full||over)&&miss.length?`<span class="lbl">${esc(U('missed'))}</span><ul class="cl-q">${miss.map(m=>`<li>${esc(m)}</li>`).join('')}</ul>`:''}`; };
  const tick=()=>{ const o=$('#osT'); if(!o||!o.isConnected){ stopT(); return; } OS.left=Math.max(0,Math.round((OS.end-Date.now())/1000)); o.textContent=OS.left?fmt(OS.left):U('time'); o.classList.toggle('low',OS.left<=60); if(!OS.left){ stopT(); $('#osGo').textContent=U('start'); $('#osGo').disabled=true; if(navigator.vibrate) try{ navigator.vibrate(400); }catch(e){} res(); } };
  $('#osGo').onclick=()=>{ if(OS.run){ stopT(); $('#osGo').textContent=U('cont'); return; } OS.end=Date.now()+OS.left*1000; OS.run=1; $('#osGo').textContent=U('pause'); OS.t=setInterval(tick,500); };
  $('#osRe').onclick=()=>{ stopT(); OS.sc={}; OS.left=OS.min*60; VIEW.osce(el,id); };
  $('#osMin').onchange=e=>{ stopT(); OS.min=+e.target.value; OS.left=OS.min*60; $('#osT').textContent=fmt(OS.left); $('#osT').classList.remove('low'); $('#osGo').textContent=U('start'); $('#osGo').disabled=false; };
  $('#osHd').onclick=()=>{ OS.hide=!OS.hide; $('#osL').hidden=OS.hide; $('#osHd').textContent=U(OS.hide?'showL':'hide'); };
  el.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{ OS.sc[b.dataset.j]=+b.dataset.v; b.parentElement.querySelectorAll('button').forEach(y=>y.setAttribute('aria-pressed',y===b)); res(); });
  res(); show3(O.l,false,id); };

// ================= 4. Χειρουργικές προσπελάσεις =================
const AP={reg:'',st:{}};
VIEW.appr=(el,id)=>{ if(id&&id.startsWith('reg:')){ AP.reg=id.slice(4); id=null; } const a=M.A.find(x=>x[0]===id);
  if(!a){ el.innerHTML=`<div class="cln" data-tall>${head(SCALPEL,U('appr'))}<p class="cl-i">${esc(U('apprI'))}</p>${regBar(AP.reg,r=>M.A.some(x=>x[1]===r))}<div class="rhb-l">${M.A.filter(x=>!AP.reg||x[1]===AP.reg).map(x=>`<button type="button" class="rhb-it" data-go="appr" data-id="${x[0]}"><span>${esc(TX.A[x[0]].t)}<small>${esc(U('reg')[x[1]])} · ${esc(TX.A[x[0]].use)}</small></span><span class="rhb-k cons">${lock('appr',x[0])||'›'}</span></button>`).join('')}</div><p class="rhb-d">${esc(U('apprD'))}</p></div>`;
    el.querySelectorAll('[data-reg]').forEach(b=>b.onclick=()=>{ AP.reg=b.dataset.reg; VIEW.appr(el,null); }); return; }
  if(locked('appr',id)){ R().paywall('appr',{t:TX.A[id].t,h:'appr='+id,from:'appr'}); return; }
  if(wait(el,'appr',id,SCALPEL,TX.A[id].t,TX.A[id])) return;
  const T=TX.A[id], n=a[2].length; let k=Math.min(AP.st[id]||0,n-1);
  const row=(l,t)=>`<p class="cl-r"><b>${esc(U(l))}</b> ${esc(t)}</p>`;
  el.innerHTML=`<div class="cln">${head(SCALPEL,T.t)}${back('appr')}${row('use',T.use)}${row('pos',T.pos)}${row('inc',T.inc)}${row('int',T.int)}
   <div class="rhb-ph cl-ph" role="tablist">${T.st.map((s,i)=>`<button type="button" role="tab" data-i="${i}" title="${esc(s[0])}">${i+1}</button>`).join('')}</div><div id="apS"></div>
   <section class="cl-red">${`<h4 class="cl-n"><i>!</i>${esc(U('dang'))}</h4>`}<ul>${T.dg.map(([s,t],i)=>`<li><b>${esc(s)}</b><span>${esc(t)}</span><button type="button" class="vb" data-3="${esc(a[3][i])}">🧍 ${esc(U('see3d'))}</button></li>`).join('')}</ul></section>
   ${srcHtml(a[4])}<p class="rhb-d">${esc(U('apprD'))}</p></div>`;
  const draw=()=>{ AP.st[id]=k; const b=el.querySelector('#apS'), s=T.st[k]; el.querySelectorAll('.cl-ph button').forEach(x=>x.setAttribute('aria-selected',+x.dataset.i===k));
    b.innerHTML=`<div class="rhb-b"><span class="lbl">${esc(U('step',k+1,n))}</span><h5>${esc(s[0])}</h5><p>${esc(s[1])}</p>${legend(a[2][k])}<div class="rhb-nav"><button type="button" class="case-o" data-d="-1"${k?'':' disabled'}>${esc(U('prev'))}</button><button type="button" class="case-o" data-d="1"${k<n-1?'':' disabled'}>${esc(U('nextS'))}</button></div></div>`;
    b.querySelectorAll('[data-d]').forEach(x=>x.onclick=()=>{ k+=+x.dataset.d; draw(); }); show3(a[2][k],false,id); };
  el.querySelectorAll('.cl-ph button').forEach(x=>x.onclick=()=>{ k=+x.dataset.i; draw(); }); draw(); };

// ================= 2. Φύλλο ασκήσεων για τον ασθενή =================
/* Ο σύνδεσμος περιέχει μόνο τις ασκήσεις και τη δόση, μετά το «#» (δεν στέλνεται σε διακομιστή). Κανένα στοιχείο ασθενή. */
const SH={rid:null,k:0,it:[],note:'',reg:''};
window.clnSheet=(rid,k)=>{ if(SH.rid!==rid){ SH.rid=rid; SH.it=[]; SH.note=''; } SH.k=k||0; show('sheet'); room(true); };
const ytq=(id,k,j)=>{ const Y=window.RHB_YT; return (Y&&Y[id]&&Y[id][k]&&Y[id][k][j])||''; };
const vkeys=(id,k,j)=>{ const m=window.RHB_VM; return (m&&m[id]&&m[id][k]&&m[id][k][j])||''; };
// τα δικά του βίντεο ανά άσκηση μένουν στη συσκευή, για να μη τα ξαναγράφει
const VID={ all(){ try{ return JSON.parse(localStorage.getItem('v3dVid'))||{}; }catch(e){ return {}; } }, get(k){ return this.all()[k]||''; }, set(k,v){ const a=this.all(); if(v) a[k]=v; else delete a[k]; try{ localStorage.setItem('v3dVid',JSON.stringify(a)); }catch(e){} } };
// τα έτοιμα βίντεο που διάλεξε με ✓, ανά άσκηση (ίδια σε όλα τα πρωτόκολλα)
const PICKS={ all(){ try{ return JSON.parse(localStorage.getItem('v3dPick'))||{}; }catch(e){ return {}; } }, get(k){ const ok=ready(k), a=this.all()[k]; return k&&Array.isArray(a)?a.filter(x=>ok.includes(x)):[]; }, set(k,v){ const a=this.all(); if(v.length) a[k]=v; else delete a[k]; try{ localStorage.setItem('v3dPick',JSON.stringify(a)); }catch(e){} } };
const ready=keys=>{ const L=SHT.vids(keys); return [...new Set([...L.map(v=>v[0]),...L.flatMap(v=>v.slice(1))].map(v=>v.url.slice(-11)))].slice(0,8); };
const VOP=new Set();
// ο αντιγραμμένος σύνδεσμος: το YouTube στο iPhone μπορεί να τον αφήνει ως διεύθυνση (text/uri-list) και όχι ως κείμενο, γι' αυτό κοιτάμε και τα δύο με ένα μόνο αίτημα άδειας
async function clipLink(){ const c=navigator.clipboard; if(!c) return ''; try{ if(!c.read) return await c.readText(); let t=''; for(const i of await c.read()) for(const y of ['text/uri-list','text/plain']) if(i.types.includes(y)) t+=await (await i.getType(y)).text()+'\n'; return t; }catch(e){ return ''; } }
// το app.js γυρίζει το πάνελ στην αρχή σε κάθε αλλαγή περιεχομένου· το data-keepy κρατά τη θέση όταν ξαναγράφεται η ίδια σελίδα
let keepT=0; const keepY=f=>{ const d=D(), y=d.scrollTop; d.dataset.keepy=y; f(); d.scrollTop=y; clearTimeout(keepT); keepT=setTimeout(()=>{ delete d.dataset.keepy; },500); };
// δικές του ασκήσεις: {κωδικός 'm…': όνομα}, μένουν στη συσκευή και φαίνονται στο τέλος κάθε φύλλου. Στο SH.it έχουν k=MYK και j=κωδικός
const MYK=99, isMy=j=>String(j)[0]==='m', jOf=s=>isMy(s)?s:+s;
const MY={ all(){ try{ return JSON.parse(localStorage.getItem('v3dMyEx'))||{}; }catch(e){ return {}; } }, set(j,t){ const a=this.all(); if(t==null) delete a[j]; else a[j]=t; try{ localStorage.setItem('v3dMyEx',JSON.stringify(a)); }catch(e){} } };
// έτοιμες ασκήσεις που έβγαλε από τη λίστα (κλειδί vk), μένουν στη συσκευή
const HID={ all(){ try{ return JSON.parse(localStorage.getItem('v3dExOff'))||[]; }catch(e){ return []; } }, save(a){ try{ localStorage.setItem('v3dExOff',JSON.stringify(a)); }catch(e){} } };
const vk=(k,j)=>isMy(j)?'my.'+j:SH.rid+'.'+k+'.'+j;
VIEW.sheet=el=>{ const r=R(), P=window.RHB_TX&&RHB_TX.p[SH.rid];
  if(!P){ SH.rid=null; el.innerHTML=`<div class="cln" data-tall>${head('📄',U('sheet'))}<p class="cl-i">${esc(U('fromP'))}</p>${regBar(SH.reg)}<div class="rhb-l">${window.RHB_TX?(SH.reg?[SH.reg]:M.R).flatMap(x=>window.rhbFor(x)).map(p=>`<button type="button" class="rhb-it" data-p="${p.id}"><span>${esc(p.name)}</span><span class="rhb-k cons">${window.__rhbLock&&window.__rhbLock(p.id)?'🔒':'›'}</span></button>`).join(''):'<p class="sysn">…</p>'}</div></div>`;
    el.querySelectorAll('[data-reg]').forEach(b=>b.onclick=()=>{ SH.reg=b.dataset.reg; VIEW.sheet(el); }); el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{ if(window.__rhbLock&&window.__rhbLock(b.dataset.p)){ r.paywall('rhb',{id:b.dataset.p,h:'rhb='+b.dataset.p,from:'sheet'}); return; } window.clnSheet(b.dataset.p,0); el.scrollTop=0; }); return; }
  if(PROC.stub(P)){ if(window.__rhbLock&&window.__rhbLock(SH.rid)){ SH.rid=null; r.paywall('rhb'); return; } wait(el,'sheet',null,'📄',U('sheetB'),P); return; }
  const n=P.ph.length, k=SH.k=Math.min(SH.k,n-1), f=P.ph[k], F=U('f'), find=j=>SH.it.find(x=>x.j===j&&(isMy(j)||x.k===k));
  const inp=(x,fld,lab,ph,type)=>`<label>${esc(lab)}<input data-f="${fld}" value="${esc(x[fld]||'')}" maxlength="${fld==='n'?120:24}"${type?` inputmode="${type}"`:''} placeholder="${esc(ph||'')}"></label>`;
  const S=U('sh'), keys=j=>vkeys(SH.rid,k,j), picks=j=>PICKS.get(keys(j));
  const vs=j=>{ const u=VID.get(vk(k,j)), x=find(j), t=x?x.u||'':u; return t&&!SHT.video(t)?S.ytBad:picks(j).length?S.pkOk:t?S.ytOk:keys(j)?S.ytReady:ytq(SH.rid,k,j)?S.ytAuto:S.ytNone; };
  const dose=(x,j)=>`<div class="cl-dose" data-j="${j}">${inp(x,'s',U('sets'),'','numeric')}${inp(x,'r',U('reps'))}<label>${esc(U('freq'))}<select data-f="q"><option value=""></option>${F.map((o,i)=>`<option value="${i}"${x.q===String(i)?' selected':''}>${esc(o)}</option>`).join('')}</select></label>${inp(x,'n',U('note'),U('notePh'))}</div>`;
  const vidBox=j=>{ const R=ready(keys(j)), p=picks(j), x=find(j); return `<div class="cl-vb" data-j="${j}">${R.length?`<p class="cl-vh">${esc(S.pk)}</p>${R.map((id,i)=>`<div class="cl-vr"><label class="cl-ck"><input type="checkbox" data-pk="${id}"${p.includes(id)?' checked':''}> <span>${esc(S.video)} ${i+1}</span></label><button type="button" class="vb" data-see="${id}">▶ ${esc(S.ytSee)}</button></div>`).join('')}`:''}
    <label class="cl-vh" for="shU${j}">${esc(S.own)}</label><div class="cl-pst"><input id="shU${j}" data-u type="url" inputmode="url" autocapitalize="off" autocorrect="off" spellcheck="false" value="${esc((x?x.u:VID.get(vk(k,j)))||'')}" placeholder="https://youtu.be/…"><button type="button" class="vb" data-paste>${esc(S.paste)}</button></div>
    <p class="sysn" data-vs role="status">${esc(vs(j))}</p><div class="cl-own"><button type="button" class="vb" data-seeu hidden>▶ ${esc(S.ytSee)}</button></div>
    <a class="cl-yt" href="${esc(SHT.search(isMy(j)?myName(j):ytq(SH.rid,k,j)||f[3][j]))}" target="_blank" rel="noopener">${esc(S.find)} ↗</a></div>`; };
  const hid=HID.all(), off3=f[3].map((_,j)=>vk(k,j)).filter(q=>hid.includes(q));
  const myAll=MY.all(), mine=[...new Set([...Object.keys(myAll).filter(j=>myAll[j]),...SH.it.filter(x=>isMy(x.j)).map(x=>x.j)])], myName=j=>{ const x=find(j); return x?x.t:myAll[j]||''; };
  const myRow=j=>{ const x=find(j), t=myName(j); return `<div class="cl-ex${x?' on':''}" data-x="${j}"><div class="cl-eh"><label class="cl-ck"><input type="checkbox" data-j="${j}"${x?' checked':''} aria-label="${esc(t||S.myName)}"> ${x?'':`<span>${esc(t)}</span>`}</label>${x?`<input class="cl-mn" data-mn="${j}" value="${esc(t)}" maxlength="120" autocomplete="off" aria-label="${esc(S.myName)}" placeholder="${esc(S.myName+', '+S.myPh)}">`:''}</div>${x?dose(x,j)+vidBox(j):''}<button type="button" class="cl-del" data-md="${j}">${esc(S.del)}</button></div>`; };
  el.innerHTML=`<div class="cln">${head('📄',U('sheetB'))}<button type="button" class="rhb-back" id="shB">${esc(U('back'))}</button><h4 class="cl-h4">${esc(P.t)}</h4><p class="cl-i">${esc(U('sheetI'))}</p>
   <div class="rhb-ph cl-ph">${P.ph.map((p,i)=>`<button type="button" data-i="${i}" aria-selected="${i===k}" title="${esc(p[0])}">${i+1}<small>${esc(p[1])}</small></button>`).join('')}</div>
   <h4 class="cl-g">${esc(f[0])}</h4>
   ${f[3].map((t,j)=>{ if(hid.includes(vk(k,j))) return ''; const x=find(j), op=x||VOP.has(vk(k,j)); return `<div class="cl-ex${x?' on':''}" data-x="${j}"><div class="cl-eh"><label class="cl-ck"><input type="checkbox" data-j="${j}"${x?' checked':''}> <span>${esc(t)}</span></label>${x?'':`<button type="button" class="vb" data-vo="${j}" aria-expanded="${!!op}">▶ ${esc(S.video)}</button>`}<button type="button" class="vb cl-hx" data-hx="${j}" aria-label="${esc(S.hid+': '+t)}" title="${esc(S.hid)}">✕</button></div>${x?dose(x,j):''}${op?vidBox(j):''}</div>`; }).join('')}
   ${off3.length?`<button type="button" class="cl-del" id="shU">↺ ${esc(S.unhid.replace('{0}',off3.length))}</button>`:''}
   <h4 class="cl-g">${esc(S.my)}</h4>${mine.map(myRow).join('')}<button type="button" class="vb cl-add" id="shA">➕ ${esc(S.myAdd)}</button><p class="sysn">${esc(S.myI)}</p>
   <label class="cl-note">${esc(U('noteAll'))}<textarea id="shN" rows="2" maxlength="300">${esc(SH.note)}</textarea></label>
   <p class="sysn">${esc(U('doseN'))}</p><p class="sysn">💬 ${esc(S.repT)}</p>${srcHtml(['nprs'])}<p class="cl-priv">🔒 ${esc(U('priv'))}</p>
   <label class="cl-lng">🌐 ${esc(U('sh').plang)} <select id="shL">${(window.LANGS||[]).filter(l=>HAVE.includes(l[0])).map(l=>`<option value="${l[0]}"${l[0]===(SH.lang||LANG)?' selected':''}>${esc(l[1])}</option>`).join('')}</select></label>${SH.lang&&SH.lang!==LANG?`<p class="sysn">${esc(U('sh').plangN)}</p>`:''}
   <div class="cl-act"><button type="button" class="vb fbgo" id="shP">📱 ${esc(U('sh').see)} (${SH.it.length})</button><button type="button" class="vb" id="shQ">▦ ${esc(U('sh').qr)}</button><button type="button" class="vb" id="shS">🔗 ${esc(U('send'))}</button></div></div>`;
  el.querySelector('#shB').onclick=()=>{ off(); r.go('h:'+SH.rid); };
  el.querySelectorAll('.cl-ph button').forEach(b=>b.onclick=()=>{ SH.k=+b.dataset.i; VIEW.sheet(el); });
  const add=j=>{ let x=find(j); if(!x){ x=isMy(j)?{k:MYK,j,t:myAll[j]||'',v:'',u:VID.get(vk(k,j))}:{k,j,t:f[3][j],v:ytq(SH.rid,k,j),u:VID.get(vk(k,j))}; SH.it.push(x); } return x; };
  // διάλεξε βίντεο: μπαίνει και η άσκηση, χωρίς να ξαναζωγραφιστεί το πάνελ (θα σταματούσε το βίντεο που παίζει)
  const take=j=>{ if(find(j)) return find(j); const x=add(j), e=el.querySelector(`.cl-ex[data-x="${j}"]`); e.classList.add('on'); e.querySelector('[data-j]').checked=true; const o=e.querySelector('[data-vo]'); o&&o.remove(); const V=e.querySelector('.cl-vb'), y=V.getBoundingClientRect().top; V.insertAdjacentHTML('beforebegin',dose(x,j)); el.scrollTop+=V.getBoundingClientRect().top-y; wire(e.querySelector('.cl-dose')); el.querySelector('#shP').textContent=`📱 ${S.see} (${SH.it.length})`; return x; };
  const redraw=()=>keepY(()=>VIEW.sheet(el));
  el.querySelectorAll('[data-vo]').forEach(b=>b.onclick=()=>{ const q=vk(k,+b.dataset.vo); VOP.has(q)?VOP.delete(q):VOP.add(q); redraw(); const n=el.querySelector(`[data-vo="${b.dataset.vo}"]`); n&&n.focus({preventScroll:true}); });
  el.querySelectorAll('.cl-vb').forEach(d=>{ const j=jOf(d.dataset.j), inU=d.querySelector('[data-u]'), st=()=>{ d.querySelector('[data-vs]').textContent=vs(j); const ok=!!SHT.video(inU.value); d.querySelector('[data-seeu]').hidden=!ok; if(!ok||d.dataset.pl!==inU.value) d.querySelectorAll('.cl-own .es-pl').forEach(y=>y.remove()); d.dataset.pl=inU.value; }; st();
    const own=t=>{ const m=t.match(/https?:\/\/\S+/i), u=m?m[0]:t.trim(); if(u) take(j); const x=find(j); if(x) x.u=u; if(!u||SHT.video(u)) VID.set(vk(k,j),u); st(); };
    inU.oninput=()=>own(inU.value);
    d.querySelector('[data-paste]').onclick=async()=>{ const v=SHT.video(await clipLink()); if(v){ inU.value=v.url; own(v.url); return; }
      // δεν πήραμε σύνδεσμο: αν το πεδίο έχει ήδη σωστό, δεν είναι λάθος· αλλιώς οδηγία κάτω από το πεδίο και όχι toast, που κρύβει ό,τι υπάρχει από κάτω
      if(SHT.video(inU.value)) own(inU.value); else { d.querySelector('[data-vs]').textContent=S.pasteE; inU.focus(); } };
    d.querySelector('[data-seeu]').onclick=()=>{ const h=d.querySelector('.cl-own'), o=h.querySelector('.es-pl'), v=SHT.video(inU.value); d.querySelectorAll('.es-pl').forEach(y=>y.remove()); if(!o&&v) h.append(SHT.player([[v]],'',shT)); };
    d.querySelectorAll('[data-pk]').forEach(c=>c.onchange=()=>{ PICKS.set(keys(j),[...d.querySelectorAll('[data-pk]:checked')].map(y=>y.dataset.pk)); if(c.checked) take(j); st(); });
    d.querySelectorAll('[data-see]').forEach(b=>b.onclick=()=>{ const row=b.closest('.cl-vr'), o=row.querySelector('.es-pl'); d.querySelectorAll('.es-pl').forEach(y=>y.remove()); d.querySelectorAll('[data-see]').forEach(y=>y.setAttribute('aria-expanded','false')); if(o) return; row.append(SHT.player([[SHT.yt(b.dataset.see)]],'',shT)); b.setAttribute('aria-expanded','true'); }); });
  el.querySelectorAll('.cl-eh [type=checkbox]').forEach(c=>c.onchange=()=>{ const j=jOf(c.dataset.j); if(c.checked) add(j); else SH.it=SH.it.filter(x=>x!==find(j)); redraw(); const q=el.querySelector(`.cl-dose[data-j="${j}"] input`); if(q&&!matchMedia('(pointer:coarse)').matches) q.focus({preventScroll:true}); });
  function wire(d){ d.querySelectorAll('[data-f]').forEach(i=>i.oninput=()=>{ find(jOf(d.dataset.j))[i.dataset.f]=i.value.trim(); }); }
  el.querySelectorAll('.cl-dose').forEach(wire);
  el.querySelectorAll('[data-hx]').forEach(b=>b.onclick=()=>{ const j=+b.dataset.hx; HID.save([...hid,vk(k,j)]); SH.it=SH.it.filter(x=>x!==find(j)); redraw(); el.querySelector('#shU').focus({preventScroll:true}); });
  { const b=el.querySelector('#shU'); if(b) b.onclick=()=>{ HID.save(hid.filter(q=>!off3.includes(q))); redraw(); }; }
  el.querySelector('#shA').onclick=()=>{ const j='m'+Date.now().toString(36); add(j); redraw(); const n=el.querySelector(`[data-mn="${j}"]`); n.focus({preventScroll:true}); n.closest('.cl-ex').scrollIntoView({block:'start'}); el.scrollTop-=60; el.dataset.keepy=el.scrollTop; };
  el.querySelectorAll('[data-mn]').forEach(i=>i.oninput=()=>{ const j=i.dataset.mn, t=i.value.trim(); find(j).t=t; MY.set(j,t||null); i.closest('.cl-ex').querySelector('.cl-yt').href=SHT.search(t); });
  el.querySelectorAll('[data-md]').forEach(b=>b.onclick=()=>{ const j=b.dataset.md; SH.it=SH.it.filter(x=>x.j!==j); MY.set(j,null); VID.set(vk(k,j),''); redraw(); });
  el.querySelector('#shN').oninput=e=>{ SH.note=e.target.value; };
  const lng=el.querySelector('#shL'); lng.value=SH.lang&&HAVE.includes(SH.lang)?SH.lang:HAVE.includes(LANG)?LANG:'en'; SH.lang=lng.value; lng.onchange=()=>{ SH.lang=lng.value; redraw(); };
  const say=t=>window.toast&&window.toast(t);
  // δεδομένα στη γλώσσα του ασθενή· οι γενικές οδηγίες μένουν όπως γράφτηκαν
  const vid=x=>{ const K=vkeys(SH.rid,x.k,x.j), p=PICKS.get(K), u=x.u?SHT.video(x.u).url:''; return p.length?[u,'',p.join(' ')]:[u,u?'':K]; };
  const make=async()=>{ if(!SH.it.length){ say(U('none')); return null; } { const e=SH.it.find(x=>isMy(x.j)&&!x.t); if(e){ say(S.myNeed); const i=el.querySelector(`[data-mn="${e.j}"]`); i&&i.focus(); return null; } } if(SH.it.some(x=>x.u&&!SHT.video(x.u))){ say(U('sh').ytBad); return null; }
    let p=P, ui=TX.ui; if(SH.lang!==LANG){ try{ const L=await other(SH.lang); ui=L.ui; const q=L.p[SH.rid]; if(q&&SH.it.every(x=>isMy(x.j)||q.ph[x.k]&&q.ph[x.k][3].length===P.ph[x.k][3].length)) p=q; else throw 0; }catch(e){ say(U('sh').plangE); return null; } }
    return {ui,d:{t:p.t.split(' (')[0],n:SH.note.trim(),i:SH.it.slice().sort((a,b)=>a.k-b.k||(a.k===MYK?0:a.j-b.j)).map(x=>[isMy(x.j)?x.t:p.ph[x.k][3][x.j],x.s||'',x.r||'',x.q===undefined||x.q===''?'':+x.q,x.n||'',x.v||'',...vid(x)])}}; };
  el.querySelector('#shP').onclick=async()=>{ const m=await make(); if(m) sheetOpen(m); };
  el.querySelector('#shQ').onclick=async()=>{ const m=await make(); if(m) qrOpen(m.d); };
  el.querySelector('#shS').onclick=async()=>{ const m=await make(); if(m) share(m.d); }; };
// κείμενα άλλης γλώσσας χωρίς να αλλάξει η γλώσσα της εφαρμογής
const OTH={};
async function other(l){ if(OTH[l]) return OTH[l]; const a=window.RHB_TX, c=window.CLN_TX; try{ await add('rehab/'+l+'.js?v=18'); const p=window.RHB_TX.p; if(PROC.stub(p[SH.rid])) Object.assign(p,(await PROC.get(l)).rhb); window.CLN_TX=null; await add('clinic/'+l+'.js?v='+V); return OTH[l]={p,ui:window.CLN_TX.ui}; } finally { window.RHB_TX=a; window.CLN_TX=c; } }
async function share(d){ const u=await SHT.url(d,SH.lang||LANG), t=U('shT')+': '+d.t; if(navigator.share&&matchMedia('(pointer:coarse)').matches){ try{ await navigator.share({title:t,url:u}); return; }catch(e){ if(e&&e.name==='AbortError') return; } }
  try{ await navigator.clipboard.writeText(u); window.toast&&window.toast(U('sent')); }catch(e){ prompt(U('send'),u); } }
async function qrOpen(d){ let s; try{ const u=await SHT.url(d,SH.lang||LANG); if(u.length>1800) throw 0; s=await SHT.qr(u); }catch(e){ window.toast&&window.toast(U('sh').qrBig); return; }
  const w=document.createElement('div'); w.className='es-qr'; w.id='clnQr'; w.style.zIndex=500; w.setAttribute('role','dialog'); w.setAttribute('aria-modal','true'); w.setAttribute('aria-label',U('sh').qr); w.innerHTML=`<div>${s}<p>${esc(U('sh').qrI)}</p><button type="button" class="es-b">${esc(U('close'))}</button></div>`; w.onclick=e=>{ if(e.target===w||e.target.closest('button')) w.remove(); }; document.body.appendChild(w); w.querySelector('button').focus(); }
let box=null;
function sheetOpen(m){ const NAT=!!(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform()), S=U('sh');
  if(!box){ box=document.createElement('div'); box.id='clnSheet'; box.setAttribute('role','dialog'); box.setAttribute('aria-modal','true'); box.setAttribute('aria-label',U('shT')); document.body.appendChild(box); }
  const bar=`<div class="es-own"><p>${esc(S.pre)}</p><button type="button" data-s="x">${esc(U('edit'))}</button><button type="button" class="hi" data-s="s">🔗 ${esc(U('send'))}</button><button type="button" data-s="q">▦ QR</button></div>`;
  SHT.render(box,SHT.clean(m.d),{U:k=>m.ui[k],lang:SH.lang||LANG,own:true,bar,toast:t=>window.toast&&window.toast(t),onBar:a=>{ if(a==='s') share(m.d); else if(a==='q') qrOpen(m.d); else { box.hidden=true; box.innerHTML=''; document.body.classList.remove('shon'); } }});
  if(NAT) box.querySelectorAll('[data-a=print],[data-a=ics]').forEach(b=>{ b.hidden=true; });
  box.hidden=false; document.body.classList.add('shon'); box.scrollTop=0; }

// ---- σύνδεσμοι στο άνοιγμα και σβήσιμο όταν άλλο εργαλείο γράψει στο πάνελ ----
const det=D(); if(det) new MutationObserver(()=>{ if(ON&&!det.querySelector('.cln')){ room(false); stopT(); if(cur3&&!det.querySelector('.ref')){ cur3=null; R().clear(); } ON=null; } }).observe(det,{childList:true});
const H=/^#(prob|mcase|osce|appr|sheet)(?:=(.*))?$/, h0=location.hash.match(H);
if(h0){ const go=n=>{ const h=location.hash.match(H); if(!h||h[1]!==h0[1]) return; const d=D(); if(R()&&d&&!d.querySelector('.cln')) show(h0[1],h0[2]?decodeURIComponent(h0[2]):null); if(n>0) setTimeout(()=>go(n-1),1200); }; setTimeout(()=>go(6),1500); }
setTimeout(()=>load().catch(()=>{}),2500);
})();
