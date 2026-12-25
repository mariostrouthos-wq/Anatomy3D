/* Τα κείμενα Pro (πρωτόκολλα, τεστ, κλινικές κάρτες, κλινικά εργαλεία, οδηγός ανατομίας).
   Στη δημοσιευμένη εφαρμογή τα δημόσια αρχεία έχουν ολόκληρα μόνο τα δωρεάν· για τα υπόλοιπα έχουν τον τίτλο (tools/site/split-pro.mjs).
   Όποιος έχει συνδρομή κατεβάζει μία φορά όλο το πακέτο της γλώσσας του από τον server (assistant-server, POST /pro), που ελέγχει πρώτα
   τη συνδρομή. Το πακέτο μένει στη συσκευή (IndexedDB), ώστε η εφαρμογή να δουλεύει και χωρίς ίντερνετ.
   Στο αποθετήριο το PROV είναι κενό: τα αρχεία είναι ολόκληρα και τίποτα εδώ δεν κάνει δουλειά. */
(function(){
const PROV='';
const DAY=864e5, PACK={}, busy={}; let O=null, last='';
const T={
 el:['Κατεβαίνει το περιεχόμενο Pro…','Το περιεχόμενο Pro δεν έχει κατέβει ακόμη σε αυτή τη συσκευή. Χρειάζεται ίντερνετ μία φορά· μετά δουλεύει και χωρίς.','Η συνδρομή Pro δεν επιβεβαιώθηκε. Αν έχεις ενεργή συνδρομή, δοκίμασε ξανά σε λίγο.','Δοκίμασε ξανά','Αυτός ο σύνδεσμος φτιάχτηκε με παλιότερη έκδοση. Ζήτησε καινούργιο από τον φυσικοθεραπευτή σου.'],
 en:['Downloading the Pro content…','The Pro content is not on this device yet. It needs the internet once; after that it also works offline.','Your Pro subscription could not be confirmed. If it is active, try again in a moment.','Try again','This link was made with an older version. Ask your physiotherapist for a new one.'],
 es:['Descargando el contenido Pro…','El contenido Pro aún no está en este dispositivo. Necesita internet una vez; después funciona también sin conexión.','No se pudo confirmar la suscripción Pro. Si está activa, inténtalo de nuevo en un momento.','Reintentar','Este enlace se creó con una versión anterior. Pide uno nuevo a tu fisioterapeuta.'],
 fr:['Téléchargement du contenu Pro…','Le contenu Pro n’est pas encore sur cet appareil. Une connexion internet est nécessaire une fois ; ensuite, il fonctionne aussi hors ligne.','L’abonnement Pro n’a pas pu être confirmé. S’il est actif, réessayez dans un instant.','Réessayer','Ce lien a été créé avec une ancienne version. Demandez-en un nouveau à votre kinésithérapeute.'],
 de:['Pro-Inhalte werden geladen…','Die Pro-Inhalte sind noch nicht auf diesem Gerät. Einmal ist Internet nötig, danach funktionieren sie auch offline.','Das Pro-Abo konnte nicht bestätigt werden. Wenn es aktiv ist, bitte gleich noch einmal versuchen.','Erneut versuchen','Dieser Link wurde mit einer älteren Version erstellt. Bitte bei der Physiotherapie um einen neuen.'],
 it:['Download dei contenuti Pro…','I contenuti Pro non sono ancora su questo dispositivo. Serve internet una volta; poi funzionano anche offline.','Non è stato possibile confermare l’abbonamento Pro. Se è attivo, riprova tra poco.','Riprova','Questo link è stato creato con una versione precedente. Chiedine uno nuovo al tuo fisioterapista.'],
 pt:['Baixando o conteúdo Pro…','O conteúdo Pro ainda não está neste dispositivo. É preciso internet uma vez; depois funciona também offline.','Não foi possível confirmar a assinatura Pro. Se estiver ativa, tente novamente em instantes.','Tentar novamente','Este link foi criado com uma versão anterior. Peça um novo ao seu fisioterapeuta.'],
 ru:['Загружается контент Pro…','Контент Pro ещё не загружен на это устройство. Интернет нужен один раз, затем всё работает и без сети.','Не удалось подтвердить подписку Pro. Если она активна, попробуйте ещё раз чуть позже.','Повторить','Эта ссылка создана в старой версии. Попросите у физиотерапевта новую.'],
 tr:['Pro içeriği indiriliyor…','Pro içeriği henüz bu cihazda yok. Bir kez internet gerekir; sonra çevrimdışı da çalışır.','Pro aboneliği doğrulanamadı. Aktifse biraz sonra tekrar dene.','Tekrar dene','Bu bağlantı eski bir sürümle oluşturulmuş. Fizyoterapistinden yenisini iste.'],
 ar:['جارٍ تنزيل محتوى Pro…','محتوى Pro غير موجود على هذا الجهاز بعد. يلزم الاتصال بالإنترنت مرة واحدة، ثم يعمل دون اتصال.','تعذّر تأكيد اشتراك Pro. إذا كان الاشتراك فعالًا فحاول مرة أخرى بعد قليل.','حاول مرة أخرى','أُنشئ هذا الرابط بإصدار أقدم. اطلب رابطًا جديدًا من اختصاصي العلاج الطبيعي.'],
 zh:['正在下载 Pro 内容…','此设备上还没有 Pro 内容。只需联网一次，之后离线也可使用。','无法确认 Pro 订阅。如果订阅有效，请稍后再试。','重试','此链接由旧版本生成。请向您的物理治疗师索取新的链接。']};
const t=i=>(T[O?O.lang:'en']||T.en)[i];

// ---- η αποθήκη της συσκευής: ένα πακέτο ανά γλώσσα {v: έκδοση πακέτου, for: έκδοση εφαρμογής που το ζήτησε, at: πότε ελέγχθηκε, d: κείμενα} ----
const db=(mode,f)=>new Promise((ok,no)=>{ let q; try{ q=indexedDB.open('a3dPro',1); }catch(e){ no(e); return; } q.onupgradeneeded=()=>q.result.createObjectStore('p'); q.onerror=()=>no(q.error);
  q.onsuccess=()=>{ const D=q.result; let x, r; try{ x=D.transaction('p',mode); r=f(x.objectStore('p')); }catch(e){ D.close(); no(e); return; } x.oncomplete=()=>{ D.close(); ok(r&&r.result); }; x.onerror=x.onabort=()=>{ D.close(); no(x.error); }; }; });
const read=l=>db('readonly',s=>s.get(l)).catch(()=>null);
const write=(l,rec)=>db('readwrite',s=>s.put(rec,l)).then(()=>{ try{ if(navigator.storage&&navigator.storage.persist) navigator.storage.persist().catch(()=>{}); }catch(e){} },e=>console.warn('pro store',e)); // χωρίς αποθήκη δουλεύει ως το κλείσιμο
const wipe=()=>db('readwrite',s=>s.clear()).catch(()=>{});

// ---- βάζει το πακέτο στα κείμενα που έχουν ήδη φορτώσει ----
const put=(a,b)=>{ if(a&&b) Object.assign(a,b); };
function apply(){ const d=O&&PACK[O.lang]&&PACK[O.lang].d; if(!d||!O.isPro()) return;
  if(window.RHB_TX) put(RHB_TX.p,d.rhb); if(window.STX) put(STX.t,d.stx); if(window.REF_TX) put(REF_TX.E,d.ref);
  if(window.CLX) put(CLX[O.lang],d.clx); if(PROC.cln) ['P','C','O','A'].forEach(k=>put(PROC.cln[k],d.cln[k]));
  if(window.RHB_YT) put(RHB_YT,d.yt); if(window.RHB_VM) put(RHB_VM,d.vm); }

// ---- λήψη ----
class Miss extends Error{ constructor(no){ super('pro'); this.no=no; } } // no: ο server απάντησε ότι δεν υπάρχει συνδρομή
async function ask(l,have){ const r=await fetch(O.url+'/pro',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({lang:l,have:have||'',...await O.proof()})});
  if(!r.ok) throw new Miss(r.status===403); return r.json(); }
// Το πακέτο μιας γλώσσας: από τη μνήμη, τη συσκευή ή τον server. Αν υπάρχει παλιότερο, δίνεται αμέσως και το νέο κατεβαίνει στο παρασκήνιο.
function get(l){ if(PACK[l]) return Promise.resolve(PACK[l].d); return busy[l]||(busy[l]=(async()=>{ try{
    const rec=await read(l); if(rec&&rec.d){ PACK[l]=rec; fresh(l); return rec.d; }
    return (await save(l,await ask(l))).d; } finally{ delete busy[l]; } })()); }
async function save(l,j){ if(!O.isPro()) throw new Miss(true); if(!j.d) throw new Miss(false); const rec=PACK[l]={v:j.v,for:PROV,at:Date.now(),d:j.d}; await write(l,rec); return rec; }
// Νέα έκδοση: ζητιέται μόλις ενημερωθεί η εφαρμογή, αλλιώς το πολύ μία φορά την ημέρα και μόνο αν η έκδοση διαφέρει
async function fresh(l){ const p=PACK[l]; if(p.v===PROV||(p.for===PROV&&Date.now()-p.at<DAY)||!navigator.onLine) return;
  try{ const j=await ask(l,p.v); if(PACK[l]!==p) return; if(j.same){ p.for=PROV; p.at=Date.now(); await write(l,p); } else { await save(l,j); if(l===O.lang) apply(); } }catch(e){} }

const PROC=window.PROC={ cln:null, apply,
  // τίτλος χωρίς περιεχόμενο (ίδιος κανόνας με το tools/site/split-pro.mjs)
  stub:v=>!!v&&(Array.isArray(v)?v.length<3:v.x===1),
  init(o){ O=o; if(!PROV) return; PROC.sync(); addEventListener('online',()=>PROC.sync()); },
  // όταν αλλάζει η συνδρομή: με Pro φέρνει το πακέτο, χωρίς Pro το σβήνει από τη συσκευή
  sync(){ if(!PROV||!O) return; const on=O.isPro(), k=on+O.lang; if(k===last) return; last=k;
    if(!on){ Object.keys(PACK).forEach(l=>delete PACK[l]); wipe(); return; }
    get(O.lang).then(apply,()=>{ last=''; }); },
  // μετά τη φόρτωση ενός αρχείου κειμένων: αν το πακέτο είναι στη συσκευή, μπαίνει πριν ζωγραφιστεί η οθόνη (δεν περιμένει ποτέ το δίκτυο)
  then(cb){ if(!PROV||!O||!O.isPro()){ cb(); return; } if(PACK[O.lang]){ apply(); cb(); return; } read(O.lang).then(r=>{ if(r&&r.d&&!PACK[O.lang]) PACK[O.lang]=r; apply(); }).finally(cb); },
  get,
  // στη θέση μιας κάρτας που λείπει: κατεβάζει, και μετά την ξαναζωγραφίζει με το again
  need(box,again){ box.innerHTML=`<div class="pro-w" role="status"><p class="sysn">${t(0)}</p></div>`; const w=box.firstElementChild;
    get(O.lang).then(()=>{ apply(); if(w.isConnected) again(); },e=>{ if(!w.isConnected) return; w.innerHTML=`<p class="sysn">${t(e&&e.no?2:1)}</p><button type="button" class="vb fbgo">${t(3)}</button>`; w.lastElementChild.onclick=ev=>{ ev.stopPropagation(); PROC.need(box,again); }; }); },
  old:()=>t(4) };
})();
