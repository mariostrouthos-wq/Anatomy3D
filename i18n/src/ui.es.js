({
 title:'Raíces espinales en 3D', appTitle:'3D Anatomy Ultimate',
 ordName:(n,p)=>n+'.º nervio espinal '+({C:'cervical',T:'torácico',L:'lumbar',S:'sacro',Co:'coccígeo'})[p],
 exit:'Salida:', exitLow:'salida', prevRoot:'Raíz anterior', nextRoot:'Raíz siguiente',
 lblMove:'Movimiento principal · miotoma', lblMus:'Músculos que inerva', lblDerm:'Dermatoma · sensibilidad', lblAsia:'Punto sensitivo clave ASIA',
 lblNerves:'Nervios', lblReflex:'Reflejo', lblTest:'Cómo se explora', lblNote:'Notas clínicas',
 grpC:'Nervios cervicales', grpT:'Nervios torácicos', grpL:'Nervios lumbares', grpS:'Nervios sacros', grpCo:'Nervio coccígeo',
 slow3d:'El modelo 3D tarda en cargar. Revisa la conexión o prueba otro navegador; las fichas y la tabla funcionan con normalidad.',
 ld1:'Cargando el modelo anatómico (unos 2 MB)…', ld2:'Cargando el modelo anatómico…', ld3:'Preparando músculos, huesos y piel…', ld4:'Conectando con las articulaciones…', ld5:'Dermatomas…',
 asiaPt:'Punto ASIA', origin:'Origen', insertion:'Inserción',
 tendIns:'Tendón de inserción del músculo «{0}»', tendOri:'Tendón de origen del músculo «{0}»',
 phStart:'Posición inicial', phMove:'▶ La acción del músculo', phBack:'Volver', phNeutral:'Posición neutra',
 myoLbl:'Miotoma · toca para ver el movimiento en 3D', myoKey:'Músculo clave ISNCSCI (grado 0–5)',
 myoNote:'Los miotomas se superponen: cada músculo suele recibir 2–3 raíces. En la exploración ISNCSCI se valoran 10 músculos clave (C5–T1, L2–S1) en una escala de 0–5 y 28 puntos sensitivos con tacto ligero y pinchazo (0–2).',
 myotome:'Miotoma', keyMus:'músculo clave ISNCSCI', myoLit:'Se iluminan {0} músculos de esta raíz',
 left:'izquierda', right:'derecha', schem:'forma esquemática', belongsL:'pertenece al músculo', belongsU:'Pertenece al músculo',
 noAnim:'el movimiento de este músculo no se simula aquí (cara, ojo, laringe, lengua, movimientos finos de los dedos del pie)',
 roots:'Raíces', innervates:'Inerva {0} músculos', andOthersN:'y otros {0} (iluminados en el modelo)', andMore:'y otros',
 sensory:'nervio sensitivo, sin músculos', nervHint:'Solo se muestran los músculos de este nervio; toca uno para ver su movimiento o ✕ para todos los músculos',
 tendonRe:'tend[oó]n', ldOrg:'Cargando órganos (unos 1,5 MB)…', orgErr:'Los órganos no se cargaron: ',
 schemTip:'Forma esquemática: este músculo no está en BodyParts3D', tapMove:'Toca para ver el movimiento', tapNerve:'Toca para iluminar los músculos que inerva', tapSel:'Toca para seleccionar',
 spRootL:'raíz espinal', dermL:'dermatoma', face:'<b>Cara</b>: inervada por el nervio trigémino (V), no por una raíz espinal', beneath:'Debajo:',
 loading:'Cargando…', female:'♀ Mujer', male:'♂ Hombre', femBody:'Cuerpo femenino',
 femDesc:'piel, mamas, útero, ovarios, trompas uterinas y vagina (abre «Aparato urinario y genital»). El esqueleto y los músculos son los del modelo masculino de referencia.',
 femErr:'El modelo femenino no se cargó: ', surfNow:'Ahora en la superficie',
 axH:'a {0} cm del suelo', axVert:'aproximadamente a la altura de la vértebra {0}', axSac:'aproximadamente a la altura del sacro',
 midline:'en la línea media', leftMm:'{0} mm a la izquierda', rightMm:'{0} mm a la derecha', frontMm:'{0} mm anterior', backMm:'{0} mm posterior', musCut:'Músculos en el corte',
 noVoice:'Este dispositivo no tiene voz en español. Android: Ajustes › Accesibilidad › Síntesis de voz › Google › instalar «Español». iPhone: Ajustes › Accesibilidad › Contenido leído › Voces › Español.',
 noTTS:'Este navegador no admite la lectura en voz alta.', voiceTest:'Hola. Así suena esta voz.',
 and:'y', to:'a', rootsLbl:'Raíces', rootLbl:'Raíz', spinalRoot:'Raíz espinal',
 frac:{'1/2':'la mitad','1/3':'un tercio','2/3':'dos tercios','1/4':'un cuarto','3/4':'tres cuartos'},
 clRange:'de {0} a {1} grados', clDeg:'{0} grados', or:'o',
 spAct:'Acción', spNerve:'Nervio', spMove:'Movimiento principal', spDerm:'Dermatoma', spReflex:'Reflejo',
 sndOn:'🔊 Sonido: sí', sndOff:'🔇 Sonido: no', sndHello:'El sonido está activado. Toca un músculo, un nervio o una raíz para oír su descripción.',
 allBody:'Todo el cuerpo', allBodyL:'todo el cuerpo', micDenied:'El micrófono no está permitido aquí; sigo con tiempo para pensar.',
 cmd:{next:'siguiente|adelante|continua|pasa', again:'otra vez|repite|de nuevo', stop:'para|basta|termina|fin', pause:'pausa'},
 stopw:'el la los las lo un una unos unas de del al a en con por para y o que se raiz raices nervio musculo',
 qNerve:'¿Qué nervio inerva el músculo {0}?', qAct:'¿Cuál es la acción del músculo {0}?', qOri:'¿Dónde se origina el músculo {0}?', qIns:'¿Dónde se inserta el músculo {0}?', qRoots:'¿Qué raíces espinales inervan el músculo {0}?',
 thinkAns:'piensa la respuesta…', qRight:'¡Correcto!', qAlmost:'Casi.', qWrong:'No exactamente.', theAns:'La respuesta:',
 progress:'Has completado {0} de {1}. Seguimos.', doneSay:'Fin de la sección. ¡Muy bien!',
 start:'▶ Empezar', stop:'■ Detener', stopped:'Detenido.', startSay:'Empezamos: {0}, {1} músculos.',
 quizIntro:'Oirás una pregunta, tendrás un poco de tiempo para responder en voz alta y después oirás la respuesta correcta.',
 noSR:'El navegador no tiene reconocimiento de voz',
 intro:'Gira el cuerpo, haz zoom y elige una raíz. La raíz se ilumina desde la médula espinal hasta el agujero de salida, sigue el trayecto del nervio, colorea su dermatoma y enciende los músculos que inerva (miotoma). Toca cualquiera de los <b id="musCount">…</b> músculos del modelo anatómico real para ver su nervio, sus raíces y el movimiento que realiza.',
 rule1:`<h3>Por dónde sale cada raíz</h3>
        <ul>
          <li><span class="k">C1–C7</span>: <b>por encima</b> de la vértebra del mismo número</li>
          <li><span class="k">C8</span>: entre C7 y T1 (no tiene vértebra propia)</li>
          <li><span class="k">T1 y siguientes</span>: <b>por debajo</b> de la vértebra del mismo número</li>
        </ul>
        <p style="margin-top:8px">Por eso hay 7 vértebras cervicales pero 8 nervios cervicales. Total: 31 pares (8 C, 12 T, 5 L, 5 S, 1 Co).</p>`,
 rule2:`<h3>Hernia discal: qué raíz se comprime</h3>
        <ul>
          <li>Cuello: C5–C6 → <span class="k">C6</span> · C6–C7 → <span class="k">C7</span></li>
          <li>Zona lumbar: L4–L5 → <span class="k">L5</span> · L5–S1 → <span class="k">S1</span></li>
        </ul>
        <p style="margin-top:8px">En la columna lumbar, la hernia habitual (posterolateral) afecta a la raíz que sale por el nivel <b>siguiente</b>.</p>`,
 rule3:`<h3>Reflejos para recordar</h3>
        <ul>
          <li><span class="k">S1–S2</span> “me ato el zapato” → aquíleo</li>
          <li><span class="k">L3–L4</span> “pateo la puerta” → rotuliano</li>
          <li><span class="k">C5–C6</span> “recojo palitos” → bicipital, braquiorradial</li>
          <li><span class="k">C7–C8</span> “los pongo rectos” → tricipital</li>
        </ul>`,
 rule4:`<h3>Referencias en la piel</h3>
        <ul>
          <li><span class="k">C4</span> punta del hombro · <span class="k">C6</span> pulgar · <span class="k">C7</span> dedo medio · <span class="k">C8</span> meñique</li>
          <li><span class="k">T4</span> pezones · <span class="k">T6</span> apófisis xifoides · <span class="k">T10</span> ombligo · <span class="k">T12/L1</span> ingle</li>
          <li><span class="k">L4</span> maléolo medial · <span class="k">L5</span> dedo gordo del pie · <span class="k">S1</span> quinto dedo y talón</li>
          <li><span class="k">S3–S5</span> zona “en silla de montar” alrededor del ano</li>
        </ul>`,
 rule5:`<h3>Respiración y esfínteres</h3>
        <ul>
          <li><span class="k">C3, C4, C5</span> mantienen vivo el diafragma (nervio frénico)</li>
          <li><span class="k">T1–T12</span> intercostales y abdominales (tos, espiración forzada)</li>
          <li><span class="k">S2, S3, S4</span> vejiga, intestino, erección (nervios pudendo y esplácnicos pélvicos)</li>
          <li><span class="k">T1–L2</span> salida simpática</li>
        </ul>`,
 rule6:`<h3>Gradación de la fuerza muscular (MRC)</h3>
        <div class="mrc">
          <b>0</b><span>Sin contracción</span>
          <b>1</b><span>Esbozo de contracción, sin movimiento</span>
          <b>2</b><span>Movimiento sin gravedad</span>
          <b>3</b><span>Movimiento contra la gravedad</span>
          <b>4</b><span>Contra resistencia, disminuida</span>
          <b>5</b><span>Fuerza normal</span>
        </div>`,
 foot:'Material educativo. Los dermatomas y miotomas se superponen y varían de una persona a otra; los mapas son esquemáticos y siguen los puntos clave de la clasificación ASIA / ISNCSCI. Los huesos, músculos, piel, vasos y órganos proceden del modelo anatómico <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, con licencia <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> (preparación de mallas: Human Atlas / Dagno). Cuerpo femenino: órganos del Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0), piel de MakeHuman (CC0), a través de <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener">open-anatomy-3d</a> (CC BY 4.0), adaptados a este modelo. El esqueleto y los músculos del cuerpo femenino son los del modelo masculino de referencia. Las mallas se simplificaron y se les añadió un esqueleto de animación; los músculos que faltan en el modelo se muestran de forma esquemática. La médula y las raíces son esquemáticas. Cada músculo suele estar inervado por 2–3 raíces; aquí se muestran las principales. Abreviaturas: C = cervical, T = torácico, L = lumbar, S = sacro, Co = coccígeo.',
 lesBtn:'🩺 Lesión', lesTip:'Simulación de lesión: nervio, raíz o médula espinal', lesH:'Simulación de lesión', lesPick:'Lesión', lesExit:'Salir de la simulación',
 lesGrpUL:'Nervios del miembro superior', lesGrpLL:'Nervios del miembro inferior', lesGrpPl:'Plexo braquial', lesGrpR:'Raíces (radiculopatía)', lesGrpSC:'Médula espinal (lesión completa)',
 lesErb:'Parálisis de Erb (tronco superior, {0})', lesKlu:'Parálisis de Klumpke (tronco inferior, {0})', lesBplAll:'Lesión completa del plexo braquial ({0})',
 lesRootOpt:'Radiculopatía {0}', lesCordOpt:'Lesión en el nivel {0}',
 lesCause:'Causa frecuente', lesSign:'Qué se observa', lesRefl:'Reflejos', lesSens:'Sensibilidad', lesPara:'Músculos paralizados', lesWeak:'Músculos débiles',
 lgPara:'parálisis', lgWeak:'debilidad', lgNumb:'hipoestesia', lesNone:'ninguno',
 lesSide:'La lesión se muestra en el lado izquierdo del paciente; el derecho queda normal para comparar.',
 lesNoSens:'Sin alteración sensitiva (nervio motor).', lesReflNone:'No cambia ningún reflejo principal.',
 lesRootCause:'Suele deberse a una hernia del disco intervertebral {0}.', lesRootSign:'Debilidad en: {0}.', lesRootSens:'Hormigueo y dolor irradiado en el dermatoma {0}: {1}.', lesRootRefl:'Disminuido: {0}.',
 lesRootNote:'En la radiculopatía los músculos se debilitan pero rara vez se paralizan, porque cada músculo recibe 2–3 raíces.',
 lesCordCause:'Accidente de tráfico, caída, zambullida en aguas poco profundas o lesión deportiva.', lesTetra:'Tetraplejía', lesParapl:'Paraplejía',
 lesCordSign:'{0}: parálisis por debajo de {1} en ambos lados; pérdida del control de la vejiga y del intestino.',
 lesCordDia:'El diafragma (C3–C5) está débil: riesgo de insuficiencia respiratoria.', lesCordAD:'Riesgo de disreflexia autonómica (lesión en T6 o por encima).',
 lesCordRefl:'Al principio abolidos por debajo de la lesión (shock medular); tras días o semanas exaltados, con clonus y signo de Babinski positivo.',
 lesCordSens:'Sin sensibilidad por debajo del dermatoma {0}, tampoco alrededor del ano (S4–S5).',
 lesNow:'músculos paralizados: {0} · débiles: {1}', lesNumbNow:'azul: hipoestesia',
 les:{
  ax:['Fractura del cuello quirúrgico del húmero o luxación del hombro.','Debilidad de la abducción del hombro, atrofia del deltoides (hombro «cuadrado»).','Hipoestesia en la cara lateral del hombro, sobre el deltoides.',''],
  mc:['Rara vez aislada; traumatismo o estiramiento en la axila.','Debilidad de la flexión del codo y de la supinación (bíceps, braquial).','Hipoestesia en la cara lateral del antebrazo.','Reflejo bicipital: disminuido.'],
  med:['Lesión alta: fractura supracondílea o traumatismo en el codo. En el síndrome del túnel carpiano solo se afectan los músculos tenares y los dedos.','«Mano de predicador» al intentar cerrar el puño; no puede oponer el pulgar («mano de simio»), atrofia tenar.','Hipoestesia en la cara palmar del pulgar, índice, medio y mitad del anular.',''],
  uln:['Traumatismo o compresión detrás del epicóndilo medial (síndrome del túnel cubital).','Garra cubital del anular y el meñique; no separa ni junta los dedos; signo de Froment positivo.','Hipoestesia del meñique y de la mitad del anular.',''],
  rad:['Lesión alta: presión en la axila (muleta) o fractura del húmero.','Mano caída (muñeca y dedos); debilidad de la extensión del codo.','Hipoestesia en el dorso de la mano junto al pulgar y en la cara posterior del brazo y del antebrazo.','Reflejos tricipital y braquiorradial: disminuidos.'],
  pin:['Atrapamiento en el supinador (arcada de Frohse) o fractura de la cabeza del radio.','Caída de los dedos sin caída de la muñeca; la muñeca se desvía hacia radial al extenderla.','',''],
  lth:['Traumatismo en la pared lateral del tórax, mastectomía o mochila pesada.','Escápula alada (se levanta el borde medial) al empujar la pared; dificultad para elevar el brazo por encima de la cabeza.','',''],
  ssc:['Compresión en la escotadura supraescapular (quiste, tracción, jugadores de voleibol).','Debilidad al iniciar la abducción y en la rotación externa; atrofia del supraespinoso y del infraespinoso.','',''],
  dsc:['Rara; atrapamiento en el escaleno medio.','Debilidad de los romboides y del elevador de la escápula; escápula alada leve.','',''],
  tdo:['Traumatismo o cirugía en la axila.','Debilidad de la extensión, aducción y rotación interna del hombro (dorsal ancho).','',''],
  phr:['Tumor mediastínico, cirugía torácica o lesión cervical.','Parálisis del hemidiafragma: elevado en la radiografía, movimiento paradójico, disnea al acostarse.','',''],
  fem:['Hematoma del iliopsoas, cirugía de cadera o de pelvis.','Debilidad de la extensión de la rodilla (cuádriceps); la rodilla «cede» al caminar, dificultad en las escaleras.','Hipoestesia en la cara anterior del muslo y en la cara medial de la pierna (nervio safeno).','Reflejo rotuliano: disminuido o abolido.'],
  obt:['Parto difícil, cirugía o fractura de la pelvis.','Debilidad de la aducción del muslo; camina con la pierna hacia fuera.','Hipoestesia en una pequeña zona de la cara medial del muslo.','Reflejo aductor: disminuido.'],
  sgl:['Inyección glútea mal situada o cirugía de cadera.','Signo de Trendelenburg positivo: la pelvis cae hacia el lado sano al apoyarse en la pierna afectada.','',''],
  igl:['Cirugía de cadera por vía posterior.','Debilidad del glúteo mayor: dificultad para subir escaleras y levantarse de la silla.','',''],
  sci:['Luxación posterior de cadera, fractura del acetábulo o inyección glútea.','Debilidad de la flexión de la rodilla y de todos los músculos por debajo de la rodilla: pie caído.','Hipoestesia por debajo de la rodilla, salvo la cara medial de la pierna.','Reflejo aquíleo: disminuido o abolido.'],
  tib:['Traumatismo en la fosa poplítea; en zona distal, síndrome del túnel tarsiano.','Debilidad de la flexión plantar y de la inversión; no puede ponerse de puntillas.','Hipoestesia en la planta y el talón.','Reflejo aquíleo: disminuido.'],
  cpn:['Presión en el cuello del peroné (piernas cruzadas, yeso, fractura).','Pie caído con marcha en estepaje; debilidad de la flexión dorsal y de la eversión.','Hipoestesia en la cara lateral de la pierna y en el dorso del pie.','El reflejo aquíleo se conserva.'],
  dpn:['Síndrome compartimental anterior de la pierna.','Pie caído; la eversión se conserva.','Hipoestesia solo entre el primer y el segundo dedo.',''],
  spn:['Traumatismo o síndrome compartimental lateral de la pierna.','Debilidad de la eversión del pie.','Hipoestesia en el dorso del pie.',''],
  bpl:['Tracción grave (accidente de moto) o avulsión de las raíces de la médula.','Brazo flácido y paralizado; si se avulsiona T1, síndrome de Horner (ptosis, miosis).','Sin sensibilidad en casi todo el brazo.','Reflejos bicipital, braquiorradial y tricipital: abolidos.'],
  erb:['Parto difícil (distocia de hombros) o caída sobre el hombro.','Posición de «propina del camarero»: hombro en aducción y rotación interna, codo extendido, antebrazo en pronación.','Hipoestesia en la cara lateral del brazo y del antebrazo.','Reflejos bicipital y braquiorradial: disminuidos.'],
  klu:['Tracción brusca del brazo hacia arriba (parto, agarrarse al caer) o tumor de Pancoast.','Mano en garra de todos los dedos, atrofia de los músculos pequeños de la mano, a menudo síndrome de Horner.','Hipoestesia en la cara medial del antebrazo y de la mano.','Reflejo flexor de los dedos: disminuido.']
 },
 lesTabSim:'Simulación', lesTabCase:'Casos clínicos', casePt:'El paciente', caseQ:'¿Dónde está la lesión?', caseHint:'elige una respuesta en la tarjeta',
 caseN:'Caso {0} de {1}', caseScore:'Aciertos: {0} de {1}', caseWrong:'No. Correcto: {0}.', caseNext:'Siguiente caso ▶',
 cases:[
  ['Una mujer mayor usa muletas que presionan la axila. No puede extender el codo, la muñeca ni los dedos y tiene hipoestesia en el dorso de la mano junto al pulgar.','Mano caída junto con tríceps débil indica que el nervio radial está lesionado alto, en la axila, antes de sus ramas al tríceps.'],
  ['Mujer con fractura supracondílea. Al cerrar el puño, el índice y el medio quedan extendidos. Tiene hipoestesia en la palma desde el pulgar hasta el medio.','La «mano de predicador» y la hipoestesia de los 3½ dedos laterales indican el nervio mediano.'],
  ['Apoya los codos en el escritorio todo el día. El anular y el meñique se doblan en garra, no sujeta un papel entre el pulgar y el índice y el meñique está dormido.','Hipoestesia solo en 1½ dedos, sin hipoestesia del antebrazo: nervio cubital. La raíz C8 afectaría también el borde medial del antebrazo.'],
  ['Tras una luxación de hombro no puede separar el brazo del cuerpo. Tiene hipoestesia en una pequeña zona de la cara lateral del hombro.','El nervio axilar rodea el cuello quirúrgico del húmero. La pequeña zona dormida sobre el deltoides es la clave.'],
  ['Tras una mastectomía, la escápula se separa de la pared torácica al empujar la pared. No hay hipoestesia.','Escápula alada sin alteración sensitiva: nervio torácico largo, que inerva el serrato anterior.'],
  ['Recién nacido tras un parto difícil. El brazo cuelga en rotación interna, con el codo extendido y la palma mirando hacia atrás.','La posición de «propina del camarero» indica el tronco superior del plexo braquial (C5–C6).'],
  ['Se agarró a una rama al caer. Ahora todos los dedos están en garra, tiene hipoestesia en el borde medial del antebrazo y el párpado caído del mismo lado.','Garra de todos los dedos y síndrome de Horner: tronco inferior (C8–T1).'],
  ['Dolor cervical que baja hasta el pulgar. Debilidad de la flexión del codo y de la extensión de la muñeca; reflejo braquiorradial disminuido.','Dolor cervical, pulgar dormido y reflejo braquiorradial disminuido: raíz C6 (disco C5–C6).'],
  ['Dolor cervical que baja hasta el dedo medio. Tríceps débil y reflejo tricipital disminuido.','Dedo medio, tríceps y reflejo tricipital: raíz C7, la radiculopatía cervical más frecuente.'],
  ['Tras horas con las piernas cruzadas, arrastra los dedos del pie y levanta mucho la rodilla al caminar. Tiene hipoestesia en el dorso del pie. El reflejo aquíleo es normal y la inversión del pie es fuerte.','Pie caído con inversión fuerte (tibial posterior, nervio tibial) indica el nervio peroneo común y no la raíz L5.'],
  ['Lumbalgia que baja por la cara lateral de la pierna hasta el dedo gordo. Extensión del dedo gordo débil y abducción de la cadera débil; reflejos normales.','También está débil la abducción de la cadera (glúteos): la lesión está en la raíz L5, no en el nervio peroneo.'],
  ['Lumbalgia que baja por la pantorrilla hasta el borde lateral de la planta. No puede ponerse de puntillas; falta el reflejo aquíleo.','Dolor lumbar, hipoestesia del borde lateral de la planta y reflejo aquíleo abolido: raíz S1 (disco L5–S1).'],
  ['Lumbalgia que baja por la cara medial de la pierna. Debilidad de la extensión de la rodilla y de la flexión dorsal del pie; reflejo rotuliano disminuido.','Reflejo rotuliano disminuido con tibial anterior débil y dolor lumbar: raíz L4. El nervio femoral no inerva el tibial anterior.'],
  ['Tras un cateterismo en la ingle (hematoma), la rodilla cede al caminar y tiene hipoestesia en la cara anterior del muslo. Falta el reflejo rotuliano. No le duele la espalda.','Muslo anterior dormido, cuádriceps débil y sin dolor lumbar tras un procedimiento en la ingle: nervio femoral.'],
  ['Tras una inyección glútea, al apoyarse en la pierna izquierda la pelvis cae hacia la derecha.','El signo de Trendelenburg indica glúteo medio y menor débiles: nervio glúteo superior.'],
  ['Se zambulló en aguas poco profundas. Flexiona los codos y levanta las muñecas, pero no extiende los codos ni mueve los dedos ni las piernas. Siente hasta el pulgar, no más abajo.','Bíceps y extensores de la muñeca funcionan, el tríceps no: el último nivel normal es C6.'],
  ['Se cayó de una escalera. Mueve los brazos con normalidad pero nada las piernas y no siente nada por debajo del ombligo.','El ombligo es el dermatoma T10: lesión en el nivel T10.']
 ],
 pracBtn:'🩺 Práctica', pracTip:'Práctica clínica: simulación de lesiones, casos clínicos y cuestionario en 3D', pracH:'Práctica clínica',
 qzTab:'Encuéntralo en 3D', qzAsk:'Señala el músculo: {0}', qzHint:'Tócalo en el modelo; gira el cuerpo si hace falta.', qzReg:'Región', qzN:'Pregunta {0}',
 qzRight:'¡Correcto! Este es el músculo «{0}».', qzNo:'No, este es el músculo «{0}».', qzShowMe:'Muéstramelo', qzShown:'El músculo «{0}» es el que está iluminado.', qzNext:'Siguiente músculo ▶', qzNone:'No hay músculos en esta región.',
 prgH:'📈 Mi progreso', prgOk:'Aciertos', prgLearnt:'Aprendidos', prgSolved:'Resueltos', prgDue:'Para repasar ahora: {0}', prgWrongOnly:'Solo los que he fallado',
 prgNoWrong:'No tienes errores que repasar. ¡Muy bien!', prgReset:'Reiniciar el progreso', prgSure:'¿Seguro? Toca otra vez para reiniciar',
 prgNote:'Lo que fallas vuelve pronto; lo que sabes vuelve al cabo de 1, 3 y 7 días. Un músculo cuenta como «aprendido» cuando lo encuentras bien dos veces seguidas. El progreso se guarda solo en este dispositivo.',
 linkTip:'Copiar un enlace a lo que estás viendo', linkCopied:'enlace copiado',
boneL:"Hueso",
jointL:"Articulación",
tapBone:"Toca para ver el nombre del hueso y de la articulación",
bVert:"Vértebra {0}",
bRib:"{0}.ª costilla",
bCost:"{0}.º cartílago costal",
bMc:"{0}.º metacarpiano",
bMt:"{0}.º metatarsiano",
bPh:"Falange {0} {1}",
bTooth:"{0} ({1})",
bDisc:"Disco intervertebral por debajo de {0}",
bWords:{"proximal": "proximal", "middle": "media", "distal": "distal", "upper": "maxilar superior", "lower": "mandíbula", "thumb": "del pulgar", "index finger": "del índice", "middle finger": "del dedo medio", "ring finger": "del anular", "little finger": "del meñique", "big toe": "del dedo gordo del pie", "second toe": "del 2.º dedo del pie", "third toe": "del 3.er dedo del pie", "fourth toe": "del 4.º dedo del pie", "little toe": "del 5.º dedo del pie", "central secondary incisor": "Incisivo central", "lateral secondary incisor": "Incisivo lateral", "secondary canine": "Canino", "first secondary premolar": "Primer premolar", "second secondary premolar": "Segundo premolar", "first secondary molar": "Primer molar", "second secondary molar": "Segundo molar"},
bones:{"arytenoid cartilage": "Cartílago aritenoides", "atlas": "Atlas (C1)", "axis": "Axis (C2)", "body of sternum": "Cuerpo del esternón", "calcaneal tendon": "Tendón de Aquiles (calcáneo)", "calcaneus": "Calcáneo", "capitate": "Grande (hueso grande)", "clavicle": "Clavícula", "corniculate cartilage": "Cartílago corniculado", "cricoid cartilage": "Cartílago cricoides", "cuboid bone": "Cuboides", "cuneiform cartilage": "Cartílago cuneiforme", "ethmoid": "Etmoides", "femur": "Fémur", "fibula": "Peroné", "frontal bone": "Hueso frontal", "gingiva of lower jaw": "Encía inferior", "gingiva of upper jaw": "Encía superior", "hamate": "Ganchoso", "hip bone": "Hueso coxal (ilion, isquion, pubis)", "humerus": "Húmero", "hyoid bone": "Hueso hioides", "iliotibial tract": "Cintilla iliotibial", "intermediate cuneiform bone": "Cuña intermedia", "interosseous membrane of forearm": "Membrana interósea del antebrazo", "interosseous membrane of leg": "Membrana interósea de la pierna", "intervertebral disk": "Disco intervertebral", "lateral cuneiform bone": "Cuña lateral", "lunate": "Semilunar", "major alar cartilage": "Cartílago alar mayor", "mandible": "Mandíbula", "manubrium": "Manubrio del esternón", "maxilla": "Maxilar superior", "medial cuneiform bone": "Cuña medial", "nasal bone": "Hueso nasal", "navicular bone of foot": "Escafoides del pie (navicular)", "occipital bone": "Hueso occipital", "palatine bone": "Hueso palatino", "parietal bone": "Hueso parietal", "patella": "Rótula", "pisiform": "Pisiforme", "radius": "Radio", "sacrum": "Sacro", "scaphoid": "Escafoides de la mano", "scapula": "Escápula", "sesamoid bone of foot": "Sesamoideo del pie", "sphenoid bone": "Esfenoides", "talus": "Astrágalo", "temporal bone": "Hueso temporal", "thyroid cartilage": "Cartílago tiroides", "tibia": "Tibia", "trapezium": "Trapecio", "trapezoid": "Trapezoide", "triquetral": "Piramidal", "ulna": "Cúbito", "vomer": "Vómer", "xiphoid process": "Apófisis xifoides", "zygomatic bone": "Hueso cigomático"},
joints:{"sho": "Articulación del hombro (glenohumeral)", "elb": "Articulación del codo", "wri": "Articulación de la muñeca (radiocarpiana)", "hip": "Articulación de la cadera", "kne": "Articulación de la rodilla", "pf": "Articulación femororrotuliana", "ank": "Articulación del tobillo", "ac": "Articulación acromioclavicular", "sc": "Articulación esternoclavicular", "si": "Articulación sacroilíaca", "sym": "Sínfisis del pubis", "tmj": "Articulación temporomandibular", "ao": "Articulación atlantooccipital", "aa": "Articulación atlantoaxial"},
 bvBtn:"🦴 Ver en el hueso",
 bvBack:"↩ Vista normal",
 npRoute:"Trayecto",
 plx:{"UT": "Tronco superior", "MT": "Tronco medio", "LT": "Tronco inferior", "LC": "Fascículo lateral", "PC": "Fascículo posterior", "MC": "Fascículo medial", "L": "Plexo lumbar", "LST": "Tronco lumbosacro", "SCI": "Plexo sacro"},
 npMus:"sus músculos, en el orden en que les llega la señal",
 romBtn:"📐 Rango de movimiento",
 romH:"Rango de movimiento articular",
 romPick:"Movimiento",
 romNorm:"Rango normal (AAOS)",
 romMus:"Músculos que trabajan (motores principales)",
 romFrom:"desde {0}°",
 romPlay:"▶ Reproducir",
 romStop:"⏸ Parar",
 romAngle:"Ángulo en grados",
 romSrc:"Rango normal: AAOS (Greene y Heckman, 1994). Músculos: Kendall, Neumann, Moore. El modelo mueve solo la articulación elegida, en el lado izquierdo. Los músculos marcados «desde …°» se activan cuando el ángulo llega ahí.",
 romJ:{"sh": "Hombro", "el": "Codo", "fa": "Antebrazo", "wr": "Muñeca", "hip": "Cadera", "kn": "Rodilla", "an": "Tobillo y pie", "neck": "Columna cervical", "trunk": "Columna toracolumbar"},
 romPhH:"Fases (Kapandji)",
 romPh:{"f1": "Flexión en la articulación glenohumeral: deltoides anterior, coracobraquial, porción clavicular del pectoral mayor.", "f2": "La escápula rota hacia arriba: trapecio y serrato anterior.", "f3": "La columna ayuda: aumento de la lordosis lumbar (erectores de la columna).", "a1": "Abducción en la articulación glenohumeral: deltoides y supraespinoso (el supraespinoso sobre todo al inicio).", "a2": "La escápula rota hacia arriba: trapecio y serrato anterior. El húmero rota hacia fuera para que el troquíter pase bajo el acromion.", "a3": "La columna se inclina hacia el lado contrario (erectores del lado opuesto). Con los dos brazos arriba: aumento de la lordosis lumbar."},
 romM:{"flex": "Flexión", "ext": "Extensión", "extf": "Extensión (desde flexión completa)", "abd": "Abducción", "add": "Aducción", "er": "Rotación externa", "ir": "Rotación interna", "pron": "Pronación", "sup": "Supinación", "rd": "Desviación radial", "ud": "Desviación cubital", "df": "Flexión dorsal", "pf": "Flexión plantar", "inv": "Inversión", "ev": "Eversión", "lat": "Flexión lateral", "rot": "Rotación", "hab": "Abducción horizontal", "had": "Aducción horizontal"},
 romN:{"shFlex": "Las fases siguen el esquema clásico de Kapandji: en realidad la escápula empieza a rotar antes y las fases se solapan. En el modelo solo se mueve el brazo.", "shAbd": "El supraespinoso es más importante en los primeros ~15°; el deltoides trabaja en todo el rango. Las fases siguen el esquema clásico de Kapandji: en realidad la escápula empieza a rotar desde unos 30° (ritmo escapulohumeral de aproximadamente 2:1). En el modelo solo se mueve el brazo.", "shRot": "Aquí el brazo está junto al cuerpo con el codo a 90°. En la goniometría el hombro suele estar en 90° de abducción.", "faMid": "Codo a 90°. El punto de partida (0°) es la posición neutra, con el pulgar hacia arriba. El modelo no puede girar el antebrazo, así que aquí solo se iluminan los músculos.", "fromFlex": "Parte de la flexión completa y vuelve a 0°, para mostrar qué músculos hacen la extensión.", "hipFlex": "Con la rodilla flexionada: con la rodilla extendida los isquiotibiales limitan la flexión a unos 90°.", "hipAdd": "Al medir, la otra pierna se aparta para que no estorbe.", "knFlex": "El poplíteo «desbloquea» la rodilla al inicio de la flexión.", "latIpsi": "Trabajan sobre todo los músculos del lado hacia el que se inclina el cuerpo.", "neckRot": "Giro hacia un lado: esternocleidomastoideo del lado contrario y esplenio del mismo lado.", "trRot": "Giro hacia un lado: oblicuo externo del lado contrario junto con el oblicuo interno del mismo lado.", "shHor": "El inicio (0°) es el hombro en 90° de abducción, con el brazo hacia el lado. La escápula se acerca a la columna (trapecio, romboides) o se aleja (serrato anterior)."},
 prnBtn:"🖨️ Fichas",
 prnH:"Fichas para imprimir o guardar en PDF",
 prnIntro:"Elige lo que quieras. Cada ficha es una página A4, en el idioma que hayas elegido.",
 prnDerm:"Dermatomas",
 prnMyo:"Miotomas y reflejos",
 prnNerv:"Nervios periféricos",
 prnNerve:"Nervio · raíces",
 prnGo:"🖨️ Imprimir o PDF",
 prnHint:"Para un PDF, elige «Guardar como PDF» en la ventana de impresión (en iPhone: Compartir → Imprimir y separa dos dedos sobre la vista previa).",
 prnFront:"Vista anterior",
 prnBack:"Vista posterior",
 prnTable:"áreas y puntos clave",
 prnDermNote:"Los puntos son los puntos sensitivos clave ISNCSCI (ASIA). Los dermatomas se superponen y varían entre personas; el mapa es esquemático. La cara la inerva el nervio trigémino.",
 prnNervNote:"Músculos de cada nervio, incluidas sus ramas. Las áreas sensitivas son esquemáticas.",
 prnFoot:"3D Anatomy Ultimate · mariostrouthos-wq.github.io/Anatomy3D · Material educativo; no sustituye la exploración clínica. Fuentes: ISNCSCI 2019, Moore, Gray’s.",
 romMusH:"Movimientos y rango en grados (AAOS) · toca para verlo",
 own:"© 2026 Mario Strouthos. Todos los derechos reservados. El código, los textos, las preguntas, los casos clínicos, el diseño y el logotipo pertenecen al autor; se prohíbe copiarlos o republicarlos sin permiso escrito. Los modelos anatómicos y las bibliotecas de terceros (three.js, three-mesh-bvh: MIT) conservan sus propias licencias, indicadas arriba. <a href=\"privacy.html\" target=\"_blank\" rel=\"noopener\">Política de privacidad</a>",
 fsOn:"3D grande a pantalla completa",
 fsOff:"Salir de pantalla completa",
 detShow:"Mostrar el panel de información",
 detHide:"Ocultar el panel de información (3D más grande)",
 shMore:"Más detalles (arrastra o toca)",
 shLess:"Contraer detalles (arrastra o toca)",
 f3dTip:"👁 oculta los botones (o toca un punto vacío). Toca en cualquier sitio para que vuelvan. ✕ para salir.",
 uiHide:"Ocultar los botones"
})
