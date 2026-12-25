/* Κλινικός οδηγός ανατομίας (📖): κάρτες για κάθε δομή ανά περιοχή, με τα 17 πεδία.
   Δεδομένα: ref/meta.js (ίδια για όλες τις γλώσσες: περιοχές, κατηγορίες, δομές, σύνδεσμοι προς το 3D, πηγές)
   και ref/<γλώσσα>.js (κείμενο: window.REF_TX = {ui, R:{περιοχή:εισαγωγή}, A:{περιοχή:[[μυς,αρχιτεκτονική,σημείωση]]}, E:{id:[όνομα, πεδία 2–17]}}).
   Σε κάθε πεδίο οι γραμμές χωρίζονται με « | ». Γραμμή που αρχίζει με 💡 = κλινική υπόθεση / περιορισμένα δεδομένα· οι άλλες = τεκμηριωμένη γνώση.
   Σύνδεσμοι δομής: m:<ελληνικό όνομα μυός> b:<αγγλικό όνομα οστού> l:<σύνδεσμος> n:<νεύρο> o:<όργανο/αγγείο> r:<ρίζα> t:<τεστ> h:<πρωτόκολλο> j:<εύρος κίνησης> e:<άλλη κάρτα> */
(function(){
const REF_V=20, LANGS=['el','en','es','fr','de','it','pt','ru','tr','ar','zh'];
const BTN={el:'📖 Κλινική ανατομία',en:'📖 Clinical anatomy',es:'📖 Anatomía clínica',fr:'📖 Anatomie clinique',de:'📖 Klinische Anatomie',it:'📖 Anatomia clinica',pt:'📖 Anatomia clínica',ru:'📖 Клиническая анатомия',tr:'📖 Klinik anatomi',ar:'📖 التشريح السريري',zh:'📖 临床解剖'};
const LANG=String((typeof window.LANG==='string'&&window.LANG)||(typeof LANG_G!=='undefined'&&LANG_G)||document.documentElement.lang||'el').slice(0,2);
window.refLabel=()=>(BTN[LANG]||BTN.en).replace(/^\S+\s/,'');
const btn=document.getElementById('refBtn'); if(btn) btn.textContent=BTN[LANG]||BTN.en;
const R=()=>window.__ref;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let ON=null; const S={reg:'',cat:'',q:'',open:{}};
let loading=null;
function add(src){ return new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=no; document.head.appendChild(s); }); }
// κείμενο: η γλώσσα του χρήστη· ό,τι λείπει συμπληρώνεται από τα αγγλικά και μετά από τα ελληνικά
function load(){ if(loading) return loading; loading=(async()=>{
  if(!window.REF_META) await add('ref/meta.js?v='+REF_V);
  const want=LANGS.includes(LANG)?LANG:'en', chain=want==='el'?['el','en']:[...new Set([want,'en'])], got=[];
  for(const l of chain){ window.REF_TX=null; try{ await add('ref/'+l+'.js?v='+REF_V); if(window.REF_TX) got.push(window.REF_TX); }catch(e){} }
  const T={ui:{},R:{},A:{},E:{}}; got.reverse().forEach(t=>{ Object.assign(T.ui,t.ui||{}); Object.assign(T.R,t.R||{}); Object.assign(T.A,t.A||{}); Object.entries(t.E||{}).forEach(([k,v])=>{ T.E[k]=v; }); });
  window.REF_TX=T; await new Promise(ok=>PROC.then(ok)); })().catch(e=>{ loading=null; throw e; }); return loading; }
