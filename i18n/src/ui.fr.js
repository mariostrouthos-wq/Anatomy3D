({
 title:'Racines spinales en 3D', appTitle:'3D Anatomy Ultimate',
 ordName:(n,p)=>n+(n==1?'er':'e')+' nerf spinal '+({C:'cervical',T:'thoracique',L:'lombaire',S:'sacré',Co:'coccygien'})[p],
 exit:'Sortie :', exitLow:'sortie', prevRoot:'Racine précédente', nextRoot:'Racine suivante',
 lblMove:'Mouvement principal · myotome', lblMus:'Muscles innervés', lblDerm:'Dermatome · sensibilité', lblAsia:'Point sensitif clé ASIA',
 lblNerves:'Nerfs', lblReflex:'Réflexe', lblTest:'Comment l’examiner', lblNote:'Notes cliniques',
 grpC:'Nerfs cervicaux', grpT:'Nerfs thoraciques', grpL:'Nerfs lombaires', grpS:'Nerfs sacrés', grpCo:'Nerf coccygien',
 slow3d:'Le modèle 3D met du temps à se charger. Vérifiez la connexion ou essayez un autre navigateur ; les fiches et le tableau fonctionnent normalement.',
 ld1:'Chargement du modèle anatomique (environ 2 Mo)…', ld2:'Chargement du modèle anatomique…', ld3:'Préparation des muscles, des os et de la peau…', ld4:'Liaison avec les articulations…', ld5:'Dermatomes…',
 asiaPt:'Point ASIA', origin:'Origine', insertion:'Terminaison',
 tendIns:'Tendon terminal du muscle « {0} »', tendOri:'Tendon d’origine du muscle « {0} »',
 phStart:'Position de départ', phMove:'▶ L’action du muscle', phBack:'Retour', phNeutral:'Position neutre',
 myoLbl:'Myotome · touchez pour voir le mouvement en 3D', myoKey:'Muscle clé ISNCSCI (cotation 0–5)',
 myoNote:'Les myotomes se chevauchent : chaque muscle reçoit en général 2–3 racines. L’examen ISNCSCI teste 10 muscles clés (C5–T1, L2–S1) sur une échelle de 0 à 5 et 28 points sensitifs au tact léger et à la piqûre (0–2).',
 myotome:'Myotome', keyMus:'muscle clé ISNCSCI', myoLit:'{0} muscles de cette racine sont mis en évidence',
 left:'gauche', right:'droite', schem:'forme schématique', belongsL:'appartient au muscle', belongsU:'Appartient au muscle',
 noAnim:'le mouvement de ce muscle n’est pas simulé ici (face, œil, larynx, langue, petits mouvements des orteils)',
 roots:'Racines', innervates:'Innerve {0} muscles', andOthersN:'et {0} autres (mis en évidence sur le modèle)', andMore:'et d’autres',
 sensory:'nerf sensitif, sans muscles', nervHint:'Seuls les muscles de ce nerf sont affichés ; touchez-en un pour voir son mouvement, ou ✕ pour tous les muscles',
 tendonRe:'tendon', ldOrg:'Chargement des organes (environ 1,5 Mo)…', orgErr:'Les organes ne se sont pas chargés : ',
 schemTip:'Forme schématique : ce muscle n’existe pas dans BodyParts3D', tapMove:'Touchez pour voir le mouvement', tapNerve:'Touchez pour allumer les muscles qu’il innerve', tapSel:'Touchez pour sélectionner',
 spRootL:'racine spinale', dermL:'dermatome', face:'<b>Visage</b> : innervé par le nerf trijumeau (V), pas par une racine spinale', beneath:'En dessous :',
 loading:'Chargement…', female:'♀ Femme', male:'♂ Homme', femBody:'Corps féminin',
 femDesc:'peau, seins, utérus, ovaires, trompes utérines et vagin (ouvrez « Appareil urinaire et génital »). Le squelette et les muscles sont ceux du modèle masculin de référence.',
 femErr:'Le modèle féminin ne s’est pas chargé : ', surfNow:'En surface maintenant',
 axH:'à {0} cm du sol', axVert:'environ au niveau de la vertèbre {0}', axSac:'environ au niveau du sacrum',
 midline:'sur la ligne médiane', leftMm:'{0} mm à gauche', rightMm:'{0} mm à droite', frontMm:'{0} mm en avant', backMm:'{0} mm en arrière', musCut:'Muscles dans la coupe',
 noVoice:'Cet appareil n’a pas de voix française. Android : Paramètres › Accessibilité › Synthèse vocale › Google › installer « Français ». iPhone : Réglages › Accessibilité › Contenu énoncé › Voix › Français.',
 noTTS:'Ce navigateur ne prend pas en charge la lecture à voix haute.', voiceTest:'Bonjour. Voici comment sonne cette voix.',
 and:'et', to:'à', rootsLbl:'Racines', rootLbl:'Racine', spinalRoot:'Racine spinale',
 frac:{'1/2':'la moitié','1/3':'un tiers','2/3':'deux tiers','1/4':'un quart','3/4':'trois quarts'},
 clRange:'de {0} à {1} degrés', clDeg:'{0} degrés', or:'ou',
 spAct:'Action', spNerve:'Nerf', spMove:'Mouvement principal', spDerm:'Dermatome', spReflex:'Réflexe',
 sndOn:'🔊 Son : oui', sndOff:'🔇 Son : non', sndHello:'Le son est activé. Touchez un muscle, un nerf ou une racine pour entendre sa description.',
 allBody:'Tout le corps', allBodyL:'tout le corps', micDenied:'Le micro n’est pas autorisé ici ; je continue avec un temps de réflexion.',
 cmd:{next:'suivant|continue|passe', again:'encore|repete|recommence', stop:'stop|arrete|fin|termine', pause:'pause'},
 stopw:'le la les l un une des de du d au aux a en et ou avec par pour sur dans racine racines nerf muscle',
 qNerve:'Quel nerf innerve le muscle {0} ?', qAct:'Quelle est l’action du muscle {0} ?', qOri:'Quelle est l’origine du muscle {0} ?', qIns:'Quelle est la terminaison du muscle {0} ?', qRoots:'Quelles racines spinales innervent le muscle {0} ?',
 thinkAns:'réfléchissez à la réponse…', qRight:'Exact !', qAlmost:'Presque.', qWrong:'Pas tout à fait.', theAns:'La réponse :',
 progress:'Vous avez terminé {0} sur {1}. On continue.', doneSay:'Fin de la section. Bravo !',
 start:'▶ Démarrer', stop:'■ Arrêter', stopped:'Arrêté.', startSay:'C’est parti : {0}, {1} muscles.',
 quizIntro:'Vous entendrez une question, vous aurez un peu de temps pour répondre à voix haute, puis vous entendrez la bonne réponse.',
 noSR:'Ce navigateur n’a pas de reconnaissance vocale',
 intro:'Faites pivoter le corps, zoomez et choisissez une racine. La racine s’allume depuis la moelle spinale jusqu’au foramen de sortie, suit le trajet du nerf, colore son dermatome et allume les muscles qu’elle innerve (myotome). Touchez l’un des <b id="musCount">…</b> muscles du véritable modèle anatomique pour voir son nerf, ses racines et le mouvement qu’il réalise.',
 rule1:`<h3>Où sort chaque racine</h3>
        <ul>
          <li><span class="k">C1–C7</span> : <b>au-dessus</b> de la vertèbre de même numéro</li>
          <li><span class="k">C8</span> : entre C7 et T1 (elle n’a pas de vertèbre propre)</li>
          <li><span class="k">T1 et en dessous</span> : <b>sous</b> la vertèbre de même numéro</li>
        </ul>
        <p style="margin-top:8px">C’est pourquoi il y a 7 vertèbres cervicales mais 8 nerfs cervicaux. Total : 31 paires (8 C, 12 T, 5 L, 5 S, 1 Co).</p>`,
 rule2:`<h3>Hernie discale : quelle racine est comprimée</h3>
        <ul>
          <li>Cou : C5–C6 → <span class="k">C6</span> · C6–C7 → <span class="k">C7</span></li>
          <li>Bas du dos : L4–L5 → <span class="k">L5</span> · L5–S1 → <span class="k">S1</span></li>
        </ul>
        <p style="margin-top:8px">Au niveau lombaire, la hernie habituelle (postéro-latérale) touche la racine qui sort au niveau <b>suivant</b>.</p>`,
 rule3:`<h3>Les réflexes en un coup d’œil</h3>
        <ul>
          <li><span class="k">S1–S2</span> « je lace ma chaussure » → achilléen</li>
          <li><span class="k">L3–L4</span> « je donne un coup de pied dans la porte » → rotulien</li>
          <li><span class="k">C5–C6</span> « je ramasse des bâtonnets » → bicipital, stylo-radial</li>
          <li><span class="k">C7–C8</span> « je les range bien droits » → tricipital</li>
        </ul>`,
 rule4:`<h3>Repères cutanés</h3>
        <ul>
          <li><span class="k">C4</span> moignon de l’épaule · <span class="k">C6</span> pouce · <span class="k">C7</span> majeur · <span class="k">C8</span> auriculaire</li>
          <li><span class="k">T4</span> mamelons · <span class="k">T6</span> xiphoïde · <span class="k">T10</span> ombilic · <span class="k">T12/L1</span> aine</li>
          <li><span class="k">L4</span> malléole médiale · <span class="k">L5</span> gros orteil · <span class="k">S1</span> petit orteil et talon</li>
          <li><span class="k">S3–S5</span> zone « en selle » autour de l’anus</li>
        </ul>`,
 rule5:`<h3>Respiration et sphincters</h3>
        <ul>
          <li><span class="k">C3, C4, C5</span> font vivre le diaphragme (nerf phrénique)</li>
          <li><span class="k">T1–T12</span> intercostaux et abdominaux (toux, expiration forcée)</li>
          <li><span class="k">S2, S3, S4</span> vessie, intestin, érection (nerf pudendal et nerfs splanchniques pelviens)</li>
          <li><span class="k">T1–L2</span> sortie sympathique</li>
        </ul>`,
 rule6:`<h3>Cotation de la force musculaire (MRC)</h3>
        <div class="mrc">
          <b>0</b><span>Aucune contraction</span>
          <b>1</b><span>Ébauche de contraction, aucun mouvement</span>
          <b>2</b><span>Mouvement sans pesanteur</span>
          <b>3</b><span>Mouvement contre la pesanteur</span>
          <b>4</b><span>Contre résistance, diminuée</span>
          <b>5</b><span>Force normale</span>
        </div>`,
 foot:'Matériel pédagogique. Les dermatomes et les myotomes se chevauchent et varient d’une personne à l’autre ; les cartes sont schématiques et suivent les points clés de la classification ASIA / ISNCSCI. Les os, muscles, peau, vaisseaux et organes proviennent du modèle anatomique <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, sous licence <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> (préparation des maillages : Human Atlas / Dagno). Corps féminin : organes du Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0), peau MakeHuman (CC0), via <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener">open-anatomy-3d</a> (CC BY 4.0), adaptés à ce modèle. Le squelette et les muscles du corps féminin sont ceux du modèle masculin de référence. Les maillages ont été simplifiés et dotés d’un squelette d’animation ; les muscles absents du modèle sont représentés de façon schématique. La moelle et les racines sont schématiques. Chaque muscle est en général innervé par 2–3 racines ; les principales sont montrées ici. Abréviations : C = cervical, T = thoracique, L = lombaire, S = sacré, Co = coccygien.',
 lesBtn:'🩺 Lésion', lesTip:'Simulation de lésion : nerf, racine ou moelle épinière', lesH:'Simulation de lésion', lesPick:'Lésion', lesExit:'Quitter la simulation',
 lesGrpUL:'Nerfs du membre supérieur', lesGrpLL:'Nerfs du membre inférieur', lesGrpPl:'Plexus brachial', lesGrpR:'Racines (radiculopathie)', lesGrpSC:'Moelle épinière (lésion complète)',
 lesErb:'Paralysie d’Erb (tronc supérieur, {0})', lesKlu:'Paralysie de Klumpke (tronc inférieur, {0})', lesBplAll:'Lésion complète du plexus brachial ({0})',
 lesRootOpt:'Radiculopathie {0}', lesCordOpt:'Lésion au niveau {0}',
 lesCause:'Cause fréquente', lesSign:'Ce que l’on voit', lesRefl:'Réflexes', lesSens:'Sensibilité', lesPara:'Muscles paralysés', lesWeak:'Muscles affaiblis',
 lgPara:'paralysie', lgWeak:'faiblesse', lgNumb:'hypoesthésie', lesNone:'aucun',
 lesSide:'La lésion est montrée du côté gauche du patient ; le côté droit reste normal pour comparer.',
 lesNoSens:'Pas de trouble sensitif (nerf moteur).', lesReflNone:'Aucun réflexe principal n’est modifié.',
 lesRootCause:'Le plus souvent une hernie du disque intervertébral {0}.', lesRootSign:'Faiblesse pour : {0}.', lesRootSens:'Engourdissement et douleur irradiée dans le dermatome {0} : {1}.', lesRootRefl:'Diminué : {0}.',
 lesRootNote:'Dans une radiculopathie, les muscles s’affaiblissent mais sont rarement paralysés, car chaque muscle reçoit 2–3 racines.',
 lesCordCause:'Accident de la route, chute, plongeon en eau peu profonde ou accident de sport.', lesTetra:'Tétraplégie', lesParapl:'Paraplégie',
 lesCordSign:'{0} : paralysie sous {1} des deux côtés ; perte du contrôle de la vessie et des intestins.',
 lesCordDia:'Le diaphragme (C3–C5) est affaibli : risque d’insuffisance respiratoire.', lesCordAD:'Risque d’hyperréflexie autonome (lésion en T6 ou au-dessus).',
 lesCordRefl:'D’abord abolis sous la lésion (choc spinal) ; après quelques jours ou semaines vifs, avec clonus et signe de Babinski.',
 lesCordSens:'Aucune sensibilité sous le dermatome {0}, y compris autour de l’anus (S4–S5).',
 lesNow:'muscles paralysés : {0} · affaiblis : {1}', lesNumbNow:'bleu : hypoesthésie',
 les:{
  ax:['Fracture du col chirurgical de l’humérus ou luxation de l’épaule.','Faiblesse de l’abduction de l’épaule, amyotrophie du deltoïde (épaule « carrée »).','Hypoesthésie sur la face latérale de l’épaule, sur le deltoïde.',''],
  mc:['Rarement isolée ; traumatisme ou étirement dans l’aisselle.','Faiblesse de la flexion du coude et de la supination (biceps, brachial).','Hypoesthésie sur la face latérale de l’avant-bras.','Réflexe bicipital : diminué.'],
  med:['Lésion haute : fracture supracondylienne ou traumatisme du coude. Dans le syndrome du canal carpien, seuls les muscles thénariens et les doigts sont atteints.','« Main de bénédiction » en essayant de fermer le poing ; pas d’opposition du pouce (« main de singe »), amyotrophie thénarienne.','Hypoesthésie de la face palmaire du pouce, de l’index, du majeur et de la moitié de l’annulaire.',''],
  uln:['Traumatisme ou compression derrière l’épicondyle médial (syndrome du tunnel cubital).','Griffe cubitale de l’annulaire et de l’auriculaire ; ne peut ni écarter ni rapprocher les doigts ; signe de Froment positif.','Hypoesthésie de l’auriculaire et de la moitié de l’annulaire.',''],
  rad:['Lésion haute : compression dans l’aisselle (béquille) ou fracture de l’humérus.','Main tombante (poignet et doigts) ; faiblesse de l’extension du coude.','Hypoesthésie du dos de la main près du pouce et de la face postérieure du bras et de l’avant-bras.','Réflexes tricipital et stylo-radial : diminués.'],
  pin:['Compression dans le supinateur (arcade de Frohse) ou fracture de la tête radiale.','Doigts tombants sans poignet tombant ; le poignet dévie vers le radius en extension.','',''],
  lth:['Traumatisme de la paroi thoracique latérale, mastectomie ou sac à dos lourd.','Scapula alata (le bord médial se soulève) en poussant contre un mur ; difficulté à lever le bras au-dessus de la tête.','',''],
  ssc:['Compression à l’incisure scapulaire (kyste, traction, joueurs de volley).','Faiblesse au début de l’abduction et en rotation externe ; amyotrophie du supra-épineux et de l’infra-épineux.','',''],
  dsc:['Rare ; compression dans le scalène moyen.','Faiblesse des rhomboïdes et de l’élévateur de la scapula ; légère scapula alata.','',''],
  tdo:['Traumatisme ou chirurgie de l’aisselle.','Faiblesse de l’extension, de l’adduction et de la rotation interne de l’épaule (grand dorsal).','',''],
  phr:['Tumeur médiastinale, chirurgie thoracique ou lésion cervicale.','Paralysie de l’hémidiaphragme : surélevé à la radiographie, mouvement paradoxal, dyspnée en position couchée.','',''],
  fem:['Hématome de l’iliopsoas, chirurgie de la hanche ou du bassin.','Faiblesse de l’extension du genou (quadriceps) ; le genou se dérobe à la marche, difficulté dans les escaliers.','Hypoesthésie de la face antérieure de la cuisse et de la face médiale de la jambe (nerf saphène).','Réflexe rotulien : diminué ou aboli.'],
  obt:['Accouchement difficile, chirurgie ou fracture du bassin.','Faiblesse de l’adduction de la cuisse ; marche avec la jambe projetée en dehors.','Hypoesthésie d’une petite zone de la face médiale de la cuisse.','Réflexe des adducteurs : diminué.'],
  sgl:['Injection fessière mal placée ou chirurgie de la hanche.','Signe de Trendelenburg positif : le bassin tombe du côté sain en appui sur la jambe atteinte.','',''],
  igl:['Chirurgie de la hanche par voie postérieure.','Faiblesse du grand fessier : difficulté à monter les escaliers et à se lever d’une chaise.','',''],
  sci:['Luxation postérieure de la hanche, fracture du cotyle ou injection fessière.','Faiblesse de la flexion du genou et de tous les muscles sous le genou : pied tombant.','Hypoesthésie sous le genou, sauf la face médiale de la jambe.','Réflexe achilléen : diminué ou aboli.'],
  tib:['Traumatisme du creux poplité ; en distal, syndrome du canal tarsien.','Faiblesse de la flexion plantaire et de l’inversion ; ne tient pas sur la pointe des pieds.','Hypoesthésie de la plante et du talon.','Réflexe achilléen : diminué.'],
  cpn:['Compression au col de la fibula (jambes croisées, plâtre, fracture).','Pied tombant avec steppage ; faiblesse de la flexion dorsale et de l’éversion.','Hypoesthésie de la face latérale de la jambe et du dos du pied.','Le réflexe achilléen reste normal.'],
  dpn:['Syndrome de la loge antérieure de la jambe.','Pied tombant ; l’éversion est conservée.','Hypoesthésie seulement entre le gros orteil et le deuxième orteil.',''],
  spn:['Traumatisme ou syndrome de la loge latérale de la jambe.','Faiblesse de l’éversion du pied.','Hypoesthésie du dos du pied.',''],
  bpl:['Traction violente (accident de moto) ou avulsion des racines de la moelle.','Bras flasque et paralysé ; si T1 est arrachée, syndrome de Claude Bernard-Horner (ptosis, myosis).','Pas de sensibilité sur presque tout le bras.','Réflexes bicipital, stylo-radial et tricipital : abolis.'],
  erb:['Accouchement difficile (dystocie des épaules) ou chute sur l’épaule.','Position du « serveur qui attend son pourboire » : épaule en adduction et rotation interne, coude tendu, avant-bras en pronation.','Hypoesthésie de la face latérale du bras et de l’avant-bras.','Réflexes bicipital et stylo-radial : diminués.'],
  klu:['Traction brutale du bras vers le haut (accouchement, se rattraper en tombant) ou tumeur de Pancoast.','Main en griffe de tous les doigts, amyotrophie des petits muscles de la main, souvent syndrome de Claude Bernard-Horner.','Hypoesthésie de la face médiale de l’avant-bras et de la main.','Réflexe des fléchisseurs des doigts : diminué.']
 },
 lesTabSim:'Simulation', lesTabCase:'Cas cliniques', casePt:'Le patient', caseQ:'Où est la lésion ?', caseHint:'choisis une réponse sur la fiche',
 caseN:'Cas {0} sur {1}', caseScore:'Bonnes réponses : {0} sur {1}', caseWrong:'Non. Réponse : {0}.', caseNext:'Cas suivant ▶',
 cases:[
  ['Une femme âgée utilise des béquilles qui appuient dans l’aisselle. Elle ne peut tendre ni le coude, ni le poignet, ni les doigts et a une hypoesthésie du dos de la main près du pouce.','Main tombante avec triceps faible : le nerf radial est lésé haut, dans l’aisselle, avant ses branches pour le triceps.'],
  ['Femme avec une fracture supracondylienne. Quand elle ferme le poing, l’index et le majeur restent tendus. Hypoesthésie de la paume, du pouce au majeur.','La « main de bénédiction » et l’hypoesthésie des 3½ doigts latéraux désignent le nerf médian.'],
  ['Il s’appuie sur les coudes au bureau toute la journée. L’annulaire et l’auriculaire sont en griffe, il ne tient pas une feuille entre le pouce et l’index et l’auriculaire est engourdi.','Hypoesthésie limitée à 1½ doigt, sans atteinte de l’avant-bras : nerf ulnaire. Une racine C8 toucherait aussi le bord médial de l’avant-bras.'],
  ['Après une luxation de l’épaule, il ne peut pas lever le bras sur le côté. Hypoesthésie d’une petite zone sur le côté de l’épaule.','Le nerf axillaire contourne le col chirurgical de l’humérus. La petite zone engourdie sur le deltoïde est la clé.'],
  ['Après une mastectomie, l’omoplate se décolle de la paroi thoracique quand elle pousse contre un mur. Pas d’hypoesthésie.','Scapula alata sans trouble sensitif : nerf thoracique long, qui innerve le dentelé antérieur.'],
  ['Nouveau-né après un accouchement difficile. Le bras pend en rotation interne, coude tendu, paume tournée vers l’arrière.','La position du « serveur qui attend son pourboire » désigne le tronc supérieur du plexus brachial (C5–C6).'],
  ['Il s’est rattrapé à une branche en tombant. Tous les doigts sont en griffe, le bord médial de l’avant-bras est engourdi et la paupière tombe du même côté.','Griffe de tous les doigts et syndrome de Claude Bernard-Horner : tronc inférieur (C8–T1).'],
  ['Douleur cervicale qui descend jusqu’au pouce. Faiblesse de la flexion du coude et de l’extension du poignet ; réflexe stylo-radial diminué.','Douleur cervicale, pouce engourdi et réflexe stylo-radial diminué : racine C6 (disque C5–C6).'],
  ['Douleur cervicale qui descend jusqu’au majeur. Triceps faible et réflexe tricipital diminué.','Majeur, triceps et réflexe tricipital : racine C7, la radiculopathie cervicale la plus fréquente.'],
  ['Après des heures jambes croisées, il traîne les orteils et lève haut le genou pour marcher. Hypoesthésie du dos du pied. Le réflexe achilléen est normal et l’inversion du pied est forte.','Pied tombant avec inversion forte (tibial postérieur, nerf tibial) : nerf fibulaire commun et non racine L5.'],
  ['Lombalgie qui descend sur la face latérale de la jambe jusqu’au gros orteil. Extension du gros orteil faible et abduction de la hanche faible ; réflexes normaux.','L’abduction de la hanche (muscles fessiers) est faible aussi : la lésion est sur la racine L5, pas sur le nerf fibulaire.'],
  ['Lombalgie qui descend derrière le mollet jusqu’au bord latéral de la plante. Elle ne tient pas sur la pointe des pieds ; le réflexe achilléen est aboli.','Lombalgie, hypoesthésie du bord latéral de la plante et réflexe achilléen aboli : racine S1 (disque L5–S1).'],
  ['Lombalgie qui descend sur la face médiale de la jambe. Faiblesse de l’extension du genou et de la flexion dorsale du pied ; réflexe rotulien diminué.','Réflexe rotulien diminué avec tibial antérieur faible et lombalgie : racine L4. Le nerf fémoral n’innerve pas le tibial antérieur.'],
  ['Après un cathétérisme à l’aine (hématome), le genou se dérobe à la marche et la face antérieure de la cuisse est engourdie. Le réflexe rotulien est aboli. Pas de lombalgie.','Cuisse antérieure engourdie, quadriceps faible et pas de lombalgie après un geste à l’aine : nerf fémoral.'],
  ['Après une injection fessière, quand il se tient sur la jambe gauche, le bassin tombe vers la droite.','Le signe de Trendelenburg montre un moyen et un petit fessier faibles : nerf glutéal supérieur.'],
  ['Il a plongé en eau peu profonde. Il fléchit les coudes et relève les poignets, mais ne tend pas les coudes et ne bouge ni les doigts ni les jambes. Il sent jusqu’au pouce, pas plus bas.','Biceps et extenseurs du poignet fonctionnent, pas le triceps : le dernier niveau normal est C6.'],
  ['Elle est tombée d’une échelle. Elle bouge normalement les bras mais pas du tout les jambes et ne sent rien sous le nombril.','Le nombril correspond au dermatome T10 : lésion au niveau T10.']
 ],
 pracBtn:'🩺 Pratique', pracTip:'Pratique clinique : simulation de lésion, cas cliniques et quiz en 3D', pracH:'Pratique clinique',
 qzTab:'Trouve-le en 3D', qzAsk:'Montre le muscle : {0}', qzHint:'Touche-le sur le modèle ; fais tourner le corps si besoin.', qzReg:'Région', qzN:'Question {0}',
 qzRight:'Bravo ! C’est le muscle « {0} ».', qzNo:'Non, c’est le muscle « {0} ».', qzShowMe:'Montre-moi', qzShown:'Le muscle « {0} » est celui qui est éclairé.', qzNext:'Muscle suivant ▶', qzNone:'Aucun muscle dans cette région.',
 prgH:'📈 Ma progression', prgOk:'Réussis', prgLearnt:'Appris', prgSolved:'Résolus', prgDue:'À revoir maintenant : {0}', prgWrongOnly:'Seulement mes erreurs',
 prgNoWrong:'Aucune erreur à revoir. Bravo !', prgReset:'Réinitialiser la progression', prgSure:'Sûr ? Touche encore pour réinitialiser',
 prgNote:'Ce que tu rates revient vite ; ce que tu sais revient après 1, 3 et 7 jours. Un muscle est « appris » quand tu le trouves deux fois de suite. La progression reste sur cet appareil.',
 linkTip:'Copier un lien vers ce que tu regardes', linkCopied:'lien copié',
boneL:"Os",
jointL:"Articulation",
tapBone:"Touche pour le nom de l’os et de l’articulation",
bVert:"Vertèbre {0}",
bRib:"{0}e côte",
bCost:"{0}e cartilage costal",
bMc:"{0}e métacarpien",
bMt:"{0}e métatarsien",
bPh:"Phalange {0} {1}",
bTooth:"{0} ({1})",
bDisc:"Disque intervertébral sous {0}",
bWords:{"proximal": "proximale", "middle": "moyenne", "distal": "distale", "upper": "maxillaire", "lower": "mandibule", "thumb": "du pouce", "index finger": "de l’index", "middle finger": "du majeur", "ring finger": "de l’annulaire", "little finger": "de l’auriculaire", "big toe": "du gros orteil", "second toe": "du 2e orteil", "third toe": "du 3e orteil", "fourth toe": "du 4e orteil", "little toe": "du 5e orteil", "central secondary incisor": "Incisive centrale", "lateral secondary incisor": "Incisive latérale", "secondary canine": "Canine", "first secondary premolar": "Première prémolaire", "second secondary premolar": "Deuxième prémolaire", "first secondary molar": "Première molaire", "second secondary molar": "Deuxième molaire"},
bones:{"arytenoid cartilage": "Cartilage aryténoïde", "atlas": "Atlas (C1)", "axis": "Axis (C2)", "body of sternum": "Corps du sternum", "calcaneal tendon": "Tendon d’Achille (calcanéen)", "calcaneus": "Calcanéus", "capitate": "Capitatum (grand os)", "clavicle": "Clavicule", "corniculate cartilage": "Cartilage corniculé", "cricoid cartilage": "Cartilage cricoïde", "cuboid bone": "Cuboïde", "cuneiform cartilage": "Cartilage cunéiforme", "ethmoid": "Ethmoïde", "femur": "Fémur", "fibula": "Fibula (péroné)", "frontal bone": "Os frontal", "gingiva of lower jaw": "Gencive inférieure", "gingiva of upper jaw": "Gencive supérieure", "hamate": "Hamatum (os crochu)", "hip bone": "Os coxal (ilium, ischium, pubis)", "humerus": "Humérus", "hyoid bone": "Os hyoïde", "iliotibial tract": "Bandelette iliotibiale", "intermediate cuneiform bone": "Cunéiforme intermédiaire", "interosseous membrane of forearm": "Membrane interosseuse de l’avant-bras", "interosseous membrane of leg": "Membrane interosseuse de la jambe", "intervertebral disk": "Disque intervertébral", "lateral cuneiform bone": "Cunéiforme latéral", "lunate": "Lunatum (semi-lunaire)", "major alar cartilage": "Grand cartilage alaire", "mandible": "Mandibule", "manubrium": "Manubrium sternal", "maxilla": "Maxillaire", "medial cuneiform bone": "Cunéiforme médial", "nasal bone": "Os nasal", "navicular bone of foot": "Os naviculaire (pied)", "occipital bone": "Os occipital", "palatine bone": "Os palatin", "parietal bone": "Os pariétal", "patella": "Patella (rotule)", "pisiform": "Pisiforme", "radius": "Radius", "sacrum": "Sacrum", "scaphoid": "Scaphoïde (main)", "scapula": "Scapula (omoplate)", "sesamoid bone of foot": "Os sésamoïde du pied", "sphenoid bone": "Sphénoïde", "talus": "Talus (astragale)", "temporal bone": "Os temporal", "thyroid cartilage": "Cartilage thyroïde", "tibia": "Tibia", "trapezium": "Trapèze", "trapezoid": "Trapézoïde", "triquetral": "Triquetrum (pyramidal)", "ulna": "Ulna (cubitus)", "vomer": "Vomer", "xiphoid process": "Processus xiphoïde", "zygomatic bone": "Os zygomatique"},
joints:{"sho": "Articulation de l’épaule (glénohumérale)", "elb": "Articulation du coude", "wri": "Articulation du poignet (radiocarpienne)", "hip": "Articulation de la hanche", "kne": "Articulation du genou", "pf": "Articulation fémoro-patellaire", "ank": "Articulation de la cheville (talocrurale)", "ac": "Articulation acromio-claviculaire", "sc": "Articulation sterno-claviculaire", "si": "Articulation sacro-iliaque", "sym": "Symphyse pubienne", "tmj": "Articulation temporo-mandibulaire", "ao": "Articulation atlanto-occipitale", "aa": "Articulation atlanto-axoïdienne"},
 bvBtn:"🦴 Voir sur l’os",
 bvBack:"↩ Vue normale",
 npRoute:"Trajet",
 plx:{"UT": "Tronc supérieur", "MT": "Tronc moyen", "LT": "Tronc inférieur", "LC": "Faisceau latéral", "PC": "Faisceau postérieur", "MC": "Faisceau médial", "L": "Plexus lombaire", "LST": "Tronc lombo-sacré", "SCI": "Plexus sacré"},
 npMus:"ses muscles, dans l’ordre où le signal les atteint",
 romBtn:"📐 Amplitude articulaire",
 romH:"Amplitude articulaire",
 romPick:"Mouvement",
 romNorm:"Amplitude normale (AAOS)",
 romMus:"Muscles actifs (moteurs principaux)",
 romFrom:"à partir de {0}°",
 romPlay:"▶ Lancer",
 romStop:"⏸ Arrêter",
 romAngle:"Angle en degrés",
 romSrc:"Amplitude normale : AAOS (Greene et Heckman, 1994). Muscles : Kendall, Neumann, Moore. Le modèle ne bouge que l’articulation choisie, du côté gauche. Les muscles marqués « à partir de …° » entrent en jeu quand l’angle y arrive.",
 romJ:{"sh": "Épaule", "el": "Coude", "fa": "Avant-bras", "wr": "Poignet", "hip": "Hanche", "kn": "Genou", "an": "Cheville et pied", "neck": "Rachis cervical", "trunk": "Rachis thoraco-lombaire"},
 romPhH:"Phases (Kapandji)",
 romPh:{"f1": "Flexion gléno-humérale : deltoïde antérieur, coraco-brachial, chef claviculaire du grand pectoral.", "f2": "La scapula tourne vers le haut : trapèze et dentelé antérieur.", "f3": "Le rachis aide : accentuation de la lordose lombaire (érecteurs du rachis).", "a1": "Abduction gléno-humérale : deltoïde et supra-épineux (le supra-épineux surtout au début).", "a2": "La scapula tourne vers le haut : trapèze et dentelé antérieur. L’humérus tourne en dehors pour que le tubercule majeur passe sous l’acromion.", "a3": "Le rachis s’incline du côté opposé (érecteurs controlatéraux). Avec les deux bras levés : accentuation de la lordose lombaire."},
 romM:{"flex": "Flexion", "ext": "Extension", "extf": "Extension (depuis la flexion complète)", "abd": "Abduction", "add": "Adduction", "er": "Rotation latérale", "ir": "Rotation médiale", "pron": "Pronation", "sup": "Supination", "rd": "Inclinaison radiale", "ud": "Inclinaison ulnaire", "df": "Flexion dorsale", "pf": "Flexion plantaire", "inv": "Inversion", "ev": "Éversion", "lat": "Inclinaison latérale", "rot": "Rotation", "hab": "Abduction horizontale", "had": "Adduction horizontale"},
 romN:{"shFlex": "Les phases suivent le schéma classique de Kapandji : en réalité la scapula commence à tourner plus tôt et les phases se chevauchent. Dans le modèle, seul le bras bouge.", "shAbd": "Le supra-épineux compte surtout dans les ~15 premiers degrés ; le deltoïde travaille sur toute l’amplitude. Les phases suivent le schéma classique de Kapandji : en réalité la scapula commence à tourner dès environ 30° (rythme scapulo-huméral d’environ 2:1). Dans le modèle, seul le bras bouge.", "shRot": "Ici le bras est le long du corps, coude à 90°. En goniométrie, l’épaule est habituellement en abduction de 90°.", "faMid": "Coude à 90°. Le point de départ (0°) est la position intermédiaire, pouce vers le haut. Le modèle ne peut pas faire tourner l’avant-bras : seuls les muscles s’allument ici.", "fromFlex": "Part de la flexion complète et revient à 0°, pour montrer quels muscles font l’extension.", "hipFlex": "Genou fléchi : genou tendu, les ischio-jambiers limitent la flexion à environ 90°.", "hipAdd": "Pour la mesure, l’autre membre est écarté pour ne pas gêner.", "knFlex": "Le poplité « déverrouille » le genou au début de la flexion.", "latIpsi": "Ce sont surtout les muscles du côté vers lequel on s’incline qui travaillent.", "neckRot": "Rotation d’un côté : sterno-cléido-mastoïdien du côté opposé et splénius du même côté.", "trRot": "Rotation d’un côté : oblique externe du côté opposé avec l’oblique interne du même côté.", "shHor": "Départ (0°) : épaule en abduction de 90°, bras sur le côté. La scapula se rapproche du rachis (trapèze, rhomboïdes) ou s’en éloigne (dentelé antérieur)."},
 prnBtn:"🖨️ Fiches",
 prnH:"Fiches à imprimer ou enregistrer en PDF",
 prnIntro:"Choisis ce que tu veux. Chaque fiche est une page A4, dans la langue choisie.",
 prnDerm:"Dermatomes",
 prnMyo:"Myotomes et réflexes",
 prnNerv:"Nerfs périphériques",
 prnNerve:"Nerf · racines",
 prnGo:"🖨️ Imprimer ou PDF",
 prnHint:"Pour un PDF, choisis « Enregistrer au format PDF » dans la fenêtre d’impression (sur iPhone : Partager → Imprimer, puis écarte deux doigts sur l’aperçu).",
 prnFront:"Vue antérieure",
 prnBack:"Vue postérieure",
 prnTable:"zones et points clés",
 prnDermNote:"Les points sont les points sensitifs clés ISNCSCI (ASIA). Les dermatomes se chevauchent et varient selon les personnes ; la carte est schématique. Le visage est innervé par le nerf trijumeau.",
 prnNervNote:"Muscles de chaque nerf, branches comprises. Les territoires sensitifs sont schématiques.",
 prnFoot:"3D Anatomy Ultimate · mariostrouthos-wq.github.io/Anatomy3D · Support pédagogique ; ne remplace pas l’examen clinique. Sources : ISNCSCI 2019, Moore, Gray’s.",
 romMusH:"Mouvements et amplitude en degrés (AAOS) · touche pour voir",
 own:"© 2026 Mario Strouthos. Tous droits réservés. Le code, les textes, les questions, les cas cliniques, le design et le logo appartiennent à l’auteur ; toute copie ou republication sans autorisation écrite est interdite. Les modèles anatomiques et les bibliothèques tiers (three.js, three-mesh-bvh : MIT) conservent leurs propres licences, indiquées ci-dessus. <a href=\"privacy.html\" target=\"_blank\" rel=\"noopener\">Politique de confidentialité</a>",
 fsOn:"3D en grand, plein écran",
 fsOff:"Quitter le plein écran",
 detShow:"Afficher le panneau d’informations",
 detHide:"Masquer le panneau d’informations (3D plus grande)",
 shMore:"Plus de détails (glisser ou toucher)",
 shLess:"Réduire les détails (glisser ou toucher)",
 f3dTip:"👁 masque les boutons (ou touchez une zone vide). Touchez n’importe où pour les faire revenir. ✕ pour quitter.",
 uiHide:"Masquer les boutons"
})
