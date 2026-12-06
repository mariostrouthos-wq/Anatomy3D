/* Πρόγραμμα προπόνησης (💪): ερωτηματολόγιο → εξατομικευμένο πρόγραμμα πολλών εβδομάδων, με τους μύες κάθε ημέρας στο 3D.
   Η μηχανή είναι η ίδια με του Biofitness: program/program-engine.js και program/program-data.js
   (τα φτιάχνει το biofitness-app/scripts/build-engine-bundle.mjs· μην τα αλλάζετε με το χέρι).
   Τρέχει στη συσκευή, και χωρίς ίντερνετ. Το προφίλ (και τα στοιχεία υγείας) μένει μόνο στη συσκευή (localStorage).
   Pro: η 1η ημέρα φαίνεται σε όλους· ολόκληρο το πρόγραμμα και η «Άλλη πρόταση» θέλουν Pro.
   Κείμενα: ελληνικά, και αγγλικά για τις άλλες γλώσσες (οι μεταφράσεις θα έρθουν αργότερα). */
(function(){
const PV=7, LANG=String((typeof window.LANG==='string'&&window.LANG)||document.documentElement.lang||'el').slice(0,2), EL=LANG==='el';
const btn=document.getElementById('progBtn');
const R=()=>window.__ref;
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='progV1';
// Κείμενα μόνο αυτής της κάρτας (τα υπόλοιπα έρχονται από τη μηχανή, PROGRAM_DATA.en)
const UI_EN={'💪 Πρόγραμμα':'💪 Program','Πρόγραμμα προπόνησης':'Training program','Φτιάξε το πρόγραμμά σου':'Create your program',
  'Απάντησε σε λίγες ερωτήσεις και η εφαρμογή φτιάχνει πρόγραμμα για τον στόχο, τον χρόνο, τον εξοπλισμό και τους τραυματισμούς σου.':'Answer a few questions and the app builds a program for your goal, time, equipment and injuries.',
  'Τα στοιχεία σου μένουν μόνο σε αυτή τη συσκευή.':'Your answers stay on this device only.','Δεν ξέρω':'Not sure','Τραυματισμοί':'Injuries',
  '✓ Φτιάξε το πρόγραμμα':'✓ Create the program','✏️ Αλλαγή απαντήσεων':'✏️ Change answers','Εβδομάδα':'Week','🧍 Στο 3D':'🧍 In 3D','Άθλημα':'Sport','Κανένα':'None','Περίοδος':'Season','Εκτός αγώνων':'Off-season','Προετοιμασία':'Pre-season','Αγωνιστική περίοδος':'In-season','Έμφαση σε':'Emphasis on','Έλεγχος εβδομάδας':'Weekly check','Πηγές':'Sources','Πόνος':'Pain','Βίντεο στο YouTube':'Video on YouTube',
  '🔒 Ολόκληρο το πρόγραμμα, όλες οι εβδομάδες και άλλες προτάσεις με Pro':'🔒 The full program, every week and other suggestions with Pro','🔓 Ξεκλείδωμα με Pro':'🔓 Unlock with Pro',
  'Καρδιά, πόνος στο στήθος, ζάλη ή φάρμακα για την πίεση; Τότε ρώτησε πρώτα τον γιατρό σου.':'Heart problems, chest pain, dizziness or blood pressure medication? Then ask your doctor first.',
  'Ναι, ισχύει κάτι από αυτά':'Yes, one of these applies','Έχω ιατρική έγκριση για άσκηση':'My doctor has cleared me for exercise',
  'Το πρόγραμμα είναι γενική καθοδήγηση και δεν αντικαθιστά γιατρό ή φυσικοθεραπευτή. Σταμάτα αν νιώσεις πόνο.':'The program is general guidance and does not replace a doctor or physiotherapist. Stop if you feel pain.',
  'διάλειμμα':'rest','Φάσεις':'Phases','📝 Καταγραφή':'📝 Log','Καταγραφή προπόνησης':'Log workout','Σετ':'Set','Επαν.':'Reps','Δευτ.':'Sec','Ένιωσα πόνο':'I felt pain','✓ Αποθήκευση':'✓ Save','← Πίσω':'← Back','Οι γκρι αριθμοί είναι ο στόχος για σήμερα.':'The grey numbers are today\'s target.','Ζέσταμα πριν τα σετ':'Warm-up before your sets','Αποθηκεύτηκε. Μπράβο!':'Saved. Well done!','📈 Η πρόοδός μου':'📈 My progress','Εκτιμώμενο μέγιστο (1 επανάληψη)':'Estimated one-rep max','{n} προπονήσεις καταγεγραμμένες':'{n} workouts logged','Οι καταγραφές μένουν μόνο σε αυτή τη συσκευή.':'Your logs stay on this device only.','Ευκολότερες παραλλαγές':'Easier variants','Πιασμένο μηχάνημα; Εναλλακτικές':'Machine taken? Alternatives','{n} εβδομάδες · {d} ημέρες/εβδομάδα · επίπεδο: {l}':'{n} weeks · {d} days/week · level: {l}'};
const LETTER={'Α':'A','Β':'B','Γ':'C','Δ':'D','Ε':'E','ΣΤ':'F'};
const D=()=>window.PROGRAM_DATA, E=()=>window.ProgramEngine;
function tr(k,v){ if(k==null) return ''; let s=k;
  if(!EL){ const en=(D()&&D().en)||{}; s=UI_EN[k]||en[k];
    if(s==null){ const m=String(k).match(/^(.*) (Α|Β|Γ|Δ|Ε|ΣΤ)$/), per=String(k).match(/^(.*) ανά (πόδι|πλευρά|χέρι)$/);
      s=m&&(en[m[1]]||UI_EN[m[1]])?(en[m[1]]||UI_EN[m[1]])+' '+LETTER[m[2]]:per?per[1]+' per '+{'πόδι':'leg','πλευρά':'side','χέρι':'arm'}[per[2]]:k; } }
  if(v) Object.entries(v).forEach(([a,b])=>{ s=s.split('{'+a+'}').join(b==null?'':String(b)); });
  return s; }
const exName=n=>EL?(D().el[n.toLowerCase()]||n):n;
const msg=m=>E().render(m,tr,exName);
const msgS=m=>msg(m)+(m.src&&m.src.length?' ['+m.src.map(i=>tr((E().SOURCES[i]||{}).short||'')).filter(Boolean).join(', ')+']':'');
// Βίντεο: αναζήτηση στο YouTube με το αγγλικό όνομα (δίνει τα περισσότερα και καλύτερα βίντεο τεχνικής)
const vid=n=>'https://www.youtube.com/results?search_query='+encodeURIComponent(String(n).replace(/\s*\(.*?\)/g,'')+' exercise technique');
const EQUIPMENT_LABEL={barbell:'Μπάρα & rack',dumbbells:'Αλτήρες',bench:'Πάγκος',kettlebell:'Kettlebell',bands:'Λάστιχα αντίστασης',pullup:'Μονόζυγο',dip:'Δίζυγο',
  machines:'Μηχανήματα',cables:'Τροχαλίες',cardio:'Καρδιο μηχανήματα',box:'Κουτί πλειομετρικών / step',medball:'Medicine ball',ball:'Μπάλα σταθεροποίησης (Swiss ball)',trx:'TRX',rope:'Σχοινάκι',wheel:'Ροδάκι κοιλιακών'};
// Μυϊκές ομάδες της μηχανής → μύες του μοντέλου (ελληνικά ονόματα του js/muscles.js)
const DELT=['Δελτοειδής – κλειδική (πρόσθια) μοίρα','Δελτοειδής – ακρωμιακή (μέση) μοίρα','Δελτοειδής – ακανθική (οπίσθια) μοίρα'];
const GLUT=['Μέγας γλουτιαίος','Μέσος γλουτιαίος','Μικρός γλουτιαίος'], QUAD=['Ορθός μηριαίος','Έξω πλατύς','Έσω πλατύς','Μέσος πλατύς'];
const MUS={
  'Στήθος':['Μείζων θωρακικός – κλειδική μοίρα','Μείζων θωρακικός – στερνοπλευρική μοίρα','Μείζων θωρακικός – κοιλιακή μοίρα'],
  'Τρικέφαλα':['Τρικέφαλος βραχιόνιος – μακρά κεφαλή','Τρικέφαλος βραχιόνιος – έξω κεφαλή','Τρικέφαλος βραχιόνιος – έσω κεφαλή'],
  'Ώμοι':DELT,
  'Πλάτη':['Πλατύς ραχιαίος','Μείζων στρογγύλος','Μείζων ρομβοειδής','Τραπεζοειδής – εγκάρσια (μέση) μοίρα','Τραπεζοειδής – ανιούσα (κάτω) μοίρα','Τραπεζοειδής – κατιούσα (άνω) μοίρα'],
  'Δικέφαλα':['Δικέφαλος βραχιόνιος – μακρά κεφαλή','Δικέφαλος βραχιόνιος – βραχεία κεφαλή','Βραχιόνιος'],
  'Τετρακέφαλοι':QUAD, 'Γλουτοί':GLUT,
  'Οπίσθιοι μηριαίοι':['Δικέφαλος μηριαίος – μακρά κεφαλή','Ημιτενοντώδης','Ημιυμενώδης'],
  'Γάμπες':['Γαστροκνήμιος – έξω κεφαλή','Γαστροκνήμιος – έσω κεφαλή','Υποκνημίδιος'],
  'Κοιλιακοί':['Ορθός κοιλιακός','Εγκάρσιος κοιλιακός'], 'Πλάγιοι κοιλιακοί':['Έξω λοξός κοιλιακός','Έσω λοξός κοιλιακός'],
  'Πήχεις':['Βραχιονοκερκιδικός','Κερκιδικός καμπτήρας καρπού','Μακρός κερκιδικός εκτείνων τον καρπό','Εκτείνων τους δακτύλους'],
  'Ολόσωμη':[...GLUT.slice(0,1),...QUAD.slice(0,2),'Πλατύς ραχιαίος','Τραπεζοειδής – κατιούσα (άνω) μοίρα',DELT[1],'Ορθός κοιλιακός'],
  'Ισορροπία':['Μέσος γλουτιαίος','Υποκνημίδιος','Γαστροκνήμιος – έσω κεφαλή'],
};
const musOf=groups=>{ const r=R(); return [...new Set(groups.flatMap(g=>MUS[g]||[]))].filter(n=>{ try{ return !r.musOk||r.musOk(n); }catch(e){ return true; } }); };

// Στυλ της κάρτας (εδώ και όχι στο css/app.css, ώστε να φορτώνει μαζί με το αρχείο)
const CSS=`.prog-h{font-size:18px;margin:12px 0 2px}.prog-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px 10px;margin:10px 0}
.prog-f{display:flex;flex-direction:column;gap:3px}.prog-f select,.prog-f input{font:inherit;font-size:15px;min-height:40px;padding:4px 8px;border-radius:9px;border:1px solid var(--line-strong);background:var(--bg);color:var(--ink)}
.prog-fs{border:1px solid var(--line);border-radius:10px;padding:6px 12px 10px;margin:10px 0}.prog-fs .prog-g{margin:4px 0}
.prog-c{display:inline-flex;align-items:center;gap:6px;margin:4px 14px 4px 0;font-size:14.5px;min-height:32px}.prog-c input{width:18px;height:18px}
.prog-go{width:100%;min-height:48px;font-size:16px;font-weight:700;margin:8px 0;background:var(--rc);color:#fff;border-color:var(--rc)}
.prog-tools{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.prog-tools .case-o{flex:1;min-height:42px}
.prog-wk{display:flex;gap:5px;overflow-x:auto;padding:4px 0}.prog-wk button{font:inherit;font-size:13.5px;min-width:38px;min-height:36px;border-radius:9px;border:1px solid var(--line-strong);background:var(--bg);color:var(--ink);cursor:pointer;white-space:nowrap}
.prog-wk button[aria-selected=true]{background:var(--rc);border-color:var(--rc);color:#fff}.prog-wk button.dl{border-style:dashed}
.prog-ph{margin:8px 0;font-size:14px;color:var(--muted)}
.prog-d{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:8px 0}.prog-dh{display:flex;align-items:center;gap:8px}.prog-dh b{flex:1;font-size:15.5px}
.prog-m{font-size:12.5px;color:var(--muted);margin:3px 0 6px}.prog-l{margin:0;padding-left:20px;display:grid;gap:6px;font-size:14px}.prog-l span{color:var(--muted)}
.prog-l small{display:block;font-size:12px;color:#1f9d55}.prog-w{opacity:.7}.prog-ss{display:inline-block;font-size:11px;font-weight:700;padding:0 5px;margin-right:5px;border-radius:5px;background:color-mix(in srgb,var(--rc) 18%,transparent)}
.prog-lock{opacity:.55}.prog-pro{border:1px solid var(--rc);border-radius:12px;padding:10px 12px;margin:10px 0;text-align:center}.prog-pro p{margin:0 0 8px;font-size:14px}
.prog-warn{background:color-mix(in srgb,#e0a100 16%,var(--surface));border-radius:10px;padding:8px 12px 8px 26px;font-size:13.5px;margin:8px 0}p.prog-warn{padding-left:12px}
.prog-u{padding-left:18px;font-size:13.5px;display:grid;gap:4px}.prog-ck{list-style:none;padding-left:2px}.prog-ck .warn{color:#b26b00}.prog-src{font-size:12px}.prog-src a{color:inherit}
.prog-l .rhb-v{display:inline-flex;width:24px;height:18px;font-size:9px;vertical-align:1px;margin:0 2px}
.prog-dh .prog-lg{white-space:nowrap}.prog-dd{font-weight:400;font-size:12px;color:var(--muted)}.prog-ok{background:color-mix(in srgb,#1f9d55 14%,var(--surface));border-radius:10px;padding:8px 12px;font-size:14px;margin:8px 0}
.prog-lt{display:grid;grid-template-columns:34px 1fr 1fr;gap:5px 8px;align-items:center;margin:8px 0;font-size:13px;color:var(--muted)}.prog-lt input{font:inherit;font-size:16px;min-height:40px;text-align:center;border-radius:9px;border:1px solid var(--line-strong);background:var(--bg);color:var(--ink);width:100%;box-sizing:border-box}
.prog-tip{font-size:13.5px;margin:6px 0;color:#1f9d55}.prog-tip.warn{color:#b26b00}`;
{ const st=document.createElement('style'); st.textContent=CSS; document.head.appendChild(st); }

let ON=false, loading=null; const S={p:null,variant:0,week:1,edit:false};
function add(src){ return new Promise((ok,no)=>{ const s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=no; document.head.appendChild(s); }); }
function load(){ if(loading) return loading; loading=(async()=>{ if(!window.ProgramEngine) await add('program/program-engine.js?v='+PV); if(!window.PROGRAM_DATA) await add('program/program-data.js?v='+PV); })().catch(e=>{ loading=null; throw e; }); return loading; }
function saved(){ try{ return JSON.parse(localStorage.getItem(KEY)||'null'); }catch(e){ return null; } }
function save(){ try{ localStorage.setItem(KEY,JSON.stringify({p:S.p,variant:S.variant})); }catch(e){} }
const pro=()=>{ try{ return R().isPro(); }catch(e){ return true; } };
const today=()=>{ const d=new Date(); return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10); };

function off(){ if(!ON) return; ON=false; if(btn) btn.setAttribute('aria-pressed','false'); }
function exit(){ off(); try{ R().clear(); }catch(e){} try{ R().setHash(''); }catch(e){} const d=document.getElementById('detail'); if(d&&d.querySelector('.prog')) d.innerHTML=''; }
const head=()=>`<div class="les-h"><h3>${esc(tr('💪 Πρόγραμμα').replace(/^\S+\s/,'💪 '))}</h3><button class="nb" id="progX" aria-label="✕">✕</button></div>`;

async function show(){ const el=document.getElementById('detail'); if(!el) return;
  try{ R().prep(); }catch(e){}
  ON=true; if(btn) btn.setAttribute('aria-pressed','true'); try{ R().setHash('prog'); }catch(e){}
  if(!window.ProgramEngine||!window.PROGRAM_DATA){ el.innerHTML=`<div class="prog">${head()}<p class="rhb-d">…</p></div>`; el.querySelector('#progX').onclick=exit;
    try{ await load(); }catch(e){ el.innerHTML=`<div class="prog">${head()}<p class="rhb-d">⚠️ Offline?</p></div>`; el.querySelector('#progX').onclick=exit; return; } }
  if(!ON) return;
  if(!S.p){ const s=saved(); if(s&&s.p){ S.p=E().sanitizeProfile(s.p); S.variant=s.variant||0; } }
  if(!S.p||S.edit) form(el); else result(el); }

// ---------- ερωτηματολόγιο
function form(el){ const X=E(), p=S.p||Object.assign({},X.DEFAULT_PROFILE,{level:null}), inj=Object.fromEntries((p.injuries||[]).map(i=>[i.region,i.status])), pain=Object.fromEntries((p.injuries||[]).map(i=>[i.region,i.pain??'']));
  const opt=(v,l,cur)=>`<option value="${esc(v)}"${String(cur)===String(v)?' selected':''}>${esc(l)}</option>`;
  const sel=(id,label,opts)=>`<label class="prog-f"><span class="lbl">${esc(label)}</span><select id="${id}">${opts}</select></label>`;
  const chk=(name,v,label,on)=>`<label class="prog-c"><input type="checkbox" name="${name}" value="${esc(v)}"${on?' checked':''}> ${esc(label)}</label>`;
  el.innerHTML=`<div class="prog">${head()}
   <h4 class="prog-h">${esc(tr('Φτιάξε το πρόγραμμά σου'))}</h4>
   <p class="rhb-d">${esc(tr('Απάντησε σε λίγες ερωτήσεις και η εφαρμογή φτιάχνει πρόγραμμα για τον στόχο, τον χρόνο, τον εξοπλισμό και τους τραυματισμούς σου.'))} ${esc(tr('Τα στοιχεία σου μένουν μόνο σε αυτή τη συσκευή.'))}</p>
   <div class="prog-g">
    ${sel('pGoal',tr('Κύριος στόχος'),X.GOALS.map(g=>opt(g,tr(X.GOAL_LABEL[g]),p.goal)).join(''))}
    ${sel('pLevel',tr('Επίπεδο'),opt('',tr('Δεν ξέρω'),p.level||'')+X.LEVELS.map(l=>opt(l,tr(X.LEVEL_LABEL[l]),p.level)).join(''))}
    <label class="prog-f"><span class="lbl">${esc(tr('Ηλικία'))}</span><input id="pAge" type="number" inputmode="numeric" min="8" max="100" value="${p.age??''}"></label>
    ${sel('pSex',tr('Φύλο'),opt('','–',p.sex||'')+opt('m',tr('Άνδρας'),p.sex)+opt('f',tr('Γυναίκα'),p.sex))}
    ${sel('pDays',tr('Ημέρες την εβδομάδα'),[1,2,3,4,5,6].map(d=>opt(d,d,p.days)).join(''))}
    ${sel('pMin',tr('Λεπτά ανά προπόνηση'),[20,30,45,60,75,90].map(m=>opt(m,m+'′',p.minutes)).join(''))}
    ${sel('pPlace',tr('Χώρος προπόνησης'),opt('gym',tr('Γυμναστήριο'),p.place)+opt('home',tr('Σπίτι'),p.place)+opt('outdoor',tr('Έξω'),p.place))}
    ${sel('pSport',tr('Άθλημα'),opt('',tr('Κανένα'),p.sport||'')+Object.values(X.SPORTS).map(x=>opt(x.label,tr(x.label),p.sport)).join(''))}
    ${sel('pSeason',tr('Περίοδος'),opt('','–',p.season||'')+opt('off',tr('Εκτός αγώνων'),p.season)+opt('pre',tr('Προετοιμασία'),p.season)+opt('in',tr('Αγωνιστική περίοδος'),p.season))}
   </div>
   <fieldset class="prog-fs"><legend class="lbl">${esc(tr('Έμφαση σε'))}</legend>
    ${X.FOCUS.map(f=>chk('focus',f,tr(f),(p.focus||[]).includes(f))).join('')}</fieldset>
   <fieldset class="prog-fs" id="pEqBox"${p.place==='gym'?' hidden':''}><legend class="lbl">${esc(tr('Διαθέσιμος εξοπλισμός'))}</legend>
    ${Object.keys(X.EQUIPMENT).map(k=>chk('eq',k,tr(EQUIPMENT_LABEL[k]||k),(p.equipment||[]).includes(k))).join('')}</fieldset>
   <p class="rhb-d" id="pGymAll"${p.place==='gym'?'':' hidden'}>${esc(tr('Στο γυμναστήριο θεωρούμε ότι υπάρχει όλος ο εξοπλισμός.'))}</p>
   <fieldset class="prog-fs"><legend class="lbl">${esc(tr('Τραυματισμοί'))}</legend><div class="prog-g">
    ${X.REGIONS.map(r=>sel('pInj_'+r,tr(X.REGION_LABEL[r]),opt('',tr('Κανένα'),inj[r]||'')+opt('active',tr('Οξύς / ενεργός τραυματισμός'),inj[r])+opt('chronic',tr('Χρόνιος / παλιός τραυματισμός'),inj[r])+opt('healed',tr('Αποκαταστάθηκε'),inj[r]))
      +sel('pPain_'+r,tr('Πόνος')+' 0-10',opt('','–',pain[r]??'')+[0,1,2,3,4,5,6,7,8,9,10].map(n=>opt(n,n,pain[r])).join(''))).join('')}</div></fieldset>
   <fieldset class="prog-fs"><legend class="lbl">${esc(tr('Παθήσεις'))}</legend>
    ${X.CONDITIONS.map(c=>chk('cond',c,tr(X.CONDITION_LABEL[c]),(p.conditions||[]).includes(c))).join('')}</fieldset>
   <fieldset class="prog-fs"><legend class="lbl">PAR-Q+</legend><p class="rhb-d">${esc(tr('Καρδιά, πόνος στο στήθος, ζάλη ή φάρμακα για την πίεση; Τότε ρώτησε πρώτα τον γιατρό σου.'))}</p>
    ${chk('parq','1',tr('Ναι, ισχύει κάτι από αυτά'),p.parq_yes)}${chk('cleared','1',tr('Έχω ιατρική έγκριση για άσκηση'),p.cleared)}</fieldset>
   <button type="button" class="vb prog-go" id="pGo">${esc(tr('✓ Φτιάξε το πρόγραμμα'))}</button>
   <p class="rhb-d">${esc(tr('Το πρόγραμμα είναι γενική καθοδήγηση και δεν αντικαθιστά γιατρό ή φυσικοθεραπευτή. Σταμάτα αν νιώσεις πόνο.'))}</p></div>`;
  el.querySelector('#progX').onclick=exit;
  const place=el.querySelector('#pPlace'); place.onchange=()=>{ el.querySelector('#pEqBox').hidden=place.value==='gym'; el.querySelector('#pGymAll').hidden=place.value!=='gym'; };
  el.querySelector('#pGo').onclick=()=>{ const v=id=>el.querySelector('#'+id).value, all=n=>[...el.querySelectorAll(`input[name=${n}]:checked`)].map(i=>i.value);
    const raw={goal:v('pGoal'),level:v('pLevel')||null,age:v('pAge')||null,sex:v('pSex')||null,days:+v('pDays'),minutes:+v('pMin'),place:v('pPlace'),
      equipment:all('eq'),conditions:all('cond'),parq_yes:all('parq').length>0,cleared:all('cleared').length>0,
      injuries:X.REGIONS.map(r=>({region:r,status:v('pInj_'+r),pain:v('pPain_'+r)===''?null:+v('pPain_'+r)})).filter(i=>i.status),
      sport:v('pSport')||null,season:v('pSeason')||null,focus:all('focus')};
    const same=S.p&&JSON.stringify(S.p)===JSON.stringify(X.sanitizeProfile(raw));
    S.p=X.sanitizeProfile(raw); if(!same) S.variant=0; S.week=1; S.edit=false; save(); result(el); el.scrollTop=0; }; }

// ---------- πρόγραμμα
const dose=x=>{ const a=[];
  if(x.reps) a.push(`${x.sets||1} × ${tr(x.reps)}`); if(x.duration) a.push(x.sets>1&&!x.reps?`${x.sets} × ${tr(x.duration)}`:tr(x.duration));
  if(x.distance) a.push(tr(x.distance)); if(x.load) a.push(tr(x.load)); if(x.tempo) a.push('tempo '+x.tempo);
  if(x.rest) a.push(tr('διάλειμμα')+' '+x.rest+'″'); if(x.note) a.push(tr(x.note)); return a.join(' · '); };
function result(el){ const X=E(), r=X.generate({profile:S.p,library:D().library,variant:S.variant,today:today()}), weeks=X.expandWeeks(r), full=pro(), L=logs(), id=progId();
  S.r=r; S.weeks=weeks;
  S.week=Math.min(Math.max(S.week,1),weeks.length); const W=weeks[S.week-1];
  const day=(d,i)=>{ const lock=!full&&(S.week>1||i>0);
    const done=L.done[id+':'+S.week+':'+i];
    return `<section class="prog-d${lock?' prog-lock':''}"><div class="prog-dh"><b>${done?'✓ ':''}${esc(tr(d.title))}${done?` <small class="prog-dd">${esc(done)}</small>`:''}</b>${lock?'':`<button type="button" class="vb prog-3d" data-i="${i}">${esc(tr('🧍 Στο 3D'))}</button><button type="button" class="vb prog-lg" data-i="${i}">${esc(tr('📝 Καταγραφή'))}</button>`}</div>
     ${d.muscles.length?`<p class="prog-m">${d.muscles.map(m=>esc(tr(m))).join(' · ')}</p>`:''}
     ${lock?'':`<ol class="prog-l">${d.items.map(x=>`<li class="${x.role==='warm'||x.role==='cool'?'prog-w':''}">${x.superset?`<span class="prog-ss">${esc(x.superset)}</span>`:''}<b>${esc(exName(x.ex))}</b> <a class="rhb-v" href="${esc(vid(x.ex))}" target="_blank" rel="noopener" title="${esc(tr('Βίντεο στο YouTube'))}" aria-label="${esc(tr('Βίντεο στο YouTube'))}: ${esc(exName(x.ex))}">▶</a> <span>${esc(dose(x))}</span>${x.why?`<small>↳ ${esc(msg(x.why))}</small>`:''}</li>`).join('')}</ol>`}</section>`; };
  el.innerHTML=`<div class="prog">${head()}
   <h4 class="prog-h">${esc(msg(r.name))}</h4>
   <p class="rhb-d">${esc(tr('{n} εβδομάδες · {d} ημέρες/εβδομάδα · επίπεδο: {l}',{n:r.weeks,d:r.days_per_week,l:tr(X.LEVEL_LABEL[r.level])}))}</p>
   ${r.needsClearance?`<p class="prog-warn">⚠️ ${esc(tr('Μόνο με ιατρική έγκριση'))}</p>`:''}
   ${r.warnings.length?`<ul class="prog-warn">${r.warnings.map(w=>`<li>${esc(msg(w))}</li>`).join('')}</ul>`:''}
   <div class="prog-tools"><button type="button" class="case-o" id="pEdit">${esc(tr('✏️ Αλλαγή απαντήσεων'))}</button><button type="button" class="case-o" id="pAnother">${esc(tr('🔄 Άλλη πρόταση'))}${full?'':' 🔒'}</button></div>
   <div class="prog-wk" role="tablist">${weeks.map(w=>`<button type="button" role="tab" data-w="${w.week}" aria-selected="${w.week===S.week}" class="${w.phase==='deload'?'dl':''}">${w.week}${!full&&w.week>1?' 🔒':''}</button>`).join('')}</div>
   <p class="prog-ph">${esc(tr('Εβδομάδα'))} ${W.week}: <b>${esc(tr(X.PHASE_LABEL[W.phase]))}</b></p>
   ${S.flash?`<p class="prog-ok">${S.flash}</p>`:''}
   ${W.days.map(day).join('')}
   ${progress(L)}
   ${full?'':`<div class="prog-pro"><p>${esc(tr('🔒 Ολόκληρο το πρόγραμμα, όλες οι εβδομάδες και άλλες προτάσεις με Pro'))}</p><button type="button" class="vb" id="pPro">${esc(tr('🔓 Ξεκλείδωμα με Pro'))}</button></div>`}
   ${(r.checks||[]).length?`<details class="ref-f" open><summary>${esc(tr('Έλεγχος εβδομάδας'))}</summary><ul class="prog-u prog-ck">${r.checks.map(c=>`<li class="${c.status}">${c.status==='ok'?'✓':c.status==='fixed'?'🔧':'⚠️'} ${esc(msgS(c.msg))}</li>`).join('')}</ul></details>`:''}
   <details class="ref-f"><summary>${esc(tr('Γιατί έτσι'))}</summary><ul class="prog-u">${r.reasons.map(m=>`<li>${esc(msgS(m))}</li>`).join('')}</ul></details>
   <details class="ref-f"><summary>${esc(tr('Πρόοδος ανά εβδομάδα'))}</summary><ul class="prog-u">${r.progression.map(m=>`<li>${esc(msgS(m))}</li>`).join('')}</ul>
    <p class="rhb-d">${esc(tr('Φάσεις'))}: ${X.phaseSummary(r).map(m=>esc(msg(m))).join(' · ')}</p></details>
   ${(()=>{ const src=X.citedSources([...r.warnings,...r.reasons,...r.progression,...(r.checks||[]).map(c=>c.msg)]); return src.length?`<details class="ref-f"><summary>${esc(tr('Πηγές'))}</summary><ol class="prog-u prog-src">${src.map(x=>`<li><b>${esc(tr(x.short))}</b> (${x.grade}): ${x.url?`<a href="${esc(x.url)}" target="_blank" rel="noopener">${esc(tr(x.cite))}</a>`:esc(tr(x.cite))}</li>`).join('')}</ol></details>`:''; })()}
   <p class="rhb-d">${esc(tr('Το πρόγραμμα είναι γενική καθοδήγηση και δεν αντικαθιστά γιατρό ή φυσικοθεραπευτή. Σταμάτα αν νιώσεις πόνο.'))}</p></div>`;
  el.querySelector('#progX').onclick=exit;
  el.querySelector('#pEdit').onclick=()=>{ S.edit=true; form(el); el.scrollTop=0; };
  el.querySelector('#pAnother').onclick=()=>{ if(!full){ R().paywall('prog'); return; } S.variant++; save(); result(el); };
  const pp=el.querySelector('#pPro'); if(pp) pp.onclick=()=>R().paywall('prog');
  el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{ if(!full&&+b.dataset.w>1){ R().paywall('prog'); return; } S.week=+b.dataset.w; result(el); });
  S.flash='';
  el.querySelectorAll('.prog-lg').forEach(b=>b.onclick=()=>{ logView(el,S.week,+b.dataset.i); el.scrollTop=0; });
  el.querySelectorAll('.prog-3d').forEach(b=>b.onclick=()=>{ const d=W.days[+b.dataset.i]; try{ R().cat('',[],{m:musOf(d.muscles),only:false}); R().view&&R().view(); }catch(e){} });
  // στο 3D: οι μύες της 1ης ημέρας
  try{ const m=musOf(W.days[0].muscles); if(m.length) R().cat('',[],{m,only:false}); }catch(e){} }

