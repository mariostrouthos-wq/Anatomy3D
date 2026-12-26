/* Σελίδα ενσωμάτωσης (embed.html): μία κάρτα με το 3D μέσα σε άλλη ιστοσελίδα.
   Το embed.html φτιάχνεται από το index.html στο tools/site/embed.mjs. Εδώ δεν γίνεται αγορά ούτε σύνδεση λογαριασμού. */
(function(){
window.EMBED=true;
document.documentElement.classList.add('emb');
const L=String(window.LANG||'en');
const T={
 el:['Άνοιγμα στην εφαρμογή','Αυτή η κάρτα ανοίγει στην εφαρμογή Anatomy 3D.','Πίσω'],
 en:['Open in the app','This card opens in the Anatomy 3D app.','Back'],
 es:['Abrir en la app','Esta tarjeta se abre en la app Anatomy 3D.','Volver'],
 fr:['Ouvrir dans l’application','Cette fiche s’ouvre dans l’application Anatomy 3D.','Retour'],
 de:['In der App öffnen','Diese Karte öffnet sich in der App Anatomy 3D.','Zurück'],
 it:['Apri nell’app','Questa scheda si apre nell’app Anatomy 3D.','Indietro'],
 pt:['Abrir no app','Este cartão abre no app Anatomy 3D.','Voltar'],
 ru:['Открыть в приложении','Эта карточка открывается в приложении Anatomy 3D.','Назад'],
 tr:['Uygulamada aç','Bu kart Anatomy 3D uygulamasında açılır.','Geri'],
 ar:['افتح في التطبيق','تُفتح هذه البطاقة في تطبيق Anatomy 3D.','رجوع'],
 zh:['在应用中打开','此卡片需在 Anatomy 3D 应用中打开。','返回']}[L]||[];
const url=h=>new URL('./?lang='+L+'#'+h,location.href).href;
// αντί για την οθόνη συνδρομής: ένας σύνδεσμος προς την εφαρμογή
window.embLock=(el,h,back)=>{ el.innerHTML='<div class="emb-l"><p></p><a class="emb-a" target="_blank" rel="noopener"></a><button type="button" class="vb"></button></div>';
  el.querySelector('p').textContent=T[1]; const a=el.querySelector('a'); a.textContent=T[0]+' ↗'; a.href=url(h||''); const b=el.querySelector('button'); b.textContent=T[2]; b.onclick=back; };
document.addEventListener('DOMContentLoaded',()=>{ const p=document.createElement('p'), a=document.createElement('a'), b=document.createElement('b'); p.className='emb-b'; b.textContent='Anatomy 3D'; a.target='_blank'; a.rel='noopener'; a.textContent=T[0]+' ↗'; a.href=url(location.hash.slice(1));
  // το # αλλάζει χωρίς γεγονός (replaceState), οπότε ο σύνδεσμος ενημερώνεται τη στιγμή που πατιέται
  const up=()=>{ a.href=url(location.hash.slice(1)); }; ['pointerdown','focus'].forEach(e=>a.addEventListener(e,up)); p.append(b,a); document.body.appendChild(p); });
})();
