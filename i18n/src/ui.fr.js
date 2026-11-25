({
 title:'Racines spinales en 3D', appTitle:'Anatomie 3D',
 ordName:(n,p)=>n+(n==1?'er':'e')+' nerf spinal '+({C:'cervical',T:'thoracique',L:'lombaire',S:'sacré',Co:'coccygien'})[p],
 exit:'Sortie :', exitLow:'sortie', prevRoot:'Racine précédente', nextRoot:'Racine suivante',
 lblMove:'Mouvement principal · myotome', lblMus:'Muscles innervés', lblDerm:'Dermatome · sensibilité', lblAsia:'Point sensitif clé ASIA',
 lblNerves:'Nerfs', lblReflex:'Réflexe', lblTest:'Comment l’examiner', lblNote:'Notes cliniques',
 grpC:'Nerfs cervicaux', grpT:'Nerfs thoraciques', grpL:'Nerfs lombaires', grpS:'Nerfs sacrés', grpCo:'Nerf coccygien',
 slow3d:'Le modèle 3D met du temps à se charger. Vérifiez la connexion ou essayez un autre navigateur ; les fiches et le tableau fonctionnent normalement.',
 ld1:'Chargement du modèle anatomique (environ 4 Mo)…', ld2:'Chargement du modèle anatomique…', ld3:'Préparation des muscles, des os et de la peau…', ld4:'Liaison avec les articulations…', ld5:'Dermatomes…',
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
 tendonRe:'tendon', ldOrg:'Chargement des organes (environ 4 Mo)…', orgErr:'Les organes ne se sont pas chargés : ',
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
 foot:'Matériel pédagogique. Les dermatomes et les myotomes se chevauchent et varient d’une personne à l’autre ; les cartes sont schématiques et suivent les points clés de la classification ASIA / ISNCSCI. Les os, muscles, peau, vaisseaux et organes proviennent du modèle anatomique <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, sous licence <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> (préparation des maillages : Human Atlas / Dagno). Corps féminin : organes du Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0), peau MakeHuman (CC0), via <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener">open-anatomy-3d</a> (CC BY 4.0), adaptés à ce modèle. Le squelette et les muscles du corps féminin sont ceux du modèle masculin de référence. Les maillages ont été simplifiés et dotés d’un squelette d’animation ; les muscles absents du modèle sont représentés de façon schématique. La moelle et les racines sont schématiques. Chaque muscle est en général innervé par 2–3 racines ; les principales sont montrées ici. Abréviations : C = cervical, T = thoracique, L = lombaire, S = sacré, Co = coccygien.'
})
