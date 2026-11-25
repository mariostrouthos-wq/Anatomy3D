({
 title:'Spinalwurzeln in 3D', appTitle:'Anatomie 3D',
 ordName:(n,p)=>n+'. '+({C:'zervikaler',T:'thorakaler',L:'lumbaler',S:'sakraler',Co:'kokzygealer'})[p]+' Spinalnerv',
 exit:'Austritt:', exitLow:'Austritt', prevRoot:'Vorherige Wurzel', nextRoot:'Nächste Wurzel',
 lblMove:'Hauptbewegung · Myotom', lblMus:'Innervierte Muskeln', lblDerm:'Dermatom · Sensibilität', lblAsia:'ASIA-Sensibilitäts-Schlüsselpunkt',
 lblNerves:'Nerven', lblReflex:'Reflex', lblTest:'So wird geprüft', lblNote:'Klinik',
 grpC:'Zervikalnerven', grpT:'Thorakalnerven', grpL:'Lumbalnerven', grpS:'Sakralnerven', grpCo:'Kokzygealnerv',
 slow3d:'Das 3D-Modell lädt langsam. Prüfe die Verbindung oder versuche einen anderen Browser; Karten und Tabelle funktionieren normal.',
 ld1:'Anatomisches Modell wird geladen (ca. 4 MB)…', ld2:'Anatomisches Modell wird geladen…', ld3:'Muskeln, Knochen und Haut werden vorbereitet…', ld4:'Verbindung mit den Gelenken…', ld5:'Dermatome…',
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
 tendonRe:'sehne|tendo', ldOrg:'Organe werden geladen (ca. 4 MB)…', orgErr:'Die Organe wurden nicht geladen: ',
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
 foot:'Lehrmaterial. Dermatome und Myotome überlappen sich und variieren von Mensch zu Mensch; die Karten sind schematisch und folgen den Schlüsselpunkten der ASIA-/ISNCSCI-Klassifikation. Knochen, Muskeln, Haut, Gefäße und Organe stammen aus dem anatomischen Modell <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, Lizenz <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> (Netzaufbereitung: Human Atlas / Dagno). Weiblicher Körper: Organe aus dem Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0), Haut von MakeHuman (CC0), über <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener">open-anatomy-3d</a> (CC BY 4.0), an dieses Modell angepasst. Skelett und Muskeln des weiblichen Körpers stammen vom männlichen Referenzmodell. Die Netze wurden vereinfacht und mit einem Bewegungsskelett versehen; im Modell fehlende Muskeln werden schematisch dargestellt. Rückenmark und Wurzeln sind schematisch. Jeder Muskel wird meist von 2–3 Wurzeln innerviert; hier sind die wichtigsten gezeigt. Abkürzungen: C = zervikal, T = thorakal, L = lumbal, S = sakral, Co = kokzygeal.'
})
