({
 title:'Spinalwurzeln in 3D', appTitle:'3D Anatomy Ultimate',
 ordName:(n,p)=>n+'. '+({C:'zervikaler',T:'thorakaler',L:'lumbaler',S:'sakraler',Co:'kokzygealer'})[p]+' Spinalnerv',
 exit:'Austritt:', exitLow:'Austritt', prevRoot:'Vorherige Wurzel', nextRoot:'Nächste Wurzel',
 lblMove:'Hauptbewegung · Myotom', lblMus:'Innervierte Muskeln', lblDerm:'Dermatom · Sensibilität', lblAsia:'ASIA-Sensibilitäts-Schlüsselpunkt',
 lblNerves:'Nerven', lblReflex:'Reflex', lblTest:'So wird geprüft', lblNote:'Klinik',
 grpC:'Zervikalnerven', grpT:'Thorakalnerven', grpL:'Lumbalnerven', grpS:'Sakralnerven', grpCo:'Kokzygealnerv',
 slow3d:'Das 3D-Modell lädt langsam. Prüfe die Verbindung oder versuche einen anderen Browser; Karten und Tabelle funktionieren normal.',
 ld1:'Anatomisches Modell wird geladen (ca. 2 MB)…', ld2:'Anatomisches Modell wird geladen…', ld3:'Muskeln, Knochen und Haut werden vorbereitet…', ld4:'Verbindung mit den Gelenken…', ld5:'Dermatome…',
 asiaPt:'ASIA-Punkt', origin:'Ursprung', insertion:'Ansatz',
 tendIns:'Ansatzsehne des Muskels „{0}“', tendOri:'Ursprungssehne des Muskels „{0}“',
 phStart:'Ausgangsstellung', phMove:'▶ Die Funktion des Muskels', phBack:'Zurück', phNeutral:'Neutralstellung',
 myoLbl:'Myotom · tippen, um die Bewegung in 3D zu sehen', myoKey:'ISNCSCI-Kennmuskel (Grad 0–5)',
 myoNote:'Myotome überlappen sich: Jeder Muskel erhält meist 2–3 Wurzeln. Bei der ISNCSCI-Untersuchung werden 10 Kennmuskeln (C5–T1, L2–S1) auf einer Skala von 0–5 und 28 Sensibilitätspunkte mit leichter Berührung und Nadelstich (0–2) geprüft.',
 myotome:'Myotom', keyMus:'ISNCSCI-Kennmuskel', myoLit:'{0} Muskeln dieser Wurzel werden hervorgehoben',
 left:'links', right:'rechts', schem:'schematische Form', belongsL:'gehört zum Muskel', belongsU:'Gehört zum Muskel',
 noAnim:'die Bewegung dieses Muskels wird hier nicht simuliert (Gesicht, Auge, Kehlkopf, Zunge, feine Zehenbewegungen)',
 roots:'Wurzeln', innervates:'Innerviert {0} Muskeln', andOthersN:'und {0} weitere (im Modell hervorgehoben)', andMore:'und weitere',
 sensory:'sensibler Nerv, keine Muskeln', nervHint:'Nur die Muskeln dieses Nervs werden gezeigt; tippe einen an für seine Bewegung oder ✕ für alle Muskeln',
 tendonRe:'sehne|tendo', ldOrg:'Organe werden geladen (ca. 1,5 MB)…', orgErr:'Die Organe wurden nicht geladen: ',
 schemTip:'Schematische Form: Dieser Muskel fehlt in BodyParts3D', tapMove:'Tippen, um die Bewegung zu sehen', tapNerve:'Tippen, um die innervierten Muskeln hervorzuheben', tapSel:'Zum Auswählen tippen',
 spRootL:'Spinalwurzel', dermL:'Dermatom', face:'<b>Gesicht</b>: innerviert vom N. trigeminus (V), nicht von einer Spinalwurzel', beneath:'Darunter:',
 loading:'Wird geladen…', female:'♀ Frau', male:'♂ Mann', femBody:'Weiblicher Körper',
 femDesc:'Haut, Brüste, Gebärmutter, Eierstöcke, Eileiter und Scheide (öffne „Harn- und Geschlechtsorgane“). Skelett und Muskeln stammen vom männlichen Referenzmodell.',
 femErr:'Das weibliche Modell wurde nicht geladen: ', surfNow:'Jetzt an der Oberfläche',
 axH:'{0} cm über dem Boden', axVert:'etwa auf Höhe des Wirbels {0}', axSac:'etwa auf Höhe des Kreuzbeins',
 midline:'in der Mittellinie', leftMm:'{0} mm links', rightMm:'{0} mm rechts', frontMm:'{0} mm ventral', backMm:'{0} mm dorsal', musCut:'Muskeln im Schnitt',
 noVoice:'Dieses Gerät hat keine deutsche Stimme. Android: Einstellungen › Bedienungshilfen › Sprachausgabe › Google › „Deutsch“ installieren. iPhone: Einstellungen › Bedienungshilfen › Gesprochene Inhalte › Stimmen › Deutsch.',
 noTTS:'Dieser Browser unterstützt keine Sprachausgabe.', voiceTest:'Hallo. So klingt diese Stimme.',
 and:'und', to:'bis', rootsLbl:'Wurzeln', rootLbl:'Wurzel', spinalRoot:'Spinalwurzel',
 frac:{'1/2':'die Hälfte','1/3':'ein Drittel','2/3':'zwei Drittel','1/4':'ein Viertel','3/4':'drei Viertel'},
 clRange:'von {0} bis {1} Grad', clDeg:'{0} Grad', or:'oder',
 spAct:'Funktion', spNerve:'Nerv', spMove:'Hauptbewegung', spDerm:'Dermatom', spReflex:'Reflex',
 sndOn:'🔊 Ton: an', sndOff:'🔇 Ton: aus', sndHello:'Der Ton ist an. Tippe auf einen Muskel, einen Nerv oder eine Wurzel, um die Beschreibung zu hören.',
 allBody:'Ganzer Körper', allBodyL:'den ganzen Körper', micDenied:'Das Mikrofon ist hier nicht erlaubt; ich mache mit Bedenkzeit weiter.',
 cmd:{next:'weiter|nachste|naechste|uberspring', again:'nochmal|noch einmal|wiederhol', stop:'stopp|stop|ende|aufhoren|halt', pause:'pause'},
 stopw:'der die das den dem des ein eine einer eines und oder mit von zu zum zur im in am an auf fur wurzel wurzeln nerv muskel',
 qNerve:'Welcher Nerv innerviert den Muskel {0}?', qAct:'Was ist die Funktion des Muskels {0}?', qOri:'Wo entspringt der Muskel {0}?', qIns:'Wo setzt der Muskel {0} an?', qRoots:'Aus welchen Spinalwurzeln wird der Muskel {0} innerviert?',
 thinkAns:'überlege dir die Antwort…', qRight:'Richtig!', qAlmost:'Fast.', qWrong:'Nicht ganz.', theAns:'Die Antwort:',
 progress:'Du hast {0} von {1} geschafft. Weiter geht’s.', doneSay:'Ende des Abschnitts. Gut gemacht!',
 start:'▶ Start', stop:'■ Stopp', stopped:'Gestoppt.', startSay:'Los geht’s: {0}, {1} Muskeln.',
 quizIntro:'Du hörst eine Frage, hast kurz Zeit, laut zu antworten, und hörst dann die richtige Antwort.',
 noSR:'Dieser Browser hat keine Spracherkennung',
 intro:'Drehe den Körper, zoome und wähle eine Wurzel. Die Wurzel leuchtet vom Rückenmark bis zum Austrittsforamen auf, folgt dem Verlauf des Nervs, färbt ihr Dermatom und hebt die Muskeln hervor, die sie innerviert (Myotom). Tippe auf einen der <b id="musCount">…</b> Muskeln des echten anatomischen Modells, um seinen Nerv, seine Wurzeln und seine Bewegung zu sehen.',
 rule1:`<h3>Wo jede Wurzel austritt</h3>
        <ul>
          <li><span class="k">C1–C7</span>: <b>oberhalb</b> des gleichnamigen Wirbels</li>
          <li><span class="k">C8</span>: zwischen C7 und T1 (hat keinen eigenen Wirbel)</li>
          <li><span class="k">T1 und tiefer</span>: <b>unterhalb</b> des gleichnamigen Wirbels</li>
        </ul>
        <p style="margin-top:8px">Deshalb gibt es 7 Halswirbel, aber 8 Zervikalnerven. Insgesamt: 31 Paare (8 C, 12 T, 5 L, 5 S, 1 Co).</p>`,
 rule2:`<h3>Bandscheibenvorfall: welche Wurzel komprimiert wird</h3>
        <ul>
          <li>Hals: C5–C6 → <span class="k">C6</span> · C6–C7 → <span class="k">C7</span></li>
          <li>Lende: L4–L5 → <span class="k">L5</span> · L5–S1 → <span class="k">S1</span></li>
        </ul>
        <p style="margin-top:8px">Lumbal trifft der übliche (posterolaterale) Vorfall die Wurzel, die im <b>nächsttieferen</b> Segment austritt.</p>`,
 rule3:`<h3>Reflexe zum Merken</h3>
        <ul>
          <li><span class="k">S1–S2</span> „Schuh binden“ → Achillessehnenreflex</li>
          <li><span class="k">L3–L4</span> „gegen die Tür treten“ → Patellarsehnenreflex</li>
          <li><span class="k">C5–C6</span> „Stöckchen aufheben“ → Bizepssehnenreflex, Brachioradialisreflex</li>
          <li><span class="k">C7–C8</span> „gerade hinlegen“ → Trizepssehnenreflex</li>
        </ul>`,
 rule4:`<h3>Orientierungspunkte auf der Haut</h3>
        <ul>
          <li><span class="k">C4</span> Schulterhöhe · <span class="k">C6</span> Daumen · <span class="k">C7</span> Mittelfinger · <span class="k">C8</span> Kleinfinger</li>
          <li><span class="k">T4</span> Brustwarzen · <span class="k">T6</span> Xiphoid · <span class="k">T10</span> Nabel · <span class="k">T12/L1</span> Leiste</li>
          <li><span class="k">L4</span> Innenknöchel · <span class="k">L5</span> Großzehe · <span class="k">S1</span> Kleinzehe &amp; Ferse</li>
          <li><span class="k">S3–S5</span> „Reithosen“-Bereich um den After</li>
        </ul>`,
 rule5:`<h3>Atmung &amp; Schließmuskeln</h3>
        <ul>
          <li><span class="k">C3, C4, C5</span> halten das Zwerchfell am Leben (N. phrenicus)</li>
          <li><span class="k">T1–T12</span> Interkostal- und Bauchmuskeln (Husten, forcierte Ausatmung)</li>
          <li><span class="k">S2, S3, S4</span> Blase, Darm, Erektion (N. pudendus &amp; Nn. splanchnici pelvici)</li>
          <li><span class="k">T1–L2</span> sympathischer Abstrom</li>
        </ul>`,
 rule6:`<h3>Kraftgrade (MRC)</h3>
        <div class="mrc">
          <b>0</b><span>Keine Kontraktion</span>
          <b>1</b><span>Sichtbare Kontraktion, keine Bewegung</span>
          <b>2</b><span>Bewegung unter Ausschaltung der Schwerkraft</span>
          <b>3</b><span>Bewegung gegen die Schwerkraft</span>
          <b>4</b><span>Gegen Widerstand, vermindert</span>
          <b>5</b><span>Normale Kraft</span>
        </div>`,
 foot:'Lehrmaterial. Dermatome und Myotome überlappen sich und variieren von Mensch zu Mensch; die Karten sind schematisch und folgen den Schlüsselpunkten der ASIA-/ISNCSCI-Klassifikation. Knochen, Muskeln, Haut, Gefäße und Organe stammen aus dem anatomischen Modell <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, Lizenz <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> (Netzaufbereitung: Human Atlas / Dagno). Weiblicher Körper: Organe aus dem Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0), Haut von MakeHuman (CC0), über <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener">open-anatomy-3d</a> (CC BY 4.0), an dieses Modell angepasst. Skelett und Muskeln des weiblichen Körpers stammen vom männlichen Referenzmodell. Die Netze wurden vereinfacht und mit einem Bewegungsskelett versehen; im Modell fehlende Muskeln werden schematisch dargestellt. Rückenmark und Wurzeln sind schematisch. Jeder Muskel wird meist von 2–3 Wurzeln innerviert; hier sind die wichtigsten gezeigt. Abkürzungen: C = zervikal, T = thorakal, L = lumbal, S = sakral, Co = kokzygeal.',
 lesBtn:'🩺 Läsion', lesTip:'Läsion simulieren: Nerv, Wurzel oder Rückenmark', lesH:'Läsionssimulation', lesPick:'Läsion', lesExit:'Simulation beenden',
 lesGrpUL:'Nerven der oberen Extremität', lesGrpLL:'Nerven der unteren Extremität', lesGrpPl:'Plexus brachialis', lesGrpR:'Wurzeln (Radikulopathie)', lesGrpSC:'Rückenmark (komplette Läsion)',
 lesErb:'Erb-Lähmung (oberer Truncus, {0})', lesKlu:'Klumpke-Lähmung (unterer Truncus, {0})', lesBplAll:'Komplette Plexus-brachialis-Läsion ({0})',
 lesRootOpt:'Radikulopathie {0}', lesCordOpt:'Läsion auf Höhe {0}',
 lesCause:'Häufige Ursache', lesSign:'Was man sieht', lesRefl:'Reflexe', lesSens:'Sensibilität', lesPara:'Gelähmte Muskeln', lesWeak:'Geschwächte Muskeln',
 lgPara:'Lähmung', lgWeak:'Schwäche', lgNumb:'Taubheit', lesNone:'keine',
 lesSide:'Die Läsion wird auf der linken Seite des Patienten gezeigt; die rechte Seite bleibt zum Vergleich normal.',
 lesNoSens:'Keine Sensibilitätsstörung (motorischer Nerv).', lesReflNone:'Kein Kennreflex verändert sich.',
 lesRootCause:'Meist ein Bandscheibenvorfall {0}.', lesRootSign:'Schwäche bei: {0}.', lesRootSens:'Taubheit und ausstrahlender Schmerz im Dermatom {0}: {1}.', lesRootRefl:'Abgeschwächt: {0}.',
 lesRootNote:'Bei einer Radikulopathie werden Muskeln schwach, aber selten gelähmt, weil jeder Muskel 2–3 Wurzeln erhält.',
 lesCordCause:'Verkehrsunfall, Sturz, Kopfsprung in flaches Wasser oder Sportverletzung.', lesTetra:'Tetraplegie', lesParapl:'Paraplegie',
 lesCordSign:'{0}: Lähmung unterhalb von {1} auf beiden Seiten; Verlust der Blasen- und Darmkontrolle.',
 lesCordDia:'Das Zwerchfell (C3–C5) ist geschwächt: Gefahr der Ateminsuffizienz.', lesCordAD:'Gefahr der autonomen Dysreflexie (Läsion bei T6 oder höher).',
 lesCordRefl:'Anfangs unterhalb der Läsion erloschen (spinaler Schock); nach Tagen bis Wochen gesteigert, mit Klonus und positivem Babinski-Zeichen.',
 lesCordSens:'Keine Sensibilität unterhalb des Dermatoms {0}, auch nicht um den Anus (S4–S5).',
 lesNow:'gelähmte Muskeln: {0} · geschwächt: {1}', lesNumbNow:'blau: Taubheit',
 les:{
  ax:['Fraktur des Collum chirurgicum humeri oder Schulterluxation.','Schwache Abduktion der Schulter, Atrophie des Deltoideus („eckige“ Schulter).','Taubheit an der Außenseite der Schulter über dem Deltoideus.',''],
  mc:['Selten isoliert; Trauma oder Zerrung in der Achsel.','Schwache Ellenbogenbeugung und Supination (Biceps, Brachialis).','Taubheit an der Außenseite des Unterarms.','Bizepssehnenreflex: abgeschwächt.'],
  med:['Hohe Läsion: suprakondyläre Fraktur oder Verletzung am Ellenbogen. Beim Karpaltunnelsyndrom sind nur die Thenarmuskeln und die Finger betroffen.','Schwurhand beim Versuch, eine Faust zu machen; keine Opposition des Daumens („Affenhand“), Thenaratrophie.','Taubheit palmar an Daumen, Zeige-, Mittelfinger und halbem Ringfinger.',''],
  uln:['Trauma oder Druck hinter dem Epicondylus medialis (Kubitaltunnelsyndrom).','Krallenhand an Ring- und Kleinfinger; Finger können nicht gespreizt oder geschlossen werden; positives Froment-Zeichen.','Taubheit am Kleinfinger und am halben Ringfinger.',''],
  rad:['Hohe Läsion: Druck in der Achsel (Krücke) oder Humerusfraktur.','Fallhand (Handgelenk und Finger); schwache Ellenbogenstreckung.','Taubheit am Handrücken nahe dem Daumen und an der Rückseite von Ober- und Unterarm.','Trizepssehnen- und Radiusperiostreflex: abgeschwächt.'],
  pin:['Kompression im Supinator (Frohse-Arkade) oder Radiuskopffraktur.','Fallfinger ohne Fallhand; das Handgelenk weicht bei Streckung nach radial ab.','',''],
  lth:['Verletzung der seitlichen Brustwand, Mastektomie oder schwerer Rucksack.','Scapula alata (der mediale Rand hebt sich) beim Drücken gegen eine Wand; Mühe, den Arm über den Kopf zu heben.','',''],
  ssc:['Kompression an der Incisura scapulae (Zyste, Zug, Volleyballspieler).','Schwacher Beginn der Abduktion und schwache Außenrotation; Atrophie von Supra- und Infraspinatus.','',''],
  dsc:['Selten; Einklemmung im Scalenus medius.','Schwäche der Rhomboidei und des Levator scapulae; leichte Scapula alata.','',''],
  tdo:['Trauma oder Operation in der Achsel.','Schwache Extension, Adduktion und Innenrotation der Schulter (Latissimus dorsi).','',''],
  phr:['Mediastinaltumor, Thoraxoperation oder Halsverletzung.','Gelähmtes Hemidiaphragma: im Röntgenbild hochstehend, paradoxe Bewegung, Atemnot im Liegen.','',''],
  fem:['Iliopsoas-Hämatom, Hüft- oder Beckenoperation.','Schwache Kniestreckung (Quadriceps); das Knie knickt beim Gehen ein, Mühe auf Treppen.','Taubheit an der Vorderseite des Oberschenkels und an der Innenseite des Unterschenkels (N. saphenus).','Patellarsehnenreflex: abgeschwächt oder erloschen.'],
  obt:['Schwierige Geburt, Beckenoperation oder Beckenfraktur.','Schwache Adduktion des Oberschenkels; Gang mit nach außen schwingendem Bein.','Taubheit in einem kleinen Bereich an der Innenseite des Oberschenkels.','Adduktorenreflex: abgeschwächt.'],
  sgl:['Falsch platzierte Gesäßinjektion oder Hüftoperation.','Positives Trendelenburg-Zeichen: das Becken sinkt zur gesunden Seite ab, wenn auf dem betroffenen Bein gestanden wird.','',''],
  igl:['Hüftoperation über einen hinteren Zugang.','Schwacher Gluteus maximus: Mühe beim Treppensteigen und beim Aufstehen vom Stuhl.','',''],
  sci:['Hintere Hüftluxation, Acetabulumfraktur oder Gesäßinjektion.','Schwache Kniebeugung und alle Muskeln unterhalb des Knies: Fallfuß.','Taubheit unterhalb des Knies, außer an der Innenseite des Unterschenkels.','Achillessehnenreflex: abgeschwächt oder erloschen.'],
  tib:['Verletzung in der Kniekehle; distal das Tarsaltunnelsyndrom.','Schwache Plantarflexion und Inversion; kein Zehenspitzenstand.','Taubheit an Fußsohle und Ferse.','Achillessehnenreflex: abgeschwächt.'],
  cpn:['Druck am Fibulaköpfchen (übergeschlagene Beine, Gips, Fraktur).','Fallfuß mit Steppergang; schwache Dorsalextension und Eversion.','Taubheit an der Außenseite des Unterschenkels und am Fußrücken.','Der Achillessehnenreflex bleibt normal.'],
  dpn:['Kompartmentsyndrom der vorderen Loge des Unterschenkels.','Fallfuß; die Eversion bleibt erhalten.','Taubheit nur zwischen Großzehe und zweiter Zehe.',''],
  spn:['Verletzung oder Kompartmentsyndrom der lateralen Loge des Unterschenkels.','Schwache Eversion des Fußes.','Taubheit am Fußrücken.',''],
  bpl:['Schwerer Zug (Motorradunfall) oder Ausriss der Wurzeln aus dem Rückenmark.','Schlaffer, gelähmter Arm; bei Ausriss von T1 Horner-Syndrom (Ptosis, Miosis).','Keine Sensibilität an fast dem ganzen Arm.','Bizeps-, Radiusperiost- und Trizepsreflex: erloschen.'],
  erb:['Schwierige Geburt (Schulterdystokie) oder Sturz auf die Schulter.','„Kellnerhaltung“: Schulter adduziert und innenrotiert, Ellenbogen gestreckt, Unterarm proniert.','Taubheit an der Außenseite von Ober- und Unterarm.','Bizeps- und Radiusperiostreflex: abgeschwächt.'],
  klu:['Plötzlicher Zug des Arms nach oben (Geburt, Festhalten beim Sturz) oder Pancoast-Tumor.','Krallenhand aller Finger, Atrophie der kleinen Handmuskeln, oft Horner-Syndrom.','Taubheit an der Innenseite von Unterarm und Hand.','Fingerbeugereflex: abgeschwächt.']
 },
 lesTabSim:'Simulation', lesTabCase:'Klinische Fälle', casePt:'Der Patient', caseQ:'Wo liegt die Läsion?', caseHint:'wähle eine Antwort auf der Karte',
 caseN:'Fall {0} von {1}', caseScore:'Richtig: {0} von {1}', caseWrong:'Nein. Richtig: {0}.', caseNext:'Nächster Fall ▶',
 cases:[
  ['Eine ältere Frau benutzt Krücken, die in die Achsel drücken. Sie kann Ellenbogen, Handgelenk und Finger nicht strecken und hat Taubheit am Handrücken nahe dem Daumen.','Fallhand zusammen mit schwachem Triceps bedeutet: der N. radialis ist hoch geschädigt, in der Achsel, vor seinen Ästen zum Triceps.'],
  ['Frau mit suprakondylärer Fraktur. Beim Faustschluss bleiben Zeige- und Mittelfinger gestreckt. Taubheit an der Handfläche vom Daumen bis zum Mittelfinger.','Schwurhand und Taubheit der radialen 3½ Finger sprechen für den N. medianus.'],
  ['Er stützt sich den ganzen Tag mit den Ellenbogen auf den Schreibtisch. Ring- und Kleinfinger krallen sich, er kann kein Papier zwischen Daumen und Zeigefinger halten, der Kleinfinger ist taub.','Taubheit nur an 1½ Fingern, ohne Taubheit am Unterarm: N. ulnaris. Eine C8-Wurzel würde auch die Innenseite des Unterarms betreffen.'],
  ['Nach einer Schulterluxation kann er den Arm nicht seitlich heben. Taubheit an einer kleinen Stelle außen an der Schulter.','Der N. axillaris windet sich um das Collum chirurgicum humeri. Die kleine taube Stelle über dem Deltoideus ist der Schlüssel.'],
  ['Nach einer Mastektomie hebt sich das Schulterblatt von der Brustwand ab, wenn sie gegen eine Wand drückt. Keine Taubheit.','Scapula alata ohne Sensibilitätsstörung: N. thoracicus longus, der den Serratus anterior versorgt.'],
  ['Neugeborenes nach schwieriger Geburt. Der Arm hängt innenrotiert, der Ellenbogen gestreckt, die Handfläche zeigt nach hinten.','Die „Kellnerhaltung“ spricht für den oberen Truncus des Plexus brachialis (C5–C6).'],
  ['Er hielt sich im Fallen an einem Ast fest. Jetzt sind alle Finger gekrallt, die Innenseite des Unterarms ist taub und das Augenlid hängt auf derselben Seite.','Krallenstellung aller Finger und Horner-Syndrom: unterer Truncus (C8–T1).'],
  ['Nackenschmerz, der bis in den Daumen zieht. Schwache Ellenbogenbeugung und Handgelenksstreckung; Radiusperiostreflex abgeschwächt.','Nackenschmerz, tauber Daumen und abgeschwächter Radiusperiostreflex: Wurzel C6 (Bandscheibe C5–C6).'],
  ['Nackenschmerz, der bis in den Mittelfinger zieht. Schwacher Triceps und abgeschwächter Trizepssehnenreflex.','Mittelfinger, Triceps und Trizepssehnenreflex: Wurzel C7, die häufigste zervikale Radikulopathie.'],
  ['Nach Stunden mit übergeschlagenen Beinen schleift er die Zehen und hebt beim Gehen das Knie hoch. Der Fußrücken ist taub. Der Achillessehnenreflex ist normal und die Inversion des Fußes kräftig.','Fallfuß mit kräftiger Inversion (Tibialis posterior, N. tibialis) bedeutet N. fibularis communis und nicht die Wurzel L5.'],
  ['Kreuzschmerz, der an der Außenseite des Unterschenkels bis zur Großzehe zieht. Schwache Großzehenhebung und schwache Hüftabduktion; Reflexe normal.','Auch die Hüftabduktion (Glutealmuskeln) ist schwach: die Läsion liegt an der Wurzel L5, nicht am N. fibularis.'],
  ['Kreuzschmerz, der hinten über die Wade bis zum äußeren Fußrand zieht. Sie kann nicht auf den Zehenspitzen stehen; der Achillessehnenreflex fehlt.','Kreuzschmerz, Taubheit am äußeren Fußrand und fehlender Achillessehnenreflex: Wurzel S1 (Bandscheibe L5–S1).'],
  ['Kreuzschmerz, der an der Innenseite des Unterschenkels herabzieht. Schwache Kniestreckung und Dorsalextension des Fußes; Patellarsehnenreflex abgeschwächt.','Abgeschwächter Patellarsehnenreflex mit schwachem Tibialis anterior und Kreuzschmerz: Wurzel L4. Der N. femoralis versorgt den Tibialis anterior nicht.'],
  ['Nach einer Katheteruntersuchung in der Leiste (Hämatom) knickt das Knie beim Gehen ein und die Vorderseite des Oberschenkels ist taub. Der Patellarsehnenreflex fehlt. Kein Kreuzschmerz.','Tauber vorderer Oberschenkel, schwacher Quadriceps und kein Kreuzschmerz nach einem Eingriff in der Leiste: N. femoralis.'],
  ['Nach einer Gesäßinjektion sinkt das Becken nach rechts ab, wenn er auf dem linken Bein steht.','Das Trendelenburg-Zeichen zeigt schwache Gluteus medius und minimus: N. gluteus superior.'],
  ['Er sprang in flaches Wasser. Er beugt die Ellenbogen und hebt die Handgelenke, kann aber die Ellenbogen nicht strecken und weder Finger noch Beine bewegen. Er spürt bis zum Daumen, nicht tiefer.','Biceps und Handgelenkstrecker arbeiten, der Triceps nicht: die unterste normale Höhe ist C6.'],
  ['Sie fiel von einer Leiter. Sie bewegt die Arme normal, die Beine gar nicht, und spürt unterhalb des Nabels nichts.','Der Nabel ist das Dermatom T10: Läsion auf Höhe T10.']
 ],
 pracBtn:'🩺 Üben', pracTip:'Klinisches Üben: Läsionssimulation, klinische Fälle und 3D-Quiz', pracH:'Klinisches Üben',
 qzTab:'Finde es in 3D', qzAsk:'Zeige den Muskel: {0}', qzHint:'Tippe ihn am Modell an; drehe den Körper, wenn nötig.', qzReg:'Region', qzN:'Frage {0}',
 qzRight:'Richtig! Das ist der {0}.', qzNo:'Nein, das ist der {0}.', qzShowMe:'Zeig es mir', qzShown:'Der {0} ist der hervorgehobene Muskel.', qzNext:'Nächster Muskel ▶', qzNone:'In dieser Region gibt es keine Muskeln.',
 prgH:'📈 Mein Fortschritt', prgOk:'Richtig', prgLearnt:'Gelernt', prgSolved:'Gelöst', prgDue:'Jetzt zu wiederholen: {0}', prgWrongOnly:'Nur meine Fehler',
 prgNoWrong:'Keine Fehler zum Wiederholen. Gut gemacht!', prgReset:'Fortschritt zurücksetzen', prgSure:'Sicher? Zum Zurücksetzen noch einmal tippen',
 prgNote:'Was du falsch beantwortest, kommt bald wieder; was du weißt, kommt nach 1, 3 und 7 Tagen wieder. Ein Muskel gilt als „gelernt“, wenn du ihn zweimal hintereinander richtig findest. Der Fortschritt bleibt auf diesem Gerät.',
 linkTip:'Link zur aktuellen Ansicht kopieren', linkCopied:'Link kopiert',
boneL:"Knochen",
jointL:"Gelenk",
tapBone:"Tippen für den Namen von Knochen und Gelenk",
bVert:"Wirbel {0}",
bRib:"{0}. Rippe",
bCost:"{0}. Rippenknorpel",
bMc:"Os metacarpi {0}",
bMt:"Os metatarsi {0}",
bPh:"Phalanx {0} {1}",
bTooth:"{0} ({1})",
bDisc:"Bandscheibe unterhalb {0}",
bWords:{"proximal": "proximalis", "middle": "media", "distal": "distalis", "upper": "Oberkiefer", "lower": "Unterkiefer", "thumb": "des Daumens", "index finger": "des Zeigefingers", "middle finger": "des Mittelfingers", "ring finger": "des Ringfingers", "little finger": "des Kleinfingers", "big toe": "der Großzehe", "second toe": "der 2. Zehe", "third toe": "der 3. Zehe", "fourth toe": "der 4. Zehe", "little toe": "der 5. Zehe", "central secondary incisor": "Mittlerer Schneidezahn", "lateral secondary incisor": "Seitlicher Schneidezahn", "secondary canine": "Eckzahn", "first secondary premolar": "Erster Prämolar", "second secondary premolar": "Zweiter Prämolar", "first secondary molar": "Erster Molar", "second secondary molar": "Zweiter Molar"},
bones:{"arytenoid cartilage": "Cartilago arytenoidea", "atlas": "Atlas (C1)", "axis": "Axis (C2)", "body of sternum": "Corpus sterni", "calcaneal tendon": "Achillessehne (Tendo calcaneus)", "calcaneus": "Calcaneus", "capitate": "Os capitatum", "clavicle": "Clavicula", "corniculate cartilage": "Cartilago corniculata", "cricoid cartilage": "Cartilago cricoidea", "cuboid bone": "Os cuboideum", "cuneiform cartilage": "Cartilago cuneiformis", "ethmoid": "Os ethmoidale", "femur": "Femur", "fibula": "Fibula", "frontal bone": "Os frontale", "gingiva of lower jaw": "Zahnfleisch des Unterkiefers", "gingiva of upper jaw": "Zahnfleisch des Oberkiefers", "hamate": "Os hamatum", "hip bone": "Os coxae (Ilium, Ischium, Pubis)", "humerus": "Humerus", "hyoid bone": "Os hyoideum", "iliotibial tract": "Tractus iliotibialis", "intermediate cuneiform bone": "Os cuneiforme intermedium", "interosseous membrane of forearm": "Membrana interossea antebrachii", "interosseous membrane of leg": "Membrana interossea cruris", "intervertebral disk": "Bandscheibe", "lateral cuneiform bone": "Os cuneiforme laterale", "lunate": "Os lunatum", "major alar cartilage": "Cartilago alaris major", "mandible": "Mandibula", "manubrium": "Manubrium sterni", "maxilla": "Maxilla", "medial cuneiform bone": "Os cuneiforme mediale", "nasal bone": "Os nasale", "navicular bone of foot": "Os naviculare", "occipital bone": "Os occipitale", "palatine bone": "Os palatinum", "parietal bone": "Os parietale", "patella": "Patella", "pisiform": "Os pisiforme", "radius": "Radius", "sacrum": "Os sacrum", "scaphoid": "Os scaphoideum", "scapula": "Scapula", "sesamoid bone of foot": "Os sesamoideum des Fußes", "sphenoid bone": "Os sphenoidale", "talus": "Talus", "temporal bone": "Os temporale", "thyroid cartilage": "Cartilago thyroidea", "tibia": "Tibia", "trapezium": "Os trapezium", "trapezoid": "Os trapezoideum", "triquetral": "Os triquetrum", "ulna": "Ulna", "vomer": "Vomer", "xiphoid process": "Processus xiphoideus", "zygomatic bone": "Os zygomaticum"},
joints:{"sho": "Schultergelenk (Glenohumeralgelenk)", "elb": "Ellenbogengelenk", "wri": "Proximales Handgelenk (Radiokarpalgelenk)", "hip": "Hüftgelenk", "kne": "Kniegelenk", "pf": "Femoropatellargelenk", "ank": "Oberes Sprunggelenk", "ac": "Akromioklavikulargelenk", "sc": "Sternoklavikulargelenk", "si": "Iliosakralgelenk", "sym": "Schambeinfuge (Symphyse)", "tmj": "Kiefergelenk", "ao": "Oberes Kopfgelenk (Atlantookzipitalgelenk)", "aa": "Unteres Kopfgelenk (Atlantoaxialgelenk)"},
 bvBtn:"🦴 Am Knochen zeigen",
 bvBack:"↩ Normale Ansicht",
 npRoute:"Verlauf",
 plx:{"UT": "Truncus superior", "MT": "Truncus medius", "LT": "Truncus inferior", "LC": "Fasciculus lateralis", "PC": "Fasciculus posterior", "MC": "Fasciculus medialis", "L": "Plexus lumbalis", "LST": "Truncus lumbosacralis", "SCI": "Plexus sacralis"},
 npMus:"seine Muskeln, in der Reihenfolge, in der das Signal sie erreicht",
 romBtn:"📐 Bewegungsumfang",
 romH:"Gelenkbeweglichkeit",
 romPick:"Bewegung",
 romNorm:"Normalwert (AAOS)",
 romMus:"Arbeitende Muskeln (Hauptbeweger)",
 romFrom:"ab {0}°",
 romPlay:"▶ Abspielen",
 romStop:"⏸ Stopp",
 romAngle:"Winkel in Grad",
 romSrc:"Normalwerte: AAOS (Greene & Heckman, 1994). Muskeln: Kendall, Neumann, Moore. Das Modell bewegt nur das gewählte Gelenk, auf der linken Seite. Muskeln mit „ab …°“ kommen hinzu, sobald der Winkel dort ist.",
 romJ:{"sh": "Schulter", "el": "Ellenbogen", "fa": "Unterarm", "wr": "Handgelenk", "hip": "Hüfte", "kn": "Knie", "an": "Sprunggelenke", "neck": "Halswirbelsäule", "trunk": "Brust- und Lendenwirbelsäule"},
 romPhH:"Phasen (Kapandji)",
 romPh:{"f1": "Flexion im Glenohumeralgelenk: vorderer Deltoideus, M. coracobrachialis, Pars clavicularis des M. pectoralis major.", "f2": "Das Schulterblatt rotiert nach oben: M. trapezius und M. serratus anterior.", "f3": "Die Wirbelsäule hilft: verstärkte Lendenlordose (M. erector spinae).", "a1": "Abduktion im Glenohumeralgelenk: M. deltoideus und M. supraspinatus (Supraspinatus vor allem am Anfang).", "a2": "Das Schulterblatt rotiert nach oben: M. trapezius und M. serratus anterior. Der Humerus rotiert nach außen, damit das Tuberculum majus unter dem Akromion durchkommt.", "a3": "Die Wirbelsäule neigt sich zur Gegenseite (M. erector spinae der Gegenseite). Mit beiden Armen oben: verstärkte Lendenlordose."},
 romM:{"flex": "Flexion", "ext": "Extension", "extf": "Extension (aus voller Flexion)", "abd": "Abduktion", "add": "Adduktion", "er": "Außenrotation", "ir": "Innenrotation", "pron": "Pronation", "sup": "Supination", "rd": "Radialabduktion", "ud": "Ulnarabduktion", "df": "Dorsalextension", "pf": "Plantarflexion", "inv": "Inversion", "ev": "Eversion", "lat": "Seitneigung", "rot": "Rotation", "hab": "Horizontale Abduktion", "had": "Horizontale Adduktion"},
 romN:{"shFlex": "Die Phasen folgen dem klassischen Schema nach Kapandji: tatsächlich rotiert das Schulterblatt früher und die Phasen überlappen. Im Modell bewegt sich nur der Arm.", "shAbd": "Der M. supraspinatus ist in den ersten ~15° am wichtigsten, der M. deltoideus arbeitet im ganzen Bereich. Die Phasen folgen dem klassischen Schema nach Kapandji: tatsächlich beginnt das Schulterblatt schon ab etwa 30° zu rotieren (skapulohumeraler Rhythmus etwa 2:1). Im Modell bewegt sich nur der Arm.", "shRot": "Hier liegt der Arm am Körper, der Ellenbogen ist 90° gebeugt. Bei der Goniometrie ist die Schulter meist 90° abduziert.", "faMid": "Ellenbogen 90° gebeugt. Ausgangsstellung (0°) ist die Neutralstellung, Daumen nach oben. Das Modell kann den Unterarm nicht drehen, daher leuchten hier nur die Muskeln auf.", "fromFlex": "Beginnt in voller Flexion und kehrt zu 0° zurück, damit man sieht, welche Muskeln strecken.", "hipFlex": "Mit gebeugtem Knie: bei gestrecktem Knie begrenzen die ischiokruralen Muskeln die Flexion auf etwa 90°.", "hipAdd": "Beim Messen wird das andere Bein zur Seite genommen.", "knFlex": "Der M. popliteus „entriegelt“ das Knie zu Beginn der Flexion.", "latIpsi": "Es arbeiten vor allem die Muskeln der Seite, zu der man sich neigt.", "neckRot": "Drehung zu einer Seite: M. sternocleidomastoideus der Gegenseite und M. splenius derselben Seite.", "trRot": "Drehung zu einer Seite: M. obliquus externus der Gegenseite zusammen mit dem M. obliquus internus derselben Seite.", "shHor": "Ausgangsstellung (0°): Schulter 90° abduziert, Arm zur Seite. Das Schulterblatt nähert sich der Wirbelsäule (M. trapezius, Mm. rhomboidei) oder entfernt sich (M. serratus anterior)."},
 prnBtn:"🖨️ Handouts",
 prnH:"Handouts zum Drucken oder als PDF",
 prnIntro:"Wähle aus, was du brauchst. Jedes Handout ist eine A4-Seite in der gewählten Sprache.",
 prnDerm:"Dermatome",
 prnMyo:"Myotome und Reflexe",
 prnNerv:"Periphere Nerven",
 prnNerve:"Nerv · Wurzeln",
 prnGo:"🖨️ Drucken oder PDF",
 prnHint:"Für ein PDF wähle im Druckfenster „Als PDF speichern“ (auf dem iPhone: Teilen → Drucken, dann die Vorschau mit zwei Fingern aufziehen).",
 prnFront:"Ansicht von vorn",
 prnBack:"Ansicht von hinten",
 prnTable:"Areale und Schlüsselpunkte",
 prnDermNote:"Die Punkte sind die sensiblen Schlüsselpunkte nach ISNCSCI (ASIA). Dermatome überlappen und variieren individuell; die Karte ist schematisch. Das Gesicht versorgt der N. trigeminus.",
 prnNervNote:"Muskeln jedes Nervs einschließlich seiner Äste. Die sensiblen Areale sind schematisch.",
 prnFoot:"3D Anatomy Ultimate · mariostrouthos-wq.github.io/Anatomy3D · Lehrmaterial; ersetzt keine klinische Untersuchung. Quellen: ISNCSCI 2019, Moore, Gray’s.",
 romMusH:"Bewegungen und Umfang in Grad (AAOS) · tippen zum Ansehen",
 own:"© 2026 Mario Strouthos. Alle Rechte vorbehalten. Code, Texte, Fragen, klinische Fälle, Design und Logo gehören dem Autor; Kopieren oder Weiterveröffentlichen ohne schriftliche Erlaubnis ist untersagt. Anatomische Modelle und Bibliotheken Dritter (three.js, three-mesh-bvh: MIT) unterliegen ihren eigenen, oben genannten Lizenzen. <a href=\"privacy.html\" target=\"_blank\" rel=\"noopener\">Datenschutzerklärung</a>",
 fsOn:"Großes 3D im Vollbild",
 fsOff:"Vollbild beenden",
 detShow:"Infobereich zeigen",
 detHide:"Infobereich ausblenden (größeres 3D)",
 shMore:"Mehr Details (ziehen oder tippen)",
 shLess:"Details einklappen (ziehen oder tippen)",
 f3dTip:"👁 blendet die Schaltflächen aus (oder tippe auf eine leere Stelle). Tippe irgendwo, um sie zurückzuholen. ✕ zum Beenden.",
 uiHide:"Schaltflächen ausblenden"
})
