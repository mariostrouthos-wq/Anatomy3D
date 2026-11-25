({
 title:'3B omurilik kökleri', appTitle:'3B Anatomi',
 ordName:(n,p)=>n+'. '+({C:'servikal',T:'torakal',L:'lomber',S:'sakral',Co:'koksigeal'})[p]+' spinal sinir',
 exit:'Çıkış:', exitLow:'çıkış', prevRoot:'Önceki kök', nextRoot:'Sonraki kök',
 lblMove:'Ana hareket · miyotom', lblMus:'İnnerve ettiği kaslar', lblDerm:'Dermatom · duyu', lblAsia:'ASIA duyu anahtar noktası',
 lblNerves:'Sinirler', lblReflex:'Refleks', lblTest:'Nasıl test edilir', lblNote:'Klinik',
 grpC:'Servikal sinirler', grpT:'Torakal sinirler', grpL:'Lomber sinirler', grpS:'Sakral sinirler', grpCo:'Koksigeal sinir',
 slow3d:'3B model yavaş yükleniyor. Bağlantınızı kontrol edin veya başka bir tarayıcı deneyin; haritalar ve tablo normal çalışır.',
 ld1:'Anatomik model yükleniyor (yaklaşık 4 MB)…', ld2:'Anatomik model yükleniyor…', ld3:'Kaslar, kemikler ve deri hazırlanıyor…', ld4:'Eklemlere bağlanıyor…', ld5:'Dermatomlar…',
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
 tendonRe:'tendon|tendo', ldOrg:'Organlar yükleniyor (yaklaşık 4 MB)…', orgErr:'Organlar yüklenemedi: ',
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
 foot:'Eğitim materyali. Dermatomlar ve miyotomlar örtüşür ve kişiden kişiye değişir; haritalar şematiktir ve ASIA/ISNCSCI sınıflamasının anahtar noktalarını izler. Kemikler, kaslar, deri, damarlar ve organlar <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a> anatomik modelinden alınmıştır, © The Database Center for Life Science, lisans <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> (ağ hazırlığı: Human Atlas / Dagno). Kadın vücudu: organlar Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0), deri MakeHuman (CC0), <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener">open-anatomy-3d</a> (CC BY 4.0) üzerinden, bu modele uyarlanmıştır. Kadın vücudunun iskeleti ve kasları erkek referans modelinden alınmıştır. Ağlar sadeleştirilmiş ve hareket için iskelete bağlanmıştır; modelde olmayan kaslar şematik olarak gösterilir. Omurilik ve kökler şematiktir. Her kas genellikle 2–3 kökten innervasyon alır; burada başlıcaları gösterilmiştir. Kısaltmalar: C = servikal, T = torakal, L = lomber, S = sakral, Co = koksigeal.'
})
