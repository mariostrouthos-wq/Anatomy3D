({
 title:'3B omurilik kökleri', appTitle:'3D Anatomy Ultimate',
 ordName:(n,p)=>n+'. '+({C:'servikal',T:'torakal',L:'lomber',S:'sakral',Co:'koksigeal'})[p]+' spinal sinir',
 exit:'Çıkış:', exitLow:'çıkış', prevRoot:'Önceki kök', nextRoot:'Sonraki kök',
 lblMove:'Ana hareket · miyotom', lblMus:'İnnerve ettiği kaslar', lblDerm:'Dermatom · duyu', lblAsia:'ASIA duyu anahtar noktası',
 lblNerves:'Sinirler', lblReflex:'Refleks', lblTest:'Nasıl test edilir', lblNote:'Klinik',
 grpC:'Servikal sinirler', grpT:'Torakal sinirler', grpL:'Lomber sinirler', grpS:'Sakral sinirler', grpCo:'Koksigeal sinir',
 slow3d:'3B model yavaş yükleniyor. Bağlantınızı kontrol edin veya başka bir tarayıcı deneyin; haritalar ve tablo normal çalışır.',
 ld1:'Anatomik model yükleniyor (yaklaşık 2 MB)…', ld2:'Anatomik model yükleniyor…', ld3:'Kaslar, kemikler ve deri hazırlanıyor…', ld4:'Eklemlere bağlanıyor…', ld5:'Dermatomlar…',
 asiaPt:'ASIA noktası', origin:'Origo', insertion:'İnsersiyo',
 tendIns:'“{0}” kasının insersiyo tendonu', tendOri:'“{0}” kasının origo tendonu',
 phStart:'Başlangıç pozisyonu', phMove:'▶ Kasın işlevi', phBack:'Geri dönüş', phNeutral:'Nötr pozisyon',
 myoLbl:'Miyotom · hareketi 3B görmek için dokunun', myoKey:'ISNCSCI anahtar kası (derece 0–5)',
 myoNote:'Miyotomlar örtüşür: her kas genellikle 2–3 kökten innervasyon alır. ISNCSCI muayenesinde 10 anahtar kas (C5–T1, L2–S1) 0–5 ölçeğinde, 28 duyu noktası ise hafif dokunma ve iğne batırma ile (0–2) test edilir.',
 myotome:'Miyotom', keyMus:'ISNCSCI anahtar kası', myoLit:'Bu kökün {0} kası vurgulandı',
 left:'sol', right:'sağ', schem:'şematik şekil', belongsL:'ait olduğu kas', belongsU:'Ait olduğu kas',
 noAnim:'bu kasın hareketi burada canlandırılmaz (yüz, göz, gırtlak, dil, ayak parmaklarının ince hareketleri)',
 roots:'Kökler', innervates:'{0} kası innerve eder', andOthersN:'ve {0} kas daha (modelde vurgulandı)', andMore:'ve diğerleri',
 sensory:'duyusal sinir, kas yok', nervHint:'Yalnızca bu sinirin kasları gösteriliyor; hareketini görmek için birine dokunun veya tüm kaslar için ✕',
 tendonRe:'tendon|tendo', ldOrg:'Organlar yükleniyor (yaklaşık 1,5 MB)…', orgErr:'Organlar yüklenemedi: ',
 schemTip:'Şematik şekil: bu kas BodyParts3D içinde yok', tapMove:'Hareketi görmek için dokunun', tapNerve:'İnnerve ettiği kasları vurgulamak için dokunun', tapSel:'Seçmek için dokunun',
 spRootL:'Spinal kök', dermL:'Dermatom', face:'<b>Yüz</b>: spinal kökten değil, trigeminal sinirden (V) innervasyon alır', beneath:'Altında:',
 loading:'Yükleniyor…', female:'♀ Kadın', male:'♂ Erkek', femBody:'Kadın vücudu',
 femDesc:'Deri, memeler, uterus, overler, tuba uterinalar ve vajina (“Üriner ve üreme organları”nı açın). İskelet ve kaslar erkek referans modelinden alınmıştır.',
 femErr:'Kadın modeli yüklenemedi: ', surfNow:'Şu anda yüzeyde',
 axH:'yerden {0} cm yukarıda', axVert:'yaklaşık {0} omuru hizasında', axSac:'yaklaşık sakrum hizasında',
 midline:'orta hatta', leftMm:'{0} mm solda', rightMm:'{0} mm sağda', frontMm:'{0} mm önde', backMm:'{0} mm arkada', musCut:'Kesitteki kaslar',
 noVoice:'Bu cihazda Türkçe ses yok. Android: Ayarlar › Erişilebilirlik › Metin okuma › Google › “Türkçe”yi yükleyin. iPhone: Ayarlar › Erişilebilirlik › Seslendirilen İçerik › Sesler › Türkçe.',
 noTTS:'Bu tarayıcı konuşma sentezini desteklemiyor.', voiceTest:'Merhaba. Bu ses böyle duyuluyor.',
 and:'ve', to:'ile', rootsLbl:'kökler', rootLbl:'kök', spinalRoot:'spinal kök',
 frac:{'1/2':'yarısı','1/3':'üçte biri','2/3':'üçte ikisi','1/4':'dörtte biri','3/4':'dörtte üçü'},
 clRange:'{0} ile {1} derece arası', clDeg:'{0} derece', or:'veya',
 spAct:'İşlev', spNerve:'Sinir', spMove:'Ana hareket', spDerm:'Dermatom', spReflex:'Refleks',
 sndOn:'🔊 Ses: açık', sndOff:'🔇 Ses: kapalı', sndHello:'Ses açık. Açıklamasını duymak için bir kasa, sinire veya köke dokunun.',
 allBody:'Tüm vücut', allBodyL:'tüm vücut', micDenied:'Mikrofona burada izin verilmiyor; düşünme süresiyle devam ediyorum.',
 cmd:{next:'sonraki|sıradaki|siradaki|(^| )gec( |$)|devam', again:'tekrar|yeniden|bir daha', stop:'(^| )dur( |$)|durdur|bitir|yeter|stop', pause:'duraklat|ara ver|bekle'},
 stopw:'ve veya ile bir bu şu için gibi olan kök kökler sinir kas kası kasın',
 qNerve:'{0}: hangi sinir tarafından innerve edilir?', qAct:'{0}: işlevi nedir?', qOri:'{0}: origosu nerededir?', qIns:'{0}: insersiyosu nerededir?', qRoots:'{0}: hangi spinal köklerden innervasyon alır?',
 thinkAns:'cevabı düşünün…', qRight:'Doğru!', qAlmost:'Neredeyse.', qWrong:'Tam değil.', theAns:'Cevap:',
 progress:'{1} kastan {0} tanesini bitirdiniz. Devam ediyoruz.', doneSay:'Bölümün sonu. Tebrikler!',
 start:'▶ Başlat', stop:'■ Durdur', stopped:'Durduruldu.', startSay:'Başlıyoruz: {0}, {1} kas.',
 quizIntro:'Bir soru duyacaksınız, sesli cevap vermek için biraz zamanınız olacak, ardından doğru cevabı duyacaksınız.',
 noSR:'Bu tarayıcıda konuşma tanıma yok',
 intro:'Vücudu döndürün, yakınlaştırın ve bir kök seçin. Kök, omurilikten intervertebral foramene kadar parlar, sinirin seyrini izler, dermatomunu boyar ve innerve ettiği kasları (miyotom) vurgular. Sinirini, köklerini ve hareketini görmek için gerçek anatomik modeldeki <b id="musCount">…</b> kastan birine dokunun.',
 rule1:`<h3>Her kök nereden çıkar</h3>
        <ul>
          <li><span class="k">C1–C7</span>: aynı adlı omurun <b>üstünden</b></li>
          <li><span class="k">C8</span>: C7 ile T1 arasından (kendi omuru yoktur)</li>
          <li><span class="k">T1 ve aşağısı</span>: aynı adlı omurun <b>altından</b></li>
        </ul>
        <p style="margin-top:8px">Bu yüzden 7 servikal omur ama 8 servikal sinir vardır. Toplam: 31 çift (8 C, 12 T, 5 L, 5 S, 1 Co).</p>`,
 rule2:`<h3>Disk hernisi: hangi kök sıkışır</h3>
        <ul>
          <li>Boyun: C5–C6 → <span class="k">C6</span> · C6–C7 → <span class="k">C7</span></li>
          <li>Bel: L4–L5 → <span class="k">L5</span> · L5–S1 → <span class="k">S1</span></li>
        </ul>
        <p style="margin-top:8px">Lomber bölgede tipik (posterolateral) herni, <b>bir alt</b> seviyeden çıkan kökü etkiler.</p>`,
 rule3:`<h3>Akılda kalacak refleksler</h3>
        <ul>
          <li><span class="k">S1–S2</span> “ayakkabı bağcığı” → Aşil refleksi</li>
          <li><span class="k">L3–L4</span> “kapıyı tekmele” → patella refleksi</li>
          <li><span class="k">C5–C6</span> “çubukları topla” → biseps refleksi, brakioradialis refleksi</li>
          <li><span class="k">C7–C8</span> “dik dur” → triseps refleksi</li>
        </ul>`,
 rule4:`<h3>Deride yer işaretleri</h3>
        <ul>
          <li><span class="k">C4</span> omuz üstü · <span class="k">C6</span> başparmak · <span class="k">C7</span> orta parmak · <span class="k">C8</span> serçe parmak</li>
          <li><span class="k">T4</span> meme başları · <span class="k">T6</span> ksifoid · <span class="k">T10</span> göbek · <span class="k">T12/L1</span> kasık</li>
          <li><span class="k">L4</span> iç malleol · <span class="k">L5</span> ayak başparmağı · <span class="k">S1</span> ayak serçe parmağı ve topuk</li>
          <li><span class="k">S3–S5</span> anüs çevresindeki “eyer” bölgesi</li>
        </ul>`,
 rule5:`<h3>Solunum ve sfinkterler</h3>
        <ul>
          <li><span class="k">C3, C4, C5</span> diyaframı çalıştırır (frenik sinir)</li>
          <li><span class="k">T1–T12</span> interkostal ve karın kasları (öksürük, zorlu ekspirasyon)</li>
          <li><span class="k">S2, S3, S4</span> mesane, bağırsak, ereksiyon (pudendal sinir ve pelvik splanknik sinirler)</li>
          <li><span class="k">T1–L2</span> sempatik çıkış</li>
        </ul>`,
 rule6:`<h3>Kas gücü dereceleri (MRC)</h3>
        <div class="mrc">
          <b>0</b><span>Kasılma yok</span>
          <b>1</b><span>Görülebilir kasılma, hareket yok</span>
          <b>2</b><span>Yerçekimi ortadan kaldırılınca hareket</span>
          <b>3</b><span>Yerçekimine karşı hareket</span>
          <b>4</b><span>Dirence karşı, azalmış</span>
          <b>5</b><span>Normal güç</span>
        </div>`,
 foot:'Eğitim materyali. Dermatomlar ve miyotomlar örtüşür ve kişiden kişiye değişir; haritalar şematiktir ve ASIA/ISNCSCI sınıflamasının anahtar noktalarını izler. Kemikler, kaslar, deri, damarlar ve organlar <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a> anatomik modelinden alınmıştır, © The Database Center for Life Science, lisans <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> (ağ hazırlığı: Human Atlas / Dagno). Kadın vücudu: organlar Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0), deri MakeHuman (CC0), <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener">open-anatomy-3d</a> (CC BY 4.0) üzerinden, bu modele uyarlanmıştır. Kadın vücudunun iskeleti ve kasları erkek referans modelinden alınmıştır. Ağlar sadeleştirilmiş ve hareket için iskelete bağlanmıştır; modelde olmayan kaslar şematik olarak gösterilir. Omurilik ve kökler şematiktir. Her kas genellikle 2–3 kökten innervasyon alır; burada başlıcaları gösterilmiştir. Kısaltmalar: C = servikal, T = torakal, L = lomber, S = sakral, Co = koksigeal.',
 lesBtn:'🩺 Lezyon', lesTip:'Lezyon simülasyonu: sinir, kök veya omurilik', lesH:'Lezyon simülasyonu', lesPick:'Lezyon', lesExit:'Simülasyondan çık',
 lesGrpUL:'Üst ekstremite sinirleri', lesGrpLL:'Alt ekstremite sinirleri', lesGrpPl:'Brakiyal pleksus', lesGrpR:'Kökler (radikülopati)', lesGrpSC:'Omurilik (tam yaralanma)',
 lesErb:'Erb felci (üst trunkus, {0})', lesKlu:'Klumpke felci (alt trunkus, {0})', lesBplAll:'Brakiyal pleksusun tam yaralanması ({0})',
 lesRootOpt:'{0} radikülopatisi', lesCordOpt:'{0} seviyesinde yaralanma',
 lesCause:'Sık neden', lesSign:'Ne görülür', lesRefl:'Refleksler', lesSens:'Duyu', lesPara:'Felçli kaslar', lesWeak:'Güçsüz kaslar',
 lgPara:'felç', lgWeak:'güçsüzlük', lgNumb:'uyuşukluk', lesNone:'yok',
 lesSide:'Lezyon hastanın sol tarafında gösterilir; sağ taraf karşılaştırma için normal kalır.',
 lesNoSens:'Duyu kaybı yok (motor sinir).', lesReflNone:'Temel reflekslerde değişiklik yok.',
 lesRootCause:'Genellikle {0} intervertebral disk hernisi.', lesRootSign:'Güçsüzlük: {0}.', lesRootSens:'{0} dermatomunda uyuşukluk ve yayılan ağrı: {1}.', lesRootRefl:'Azalmış: {0}.',
 lesRootNote:'Radikülopatide kaslar güçsüzleşir ama nadiren felç olur, çünkü her kas 2–3 kökten sinir alır.',
 lesCordCause:'Trafik kazası, düşme, sığ suya atlama veya spor yaralanması.', lesTetra:'Tetrapleji', lesParapl:'Parapleji',
 lesCordSign:'{0}: {1} altında her iki tarafta felç; mesane ve bağırsak kontrolü kaybolur.',
 lesCordDia:'Diyafram (C3–C5) zayıflar: solunum yetmezliği riski.', lesCordAD:'Otonom disrefleksi riski (T6 veya üzerinde yaralanma).',
 lesCordRefl:'Başta lezyonun altında kaybolur (spinal şok); günler veya haftalar sonra canlı, klonus ve pozitif Babinski bulgusu ile.',
 lesCordSens:'{0} dermatomunun altında hiç duyu yok, anüs çevresinde de (S4–S5).',
 lesNow:'felçli kaslar: {0} · güçsüz: {1}', lesNumbNow:'mavi: uyuşukluk',
 les:{
  ax:['Humerus cerrahi boyun kırığı veya omuz çıkığı.','Omuz abdüksiyonunda güçsüzlük, deltoid atrofisi («köşeli» omuz).','Omuzun dış yüzünde, deltoidin üzerinde uyuşukluk.',''],
  mc:['Tek başına nadirdir; koltuk altında travma veya gerilme.','Dirsek fleksiyonu ve supinasyonda güçsüzlük (biseps, brakiyalis).','Önkolun dış yüzünde uyuşukluk.','Biseps refleksi: azalmış.'],
  med:['Yüksek lezyon: suprakondiler kırık veya dirsek travması. Karpal tünel sendromunda yalnızca tenar kaslar ve parmaklar etkilenir.','Yumruk yapmaya çalışınca «vaaz eli»; başparmak opozisyonu yok («maymun eli»), tenar atrofi.','Başparmak, işaret, orta parmak ve yüzük parmağının yarısının avuç içi yüzünde uyuşukluk.',''],
  uln:['Medial epikondil arkasında travma veya sıkışma (kubital tünel sendromu).','Yüzük ve serçe parmakta ulnar pençe; parmakları açıp kapatamaz; Froment bulgusu pozitif.','Serçe parmak ve yüzük parmağının yarısında uyuşukluk.',''],
  rad:['Yüksek lezyon: koltuk altında bası (koltuk değneği) veya humerus kırığı.','Düşük el (el bileği ve parmaklar); dirsek ekstansiyonunda güçsüzlük.','Başparmak yakınında el sırtında ve kol ile önkolun arka yüzünde uyuşukluk.','Triseps ve brakioradiyalis refleksleri: azalmış.'],
  pin:['Supinatorde sıkışma (Frohse arkı) veya radius başı kırığı.','El bileği düşmeden parmak düşüklüğü; ekstansiyonda el bileği radiyal tarafa kayar.','',''],
  lth:['Göğüs yan duvarı travması, mastektomi veya ağır sırt çantası.','Duvara itince kanatlı skapula (iç kenar kalkar); kolu baş üstüne kaldırmakta zorluk.','',''],
  ssc:['Supraskapular çentikte sıkışma (kist, çekme, voleybolcular).','Abdüksiyonun başlangıcında ve dış rotasyonda güçsüzlük; supraspinatus ve infraspinatus atrofisi.','',''],
  dsc:['Nadir; orta skalende sıkışma.','Rhomboid kaslarda ve levator skapulada güçsüzlük; hafif kanatlı skapula.','',''],
  tdo:['Koltuk altında travma veya ameliyat.','Omuz ekstansiyonu, addüksiyonu ve iç rotasyonunda güçsüzlük (latissimus dorsi).','',''],
  phr:['Mediasten tümörü, göğüs ameliyatı veya boyun yaralanması.','Hemidiyafram felci: grafide yüksek, paradoks hareket, sırtüstü yatınca nefes darlığı.','',''],
  fem:['İliopsoas hematomu, kalça veya pelvis ameliyatı.','Diz ekstansiyonunda güçsüzlük (kuadriseps); yürürken diz boşalır, merdivende zorluk.','Uyluğun ön yüzünde ve bacağın iç yüzünde uyuşukluk (safen sinir).','Patella refleksi: azalmış veya yok.'],
  obt:['Zor doğum, pelvis ameliyatı veya pelvis kırığı.','Uyluk addüksiyonunda güçsüzlük; bacağı dışa savurarak yürür.','Uyluğun iç yüzünde küçük bir alanda uyuşukluk.','Addüktör refleksi: azalmış.'],
  sgl:['Yanlış yere yapılan kalça enjeksiyonu veya kalça ameliyatı.','Pozitif Trendelenburg bulgusu: etkilenen bacak üzerinde dururken pelvis sağlam tarafa düşer.','',''],
  igl:['Arka yaklaşımla kalça ameliyatı.','Gluteus maksimus güçsüzlüğü: merdiven çıkmakta ve sandalyeden kalkmakta zorluk.','',''],
  sci:['Kalçanın arka çıkığı, asetabulum kırığı veya kalça enjeksiyonu.','Diz fleksiyonunda ve dizin altındaki tüm kaslarda güçsüzlük: düşük ayak.','Diz altında, bacağın iç yüzü dışında uyuşukluk.','Aşil refleksi: azalmış veya yok.'],
  tib:['Popliteal fossada travma; distalde tarsal tünel sendromu.','Plantar fleksiyon ve inversiyonda güçsüzlük; parmak ucunda duramaz.','Ayak tabanı ve topukta uyuşukluk.','Aşil refleksi: azalmış.'],
  cpn:['Fibula boynunda bası (bacak bacak üstüne atma, alçı, kırık).','Düşük ayak ve «steppage» yürüyüşü; dorsifleksiyon ve eversiyonda güçsüzlük.','Bacağın dış yüzünde ve ayak sırtında uyuşukluk.','Aşil refleksi normal kalır.'],
  dpn:['Bacağın ön kompartman sendromu.','Düşük ayak; eversiyon korunur.','Yalnızca başparmak ile ikinci parmak arasında uyuşukluk.',''],
  spn:['Bacağın lateral kompartmanında travma veya kompartman sendromu.','Ayak eversiyonunda güçsüzlük.','Ayak sırtında uyuşukluk.',''],
  bpl:['Ağır çekme (motosiklet kazası) veya köklerin omurilikten kopması.','Gevşek, felçli kol; T1 koparsa Horner sendromu (pitoz, miyozis).','Kolun neredeyse tamamında duyu yok.','Biseps, brakioradiyalis ve triseps refleksleri: yok.'],
  erb:['Zor doğum (omuz distosisi) veya omuz üzerine düşme.','«Bahşiş isteyen garson» pozisyonu: omuz addüksiyonda ve iç rotasyonda, dirsek ekstansiyonda, önkol pronasyonda.','Kolun ve önkolun dış yüzünde uyuşukluk.','Biseps ve brakioradiyalis refleksleri: azalmış.'],
  klu:['Kolun ani yukarı çekilmesi (doğum, düşerken tutunma) veya Pancoast tümörü.','Tüm parmaklarda pençe el, elin küçük kaslarında atrofi, sıklıkla Horner sendromu.','Önkolun ve elin iç yüzünde uyuşukluk.','Parmak fleksör refleksi: azalmış.']
 },
 lesTabSim:'Simülasyon', lesTabCase:'Klinik vakalar', casePt:'Hasta', caseQ:'Lezyon nerede?', caseHint:'kartta bir cevap seç',
 caseN:'Vaka {0} / {1}', caseScore:'Doğru: {0} / {1}', caseWrong:'Hayır. Doğrusu: {0}.', caseNext:'Sonraki vaka ▶',
 cases:[
  ['Yaşlı bir kadın koltuk altına baskı yapan koltuk değnekleri kullanıyor. Dirseği, el bileğini ve parmakları açamıyor; başparmak yakınında el sırtında uyuşukluk var.','Düşük el ile birlikte zayıf triseps, radial sinirin yukarıda, koltuk altında, triseps dallarından önce hasar gördüğünü gösterir.'],
  ['Suprakondiler kırığı olan bir kadın. Yumruk yaparken işaret ve orta parmak açık kalıyor. Avuç içinde başparmaktan orta parmağa kadar uyuşukluk var.','«Vaaz eli» ve dıştaki 3½ parmaktaki uyuşukluk median siniri gösterir.'],
  ['Bütün gün dirseklerini masaya dayıyor. Yüzük ve serçe parmak pençe gibi bükülüyor, başparmak ile işaret parmağı arasında kâğıt tutamıyor ve serçe parmak uyuşuk.','Yalnızca 1½ parmakta uyuşukluk, önkolda yok: ulnar sinir. C8 kökü önkolun iç yüzünü de tutardı.'],
  ['Omuz çıkığından sonra kolunu yana kaldıramıyor. Omuzun dış yüzünde küçük bir alanda uyuşukluk var.','Aksiller sinir humerusun cerrahi boynunu sarar. Deltoidin üzerindeki küçük uyuşuk alan ipucudur.'],
  ['Mastektomiden sonra duvarı ittiğinde kürek kemiği göğüs duvarından ayrılıyor. Uyuşukluk yok.','Duyu kaybı olmadan kanatlı skapula: serratus anterioru innerve eden uzun torasik sinir.'],
  ['Zor doğumdan sonra yenidoğan. Kol iç rotasyonda sarkıyor, dirsek düz ve avuç içi arkaya bakıyor.','«Bahşiş isteyen garson» pozisyonu brakiyal pleksusun üst trunkusunu (C5–C6) gösterir.'],
  ['Düşerken bir dala tutundu. Şimdi bütün parmaklar pençe şeklinde, önkolun iç yüzü uyuşuk ve aynı tarafta göz kapağı düşük.','Tüm parmaklarda pençe ve Horner sendromu: alt trunkus (C8–T1).'],
  ['Boyundan başparmağa yayılan ağrı. Dirsek fleksiyonu ve el bileği ekstansiyonunda güçsüzlük; brakioradiyalis refleksi azalmış.','Boyun ağrısı, uyuşuk başparmak ve azalmış brakioradiyalis refleksi: C6 kökü (C5–C6 diski).'],
  ['Boyundan orta parmağa yayılan ağrı. Zayıf triseps ve azalmış triseps refleksi.','Orta parmak, triseps ve triseps refleksi: C7 kökü, en sık servikal radikülopati.'],
  ['Saatlerce bacak bacak üstüne oturduktan sonra ayak parmaklarını sürüyor ve yürürken dizini yükseğe kaldırıyor. Ayak sırtı uyuşuk. Aşil refleksi normal, ayağın inversiyonu güçlü.','Güçlü inversiyonla (tibialis posterior, tibial sinir) düşük ayak, L5 kökünü değil ortak peroneal siniri gösterir.'],
  ['Bacağın dış yüzünden ayak başparmağına yayılan bel ağrısı. Başparmak ekstansiyonu ve kalça abdüksiyonu zayıf; refleksler normal.','Kalça abdüksiyonu (gluteal kaslar) da zayıf: lezyon peroneal sinirde değil L5 kökünde.'],
  ['Baldırın arkasından ayak tabanının dış kenarına yayılan bel ağrısı. Parmak ucunda duramıyor; Aşil refleksi yok.','Bel ağrısı, ayak tabanı dış kenarında uyuşukluk ve kaybolmuş Aşil refleksi: S1 kökü (L5–S1 diski).'],
  ['Bacağın iç yüzüne yayılan bel ağrısı. Diz ekstansiyonu ve ayak dorsifleksiyonunda güçsüzlük; patella refleksi azalmış.','Azalmış patella refleksi, zayıf tibialis anterior ve bel ağrısı: L4 kökü. Femoral sinir tibialis anterioru innerve etmez.'],
  ['Kasıktan kateterizasyondan sonra (hematom) yürürken diz boşalıyor ve uyluğun önü uyuşuk. Patella refleksi yok. Bel ağrısı yok.','Kasık girişiminden sonra uyluk önünde uyuşukluk, zayıf kuadriseps ve bel ağrısı yokluğu: femoral sinir.'],
  ['Kalçaya yapılan enjeksiyondan sonra sol bacağı üzerinde durduğunda pelvis sağa düşüyor.','Trendelenburg bulgusu zayıf gluteus medius ve minimusu gösterir: superior gluteal sinir.'],
  ['Sığ suya atladı. Dirseklerini büküyor ve el bileklerini kaldırıyor ama dirseklerini açamıyor, parmaklarını ve bacaklarını oynatamıyor. Başparmağa kadar hissediyor, daha aşağısını değil.','Biseps ve el bileği ekstansörleri çalışıyor, triseps çalışmıyor: en alt normal seviye C6.'],
  ['Merdivenden düştü. Kollarını normal oynatıyor ama bacaklarını hiç oynatamıyor ve göbeğin altında hiçbir şey hissetmiyor.','Göbek T10 dermatomudur: T10 seviyesinde yaralanma.']
 ],
 pracBtn:'🩺 Pratik', pracTip:'Klinik pratik: lezyon simülasyonu, klinik vakalar ve 3D test', pracH:'Klinik pratik',
 qzTab:'3D’de bul', qzAsk:'Kası göster: {0}', qzHint:'Model üzerinde ona dokun; gerekirse vücudu çevir.', qzReg:'Bölge', qzN:'Soru {0}',
 qzRight:'Doğru! Bu kas: {0}.', qzNo:'Hayır, bu kas: {0}.', qzShowMe:'Bana göster', qzShown:'Işıklı olan kas: {0}.', qzNext:'Sonraki kas ▶', qzNone:'Bu bölgede kas yok.',
 prgH:'📈 İlerlemem', prgOk:'Doğru', prgLearnt:'Öğrenilen', prgSolved:'Çözülen', prgDue:'Şimdi tekrar edilecek: {0}', prgWrongOnly:'Yalnızca yanlış yaptıklarım',
 prgNoWrong:'Tekrar edilecek hatan yok. Aferin!', prgReset:'İlerlemeyi sıfırla', prgSure:'Emin misin? Sıfırlamak için tekrar dokun',
 prgNote:'Yanlış yaptıkların yakında tekrar gelir; bildiklerin 1, 3 ve 7 gün sonra gelir. Bir kası üst üste iki kez doğru bulduğunda «öğrenilmiş» sayılır. İlerleme yalnızca bu cihazda saklanır.',
 linkTip:'Gördüğün şeyin bağlantısını kopyala', linkCopied:'bağlantı kopyalandı',
boneL:"Kemik",
jointL:"Eklem",
tapBone:"Kemik ve eklemin adı için dokunun",
bVert:"{0} omuru",
bRib:"{0}. kaburga",
bCost:"{0}. kaburga kıkırdağı",
bMc:"{0}. metakarp",
bMt:"{0}. metatars",
bPh:"{1} – {0} falanks",
bTooth:"{0} ({1})",
bDisc:"{0} altındaki intervertebral disk",
bWords:{"proximal": "Proksimal", "middle": "Orta", "distal": "Distal", "upper": "üst çene", "lower": "alt çene", "thumb": "başparmak", "index finger": "işaret parmağı", "middle finger": "orta parmak", "ring finger": "yüzük parmağı", "little finger": "serçe parmak", "big toe": "ayak başparmağı", "second toe": "ayak ikinci parmağı", "third toe": "ayak üçüncü parmağı", "fourth toe": "ayak dördüncü parmağı", "little toe": "ayak serçe parmağı", "central secondary incisor": "Orta kesici diş", "lateral secondary incisor": "Yan kesici diş", "secondary canine": "Köpek dişi", "first secondary premolar": "Birinci küçük azı", "second secondary premolar": "İkinci küçük azı", "first secondary molar": "Birinci büyük azı", "second secondary molar": "İkinci büyük azı"},
bones:{"arytenoid cartilage": "Aritenoid kıkırdak", "atlas": "Atlas (C1)", "axis": "Aksis (C2)", "body of sternum": "Sternum gövdesi", "calcaneal tendon": "Aşil (kalkaneal) tendonu", "calcaneus": "Kalkaneus", "capitate": "Kapitatum", "clavicle": "Klavikula", "corniculate cartilage": "Kornikülat kıkırdak", "cricoid cartilage": "Krikoid kıkırdak", "cuboid bone": "Küboid", "cuneiform cartilage": "Kuneiform kıkırdak", "ethmoid": "Etmoid kemik", "femur": "Femur", "fibula": "Fibula", "frontal bone": "Frontal kemik", "gingiva of lower jaw": "Alt çene diş eti", "gingiva of upper jaw": "Üst çene diş eti", "hamate": "Hamatum", "hip bone": "Kalça kemiği (ilium, iskium, pubis)", "humerus": "Humerus", "hyoid bone": "Hiyoid kemik", "iliotibial tract": "İliotibial bant", "intermediate cuneiform bone": "Ara kuneiform", "interosseous membrane of forearm": "Önkol interosseöz membranı", "interosseous membrane of leg": "Bacak interosseöz membranı", "intervertebral disk": "İntervertebral disk", "lateral cuneiform bone": "Lateral kuneiform", "lunate": "Lunatum", "major alar cartilage": "Büyük alar kıkırdak", "mandible": "Mandibula", "manubrium": "Manubrium sterni", "maxilla": "Maksilla", "medial cuneiform bone": "Medial kuneiform", "nasal bone": "Nazal kemik", "navicular bone of foot": "Naviküler (ayak)", "occipital bone": "Oksipital kemik", "palatine bone": "Palatin kemik", "parietal bone": "Parietal kemik", "patella": "Patella", "pisiform": "Pisiforme", "radius": "Radius", "sacrum": "Sakrum", "scaphoid": "Skafoid (el)", "scapula": "Skapula", "sesamoid bone of foot": "Ayak sesamoid kemiği", "sphenoid bone": "Sfenoid kemik", "talus": "Talus", "temporal bone": "Temporal kemik", "thyroid cartilage": "Tiroid kıkırdak", "tibia": "Tibia", "trapezium": "Trapezium", "trapezoid": "Trapezoid", "triquetral": "Triquetrum", "ulna": "Ulna", "vomer": "Vomer", "xiphoid process": "Ksifoid çıkıntı", "zygomatic bone": "Zigomatik kemik"},
joints:{"sho": "Omuz eklemi (glenohumeral)", "elb": "Dirsek eklemi", "wri": "El bileği eklemi (radiokarpal)", "hip": "Kalça eklemi", "kne": "Diz eklemi", "pf": "Patellofemoral eklem", "ank": "Ayak bileği eklemi (talokrural)", "ac": "Akromiyoklaviküler eklem", "sc": "Sternoklaviküler eklem", "si": "Sakroiliak eklem", "sym": "Simfizis pubis", "tmj": "Temporomandibular eklem", "ao": "Atlanto-oksipital eklem", "aa": "Atlantoaksiyal eklem"},
 bvBtn:"🦴 Kemikte göster",
 bvBack:"↩ Normal görünüm",
 npRoute:"Yol",
 plx:{"UT": "Üst trunkus", "MT": "Orta trunkus", "LT": "Alt trunkus", "LC": "Lateral kord", "PC": "Posterior kord", "MC": "Medial kord", "L": "Lumbal pleksus", "LST": "Lumbosakral trunkus", "SCI": "Sakral pleksus"},
 npMus:"kasları, sinyalin ulaştığı sırayla",
 romBtn:"📐 Eklem hareket açıklığı",
 romH:"Eklem hareket açıklığı",
 romPick:"Hareket",
 romNorm:"Normal açıklık (AAOS)",
 romMus:"Çalışan kaslar (ana hareket ettiriciler)",
 romFrom:"{0}°’den itibaren",
 romPlay:"▶ Oynat",
 romStop:"⏸ Durdur",
 romAngle:"Derece cinsinden açı",
 romSrc:"Normal açıklık: AAOS (Greene ve Heckman, 1994). Kaslar: Kendall, Neumann, Moore. Model yalnızca seçtiğin eklemi, sol tarafta hareket ettirir. “…°’den itibaren” yazan kaslar açı oraya gelince devreye girer.",
 romJ:{"sh": "Omuz", "el": "Dirsek", "fa": "Önkol", "wr": "El bileği", "hip": "Kalça", "kn": "Diz", "an": "Ayak bileği ve ayak", "neck": "Servikal omurga", "trunk": "Torakolomber omurga"},
 romPhH:"Fazlar (Kapandji)",
 romPh:{"f1": "Glenohumeral eklemde fleksiyon: ön deltoid, korakobrakialis, pektoralis majörün klaviküler başı.", "f2": "Skapula yukarı döner: trapez ve serratus anterior.", "f3": "Omurga yardım eder: lomber lordoz artar (erektör spina).", "a1": "Glenohumeral eklemde abdüksiyon: deltoid ve supraspinatus (supraspinatus daha çok başta).", "a2": "Skapula yukarı döner: trapez ve serratus anterior. Humerus dışa döner, böylece tüberkülüm majus akromiyonun altından geçer.", "a3": "Omurga karşı tarafa eğilir (karşı tarafın erektör spinası). İki kol yukarıdayken: lomber lordoz artar."},
 romM:{"flex": "Fleksiyon", "ext": "Ekstansiyon", "extf": "Ekstansiyon (tam fleksiyondan)", "abd": "Abdüksiyon", "add": "Addüksiyon", "er": "Dış rotasyon", "ir": "İç rotasyon", "pron": "Pronasyon", "sup": "Supinasyon", "rd": "Radyal deviasyon", "ud": "Ulnar deviasyon", "df": "Dorsifleksiyon", "pf": "Plantar fleksiyon", "inv": "İnversiyon", "ev": "Eversiyon", "lat": "Lateral fleksiyon", "rot": "Rotasyon", "hab": "Horizontal abdüksiyon", "had": "Horizontal addüksiyon"},
 romN:{"shFlex": "Fazlar Kapandji’nin klasik şemasına göredir: gerçekte skapula daha erken dönmeye başlar ve fazlar örtüşür. Modelde yalnızca kol hareket eder.", "shAbd": "Supraspinatus ilk ~15°’de en önemlidir; deltoid tüm açıklık boyunca çalışır. Fazlar Kapandji’nin klasik şemasına göredir: gerçekte skapula yaklaşık 30°’den itibaren dönmeye başlar (skapulohumeral ritim yaklaşık 2:1). Modelde yalnızca kol hareket eder.", "shRot": "Burada kol gövdenin yanında, dirsek 90°’dedir. Gonyometride omuz genellikle 90° abdüksiyondadır.", "faMid": "Dirsek 90°’de. Başlangıç (0°) orta konumdur, başparmak yukarı bakar. Model önkolu döndüremez, bu yüzden burada yalnızca kaslar yanar.", "fromFlex": "Tam fleksiyondan başlar ve 0°’ye döner; böylece ekstansiyonu hangi kasların yaptığı görülür.", "hipFlex": "Diz bükülüyken: diz düzken hamstringler fleksiyonu yaklaşık 90°’de sınırlar.", "hipAdd": "Ölçerken diğer bacak engel olmasın diye kenara alınır.", "knFlex": "Popliteus fleksiyonun başında dizin “kilidini açar”.", "latIpsi": "Daha çok vücudun eğildiği taraftaki kaslar çalışır.", "neckRot": "Bir tarafa dönüş: karşı tarafın sternokleidomastoidi ve aynı tarafın splenius kası.", "trRot": "Bir tarafa dönüş: karşı tarafın dış oblik kası ile aynı tarafın iç oblik kası birlikte.", "shHor": "Başlangıç (0°): omuz 90° abdüksiyonda, kol yana açık. Skapula omurgaya yaklaşır (trapez, rhomboidler) ya da uzaklaşır (serratus anterior)."},
 prnBtn:"🖨️ Çıktılar",
 prnH:"Yazdırılacak veya PDF olarak kaydedilecek çıktılar",
 prnIntro:"İstediklerini seç. Her çıktı, seçtiğin dilde bir A4 sayfasıdır.",
 prnDerm:"Dermatomlar",
 prnMyo:"Miyotomlar ve refleksler",
 prnNerv:"Periferik sinirler",
 prnNerve:"Sinir · kökler",
 prnGo:"🖨️ Yazdır veya PDF",
 prnHint:"PDF için yazdırma penceresinde “PDF olarak kaydet”i seç (iPhone’da: Paylaş → Yazdır, sonra önizlemeyi iki parmakla büyüt).",
 prnFront:"Önden görünüm",
 prnBack:"Arkadan görünüm",
 prnTable:"alanlar ve anahtar noktalar",
 prnDermNote:"Noktalar ISNCSCI (ASIA) anahtar duyu noktalarıdır. Dermatomlar örtüşür ve kişiden kişiye değişir; harita şematiktir. Yüzü trigeminal sinir innerve eder.",
 prnNervNote:"Her sinirin dalları dahil kasları. Duyu alanları şematiktir.",
 prnFoot:"3D Anatomy Ultimate · mariostrouthos-wq.github.io/Anatomy3D · Eğitim materyalidir; klinik muayenenin yerini tutmaz. Kaynaklar: ISNCSCI 2019, Moore, Gray’s.",
 romMusH:"Hareketler ve derece cinsinden açıklık (AAOS) · görmek için dokun",
 own:"© 2026 Mario Strouthos. Tüm hakları saklıdır. Kod, metinler, sorular, klinik vakalar, tasarım ve logo yazara aittir; yazılı izin olmadan kopyalanması veya yeniden yayımlanması yasaktır. Üçüncü taraf anatomik modeller ve kütüphaneler (three.js, three-mesh-bvh: MIT) yukarıda belirtilen kendi lisanslarına tabidir. <a href=\"privacy.html\" target=\"_blank\" rel=\"noopener\">Gizlilik politikası</a>",
 fsOn:"Tam ekran büyük 3D",
 fsOff:"Tam ekrandan çık",
 detShow:"Bilgi panelini göster",
 detHide:"Bilgi panelini gizle (daha büyük 3D)",
 shMore:"Daha fazla ayrıntı (sürükle veya dokun)",
 shLess:"Ayrıntıları daralt (sürükle veya dokun)",
 f3dTip:"👁 düğmeleri gizler (veya boş bir yere dokun). Geri getirmek için herhangi bir yere dokun. Çıkmak için ✕.",
 uiHide:"Düğmeleri gizle"
})
