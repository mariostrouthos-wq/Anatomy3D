/* Σφραγίδα ελέγχου: ποιος κλινικός διάβασε κάθε κάρτα και πότε.
   Μπαίνει ΜΟΝΟ όταν ένας πραγματικός, ονομασμένος κλινικός έλεγξε την κάρτα και δέχτηκε γραπτά να φαίνεται το όνομά του.
   Αν αλλάξει το κλινικό κείμενο μιας κάρτας μετά τον έλεγχο, η εγγραφή της σβήνεται μέχρι να ξαναελεγχθεί.
   Εγγραφή: 'test:<id>': {by:'Όνομα, ιδιότητα', on:'2027-01-20', langs:['el']}  (langs: οι γλώσσες που διάβασε) */
(function(){
const REVIEWS={};
const L=String(window.LANG||document.documentElement.lang||'en').slice(0,2);
const T={
 el:{none:'Με πηγές. Δεν έχει ελεγχθεί ακόμη από ανεξάρτητο κλινικό.',by:'Ελέγχθηκε από',on:'Ημερομηνία ελέγχου',tr:'Ο έλεγχος έγινε σε άλλη γλώσσα· η μετάφραση δεν ελέγχθηκε χωριστά.',err:'Βρήκα λάθος'},
 en:{none:'With sources. Not yet checked by an independent clinician.',by:'Checked by',on:'Date checked',tr:'The check was done in another language; this translation was not checked separately.',err:'Report an error'},
 es:{none:'Con fuentes. Aún no revisado por un clínico independiente.',by:'Revisado por',on:'Fecha de revisión',tr:'La revisión se hizo en otro idioma; esta traducción no se revisó por separado.',err:'Informar de un error'},
 fr:{none:'Avec sources. Pas encore vérifié par un clinicien indépendant.',by:'Vérifié par',on:'Date de vérification',tr:'La vérification a été faite dans une autre langue ; cette traduction n’a pas été vérifiée séparément.',err:'Signaler une erreur'},
 de:{none:'Mit Quellen. Noch nicht von einer unabhängigen klinischen Fachperson geprüft.',by:'Geprüft von',on:'Prüfdatum',tr:'Die Prüfung erfolgte in einer anderen Sprache; diese Übersetzung wurde nicht gesondert geprüft.',err:'Fehler melden'},
 it:{none:'Con fonti. Non ancora verificato da un clinico indipendente.',by:'Verificato da',on:'Data di verifica',tr:'La verifica è stata fatta in un’altra lingua; questa traduzione non è stata verificata separatamente.',err:'Segnala un errore'},
 pt:{none:'Com fontes. Ainda não verificado por um clínico independente.',by:'Verificado por',on:'Data da verificação',tr:'A verificação foi feita em outro idioma; esta tradução não foi verificada separadamente.',err:'Relatar um erro'},
 ru:{none:'С источниками. Ещё не проверено независимым клиницистом.',by:'Проверено:',on:'Дата проверки',tr:'Проверка проводилась на другом языке; этот перевод отдельно не проверялся.',err:'Сообщить об ошибке'},
 tr:{none:'Kaynaklı. Henüz bağımsız bir klinisyen tarafından kontrol edilmedi.',by:'Kontrol eden:',on:'Kontrol tarihi',tr:'Kontrol başka bir dilde yapıldı; bu çeviri ayrıca kontrol edilmedi.',err:'Hata bildir'},
 ar:{none:'مع المصادر. لم يراجعه بعد مختص سريري مستقل.',by:'راجعه:',on:'تاريخ المراجعة',tr:'تمت المراجعة بلغة أخرى؛ ولم تُراجع هذه الترجمة على حدة.',err:'الإبلاغ عن خطأ'},
 zh:{none:'附来源。尚未经独立临床专业人员审核。',by:'审核人：',on:'审核日期',tr:'审核以其他语言进行；本译文未单独审核。',err:'报告错误'}};
const t=k=>(T[L]||T.en)[k];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Παράδειγμα εμφάνισης, μόνο στις δοκιμαστικές διευθύνσεις και μόνο με ?revdemo=1. Ποτέ στη δημόσια σελίδα.
const DEMO=/^localhost$|\.anatomy3d-ultimate\.pages\.dev$/.test(location.hostname)&&/[?&]revdemo=1/.test(location.search);
const date=d=>{ try{ return new Date(d+'T12:00:00').toLocaleDateString(window.SPEECH_LANG||L,{day:'numeric',month:'long',year:'numeric'}); }catch(e){ return d; } };
window.revMark=key=>{ const r=REVIEWS[key]||(DEMO&&{by:'ΠΑΡΑΔΕΙΓΜΑ / EXAMPLE, PT, MSc',on:'2027-01-20',langs:[L]});
  if(!r) return `<p class="rev">📚 ${esc(t('none'))}</p>`;
  return `<p class="rev rev-ok"><b>✓ ${esc(t('by'))} ${esc(r.by)}</b><span>${esc(t('on'))}: ${esc(date(r.on))}</span>${(r.langs||[]).includes(L)?'':`<span>${esc(t('tr'))}</span>`}</p>`; };
window.errLabel=()=>t('err');
document.addEventListener('click',e=>{ const b=e.target.closest('.err-b'); if(b&&window.fbOpen){ e.preventDefault(); window.fbOpen('anat'); } });
})();
