({
 title:'Radici spinali in 3D', appTitle:'Anatomia 3D',
 ordName:(n,p)=>n+'º nervo spinale '+({C:'cervicale',T:'toracico',L:'lombare',S:'sacrale',Co:'coccigeo'})[p],
 exit:'Uscita:', exitLow:'uscita', prevRoot:'Radice precedente', nextRoot:'Radice successiva',
 lblMove:'Movimento principale · miotomo', lblMus:'Muscoli innervati', lblDerm:'Dermatomero · sensibilità', lblAsia:'Punto sensitivo chiave ASIA',
 lblNerves:'Nervi', lblReflex:'Riflesso', lblTest:'Come si esamina', lblNote:'Note cliniche',
 grpC:'Nervi cervicali', grpT:'Nervi toracici', grpL:'Nervi lombari', grpS:'Nervi sacrali', grpCo:'Nervo coccigeo',
 slow3d:'Il modello 3D è lento a caricarsi. Controlla la connessione o prova un altro browser; le schede e la tabella funzionano normalmente.',
 ld1:'Caricamento del modello anatomico (circa 4 MB)…', ld2:'Caricamento del modello anatomico…', ld3:'Preparazione di muscoli, ossa e pelle…', ld4:'Collegamento alle articolazioni…', ld5:'Dermatomeri…',
 asiaPt:'Punto ASIA', origin:'Origine', insertion:'Inserzione',
 tendIns:'Tendine di inserzione del muscolo «{0}»', tendOri:'Tendine di origine del muscolo «{0}»',
 phStart:'Posizione iniziale', phMove:'▶ L’azione del muscolo', phBack:'Ritorno', phNeutral:'Posizione neutra',
 myoLbl:'Miotomo · tocca per vedere il movimento in 3D', myoKey:'Muscolo chiave ISNCSCI (grado 0–5)',
 myoNote:'I miotomi si sovrappongono: ogni muscolo riceve di solito 2–3 radici. L’esame ISNCSCI valuta 10 muscoli chiave (C5–T1, L2–S1) su una scala 0–5 e 28 punti sensitivi con tatto leggero e puntura (0–2).',
 myotome:'Miotomo', keyMus:'muscolo chiave ISNCSCI', myoLit:'{0} muscoli di questa radice sono evidenziati',
 left:'sinistra', right:'destra', schem:'forma schematica', belongsL:'appartiene al muscolo', belongsU:'Appartiene al muscolo',
 noAnim:'il movimento di questo muscolo non è simulato qui (volto, occhio, laringe, lingua, piccoli movimenti delle dita del piede)',
 roots:'Radici', innervates:'Innerva {0} muscoli', andOthersN:'e altri {0} (evidenziati sul modello)', andMore:'e altri',
 sensory:'nervo sensitivo, senza muscoli', nervHint:'Sono mostrati solo i muscoli di questo nervo; toccane uno per vederne il movimento, o ✕ per tutti i muscoli',
 tendonRe:'tendin', ldOrg:'Caricamento degli organi (circa 4 MB)…', orgErr:'Gli organi non si sono caricati: ',
 schemTip:'Forma schematica: questo muscolo non è presente in BodyParts3D', tapMove:'Tocca per vedere il movimento', tapNerve:'Tocca per illuminare i muscoli che innerva', tapSel:'Tocca per selezionare',
 spRootL:'radice spinale', dermL:'dermatomero', face:'<b>Volto</b>: innervato dal nervo trigemino (V), non da una radice spinale', beneath:'Sotto:',
 loading:'Caricamento…', female:'♀ Donna', male:'♂ Uomo', femBody:'Corpo femminile',
 femDesc:'pelle, mammelle, utero, ovaie, tube uterine e vagina (apri «Apparato urinario e genitale»). Lo scheletro e i muscoli sono quelli del modello maschile di riferimento.',
 femErr:'Il modello femminile non si è caricato: ', surfNow:'Ora in superficie',
 axH:'a {0} cm dal suolo', axVert:'circa all’altezza della vertebra {0}', axSac:'circa all’altezza dell’osso sacro',
 midline:'sulla linea mediana', leftMm:'{0} mm a sinistra', rightMm:'{0} mm a destra', frontMm:'{0} mm anteriore', backMm:'{0} mm posteriore', musCut:'Muscoli nella sezione',
 noVoice:'Questo dispositivo non ha una voce italiana. Android: Impostazioni › Accessibilità › Sintesi vocale › Google › installa «Italiano». iPhone: Impostazioni › Accessibilità › Contenuto letto ad alta voce › Voci › Italiano.',
 noTTS:'Questo browser non supporta la lettura ad alta voce.', voiceTest:'Ciao. Così suona questa voce.',
 and:'e', to:'a', rootsLbl:'Radici', rootLbl:'Radice', spinalRoot:'Radice spinale',
 frac:{'1/2':'metà','1/3':'un terzo','2/3':'due terzi','1/4':'un quarto','3/4':'tre quarti'},
 clRange:'da {0} a {1} gradi', clDeg:'{0} gradi', or:'o',
 spAct:'Azione', spNerve:'Nervo', spMove:'Movimento principale', spDerm:'Dermatomero', spReflex:'Riflesso',
 sndOn:'🔊 Audio: sì', sndOff:'🔇 Audio: no', sndHello:'L’audio è attivo. Tocca un muscolo, un nervo o una radice per ascoltarne la descrizione.',
 allBody:'Tutto il corpo', allBodyL:'tutto il corpo', micDenied:'Il microfono non è consentito qui; continuo con il tempo per pensare.',
 cmd:{next:'avanti|prossim|successiv|continua', again:'ancora|ripeti|di nuovo', stop:'stop|ferma|basta|fine', pause:'pausa'},
 stopw:'il lo la i gli le l un uno una di del della dei delle a al alla da in nel nella con su per e o radice radici nervo muscolo',
 qNerve:'Quale nervo innerva il muscolo {0}?', qAct:'Qual è l’azione del muscolo {0}?', qOri:'Dove origina il muscolo {0}?', qIns:'Dove si inserisce il muscolo {0}?', qRoots:'Da quali radici spinali è innervato il muscolo {0}?',
 thinkAns:'pensa alla risposta…', qRight:'Esatto!', qAlmost:'Quasi.', qWrong:'Non proprio.', theAns:'La risposta:',
 progress:'Hai completato {0} su {1}. Continuiamo.', doneSay:'Fine della sezione. Bravo!',
 start:'▶ Avvia', stop:'■ Ferma', stopped:'Fermato.', startSay:'Iniziamo: {0}, {1} muscoli.',
 quizIntro:'Ascolterai una domanda, avrai un po’ di tempo per rispondere ad alta voce e poi sentirai la risposta corretta.',
 noSR:'Questo browser non ha il riconoscimento vocale',
 intro:'Ruota il corpo, ingrandisci e scegli una radice. La radice si illumina dal midollo spinale al forame di uscita, segue il decorso del nervo, colora il suo dermatomero e accende i muscoli che innerva (miotomo). Tocca uno dei <b id="musCount">…</b> muscoli del vero modello anatomico per vedere il suo nervo, le sue radici e il movimento che compie.',
 rule1:`<h3>Dove esce ogni radice</h3>
        <ul>
          <li><span class="k">C1–C7</span>: <b>sopra</b> la vertebra con lo stesso numero</li>
          <li><span class="k">C8</span>: tra C7 e T1 (non ha una vertebra propria)</li>
          <li><span class="k">T1 e sotto</span>: <b>sotto</b> la vertebra con lo stesso numero</li>
        </ul>
        <p style="margin-top:8px">Per questo ci sono 7 vertebre cervicali ma 8 nervi cervicali. Totale: 31 paia (8 C, 12 T, 5 L, 5 S, 1 Co).</p>`,
 rule2:`<h3>Ernia del disco: quale radice viene compressa</h3>
        <ul>
          <li>Collo: C5–C6 → <span class="k">C6</span> · C6–C7 → <span class="k">C7</span></li>
          <li>Zona lombare: L4–L5 → <span class="k">L5</span> · L5–S1 → <span class="k">S1</span></li>
        </ul>
        <p style="margin-top:8px">Nel tratto lombare l’ernia abituale (posterolaterale) colpisce la radice che esce al livello <b>successivo</b>.</p>`,
 rule3:`<h3>I riflessi da ricordare</h3>
        <ul>
          <li><span class="k">S1–S2</span> «allaccio la scarpa» → achilleo</li>
          <li><span class="k">L3–L4</span> «calcio la porta» → rotuleo</li>
          <li><span class="k">C5–C6</span> «raccolgo i bastoncini» → bicipitale, brachioradiale</li>
          <li><span class="k">C7–C8</span> «li metto in fila» → tricipitale</li>
        </ul>`,
 rule4:`<h3>Punti di riferimento sulla pelle</h3>
        <ul>
          <li><span class="k">C4</span> apice della spalla · <span class="k">C6</span> pollice · <span class="k">C7</span> dito medio · <span class="k">C8</span> mignolo</li>
          <li><span class="k">T4</span> capezzoli · <span class="k">T6</span> xifoide · <span class="k">T10</span> ombelico · <span class="k">T12/L1</span> inguine</li>
          <li><span class="k">L4</span> malleolo mediale · <span class="k">L5</span> alluce · <span class="k">S1</span> quinto dito e tallone</li>
          <li><span class="k">S3–S5</span> zona «a sella» intorno all’ano</li>
        </ul>`,
 rule5:`<h3>Respiro e sfinteri</h3>
        <ul>
          <li><span class="k">C3, C4, C5</span> tengono vivo il diaframma (nervo frenico)</li>
          <li><span class="k">T1–T12</span> intercostali e addominali (tosse, espirazione forzata)</li>
          <li><span class="k">S2, S3, S4</span> vescica, intestino, erezione (nervo pudendo e nervi splancnici pelvici)</li>
          <li><span class="k">T1–L2</span> efferenza simpatica</li>
        </ul>`,
 rule6:`<h3>Scala della forza muscolare (MRC)</h3>
        <div class="mrc">
          <b>0</b><span>Nessuna contrazione</span>
          <b>1</b><span>Accenno di contrazione, nessun movimento</span>
          <b>2</b><span>Movimento senza gravità</span>
          <b>3</b><span>Movimento contro gravità</span>
          <b>4</b><span>Contro resistenza, ridotta</span>
          <b>5</b><span>Forza normale</span>
        </div>`,
 foot:'Materiale didattico. Dermatomeri e miotomi si sovrappongono e variano da persona a persona; le mappe sono schematiche e seguono i punti chiave della classificazione ASIA / ISNCSCI. Ossa, muscoli, pelle, vasi e organi provengono dal modello anatomico <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, con licenza <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> (preparazione delle mesh: Human Atlas / Dagno). Corpo femminile: organi dello Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0), pelle MakeHuman (CC0), tramite <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener">open-anatomy-3d</a> (CC BY 4.0), adattati a questo modello. Lo scheletro e i muscoli del corpo femminile sono quelli del modello maschile di riferimento. Le mesh sono state semplificate e dotate di uno scheletro di animazione; i muscoli assenti dal modello sono mostrati in modo schematico. Midollo e radici sono schematici. Ogni muscolo è di solito innervato da 2–3 radici; qui sono mostrate le principali. Abbreviazioni: C = cervicale, T = toracico, L = lombare, S = sacrale, Co = coccigeo.'
})
