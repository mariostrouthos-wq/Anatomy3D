/* Ηλεκτρονικό φύλλο ασκήσεων: η οθόνη που βλέπει ο ασθενής. Τη χρησιμοποιούν η ελαφριά σελίδα s.html (χωρίς 3D)
   και η εφαρμογή (js/clinic.js) για προεπισκόπηση. Κείμενα: clinic/<γλώσσα>.js, ui.sh.
   Το πρόγραμμα υπάρχει μόνο στον σύνδεσμο, μετά το «#» (δεν στέλνεται σε διακομιστή).
   Η πρόοδος, το «δεν το έκανα», ο πόνος και τα σχόλια μένουν μόνο στη συσκευή του ασθενή (localStorage v3dEx)· φεύγουν μόνο αν τα στείλει ο ίδιος.
   Τα δείχνουμε όπως τα έγραψε: χωρίς μέσους όρους, χρώματα ανά ένταση, όρια ή ειδοποιήσεις (αλλιώς η εφαρμογή μπορεί να θεωρηθεί ιατροτεχνολογικό προϊόν, MDR). */
(function(){
// στις προεπισκοπήσεις του Cloudflare οι σύνδεσμοι δείχνουν στην ίδια την προεπισκόπηση
const BASE=/\.anatomy3d-ultimate\.pages\.dev$/.test(location.hostname)?location.origin+'/':'https://anatomy3d-ultimate.pages.dev/', KEY='v3dEx';
// έως την έκδοση 115 η πρόοδος γραφόταν στο v3dSheet, που το χρησιμοποιεί και το app.js για το ύψος του πάνελ: τη μεταφέρουμε μία φορά
try{ const o=localStorage.getItem('v3dSheet'); if(o&&o[0]==='{'){ if(!localStorage.getItem(KEY)) localStorage.setItem(KEY,o); localStorage.removeItem('v3dSheet'); } }catch(e){}
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const script=src=>new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=no; document.head.appendChild(s); });
const flate=()=>window.fflate?Promise.resolve():script('js/vendor/fflate.js?v=1');
const lib=()=>window.qrcode?Promise.resolve():script('js/vendor/qrcode.js?v=1');

// ---- σύνδεσμος: συμπιεσμένο JSON {t: τίτλος, n: γενική οδηγία, i:[[άσκηση, σετ, επαναλήψεις, δείκτης συχνότητας, οδηγία, αναζήτηση βίντεο, δικό του βίντεο, κλειδιά βίντεο του rehab/vid.js, κωδικοί YouTube που διάλεξε (μόνο αν υπάρχουν)]]} ----
const b64=u=>{ let s=''; u.forEach(c=>s+=String.fromCharCode(c)); return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''); };
const u8=s=>{ s=s.replace(/-/g,'+').replace(/_/g,'/'); while(s.length%4) s+='='; return Uint8Array.from(atob(s),c=>c.charCodeAt(0)); };
async function encode(d){ await flate(); return b64(fflate.deflateSync(new TextEncoder().encode(JSON.stringify(d)),{level:9})); }
async function decode(s){ if(!s||s.length>12000) return null; try{ await flate(); const raw=fflate.inflateSync(u8(s),{out:new Uint8Array(40000)}); return clean(JSON.parse(new TextDecoder().decode(raw))); }catch(e){ return null; } }
const str=(v,n)=>String(v==null?'':v).slice(0,n);
// το 9ο πεδίο μπαίνει μόνο όταν υπάρχει, αλλιώς θα άλλαζε το hash των παλιών φύλλων και θα χανόταν η πρόοδος
const PICK=/^[\w-]{11}( [\w-]{11}){0,7}$/;
function clean(d){ if(!d||!Array.isArray(d.i)) return null; const i=d.i.slice(0,40).filter(Array.isArray).map(x=>[str(x[0],200),str(x[1],24),str(x[2],24),Number.isInteger(x[3])?x[3]:'',str(x[4],120),str(x[5],200),video(x[6])?str(x[6],200):'',/^[a-z0-9 ]{2,60}$/.test(x[7]||'')?x[7]:'',...(PICK.test(x[8]||'')?[x[8]]:[])]).filter(x=>x[0]); return i.length?{t:str(d.t,160),n:str(d.n,300),i}:null; }
const url=async(d,lang)=>BASE+'s.html?lang='+lang+'#'+await encode(d);