// ---------- καταγραφή προπόνησης (μόνο σε αυτή τη συσκευή): στόχος από τη μηχανή, ζέσταμα, ρεκόρ
const LKEY='progLogV1';
function logs(){ try{ const v=JSON.parse(localStorage.getItem(LKEY)||'null'); if(v&&v.ex&&v.done) return v; }catch(e){} return {ex:{},done:{}}; }
function saveLogs(L){ try{ localStorage.setItem(LKEY,JSON.stringify(L)); }catch(e){} }
/** Ταυτότητα του τρέχοντος προγράμματος (προφίλ + πρόταση), για τα ✓ των ημερών. */
function progId(){ const t=JSON.stringify([S.p,S.variant]); let h=0; for(let i=0;i<t.length;i++) h=(h*31+t.charCodeAt(i))|0; return (h>>>0).toString(36); }
const TRAIN=['power','plyo','main','sec','acc','iso','core','bal','cond'];
function logView(el,week,i){ const X=E(), d=S.weeks[week-1].days[i], L=logs();
  const rows=d.items.map((x,j)=>({x,j})).filter(({x})=>x.sets&&TRAIN.includes(x.role)&&(x.reps||x.duration));
  const tipOf=x=>x.reps?X.nextLoad({sets:x.sets,reps:x.reps},L.ex[x.ex]||[]):null;
  const heavy=rows.findIndex(({x})=>{ const t=tipOf(x); return t&&t.action!=='pain'&&(t.kg||0)>=20; });
  const box=(name,ph,label)=>`<input name="${name}" inputmode="decimal" placeholder="${esc(ph==null?'':ph)}" aria-label="${esc(label)}">`;
  el.innerHTML=`<div class="prog">${head()}
   <button type="button" class="case-o" id="lgBack">${esc(tr('← Πίσω'))}</button>
   <h4 class="prog-h">${esc(tr('Καταγραφή προπόνησης'))}: ${esc(tr(d.title))}</h4>
   <p class="rhb-d">${esc(tr('Εβδομάδα'))} ${week} · ${esc(tr('Οι γκρι αριθμοί είναι ο στόχος για σήμερα.'))}</p>
   <form id="lgF">${rows.map(({x},k)=>{ const t=tipOf(x), last=(L.ex[x.ex]||[])[0], timed=!x.reps, n=Math.min(Math.max(x.sets,1),10);
     const aim=t&&t.action!=='pain'?t.kg:null, warm=k===heavy?X.warmupSets(aim):[];
     const easy=t&&t.action==='pain'?X.easierVariants(x.ex,3,D().library):[];
     return `<section class="prog-d"><b>${esc(exName(x.ex))}</b> <span class="prog-m">${esc(dose(x))}</span>
      ${warm.length?`<p class="prog-m">🔥 ${esc(tr('Ζέσταμα πριν τα σετ'))}: ${warm.map(w=>w.kg+' kg × '+w.reps).join(' → ')}</p>`:''}
      <div class="prog-lt"><span>${esc(tr('Σετ'))}</span><span>kg</span><span>${esc(timed?tr('Δευτ.'):tr('Επαν.'))}</span>
      ${Array.from({length:n},(_,s)=>{ const p=last&&last.sets[s]; return `<span>${s+1}</span>${box(`kg:${k}:${s}`,aim!=null?aim:p&&p.kg,'kg '+(s+1))}${box(`${timed?'sec':'reps'}:${k}:${s}`,timed?(p&&p.secs)||(String(x.duration).match(/\d+/)||[''])[0]:(p&&p.reps)||(String(x.reps).match(/\d+/)||[''])[0],(timed?tr('Δευτ.'):tr('Επαν.'))+' '+(s+1))}`; }).join('')}</div>
      ${t?`<p class="prog-tip${t.action==='pain'||t.action==='down'?' warn':''}">💡 ${esc(msg(t.msg))}</p>`:''}
      ${easy.length?`<p class="prog-m">${esc(tr('Ευκολότερες παραλλαγές'))}: ${easy.map(n=>esc(exName(n))).join(', ')}</p>`:''}
      ${easy.length?'':(()=>{ const sw=X.easierVariants(x.ex,3,D().library); return sw.length?`<details class="prog-m"><summary>🔁 ${esc(tr('Πιασμένο μηχάνημα; Εναλλακτικές'))}</summary>${sw.map(n=>esc(exName(n))).join(' · ')}</details>`:''; })()}
      <label class="prog-c"><input type="checkbox" name="pain:${k}">${esc(tr('Ένιωσα πόνο'))}</label></section>`; }).join('')}
   <button class="vb prog-go" type="submit">${esc(tr('✓ Αποθήκευση'))}</button></form>
   <p class="rhb-d">${esc(tr('Οι καταγραφές μένουν μόνο σε αυτή τη συσκευή.'))}</p></div>`;
  el.querySelector('#progX').onclick=exit;
  el.querySelector('#lgBack').onclick=()=>result(el);
  el.querySelector('#lgF').onsubmit=ev=>{ ev.preventDefault(); const f=new FormData(ev.target), num=v=>{ v=String(v||'').replace(',','.').trim(); const n=Number(v); return v&&isFinite(n)&&n>=0?n:null; };
    const recs=[]; let any=false;
    rows.forEach(({x},k)=>{ const n=Math.min(Math.max(x.sets,1),10), sets=[];
      for(let s=0;s<n;s++){ const kg=num(f.get(`kg:${k}:${s}`)), reps=num(f.get(`reps:${k}:${s}`)), secs=num(f.get(`sec:${k}:${s}`)); if(kg!=null||reps!=null||secs!=null) sets.push({kg,reps:reps!=null?Math.round(reps):null,secs:secs!=null?Math.round(secs):null}); }
      const pain=f.get(`pain:${k}`)==='on'; if(!sets.length&&!pain) return; any=true;
      L.ex[x.ex]=[{date:today(),sets,pain},...(L.ex[x.ex]||[])].slice(0,40);
      X.newRecords(L.ex[x.ex]).slice(0,1).forEach(rc=>recs.push('🏆 '+esc(exName(x.ex))+': '+esc(msg(X.recordMsg(rc))))); });
    if(any) L.done[progId()+':'+week+':'+i]=today();
    saveLogs(L); S.flash=any?['🎉 '+esc(tr('Αποθηκεύτηκε. Μπράβο!')),...recs].join('<br>'):''; result(el); el.scrollTop=0; }; }