const U=k=>(window.REF_TX&&REF_TX.ui[k])||k;
const M=()=>window.REF_META;
const BY=()=>{ const m=M(); if(!m.BY) m.BY=Object.fromEntries(m.E.map(e=>[e[0],e])); return m.BY; };
const nameOf=id=>{ const t=REF_TX.E[id], e=BY()[id]; return (t&&t[0])||(e?(LANG==='el'?e[3]:e[4]):id); };
const lk=(E,t)=>[...new Set(E.flatMap(e=>e[5].filter(l=>l[0]===t).map(l=>l.slice(2))))];
const selOf=E=>({m:lk(E,'m'),b:lk(E,'b'),l:lk(E,'l'),n:lk(E,'n'),o:lk(E,'o')});
// «Στο 3D»: τι φωτίζεται τώρα, μόνο για όσα διάλεξες
const KEEP=c=>/^(nerv|plex)$/.test(c)?'nb':/^(art|vein|lymph)$/.test(c)?'ob':c==='lab'?'l':/^(bone|joint|lig|cart|caps|disc|bursa)$/.test(c)?'blo':'mblno';
const legend=(E,c)=>{ const k=KEEP(c), L=[...new Set(E.flatMap(e=>e[5].filter(l=>/^[mblno]:/.test(l)&&k.includes(l[0]))))]; return L.length?`<div class="ref-3dl"><span class="lbl">${esc(U('in3d')||'🧍 3D')}</span><button type="button" class="vb ref-3d ref-v3d">🧍 ${esc(U('show3d'))}</button><div class="rhb-m">${L.map(l=>`<button type="button" data-l="${esc(l)}">${esc(linkLabel(l))}</button>`).join('')}</div></div>`:''; };
const FREE=new Set(['ghj','glab','sasd','rcuff']);
const locked=id=>{ try{ return !R().isPro()&&!FREE.has(id); }catch(e){ return false; } };
const fold=t=>String(t).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
function off(){ if(!ON) return; ON=null; if(btn) btn.setAttribute('aria-pressed','false'); }
window.refOff=off;
function exit(){ off(); try{ R().clear(); }catch(e){} try{ R().setHash(''); }catch(e){} const d=document.getElementById('detail'); if(d&&d.querySelector('.ref')) d.innerHTML=''; }
function head(){ return `<div class="les-h"><h3>${esc(BTN[LANG]||BTN.en)}</h3><button class="nb" id="refX" aria-label="✕">✕</button></div>`; }
// γραμμές πεδίου → λίστα· 💡 = υπόθεση
function fieldHtml(txt){ const L=String(txt).split(/\s*\|\s*/).filter(Boolean);
  return `<ul class="ref-ul">${L.map(x=>{ const h=/^💡/.test(x); return `<li${h?' class="hyp"':''}>${h?`<b class="ref-hy">💡 ${esc(U('hyp'))}</b> `:''}${esc(x.replace(/^💡\s*/,''))}</li>`; }).join('')}</ul>`; }
function linkLabel(l){ const t=l[0], a=l.slice(2), r=R();
  try{ if(t==='m') return '💪 '+r.musNm(a); if(t==='b') return '🦴 '+(REF_TX.ui.bones&&REF_TX.ui.bones[a]||a); if(t==='l') return '🔗 '+r.ligNm(a); if(t==='n') return '⚡ '+r.nervNm(a);
    if(t==='o') return (/φλέβα|φλέβες/.test(a)?'🟦 ':/λεμφ/i.test(a)?'🟢 ':'🟥 ')+r.orgNm(a); if(t==='r') return '🌿 '+a; if(t==='t') return '🧪 '+r.testNm(a); if(t==='h') return '🏋️ '+r.rhbNm(a); if(t==='j') return '📐 '+(r.romNm?r.romNm(a):a); if(t==='e') return '📖 '+nameOf(a); }catch(e){}
  return a; }
