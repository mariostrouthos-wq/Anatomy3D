({
 title:'Radici spinali in 3D', appTitle:'3D Anatomy Ultimate',
 ordName:(n,p)=>n+'º nervo spinale '+({C:'cervicale',T:'toracico',L:'lombare',S:'sacrale',Co:'coccigeo'})[p],
 exit:'Uscita:', exitLow:'uscita', prevRoot:'Radice precedente', nextRoot:'Radice successiva',
 lblMove:'Movimento principale · miotomo', lblMus:'Muscoli innervati', lblDerm:'Dermatomero · sensibilità', lblAsia:'Punto sensitivo chiave ASIA',
 lblNerves:'Nervi', lblReflex:'Riflesso', lblTest:'Come si esamina', lblNote:'Note cliniche',
 grpC:'Nervi cervicali', grpT:'Nervi toracici', grpL:'Nervi lombari', grpS:'Nervi sacrali', grpCo:'Nervo coccigeo',
 slow3d:'Il modello 3D è lento a caricarsi. Controlla la connessione o prova un altro browser; le schede e la tabella funzionano normalmente.',
 ld1:'Caricamento del modello anatomico (circa 2 MB)…', ld2:'Caricamento del modello anatomico…', ld3:'Preparazione di muscoli, ossa e pelle…', ld4:'Collegamento alle articolazioni…', ld5:'Dermatomeri…',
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
 tendonRe:'tendin', ldOrg:'Caricamento degli organi (circa 1,5 MB)…', orgErr:'Gli organi non si sono caricati: ',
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
 foot:'Materiale didattico. Dermatomeri e miotomi si sovrappongono e variano da persona a persona; le mappe sono schematiche e seguono i punti chiave della classificazione ASIA / ISNCSCI. Ossa, muscoli, pelle, vasi e organi provengono dal modello anatomico <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, con licenza <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> (preparazione delle mesh: Human Atlas / Dagno). Corpo femminile: organi dello Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0), pelle MakeHuman (CC0), tramite <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener">open-anatomy-3d</a> (CC BY 4.0), adattati a questo modello. Lo scheletro e i muscoli del corpo femminile sono quelli del modello maschile di riferimento. Le mesh sono state semplificate e dotate di uno scheletro di animazione; i muscoli assenti dal modello sono mostrati in modo schematico. Midollo e radici sono schematici. Ogni muscolo è di solito innervato da 2–3 radici; qui sono mostrate le principali. Abbreviazioni: C = cervicale, T = toracico, L = lombare, S = sacrale, Co = coccigeo.',
 lesBtn:'🩺 Lesione', lesTip:'Simulazione di lesione: nervo, radice o midollo spinale', lesH:'Simulazione di lesione', lesPick:'Lesione', lesExit:'Esci dalla simulazione',
 lesGrpUL:'Nervi dell’arto superiore', lesGrpLL:'Nervi dell’arto inferiore', lesGrpPl:'Plesso brachiale', lesGrpR:'Radici (radicolopatia)', lesGrpSC:'Midollo spinale (lesione completa)',
 lesErb:'Paralisi di Erb (tronco superiore, {0})', lesKlu:'Paralisi di Klumpke (tronco inferiore, {0})', lesBplAll:'Lesione completa del plesso brachiale ({0})',
 lesRootOpt:'Radicolopatia {0}', lesCordOpt:'Lesione al livello {0}',
 lesCause:'Causa frequente', lesSign:'Cosa si vede', lesRefl:'Riflessi', lesSens:'Sensibilità', lesPara:'Muscoli paralizzati', lesWeak:'Muscoli deboli',
 lgPara:'paralisi', lgWeak:'debolezza', lgNumb:'ipoestesia', lesNone:'nessuno',
 lesSide:'La lesione è mostrata sul lato sinistro del paziente; il destro resta normale per il confronto.',
 lesNoSens:'Nessun disturbo sensitivo (nervo motorio).', lesReflNone:'Nessun riflesso principale cambia.',
 lesRootCause:'Di solito un’ernia del disco intervertebrale {0}.', lesRootSign:'Debolezza in: {0}.', lesRootSens:'Formicolio e dolore irradiato nel dermatomero {0}: {1}.', lesRootRefl:'Ridotto: {0}.',
 lesRootNote:'Nella radicolopatia i muscoli si indeboliscono ma raramente si paralizzano, perché ogni muscolo riceve 2–3 radici.',
 lesCordCause:'Incidente stradale, caduta, tuffo in acqua bassa o trauma sportivo.', lesTetra:'Tetraplegia', lesParapl:'Paraplegia',
 lesCordSign:'{0}: paralisi sotto {1} su entrambi i lati; perdita del controllo di vescica e intestino.',
 lesCordDia:'Il diaframma (C3–C5) è debole: rischio di insufficienza respiratoria.', lesCordAD:'Rischio di disreflessia autonomica (lesione a T6 o più in alto).',
 lesCordRefl:'All’inizio assenti sotto la lesione (shock spinale); dopo giorni o settimane vivaci, con clono e segno di Babinski positivo.',
 lesCordSens:'Nessuna sensibilità sotto il dermatomero {0}, neppure intorno all’ano (S4–S5).',
 lesNow:'muscoli paralizzati: {0} · deboli: {1}', lesNumbNow:'blu: ipoestesia',
 les:{
  ax:['Frattura del collo chirurgico dell’omero o lussazione della spalla.','Debolezza dell’abduzione della spalla, atrofia del deltoide (spalla «squadrata»).','Ipoestesia sul lato esterno della spalla, sopra il deltoide.',''],
  mc:['Raramente isolata; trauma o stiramento nell’ascella.','Debolezza della flessione del gomito e della supinazione (bicipite, brachiale).','Ipoestesia sul lato esterno dell’avambraccio.','Riflesso bicipitale: ridotto.'],
  med:['Lesione alta: frattura sovracondiloidea o trauma al gomito. Nella sindrome del tunnel carpale sono colpiti solo i muscoli tenari e le dita.','«Mano benedicente» quando prova a chiudere il pugno; non oppone il pollice («mano scimmiesca»), atrofia tenare.','Ipoestesia sul lato palmare di pollice, indice, medio e metà dell’anulare.',''],
  uln:['Trauma o compressione dietro l’epicondilo mediale (sindrome del tunnel cubitale).','Mano ad artiglio ulnare di anulare e mignolo; non apre né chiude le dita; segno di Froment positivo.','Ipoestesia del mignolo e di metà dell’anulare.',''],
  rad:['Lesione alta: compressione nell’ascella (stampella) o frattura dell’omero.','Mano cadente (polso e dita); debolezza dell’estensione del gomito.','Ipoestesia sul dorso della mano vicino al pollice e sul retro del braccio e dell’avambraccio.','Riflessi tricipitale e brachioradiale: ridotti.'],
  pin:['Intrappolamento nel supinatore (arcata di Frohse) o frattura del capitello radiale.','Dita cadenti senza polso cadente; il polso devia verso il radio in estensione.','',''],
  lth:['Trauma alla parete laterale del torace, mastectomia o zaino pesante.','Scapola alata (il margine mediale si solleva) spingendo contro il muro; difficoltà ad alzare il braccio sopra la testa.','',''],
  ssc:['Compressione all’incisura scapolare (cisti, trazione, pallavolisti).','Debolezza all’inizio dell’abduzione e nella rotazione esterna; atrofia di sovraspinato e sottospinato.','',''],
  dsc:['Rara; intrappolamento nello scaleno medio.','Debolezza dei romboidi e dell’elevatore della scapola; lieve scapola alata.','',''],
  tdo:['Trauma o intervento nell’ascella.','Debolezza dell’estensione, adduzione e rotazione interna della spalla (gran dorsale).','',''],
  phr:['Tumore del mediastino, chirurgia toracica o lesione cervicale.','Paralisi dell’emidiaframma: sollevato alla radiografia, movimento paradosso, dispnea da sdraiato.','',''],
  fem:['Ematoma dell’ileopsoas, chirurgia dell’anca o del bacino.','Debolezza dell’estensione del ginocchio (quadricipite); il ginocchio cede camminando, difficoltà sulle scale.','Ipoestesia sulla parte anteriore della coscia e sul lato mediale della gamba (nervo safeno).','Riflesso rotuleo: ridotto o assente.'],
  obt:['Parto difficile, chirurgia o frattura del bacino.','Debolezza dell’adduzione della coscia; cammina con la gamba ruotata verso l’esterno.','Ipoestesia in una piccola area sul lato mediale della coscia.','Riflesso adduttorio: ridotto.'],
  sgl:['Iniezione glutea nel punto sbagliato o chirurgia dell’anca.','Segno di Trendelenburg positivo: il bacino cade verso il lato sano quando sta in piedi sulla gamba colpita.','',''],
  igl:['Chirurgia dell’anca per via posteriore.','Debolezza del grande gluteo: difficoltà a salire le scale e ad alzarsi dalla sedia.','',''],
  sci:['Lussazione posteriore dell’anca, frattura dell’acetabolo o iniezione glutea.','Debolezza della flessione del ginocchio e di tutti i muscoli sotto il ginocchio: piede cadente.','Ipoestesia sotto il ginocchio, tranne il lato mediale della gamba.','Riflesso achilleo: ridotto o assente.'],
  tib:['Trauma nella fossa poplitea; distalmente, sindrome del tunnel tarsale.','Debolezza della flessione plantare e dell’inversione; non sta sulle punte.','Ipoestesia della pianta e del tallone.','Riflesso achilleo: ridotto.'],
  cpn:['Compressione al collo del perone (gambe accavallate, gesso, frattura).','Piede cadente con andatura steppante; debolezza della dorsiflessione e dell’eversione.','Ipoestesia sul lato esterno della gamba e sul dorso del piede.','Il riflesso achilleo resta normale.'],
  dpn:['Sindrome compartimentale anteriore della gamba.','Piede cadente; l’eversione è conservata.','Ipoestesia solo tra alluce e secondo dito.',''],
  spn:['Trauma o sindrome compartimentale laterale della gamba.','Debolezza dell’eversione del piede.','Ipoestesia sul dorso del piede.',''],
  bpl:['Trazione grave (incidente in moto) o avulsione delle radici dal midollo.','Braccio flaccido e paralizzato; se T1 è avulsa, sindrome di Horner (ptosi, miosi).','Nessuna sensibilità su quasi tutto il braccio.','Riflessi bicipitale, brachioradiale e tricipitale: assenti.'],
  erb:['Parto difficile (distocia di spalla) o caduta sulla spalla.','Posizione del «cameriere che chiede la mancia»: spalla addotta e ruotata internamente, gomito esteso, avambraccio pronato.','Ipoestesia sul lato esterno del braccio e dell’avambraccio.','Riflessi bicipitale e brachioradiale: ridotti.'],
  klu:['Brusca trazione del braccio verso l’alto (parto, aggrapparsi cadendo) o tumore di Pancoast.','Mano ad artiglio di tutte le dita, atrofia dei piccoli muscoli della mano, spesso sindrome di Horner.','Ipoestesia sul lato mediale dell’avambraccio e della mano.','Riflesso dei flessori delle dita: ridotto.']
 },
 lesTabSim:'Simulazione', lesTabCase:'Casi clinici', casePt:'Il paziente', caseQ:'Dov’è la lesione?', caseHint:'scegli una risposta nella scheda',
 caseN:'Caso {0} di {1}', caseScore:'Corrette: {0} su {1}', caseWrong:'No. Corretta: {0}.', caseNext:'Caso successivo ▶',
 cases:[
  ['Un’anziana usa stampelle che premono sull’ascella. Non riesce a estendere gomito, polso e dita e ha ipoestesia sul dorso della mano vicino al pollice.','Mano cadente con tricipite debole significa che il nervo radiale è leso in alto, nell’ascella, prima dei rami per il tricipite.'],
  ['Donna con frattura sovracondiloidea. Quando chiude il pugno, indice e medio restano estesi. Ha ipoestesia sul palmo dal pollice al medio.','La «mano benedicente» e l’ipoestesia delle 3½ dita laterali indicano il nervo mediano.'],
  ['Si appoggia sui gomiti alla scrivania tutto il giorno. Anulare e mignolo si piegano ad artiglio, non trattiene un foglio tra pollice e indice e il mignolo è addormentato.','Ipoestesia solo in 1½ dita, senza ipoestesia dell’avambraccio: nervo ulnare. La radice C8 colpirebbe anche il lato mediale dell’avambraccio.'],
  ['Dopo una lussazione della spalla non riesce ad alzare il braccio di lato. Ha ipoestesia in una piccola area sul lato esterno della spalla.','Il nervo ascellare gira intorno al collo chirurgico dell’omero. La piccola area addormentata sopra il deltoide è la chiave.'],
  ['Dopo una mastectomia, la scapola si stacca dalla parete toracica quando spinge contro il muro. Non c’è ipoestesia.','Scapola alata senza disturbi sensitivi: nervo toracico lungo, che innerva il dentato anteriore.'],
  ['Neonato dopo un parto difficile. Il braccio pende ruotato internamente, con il gomito esteso e il palmo rivolto indietro.','La posizione del «cameriere che chiede la mancia» indica il tronco superiore del plesso brachiale (C5–C6).'],
  ['Si è aggrappato a un ramo cadendo. Ora tutte le dita sono ad artiglio, il lato mediale dell’avambraccio è addormentato e la palpebra è abbassata dallo stesso lato.','Artiglio di tutte le dita e sindrome di Horner: tronco inferiore (C8–T1).'],
  ['Dolore cervicale che scende fino al pollice. Debolezza della flessione del gomito e dell’estensione del polso; riflesso brachioradiale ridotto.','Dolore cervicale, pollice addormentato e riflesso brachioradiale ridotto: radice C6 (disco C5–C6).'],
  ['Dolore cervicale che scende fino al dito medio. Tricipite debole e riflesso tricipitale ridotto.','Dito medio, tricipite e riflesso tricipitale: radice C7, la radicolopatia cervicale più frequente.'],
  ['Dopo ore a gambe accavallate, trascina le dita del piede e alza molto il ginocchio per camminare. Ha ipoestesia sul dorso del piede. Il riflesso achilleo è normale e l’inversione del piede è forte.','Piede cadente con inversione forte (tibiale posteriore, nervo tibiale) indica il nervo peroneo comune e non la radice L5.'],
  ['Lombalgia che scende sul lato esterno della gamba fino all’alluce. Estensione dell’alluce debole e abduzione dell’anca debole; riflessi normali.','Anche l’abduzione dell’anca (glutei) è debole: la lesione è sulla radice L5, non sul nervo peroneo.'],
  ['Lombalgia che scende dietro il polpaccio fino al bordo esterno della pianta. Non sta sulle punte; il riflesso achilleo è assente.','Lombalgia, ipoestesia del bordo esterno della pianta e riflesso achilleo assente: radice S1 (disco L5–S1).'],
  ['Lombalgia che scende sul lato mediale della gamba. Debolezza dell’estensione del ginocchio e della dorsiflessione del piede; riflesso rotuleo ridotto.','Riflesso rotuleo ridotto con tibiale anteriore debole e lombalgia: radice L4. Il nervo femorale non innerva il tibiale anteriore.'],
  ['Dopo un cateterismo all’inguine (ematoma), il ginocchio cede camminando e la parte anteriore della coscia è addormentata. Il riflesso rotuleo è assente. Niente mal di schiena.','Coscia anteriore addormentata, quadricipite debole e nessuna lombalgia dopo una procedura all’inguine: nervo femorale.'],
  ['Dopo un’iniezione nel gluteo, quando sta sulla gamba sinistra il bacino cade verso destra.','Il segno di Trendelenburg indica medio e piccolo gluteo deboli: nervo gluteo superiore.'],
  ['Si è tuffato in acqua bassa. Flette i gomiti e solleva i polsi, ma non estende i gomiti e non muove né le dita né le gambe. Sente fino al pollice, non più giù.','Bicipite ed estensori del polso funzionano, il tricipite no: l’ultimo livello normale è C6.'],
  ['È caduta da una scala. Muove normalmente le braccia ma per niente le gambe e non sente nulla sotto l’ombelico.','L’ombelico è il dermatomero T10: lesione al livello T10.']
 ],
 pracBtn:'🩺 Esercizio', pracTip:'Esercizio clinico: simulazione di lesioni, casi clinici e quiz in 3D', pracH:'Esercizio clinico',
 qzTab:'Trovalo in 3D', qzAsk:'Indica il muscolo: {0}', qzHint:'Toccalo sul modello; ruota il corpo se serve.', qzReg:'Regione', qzN:'Domanda {0}',
 qzRight:'Giusto! Questo è il muscolo «{0}».', qzNo:'No, questo è il muscolo «{0}».', qzShowMe:'Mostramelo', qzShown:'Il muscolo «{0}» è quello illuminato.', qzNext:'Muscolo successivo ▶', qzNone:'Non ci sono muscoli in questa regione.',
 prgH:'📈 I miei progressi', prgOk:'Corrette', prgLearnt:'Imparati', prgSolved:'Risolti', prgDue:'Da ripassare ora: {0}', prgWrongOnly:'Solo quelli che ho sbagliato',
 prgNoWrong:'Non hai errori da ripassare. Bravo!', prgReset:'Azzera i progressi', prgSure:'Sicuro? Tocca di nuovo per azzerare',
 prgNote:'Ciò che sbagli torna presto; ciò che sai torna dopo 1, 3 e 7 giorni. Un muscolo è «imparato» quando lo trovi giusto due volte di fila. I progressi restano su questo dispositivo.',
 linkTip:'Copia un link a ciò che stai guardando', linkCopied:'link copiato',
boneL:"Osso",
jointL:"Articolazione",
tapBone:"Tocca per il nome dell’osso e dell’articolazione",
bVert:"Vertebra {0}",
bRib:"{0}ª costa",
bCost:"{0}° cartilagine costale",
bMc:"{0}° metacarpo",
bMt:"{0}° metatarso",
bPh:"Falange {0} {1}",
bTooth:"{0} ({1})",
bDisc:"Disco intervertebrale sotto {0}",
bWords:{"proximal": "prossimale", "middle": "media", "distal": "distale", "upper": "mascella", "lower": "mandibola", "thumb": "del pollice", "index finger": "dell’indice", "middle finger": "del medio", "ring finger": "dell’anulare", "little finger": "del mignolo", "big toe": "dell’alluce", "second toe": "del 2° dito del piede", "third toe": "del 3° dito del piede", "fourth toe": "del 4° dito del piede", "little toe": "del 5° dito del piede", "central secondary incisor": "Incisivo centrale", "lateral secondary incisor": "Incisivo laterale", "secondary canine": "Canino", "first secondary premolar": "Primo premolare", "second secondary premolar": "Secondo premolare", "first secondary molar": "Primo molare", "second secondary molar": "Secondo molare"},
bones:{"arytenoid cartilage": "Cartilagine aritenoidea", "atlas": "Atlante (C1)", "axis": "Epistrofeo (C2)", "body of sternum": "Corpo dello sterno", "calcaneal tendon": "Tendine d’Achille (calcaneale)", "calcaneus": "Calcagno", "capitate": "Capitato", "clavicle": "Clavicola", "corniculate cartilage": "Cartilagine corniculata", "cricoid cartilage": "Cartilagine cricoidea", "cuboid bone": "Cuboide", "cuneiform cartilage": "Cartilagine cuneiforme", "ethmoid": "Etmoide", "femur": "Femore", "fibula": "Perone (fibula)", "frontal bone": "Osso frontale", "gingiva of lower jaw": "Gengiva inferiore", "gingiva of upper jaw": "Gengiva superiore", "hamate": "Uncinato", "hip bone": "Osso dell’anca (ileo, ischio, pube)", "humerus": "Omero", "hyoid bone": "Osso ioide", "iliotibial tract": "Tratto ileotibiale", "intermediate cuneiform bone": "Cuneiforme intermedio", "interosseous membrane of forearm": "Membrana interossea dell’avambraccio", "interosseous membrane of leg": "Membrana interossea della gamba", "intervertebral disk": "Disco intervertebrale", "lateral cuneiform bone": "Cuneiforme laterale", "lunate": "Semilunare", "major alar cartilage": "Cartilagine alare maggiore", "mandible": "Mandibola", "manubrium": "Manubrio dello sterno", "maxilla": "Mascella", "medial cuneiform bone": "Cuneiforme mediale", "nasal bone": "Osso nasale", "navicular bone of foot": "Navicolare (piede)", "occipital bone": "Osso occipitale", "palatine bone": "Osso palatino", "parietal bone": "Osso parietale", "patella": "Rotula", "pisiform": "Pisiforme", "radius": "Radio", "sacrum": "Sacro", "scaphoid": "Scafoide (mano)", "scapula": "Scapola", "sesamoid bone of foot": "Osso sesamoide del piede", "sphenoid bone": "Sfenoide", "talus": "Astragalo (talo)", "temporal bone": "Osso temporale", "thyroid cartilage": "Cartilagine tiroidea", "tibia": "Tibia", "trapezium": "Trapezio", "trapezoid": "Trapezoide", "triquetral": "Piramidale", "ulna": "Ulna", "vomer": "Vomere", "xiphoid process": "Processo xifoideo", "zygomatic bone": "Osso zigomatico"},
joints:{"sho": "Articolazione della spalla (glenomerale)", "elb": "Articolazione del gomito", "wri": "Articolazione del polso (radiocarpica)", "hip": "Articolazione dell’anca", "kne": "Articolazione del ginocchio", "pf": "Articolazione femoro-rotulea", "ank": "Articolazione della caviglia (tibiotarsica)", "ac": "Articolazione acromioclavicolare", "sc": "Articolazione sternoclavicolare", "si": "Articolazione sacroiliaca", "sym": "Sinfisi pubica", "tmj": "Articolazione temporomandibolare", "ao": "Articolazione atlanto-occipitale", "aa": "Articolazione atlanto-assiale"},
 bvBtn:"🦴 Mostra sull’osso",
 bvBack:"↩ Vista normale",
 npRoute:"Percorso",
 plx:{"UT": "Tronco superiore", "MT": "Tronco medio", "LT": "Tronco inferiore", "LC": "Fascicolo laterale", "PC": "Fascicolo posteriore", "MC": "Fascicolo mediale", "L": "Plesso lombare", "LST": "Tronco lombosacrale", "SCI": "Plesso sacrale"},
 npMus:"i suoi muscoli, nell’ordine in cui li raggiunge il segnale",
 romBtn:"📐 Escursione articolare",
 romH:"Escursione articolare",
 romPick:"Movimento",
 romNorm:"Escursione normale (AAOS)",
 romMus:"Muscoli al lavoro (motori principali)",
 romFrom:"da {0}°",
 romPlay:"▶ Avvia",
 romStop:"⏸ Ferma",
 romAngle:"Angolo in gradi",
 romSrc:"Escursione normale: AAOS (Greene e Heckman, 1994). Muscoli: Kendall, Neumann, Moore. Il modello muove solo l’articolazione scelta, sul lato sinistro. I muscoli segnati «da …°» entrano in azione quando l’angolo ci arriva.",
 romJ:{"sh": "Spalla", "el": "Gomito", "fa": "Avambraccio", "wr": "Polso", "hip": "Anca", "kn": "Ginocchio", "an": "Caviglia e piede", "neck": "Rachide cervicale", "trunk": "Rachide toraco-lombare"},
 romPhH:"Fasi (Kapandji)",
 romPh:{"f1": "Flessione nella gleno-omerale: deltoide anteriore, coracobrachiale, capo clavicolare del grande pettorale.", "f2": "La scapola ruota verso l’alto: trapezio e dentato anteriore.", "f3": "La colonna aiuta: aumento della lordosi lombare (erettori spinali).", "a1": "Abduzione nella gleno-omerale: deltoide e sovraspinato (il sovraspinato soprattutto all’inizio).", "a2": "La scapola ruota verso l’alto: trapezio e dentato anteriore. L’omero ruota all’esterno perché il trochite passi sotto l’acromion.", "a3": "La colonna si inclina dal lato opposto (erettori del lato opposto). Con entrambe le braccia in alto: aumento della lordosi lombare."},
 romM:{"flex": "Flessione", "ext": "Estensione", "extf": "Estensione (da flessione completa)", "abd": "Abduzione", "add": "Adduzione", "er": "Rotazione esterna", "ir": "Rotazione interna", "pron": "Pronazione", "sup": "Supinazione", "rd": "Deviazione radiale", "ud": "Deviazione ulnare", "df": "Dorsiflessione", "pf": "Flessione plantare", "inv": "Inversione", "ev": "Eversione", "lat": "Flessione laterale", "rot": "Rotazione", "hab": "Abduzione orizzontale", "had": "Adduzione orizzontale"},
 romN:{"shFlex": "Le fasi seguono lo schema classico di Kapandji: in realtà la scapola inizia a ruotare prima e le fasi si sovrappongono. Nel modello si muove solo il braccio.", "shAbd": "Il sovraspinato conta soprattutto nei primi ~15°; il deltoide lavora in tutta l’escursione. Le fasi seguono lo schema classico di Kapandji: in realtà la scapola inizia a ruotare già da circa 30° (ritmo scapolo-omerale di circa 2:1). Nel modello si muove solo il braccio.", "shRot": "Qui il braccio è lungo il fianco con il gomito a 90°. Nella goniometria la spalla è di solito abdotta a 90°.", "faMid": "Gomito a 90°. Il punto di partenza (0°) è la posizione intermedia, con il pollice in alto. Il modello non può ruotare l’avambraccio, quindi qui si illuminano solo i muscoli.", "fromFlex": "Parte dalla flessione completa e torna a 0°, per mostrare quali muscoli fanno l’estensione.", "hipFlex": "Con il ginocchio flesso: a ginocchio esteso gli ischiocrurali limitano la flessione a circa 90°.", "hipAdd": "Nella misurazione l’altro arto viene spostato per non ostacolare.", "knFlex": "Il popliteo «sblocca» il ginocchio all’inizio della flessione.", "latIpsi": "Lavorano soprattutto i muscoli del lato verso cui ci si piega.", "neckRot": "Rotazione verso un lato: sternocleidomastoideo del lato opposto e splenio dello stesso lato.", "trRot": "Rotazione verso un lato: obliquo esterno del lato opposto insieme all’obliquo interno dello stesso lato.", "shHor": "Partenza (0°): spalla abdotta a 90°, braccio di lato. La scapola si avvicina alla colonna (trapezio, romboidi) o se ne allontana (dentato anteriore)."},
 prnBtn:"🖨️ Schede",
 prnH:"Schede da stampare o salvare in PDF",
 prnIntro:"Scegli cosa ti serve. Ogni scheda è una pagina A4, nella lingua che hai scelto.",
 prnDerm:"Dermatomeri",
 prnMyo:"Miotomeri e riflessi",
 prnNerv:"Nervi periferici",
 prnNerve:"Nervo · radici",
 prnGo:"🖨️ Stampa o PDF",
 prnHint:"Per un PDF scegli «Salva come PDF» nella finestra di stampa (su iPhone: Condividi → Stampa, poi allarga l’anteprima con due dita).",
 prnFront:"Vista anteriore",
 prnBack:"Vista posteriore",
 prnTable:"aree e punti chiave",
 prnDermNote:"I punti sono i punti sensitivi chiave ISNCSCI (ASIA). I dermatomeri si sovrappongono e variano da persona a persona; la mappa è schematica. Il viso è innervato dal nervo trigemino.",
 prnNervNote:"Muscoli di ogni nervo, compresi i suoi rami. Le aree sensitive sono schematiche.",
 prnFoot:"3D Anatomy Ultimate · mariostrouthos-wq.github.io/Anatomy3D · Materiale didattico; non sostituisce l’esame clinico. Fonti: ISNCSCI 2019, Moore, Gray’s.",
 romMusH:"Movimenti ed escursione in gradi (AAOS) · tocca per vederlo",
 own:"© 2026 Mario Strouthos. Tutti i diritti riservati. Il codice, i testi, le domande, i casi clinici, il design e il logo appartengono all’autore; è vietata la copia o la ripubblicazione senza permesso scritto. I modelli anatomici e le librerie di terzi (three.js, three-mesh-bvh: MIT) mantengono le proprie licenze, indicate sopra. <a href=\"privacy.html\" target=\"_blank\" rel=\"noopener\">Informativa sulla privacy</a>",
 fsOn:"3D grande a schermo intero",
 fsOff:"Esci da schermo intero",
 detShow:"Mostra il pannello informazioni",
 detHide:"Nascondi il pannello informazioni (3D più grande)",
 shMore:"Più dettagli (trascina o tocca)",
 shLess:"Riduci i dettagli (trascina o tocca)",
 f3dTip:"👁 nasconde i pulsanti (o tocca un punto vuoto). Tocca ovunque per farli riapparire. ✕ per uscire.",
 uiHide:"Nascondi i pulsanti"
})