/** Η δύναμη ανά άσκηση (εκτιμώμενο μέγιστο), από την πρώτη ως την τελευταία καταγραφή. */
function progress(L){ const X=E(), rows=Object.entries(L.ex).map(([n,h])=>({n,v:h.map(s=>X.sessionE1rm(s.sets)).filter(v=>v!=null).reverse()})).filter(r=>r.v.length>=2).slice(0,12);
  const total=new Set(Object.values(L.done)).size; if(!rows.length&&!total) return '';
  return `<details class="ref-f"><summary>${esc(tr('📈 Η πρόοδός μου'))}</summary><p class="rhb-d">${esc(tr('{n} προπονήσεις καταγεγραμμένες',{n:Object.keys(L.done).length}))}</p>
   ${rows.length?`<p class="rhb-d">${esc(tr('Εκτιμώμενο μέγιστο (1 επανάληψη)'))}</p><ul class="prog-u">${rows.map(r=>{ const a=r.v[0], b=r.v[r.v.length-1], c=Math.round((b-a)/a*100); return `<li>${esc(exName(r.n))}: ${a} → <b>${b} kg</b> (${c>0?'+':''}${c}%)</li>`; }).join('')}</ul>`:''}</details>`; }

if(btn){ btn.textContent=EL?'💪 Πρόγραμμα':UI_EN['💪 Πρόγραμμα']; btn.addEventListener('click',()=>{ if(ON) exit(); else show(); }); }
// όταν άλλο εργαλείο γράψει στο πάνελ, το κουμπί σβήνει
const det=document.getElementById('detail'); if(det) new MutationObserver(()=>{ if(ON&&!det.querySelector('.prog')) off(); }).observe(det,{childList:true});
// άνοιγμα από σύνδεσμο #prog
if(/^#prog$/.test(location.hash)){ const go=n=>{ if(location.hash!=='#prog') return; const d=document.getElementById('detail'); if(R()&&d&&!d.querySelector('.prog')) show(); if(n>0) setTimeout(()=>go(n-1),1200); }; setTimeout(()=>go(6),1500); }
window.progOff=off; window.progLabel=()=>EL?'Πρόγραμμα':'Program'; window.progShow=()=>{ if(!ON) show(); };
})();