const is3d=l=>/^[mblnor]:/.test(l);
function show(id){ const r=R(); if(!r){ setTimeout(()=>show(id),300); return; }
  if(id&&id.startsWith('reg:')){ S.reg=id.slice(4); id=null; }
  r.prep(); ON={id}; if(btn) btn.setAttribute('aria-pressed','true'); r.setHash(id?'ref='+id:'ref');
  const el=document.getElementById('detail'); if(!el) return;
  if(!window.REF_TX||!window.REF_META||!REF_TX.ui.h){ el.innerHTML=`<div class="ref"><p class="sysn">…</p></div>`; load().then(()=>{ if((ON&&ON.id===id)||/^#ref/.test(location.hash)) show(id); }).catch(()=>{ el.innerHTML=`<div class="ref"><p class="sysn">⚠️</p></div>`; }); return; }
  if(id&&!BY()[id]) id=null;
  if(id&&locked(id)){ r.paywall('ref',{t:nameOf(id),h:'ref='+id,from:'ref'}); return; }
  // ετικέτες για ρίζες/τεστ/πρωτόκολλα φορτώνονται στο παρασκήνιο
  if(!window.STX&&!S.stl){ S.stl=1; r.stLoad(()=>{ if(ON&&ON.id===id) show(id); }); }
  if(!window.RHB_TX&&!S.rhl){ S.rhl=1; r.rhbLoad(()=>{ if(ON&&ON.id===id) show(id); }); }
  id?card(el,id):list(el);
  el.querySelector('#refX').onclick=exit; el.scrollIntoView({block:'nearest',behavior:'smooth'}); }
window.refShow=show; window.refLoad=load;
function list(el){ const m=M(), T=REF_TX;
  const regs=m.regs, cats=m.cats.filter(c=>m.E.some(e=>e[2]===c&&(!S.reg||e[1]===S.reg)));
  const has=r=>m.E.some(e=>e[1]===r);
  el.innerHTML=`<div class="ref">${head()}<p class="sysn" style="margin:8px 0 0">${esc(U('intro'))}</p>
   <p class="ref-lg"><span>✅ ${esc(U('ev'))}</span><span>💡 ${esc(U('hyp'))}</span></p>
   <input class="rhb-q" id="refQ" type="search" placeholder="${esc(U('find'))}" aria-label="${esc(U('find'))}" value="${esc(S.q)}">
   <div class="rhb-f" role="group" aria-label="${esc(U('regL'))}">${['',...regs].map(r=>`<button type="button" data-r="${r}" aria-pressed="${S.reg===r}"${r&&!has(r)?' data-soon="1"':''}>${esc(r?U('reg')[r]:U('all'))}</button>`).join('')}</div>
   <div class="rhb-f ref-c" role="group" aria-label="${esc(U('catL'))}">${['',...cats].map(c=>`<button type="button" data-c="${c}" aria-pressed="${S.cat===c}">${esc(c?U('cat')[c]:U('allC'))}</button>`).join('')}</div>
   <div id="refL"></div><p class="rhb-d">${esc(U('disc'))}</p></div>`;
  const L=el.querySelector('#refL');
  const draw=()=>{ const q=fold(S.q.trim());
    const E=m.E.filter(e=>(!S.reg||e[1]===S.reg)&&(!S.cat||e[2]===S.cat)&&(!q||fold(nameOf(e[0])+' '+e[3]+' '+e[4]).includes(q)));
    let h='';
    if(S.reg&&!q&&!S.cat){ const intro=T.R[S.reg]; if(intro) h+=`<div class="ref-in">${fieldHtml(intro)}</div>`;
      const mus=(m.R[S.reg]&&m.R[S.reg].mus)||[]; if(mus.length) h+=`<span class="lbl">${esc(U('musH'))}</span><div class="rhb-m">${mus.filter(n=>R().musOk(n)).map(n=>`<button type="button" data-l="m:${esc(n)}">${esc(R().musNm(n))}</button>`).join('')}</div><p class="sysn" style="margin:4px 0 10px">${esc(U('musN'))}</p>`;
      const A=T.A[S.reg]; if(A&&A.length) h+=`<details class="ref-a"><summary>${esc(U('archH'))}</summary><div class="tbl-wrap"><table><thead><tr>${U('archC').map(c=>`<th>${esc(c)}</th>`).join('')}</tr></thead><tbody>${A.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`; }
    if(S.reg&&!m.E.some(e=>e[1]===S.reg)) h+=`<p class="sysn">${esc(U('soon'))}</p>`;
    if(S.reg&&S.cat&&!q) h+=legend(E,S.cat);
    const groups=m.cats.filter(c=>E.some(e=>e[2]===c));
    h+=groups.map(c=>`<div class="ref-g"><span class="lbl">${esc(U('cat')[c])}</span>${E.filter(e=>e[2]===c).map(e=>`<button type="button" class="rhb-it" data-id="${e[0]}"${locked(e[0])?' data-lock="1"':''}><span>${esc(nameOf(e[0]))}<small>${esc(LANG==='el'?e[4]:(LANG==='en'?e[3]:e[4]))}${S.reg?'':' · '+esc(U('reg')[e[1]])}</small></span><span class="rhb-k cons">${locked(e[0])?'🔒':'›'}</span></button>`).join('')}</div>`).join('');
    if(!E.length&&!(S.reg&&!m.E.some(e=>e[1]===S.reg))) h+=`<p class="sysn">${esc(U('none'))}</p>`;
    L.innerHTML=h;
    L.querySelectorAll('.rhb-it').forEach(b=>b.onclick=()=>show(b.dataset.id));
    L.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>R().go(b.dataset.l)); const v=L.querySelector('.ref-v3d'); if(v) v.onclick=()=>{ go3d(); R().view&&R().view(); }; };
  // περιοχή/κατηγορία → το 3D δείχνει τις δομές της (στρώμα, χρώμα στα οστά, εστίαση στην περιοχή)
  const go3d=()=>{ if(!S.reg) { try{ R().clear(); }catch(e){} return; } if(!R().cat) return; const E=m.E.filter(e=>e[1]===S.reg);
    const CE=S.cat?E.filter(e=>e[2]===S.cat):[]; R().cat(S.cat,lk(E,'b'),S.cat?selOf(CE):{m:(m.R[S.reg]&&m.R[S.reg].mus)||[],b:lk(E,'b')}); };
  el.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{ S.reg=b.dataset.r; S.cat=''; list(el); el.querySelector('#refX').onclick=exit; go3d(); });
  el.querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{ S.cat=b.dataset.c; el.querySelectorAll('[data-c]').forEach(x=>x.setAttribute('aria-pressed',x===b)); draw(); go3d(); });
  el.querySelector('#refQ').oninput=e=>{ S.q=e.target.value; draw(); };
  draw();
  // η επιλεγμένη περιοχή/κατηγορία φαίνεται στη γραμμή που κυλά οριζόντια
  el.querySelectorAll('.rhb-f [aria-pressed=true]').forEach(b=>{ const p=b.parentElement; p.scrollLeft=Math.max(0,b.offsetLeft-p.offsetLeft-12); }); }
function card(el,id){
  if(PROC.stub(REF_TX.E[id])){ el.innerHTML=`<div class="ref">${head()}<button type="button" class="rhb-back" id="refBack">${esc(U('back'))}</button><div class="ref-t"><h4>${esc(nameOf(id))}</h4></div><div id="refW"></div></div>`; el.querySelector('#refBack').onclick=()=>show(null); PROC.need(el.querySelector('#refW'),()=>show(id)); return; }
  const m=M(), e=BY()[id], t=REF_TX.E[id]||[], F=U('f'), r=R();
  const links=e[5]||[], src=[...(e[6]||[]),...((m.R[e[1]]&&m.R[e[1]].src)||[])].filter((k,i,a)=>a.indexOf(k)===i).map(k=>m.S[k]).filter(Boolean).map(([s,u])=>[s,u==='p'?'https://pubmed.ncbi.nlm.nih.gov/?term='+encodeURIComponent(s.replace(/\.\s.*$/,'').slice(0,200)):u]), three=links.filter(is3d);
  const names=[nameOf(id),LANG==='el'?e[4]:LANG==='en'?e[3]:e[4]];
  const grp=(lbl,arr)=>arr.length?`<span class="lbl" style="display:block;margin-top:12px">${esc(U(lbl))}</span><div class="rhb-m">${arr.map(l=>`<button type="button" data-l="${esc(l)}">${esc(linkLabel(l))}</button>`).join('')}</div>`:'';
  const op=S.open[id]||{1:1};
  const fields=F.map((lab,i)=>{ const v=t[i+1]; if(!v||v==='—') return ''; return `<details class="ref-f" data-i="${i+1}"${op[i+1]?' open':''}><summary>${i+2}. ${esc(lab)}</summary>${fieldHtml(v)}</details>`; }).join('');
  el.innerHTML=`<div class="ref">${head()}<button type="button" class="rhb-back" id="refBack">${esc(U('back'))}</button>
   <div class="ref-t"><h4>${esc(names[0])}</h4><p class="ref-nm">${names.slice(1).map(esc).join(' · ')}</p>
   <p class="ref-tag"><span>${esc(U('reg')[e[1]])}</span><span>${esc(U('cat')[e[2]])}</span></p></div>
   ${three.length?`<button type="button" class="vb ref-3d" data-l="${esc(three[0])}">🧍 ${esc(U('show3d'))}</button>`:''}
   <div class="ref-tools"><button type="button" class="case-o" id="refAll">${esc(U('openAll'))}</button></div>
   ${fields}
   ${grp('struct3d',three.slice(1))}${grp('testsH',links.filter(l=>l[0]==='t'))}${grp('rhbH',links.filter(l=>l[0]==='h'))}${grp('relH',links.filter(l=>/^[erj]:/.test(l)))}
   ${src.length?`<span class="lbl" style="display:block;margin-top:14px">${esc(U('src'))}</span><ol class="rhb-src">${src.map(([s,u])=>`<li>${u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(s)}</a>`:esc(s)}</li>`).join('')}</ol>`:''}
   <p class="rhb-d">${esc(U('disc'))}</p></div>`;
  el.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{ const l=b.dataset.l; if(l[0]==='e') show(l.slice(2)); else { r.go(l); r.setHash('ref='+id); } });
  // η κάρτα δείχνει στο 3D μόνο τις δομές της
  try{ if(r.cat&&!locked(id)) r.cat(e[2],lk(m.E.filter(x=>x[1]===e[1]),'b'),Object.assign(selOf([e]),{only:false})); }catch(err){}
  // με τον ήχο ανοιχτό: όνομα και τα ανοιχτά πεδία· όταν ανοίγεις ένα πεδίο, διαβάζεται αυτό
  const fSay=i=>r.sayLine?r.sayLine(F[i-1],t[i]):'';
  if(r.say) r.say([r.sayLine('',names[0]), ...[...el.querySelectorAll('.ref-f[open]')].map(d=>fSay(+d.dataset.i))]);
  // όσα πεδία ανοίγουν μαζί (π.χ. «Άνοιξε όλα») διαβάζονται με τη σειρά· τα πεδία που είναι ήδη ανοιχτά στην αρχή δεν ξαναδιαβάζονται
  let q=[], qt=0; el.querySelectorAll('.ref-f').forEach(d=>{ d._init=d.open; d.addEventListener('toggle',()=>{ (S.open[id]=S.open[id]||{1:1})[d.dataset.i]=d.open?1:0;
    if(d._init){ d._init=false; if(d.open) return; } if(!d.open||!r.say) return; q.push(+d.dataset.i); clearTimeout(qt); qt=setTimeout(()=>{ const L=q.sort((x,y)=>x-y).map(fSay); q=[]; r.say(L); },60); }); });
  el.querySelector('#refAll').onclick=()=>{ const all=[...el.querySelectorAll('.ref-f')], o=!all.every(d=>d.open); all.forEach(d=>d.open=o); };
  el.querySelector('#refBack').onclick=()=>show(null); }
if(btn) btn.addEventListener('click',()=>{ if(ON) exit(); else show(null); });
// όταν άλλο εργαλείο γράψει στο πάνελ, το κουμπί σβήνει
const det=document.getElementById('detail'); if(det) new MutationObserver(()=>{ if(ON&&!det.querySelector('.ref')) off(); }).observe(det,{childList:true});
// άνοιγμα από σύνδεσμο #ref=… όταν η σελίδα φορτώνει
if(/^#ref(=|$)/.test(location.hash)){ const id0=decodeURIComponent(location.hash.replace(/^#ref=?/,''))||null;
  // το 3D γράφει την κάρτα της αρχικής ρίζας όταν φορτώσει· ο οδηγός ξαναμπαίνει από πάνω αν χρειαστεί
  const go=n=>{ if(!/^#ref/.test(location.hash)) return; const d=document.getElementById('detail'); if(R()&&d&&!d.querySelector('.ref')) show(ON?(ON.id||(S.reg?'reg:'+S.reg:null)):id0); if(n>0) setTimeout(()=>go(n-1),1200); };
  setTimeout(()=>go(6),1500); }
})();