// ---- βίντεο: μόνο YouTube και Vimeo, για να μη γίνεται το φύλλο φορέας άγνωστων συνδέσμων ----
const yt=id=>({src:'https://www.youtube-nocookie.com/embed/'+id+'?rel=0&playsinline=1&enablejsapi=1&origin='+encodeURIComponent(location.origin),url:'https://www.youtube.com/watch?v='+id});
function video(s){ let u; s=String(s||'').trim(); s=(s.match(/https?:\/\/\S+/i)||[s])[0]; try{ u=new URL(s.replace(/^(?!https?:)/i,'https://')); }catch(e){ return null; }
  const h=u.hostname.replace(/^(www|m)\./,''); let m;
  if(h==='youtu.be') m=u.pathname.match(/^\/([\w-]{11})/); else if(h==='youtube.com') m=(u.pathname==='/watch'?'/'+(u.searchParams.get('v')||''):u.pathname.replace(/^\/(shorts|embed|live)/,'')).match(/^\/([\w-]{11})$/);
  if(m) return yt(m[1]);
  if(h==='vimeo.com'&&(m=u.pathname.match(/^\/(\d{6,12})/))) return {src:'https://player.vimeo.com/video/'+m[1],url:'https://vimeo.com/'+m[1]};
  return null; }
const search=q=>{ const [e,c]=String(q).split(' | '); return 'https://www.youtube.com/results?search_query='+encodeURIComponent(e+' exercise '+(c||'')+' physiotherapy'); };

// έτοιμα βίντεο της άσκησης: [[προτεινόμενο, εφεδρικά…], …], έως τρία διαφορετικά (rehab/vid.js)
const vids=keys=>String(keys||'').split(' ').map(k=>(window.RHB_VC||{})[k]).filter(Boolean).slice(0,3).map(v=>v.split(' ').map(yt));
/* Παίκτης: list = αποτέλεσμα του vids ή [[δικό του βίντεο]], q = αναζήτηση για το «βρες άλλο», T = κείμενα (ui.sh).
   Αν το YouTube πει ότι το βίντεο δεν υπάρχει ή δεν επιτρέπεται εδώ, περνά μόνο του στο εφεδρικό. */
function player(list,q,T){ const el=document.createElement('div'); el.className='es-pl'; let a=0, b=0, f=null;
  const more=()=>b+1<list[a].length;
  const draw=()=>{ const v=list[a][b]; el.innerHTML=`${list.length>1?`<div class="es-tabs" role="group" aria-label="${esc(T('video'))}">${list.map((_,i)=>`<button type="button" data-n="${i}" aria-pressed="${i===a}">${esc(T('video'))} ${i+1}</button>`).join('')}</div>`:''}<iframe class="es-if" src="${esc(v.src)}" title="${esc(T('watch'))}" allow="fullscreen; picture-in-picture; encrypted-media" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe><div class="es-vb"><a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(T('openYt'))} ↗</a>${list[a].length>1?`<button type="button" data-o="1">${esc(T('other'))}</button>`:''}${q?`<a href="${esc(search(q))}" target="_blank" rel="noopener">${esc(T('find'))} ↗</a>`:''}</div><p class="es-vn">${esc(T('vNote'))}</p>`;
    f=el.querySelector('iframe'); f.onload=()=>{ try{ f.contentWindow.postMessage('{"event":"listening","id":1,"channel":"widget"}','https://www.youtube-nocookie.com'); }catch(e){} }; };
  const msg=e=>{ if(!el.isConnected){ removeEventListener('message',msg); return; } if(!f||e.source!==f.contentWindow||e.origin!=='https://www.youtube-nocookie.com') return; let d; try{ d=JSON.parse(e.data); }catch(x){ return; } if(d&&d.event==='onError'&&more()){ b++; draw(); } };
  addEventListener('message',msg);
  el.onclick=e=>{ const t=e.target.closest('button'); if(!t) return; e.stopPropagation(); if(t.dataset.n){ a=+t.dataset.n; b=0; draw(); el.querySelector('[data-n="'+a+'"]').focus(); } else if(t.dataset.o){ b=(b+1)%list[a].length; draw(); el.querySelector('[data-o]').focus(); } };
  draw(); return el; }

// ---- δόση σε αριθμούς, μόνο από όσα έγραψε ο θεραπευτής ----
const secs=r=>{ const s=String(r||''); let m=s.match(/(\d+)\s*(?:δευτ|δλ|sec|seg|sek|s\b|″|"|''|сек|sn\b|saniye|秒|ث)/i); if(m) return Math.min(+m[1],1800); m=s.match(/(\d+)\s*(?:λεπτ|min|мин|dk\b|dakika|分|د)/i); return m?Math.min(+m[1]*60,3600):0; };
const setsN=x=>Math.max(1,Math.min(10,parseInt(x[1],10)||1)), times=x=>x[3]===1?2:x[3]===2?3:1, need=x=>setsN(x)*times(x);

// ---- ημέρες και πρόοδος ----
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const week=()=>{ const n=new Date(), o=(n.getDay()+6)%7; return [0,1,2,3,4,5,6].map(i=>iso(new Date(n.getFullYear(),n.getMonth(),n.getDate()-o+i))); };
const hash=d=>{ let h=5381; for(const c of JSON.stringify(d)) h=(h*33^c.charCodeAt(0))>>>0; return h.toString(36); };
const read=()=>{ try{ return JSON.parse(localStorage.getItem(KEY))||{}; }catch(e){ return {}; } };
const write=(id,p)=>{ try{ const a=read(), old=iso(new Date(Date.now()-60*864e5)); a[id]=p; for(const k in a){ for(const t in a[k]) if(t<old) delete a[k][t]; if(!Object.keys(a[k]).length) delete a[k]; } localStorage.setItem(KEY,JSON.stringify(a)); }catch(e){} };

function beep(){ try{ navigator.vibrate&&navigator.vibrate([200,100,200]); }catch(e){} try{ const A=beep.a=beep.a||new (window.AudioContext||window.webkitAudioContext)(); [0,.25].forEach(t=>{ const o=A.createOscillator(), g=A.createGain(); o.frequency.value=880; g.gain.setValueAtTime(.18,A.currentTime+t); g.gain.exponentialRampToValueAtTime(.001,A.currentTime+t+.2); o.connect(g).connect(A.destination); o.start(A.currentTime+t); o.stop(A.currentTime+t+.22); }); }catch(e){} }
const wakeA=()=>{ try{ const A=beep.a=beep.a||new (window.AudioContext||window.webkitAudioContext)(); A.resume&&A.resume(); }catch(e){} };

// ---- έντυπη μορφή (φαίνεται μόνο στην εκτύπωση) ----
const paper=(d,U)=>{ const F=U('f')||[], days=U('days')||[]; return `<div class="sh-paper"><h1>${esc(U('shT'))}</h1><p class="sh-t">${esc(d.t)}</p><div class="sh-nm"><span>${esc(U('name'))}:</span><i></i><span>${esc(U('date'))}:</span><i class="s"></i></div>${d.n?`<p class="sh-n">${esc(d.n)}</p>`:''}
 <ol>${d.i.map(x=>{ const q=[[U('sets'),x[1]],[U('reps'),x[2]],[U('freq'),F[x[3]]]].filter(y=>y[1]); return `<li><b>${esc(x[0])}</b>${q.length?`<p class="sh-d">${q.map(([l,v])=>`<span>${esc(l)}: <b>${esc(v)}</b></span>`).join('')}</p>`:''}${x[4]?`<p class="sh-o">${esc(x[4])}</p>`:''}<div class="sh-w">${days.map(y=>`<span><i></i>${esc(y)}</span>`).join('')}</div></li>`; }).join('')}</ol>
 <p class="sh-f">☑ ${esc(U('done'))}</p><p class="sh-stop">⚠️ ${esc(U('stop'))}</p><p class="sh-f">${esc(U('shD'))}</p><p class="sh-f">Anatomy 3D: Clinical &amp; Rehab</p></div>`; };

/* o: {U(κλειδί), lang, own (προεπισκόπηση θεραπευτή: η πρόοδος δεν αποθηκεύεται), bar (html πάνω), onBar(ενέργεια), toast} */
function render(box,d,o){ const U=o.U, T=(k,...a)=>{ const v=(U('sh')||{})[k]; return typeof v==='string'?v.replace(/\{(\d)\}/g,(_,i)=>a[i]):v; };
  const F=U('f')||[], id=hash(d), W=week(), P=o.own?{}:(read()[id]||{}), today=()=>iso(new Date()), N=d.i.length;
  const got=i=>Math.min((P[today()]||{})[i]||0,need(d.i[i])), full=i=>got(i)>=need(d.i[i]), set=(i,v)=>{ const t=today(); (P[t]=P[t]||{})[i]=v; if(!v) delete P[t][i]; if(v&&fb(i)&&fb(i).n!=null){ const f={...fb(i)}; delete f.n; return setFb(i,f); } keep(); };
  // απάντηση του ασθενή ανά ημέρα και άσκηση, κλειδί 'f'+αριθμός: {n: λόγος που δεν έγινε (-1 = χωρίς λόγο), p: πόνος 0–10, t: σχόλιο}
  const keep=()=>{ const t=today(); if(P[t]&&!Object.keys(P[t]).length) delete P[t]; if(!o.own) write(id,P); }, fb=(i,t)=>(P[t||today()]||{})['f'+i], setFb=(i,f)=>{ const t=today(); P[t]=P[t]||{}; if(f&&(f.n!=null||f.p!=null||f.t)) P[t]['f'+i]=f; else delete P[t]['f'+i]; keep(); };
  const skipped=i=>!full(i)&&!!fb(i)&&fb(i).n!=null;
  const fbText=(f,part)=>[f.n!=null?[part?'':T('no'),(T('wh')||[])[f.n]].filter(Boolean).join(': '):'',f.p!=null?T('pv',f.p):'',f.t?'«'+f.t+'»':''].filter(Boolean).join(' · ');
  const dayState=t=>{ const p=P[t]; if(!p) return ''; const n=d.i.filter((x,i)=>(p[i]||0)>=need(x)).length; return n===N?'full':n||Object.keys(p).some(k=>k[0]!=='f')?'part':''; };
  const nDone=()=>d.i.filter((x,i)=>full(i)).length;
  let cur=-1, form=null, tm=null, left=0, run=false, end=0, lock=null;
  const stopT=()=>{ clearInterval(tm); tm=null; run=false; };
  const awake=async on=>{ try{ if(on&&!lock&&navigator.wakeLock){ lock=await navigator.wakeLock.request('screen'); lock.addEventListener('release',()=>{ lock=null; }); } else if(!on&&lock){ lock.release(); lock=null; } }catch(e){} };
  const dose=x=>[[U('sets'),x[1]],[U('reps'),x[2]],[U('freq'),F[x[3]]]].filter(y=>y[1]);
  const doseH=x=>{ const q=dose(x).slice(0), fr=F[x[3]]; if(fr) q.pop(); return `${q.length?`<div class="es-d">${q.map(([l,v])=>`<span><b>${esc(v)}</b><small>${esc(l)}</small></span>`).join('')}</div>`:''}${fr?`<p class="es-fr">🗓 ${esc(fr)}</p>`:''}`; };
  const ring=(a,b)=>{ const c=2*Math.PI*34; return `<svg class="es-r" viewBox="0 0 80 80" role="img" aria-label="${esc(T('of',a,b))}"><circle cx="40" cy="40" r="34"/><circle class="v" cx="40" cy="40" r="34" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-(b?a/b:0))}" transform="rotate(-90 40 40)"${a?'':' stroke-opacity="0"'}/><text x="40" y="47" text-anchor="middle">${a}/${b}</text></svg>`; };
  const fmt=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
  const listOf=x=>{ const v=video(x[6]), p=[...(v?[[v]]:[]),...(x[8]?x[8].split(' ').map(y=>[yt(y)]):[])]; return p.length?p:vids(x[7]); };
  function vid(x,big){ if(listOf(x).length) return `<button type="button" class="es-v${big?' big':''}" data-v="${d.i.indexOf(x)}">▶ ${esc(T(big?'watch':'video'))}</button>`; return x[5]?`<a class="es-v s${big?' big':''}" href="${esc(search(x[5]))}" target="_blank" rel="noopener">▶ ${esc(T(big?'find':'video'))}</a>`:''; }
  function home(){ stopT(); awake(false); cur=-1; form=null; const n=nDone(), sk=d.i.filter((x,i)=>skipped(i)).length, all=n===N, over=n+sk===N, tdy=today(), days=U('days')||[];
    main.innerHTML=`<header class="es-h"><div><h1>${esc(U('shT'))}</h1><p>${esc(d.t)}</p></div>${ring(n,N)}</header>
     <p class="es-say${all?' ok':''}" role="status">${esc(all?T('all'):over?T('rest'):n+sk?T('left',N-n-sk):T('hello'))}</p>
     <div class="es-w" role="list" aria-label="${esc(T('week'))}">${W.map((t,i)=>{ const s=dayState(t); return `<span role="listitem" class="${s}${t===tdy?' tdy':''}" aria-label="${esc(days[i]+(s?' '+T(s):''))}"><i>${s==='full'?'✓':s==='part'?'•':''}</i>${esc(days[i])}</span>`; }).join('')}</div>
     ${d.n?`<p class="es-n"><b>${esc(T('says'))}</b> ${esc(d.n)}</p>`:''}
     <button type="button" class="es-go" data-a="go">${esc(over?T('again'):n+sk?T('cont'):T('start'))}</button>
     <ul class="es-l">${d.i.map((x,i)=>`<li class="${full(i)?'ok':skipped(i)?'no':''}"><button type="button" class="es-i" data-i="${i}"><span class="es-c">${full(i)?'✓':skipped(i)?'–':i+1}</span><span class="es-t"><b>${esc(x[0])}</b><small>${esc(dose(x).map(y=>y[0]===U('sets')?y[1]+' '+T('setsL'):y[1]).join(' · '))}${need(x)>1?' · '+got(i)+'/'+need(x):''}</small>${fb(i)?`<small class="es-fbt">${esc(fbText(fb(i)))}</small>`:''}</span></button>${vid(x)}</li>`).join('')}</ul>
     <p class="es-stop">⚠️ ${esc(U('stop'))}</p>
     <section class="es-rep"><h2>📤 ${esc(T('tell'))}</h2><p>${esc(T('tellI'))}</p><button type="button" class="es-b" data-a="tell">${esc(T('tellB'))}</button><details><summary>${esc(T('msg'))}</summary><pre dir="auto">${esc(report())}</pre></details><p class="es-f">${esc(T('repN'))}</p></section>
     <details class="es-x"><summary>🔔 ${esc(T('rem'))}</summary><p>${esc(T('remI'))}</p><div class="es-row"><input type="time" value="18:00" id="esTime" aria-label="${esc(T('remT'))}"><button type="button" class="es-b" data-a="ics">${esc(T('remB'))}</button></div></details>
     <button type="button" class="es-b wide" data-a="print">🖨 ${esc(U('print'))}</button>
     <p class="es-f">${esc(U('shD'))}</p><p class="es-f">🔒 ${esc(T('priv'))}</p><p class="es-f"><a href="${BASE}?lang=${esc(o.lang)}" target="_blank" rel="noopener">Anatomy 3D: Clinical &amp; Rehab</a></p>`; }
  // μόνο το χρονόμετρο, τα σετ και το κουμπί ξαναγράφονται, ώστε να μη σταματά το βίντεο που παίζει
  function mid(){ const x=d.i[cur], n=need(x), g=got(cur), t=times(x), s=setsN(x), sc=secs(x[2]); return `<div class="es-s">${Array.from({length:t},(_,r)=>`<div>${t>1?`<small>${esc(T('round',r+1))}</small>`:''}${Array.from({length:s},(_,j)=>{ const k=r*s+j; return `<button type="button" data-k="${k}" aria-pressed="${k<g}" aria-label="${esc(T('setN',k+1))}">${k<g?'✓':j+1}</button>`; }).join('')}</div>`).join('')}</div>
     <div class="es-tm"><b id="esT">${fmt(left)}</b><button type="button" class="es-b" data-a="tm">${run?'⏸ '+esc(U('pause')):'⏱ '+esc(T(sc?'timer':'clock'))}</button>${run||left!==sc?`<button type="button" class="es-b" data-a="t0" aria-label="${esc(U('reset'))}">↺</button>`:''}</div>
     ${g<n?`<button type="button" class="es-go" data-a="set">✓ ${esc(n>1?T('didSet'):T('did'))}</button>`:`<p class="es-say ok" role="status">${esc(T('exOk'))}</p><button type="button" class="es-go" data-a="next">${esc(nextOpen()<0?T('finish'):T('next'))}</button>`}`; }
  // «Δεν το έκανα» και «Πόνος ή σχόλιο»: έξω από το mid(), για να μη σβήνει ό,τι γράφει όταν χτυπά το χρονόμετρο
  function ask(){ const el=box.querySelector('#esFb'), f=fb(cur)||{}, v=form;
    if(!v){ el.innerHTML=`${fb(cur)?`<p class="es-n">${esc(fbText(f))} <button type="button" class="es-lk" data-a="fdel">${esc(T('del'))}</button></p>`:''}<div class="es-two">${full(cur)?'':`<button type="button" class="es-b" data-a="fno">✕ ${esc(T('no'))}</button>`}<button type="button" class="es-b" data-a="fpn">💬 ${esc(T('pn'))}</button></div>`; return; }
    el.innerHTML=`<div class="es-ask">${v.no?`<h3 id="esWh">${esc(T('why'))}</h3><div class="es-chips" role="group" aria-labelledby="esWh">${T('wh').map((w,i)=>`<button type="button" data-w="${i}" aria-pressed="${v.n===i}">${esc(w)}</button>`).join('')}</div>`:''}
     <h3 id="esPq">${esc(T('pain'))}</h3><div class="es-np" role="group" aria-labelledby="esPq">${Array.from({length:11},(_,i)=>`<button type="button" data-p="${i}" aria-pressed="${v.p===i}">${i}</button>`).join('')}</div><p class="es-np2"><span>0 = ${esc(T('p0'))}</span><span>10 = ${esc(T('p10'))}</span></p>
     <label>${esc(T('cm'))}<textarea id="esCm" rows="2" maxlength="200">${esc(v.t||'')}</textarea></label>
     <div class="es-two"><button type="button" class="es-b" data-a="fx">${esc(U('close'))}</button><button type="button" class="es-b hi" data-a="fsave">${esc(T('save'))}</button></div><p class="es-f">${esc(T('repN'))}</p></div>`; }
  const openF=no=>{ const f=fb(cur)||{}; form={no,n:f.n,p:f.p,t:f.t||''}; ask(); const h=box.querySelector('#esFb h3'); h.tabIndex=-1; h.focus({preventScroll:true}); h.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}); };
  function play(i,keep){ if(!keep){ stopT(); form=null; left=secs(d.i[i][2]); } cur=i; awake(true); const x=d.i[i], M=box.querySelector('#esMid'); if(keep&&M){ M.innerHTML=mid(); box.querySelector('.es-bar i').style.width=Math.round(nDone()/N*100)+'%'; const f=M.querySelector('.es-go'); f&&document.activeElement===document.body&&f.focus({preventScroll:true}); if(!form) ask(); return; }
    main.innerHTML=`<div class="es-p"><div class="es-top"><button type="button" class="es-b" data-a="home">✕ ${esc(T('list'))}</button><span>${esc(T('ex',i+1,N))}</span></div><div class="es-bar"><i style="width:${Math.round(nDone()/N*100)}%"></i></div>
     <h2 tabindex="-1">${esc(x[0])}</h2>${doseH(x)}${x[4]?`<p class="es-n">${esc(x[4])}</p>`:''}${vid(x,1)}
     <div id="esMid">${mid()}</div><div id="esFb"></div>
     <div class="es-nav"><button type="button" class="es-b" data-a="prev"${i?'':' disabled'}>‹ ${esc(T('prev'))}</button><button type="button" class="es-b" data-a="skip"${i<N-1?'':' disabled'}>${esc(T('skip'))} ›</button></div>
     <p class="es-stop">⚠️ ${esc(U('stop'))}</p></div>`; ask(); if(!keep){ box.scrollTop=0; window.scrollTo(0,0); const h=main.querySelector('h2'); h&&h.focus({preventScroll:true}); } }
  const nextOpen=()=>{ for(let k=1;k<=N;k++){ const j=(cur+k)%N; if(!full(j)&&!skipped(j)) return j; } return -1; };
  function tick(){ const down=secs(d.i[cur][2]); left=down?Math.max(0,Math.ceil((end-Date.now())/1000)):Math.floor((Date.now()-end)/1000); const e=box.querySelector('#esT'); if(e) e.textContent=fmt(left); if(down&&!left){ stopT(); beep(); left=down; play(cur,1); } }
  function ics(){ const [h,m]=(box.querySelector('#esTime').value||'18:00').split(':'), n=new Date(), z=v=>String(v).padStart(2,'0'), ds=''+n.getFullYear()+z(n.getMonth()+1)+z(n.getDate()), q=d.i.map(x=>x[3]), all=v=>q.every(y=>y===v);
    const rule=all(4)?'FREQ=DAILY;INTERVAL=2;COUNT=14':all(3)?'FREQ=WEEKLY;BYDAY=MO,WE,FR;COUNT=12':'FREQ=DAILY;COUNT=28', e=s=>String(s).replace(/[\\;,]/g,'\\$&').replace(/\n/g,'\\n');
    const link=o.link||location.href, fold=l=>{ const r=[]; let c='', b=0; for(const ch of l){ const w=new TextEncoder().encode(ch).length; if(b+w>73){ r.push(c); c=' '; b=1; } c+=ch; b+=w; } r.push(c); return r.join('\r\n'); };
    const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Anatomy 3D//Sheet//EN','BEGIN:VEVENT','UID:'+id+'-'+Date.now()+'@anatomy3d','DTSTAMP:'+n.toISOString().replace(/[-:]|\.\d+/g,''),'DTSTART:'+ds+'T'+z(h)+z(m)+'00','DURATION:PT20M','RRULE:'+rule,'SUMMARY:'+e(U('shT')),'DESCRIPTION:'+e(link),'URL:'+link,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+e(U('shT')),'TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].map(fold).join('\r\n')+'\r\n';
    const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([L],{type:'text/calendar;charset=utf-8'})); a.download='exercises.ics'; document.body.appendChild(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(a.href),6e4); }
  // αναφορά 7 ημερών: μόνο όσα σημείωσε ο ασθενής, όπως τα σημείωσε
  function report(){ const n=new Date(), days=U('days')||[], D=[6,5,4,3,2,1,0].map(k=>new Date(n.getFullYear(),n.getMonth(),n.getDate()-k)); let pain=false;
    const rows=D.map(w=>{ const t=iso(w), p=P[t]||{}, c=d.i.filter((x,i)=>(p[i]||0)>=need(x)).length, any=Object.keys(p).length;
      return [`${days[(w.getDay()+6)%7]} ${w.getDate()}/${w.getMonth()+1}: ${any?T('of',c,N):'–'}`,...d.i.map((x,i)=>{ const f=p['f'+i]; if(!f) return ''; if(f.p!=null) pain=true; const g=Math.min(p[i]||0,need(x)); return `• ${x[0]}: ${need(x)>1&&g?g+'/'+need(x)+' · ':''}${fbText(f,g>0)}`; }).filter(Boolean)].join('\n'); });
    return [U('shT')+': '+d.t,T('wk')+' · '+T('sum',D.filter(w=>dayState(iso(w))==='full').length),'',...rows,...(pain?['',`0 = ${T('p0')}, 10 = ${T('p10')}`]:[])].join('\n'); }
  async function tell(){ const t=report();
    if(navigator.share&&matchMedia('(pointer:coarse)').matches){ try{ await navigator.share({text:t}); return; }catch(e){ if(e&&e.name==='AbortError') return; } }
    try{ await navigator.clipboard.writeText(t); o.toast(T('copied')); }catch(e){ o.toast(t); } }
  box.innerHTML=`<div class="es">${o.bar||''}<main></main></div>${paper(d,U)}`; const main=box.querySelector('main');
  box.onclick=e=>{ const b=e.target.closest('button'); if(!b) return; const D=b.dataset;
    if(D.s){ stopT(); awake(false); o.onBar&&o.onBar(D.s); return; }
    if(D.i!=null) return play(+D.i);
    if(D.v){ const x=d.i[+D.v], p=player(listOf(x),x[5],T), li=b.closest('li'); if(li) li.append(p); else b.after(p); b.remove(); return; }
    if(D.k!=null){ if(form&&form.no) form=null; const k=+D.k, g=got(cur); set(cur,k<g?k:k+1); return play(cur,1); }
    if(D.w!=null||D.p!=null){ const c=box.querySelector('#esCm'); form.t=c.value; if(D.w!=null) form.n=form.n===+D.w?null:+D.w; else form.p=form.p===+D.p?null:+D.p; box.querySelectorAll('#esFb [data-w]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.w===form.n)); box.querySelectorAll('#esFb [data-p]').forEach(x=>x.setAttribute('aria-pressed',+x.dataset.p===form.p)); return; }
    const a=D.a; if(a==='go'){ cur=-1; const j=nextOpen(); play(j<0?0:j); } else if(a==='home'){ home(); box.scrollTop=0; } else if(a==='prev') play(cur-1); else if(a==='skip') play(cur+1);
    else if(a==='fno') openF(true); else if(a==='fpn') openF(false); else if(a==='fx'){ form=null; ask(); } else if(a==='fdel'){ setFb(cur,null); play(cur,1); }
    else if(a==='fsave'){ const v=form, f={}; f.t=box.querySelector('#esCm').value.trim().replace(/\s+/g,' '); if(!f.t) delete f.t; if(v.p!=null) f.p=v.p; if(v.no) f.n=v.n==null?-1:v.n; else if(v.n!=null) f.n=v.n; setFb(cur,f); form=null; const j=nextOpen(); if(v.no&&j>=0) play(j); else if(v.no){ home(); box.scrollTop=0; window.scrollTo(0,0); } else play(cur,1); }
    else if(a==='set'){ if(form&&form.no) form=null; set(cur,got(cur)+1); play(cur,1); } else if(a==='next'){ const j=nextOpen(); if(j<0){ home(); box.scrollTop=0; } else play(j); }
    else if(a==='tm'){ if(run){ stopT(); } else { wakeA(); run=true; end=secs(d.i[cur][2])?Date.now()+left*1000:Date.now()-left*1000; tm=setInterval(tick,250); } play(cur,1); }
    else if(a==='t0'){ stopT(); left=secs(d.i[cur][2]); play(cur,1); }
    else if(a==='ics') ics(); else if(a==='tell') tell(); else if(a==='print') window.print(); };
  home(); return {close(){ stopT(); awake(false); }}; }

async function qr(u){ await lib(); const q=qrcode(0,'L'); q.addData(u,'Byte'); q.make(); return q.createSvgTag({cellSize:4,margin:16,scalable:true}); }
window.SHT={render,encode,decode,url,video,yt,vids,player,search,qr,clean};
})();
