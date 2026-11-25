({
 title:'Raízes espinhais em 3D', appTitle:'3D Anatomy Ultimate',
 ordName:(n,p)=>n+'º nervo espinhal '+({C:'cervical',T:'torácico',L:'lombar',S:'sacral',Co:'coccígeo'})[p],
 exit:'Saída:', exitLow:'saída', prevRoot:'Raiz anterior', nextRoot:'Próxima raiz',
 lblMove:'Movimento principal · miótomo', lblMus:'Músculos que inerva', lblDerm:'Dermátomo · sensibilidade', lblAsia:'Ponto sensitivo-chave ASIA',
 lblNerves:'Nervos', lblReflex:'Reflexo', lblTest:'Como examinar', lblNote:'Notas clínicas',
 grpC:'Nervos cervicais', grpT:'Nervos torácicos', grpL:'Nervos lombares', grpS:'Nervos sacrais', grpCo:'Nervo coccígeo',
 slow3d:'O modelo 3D está demorando para carregar. Verifique a conexão ou tente outro navegador; os cartões e a tabela funcionam normalmente.',
 ld1:'Carregando o modelo anatômico (cerca de 2 MB)…', ld2:'Carregando o modelo anatômico…', ld3:'Preparando músculos, ossos e pele…', ld4:'Ligando às articulações…', ld5:'Dermátomos…',
 asiaPt:'Ponto ASIA', origin:'Origem', insertion:'Inserção',
 tendIns:'Tendão de inserção do músculo «{0}»', tendOri:'Tendão de origem do músculo «{0}»',
 phStart:'Posição inicial', phMove:'▶ A ação do músculo', phBack:'Voltar', phNeutral:'Posição neutra',
 myoLbl:'Miótomo · toque para ver o movimento em 3D', myoKey:'Músculo-chave ISNCSCI (grau 0–5)',
 myoNote:'Os miótomos se sobrepõem: cada músculo costuma receber 2–3 raízes. No exame ISNCSCI são testados 10 músculos-chave (C5–T1, L2–S1) numa escala de 0–5 e 28 pontos sensitivos com toque leve e picada (0–2).',
 myotome:'Miótomo', keyMus:'músculo-chave ISNCSCI', myoLit:'{0} músculos desta raiz estão destacados',
 left:'esquerda', right:'direita', schem:'forma esquemática', belongsL:'pertence ao músculo', belongsU:'Pertence ao músculo',
 noAnim:'o movimento deste músculo não é simulado aqui (face, olho, laringe, língua, pequenos movimentos dos dedos do pé)',
 roots:'Raízes', innervates:'Inerva {0} músculos', andOthersN:'e outros {0} (destacados no modelo)', andMore:'e outros',
 sensory:'nervo sensitivo, sem músculos', nervHint:'Só os músculos deste nervo são mostrados; toque em um para ver o movimento, ou ✕ para todos os músculos',
 tendonRe:'tend[aã]o|tendoes|tendões', ldOrg:'Carregando órgãos (cerca de 1,5 MB)…', orgErr:'Os órgãos não carregaram: ',
 schemTip:'Forma esquemática: este músculo não existe no BodyParts3D', tapMove:'Toque para ver o movimento', tapNerve:'Toque para destacar os músculos que inerva', tapSel:'Toque para selecionar',
 spRootL:'raiz espinhal', dermL:'dermátomo', face:'<b>Face</b>: inervada pelo nervo trigêmeo (V), não por uma raiz espinhal', beneath:'Embaixo:',
 loading:'Carregando…', female:'♀ Mulher', male:'♂ Homem', femBody:'Corpo feminino',
 femDesc:'pele, mamas, útero, ovários, tubas uterinas e vagina (abra «Sistema urinário e genital»). O esqueleto e os músculos são os do modelo masculino de referência.',
 femErr:'O modelo feminino não carregou: ', surfNow:'Agora na superfície',
 axH:'a {0} cm do chão', axVert:'aproximadamente na altura da vértebra {0}', axSac:'aproximadamente na altura do sacro',
 midline:'na linha mediana', leftMm:'{0} mm à esquerda', rightMm:'{0} mm à direita', frontMm:'{0} mm anterior', backMm:'{0} mm posterior', musCut:'Músculos no corte',
 noVoice:'Este aparelho não tem voz em português. Android: Configurações › Acessibilidade › Conversão de texto em voz › Google › instalar «Português». iPhone: Ajustes › Acessibilidade › Conteúdo Falado › Vozes › Português.',
 noTTS:'Este navegador não permite leitura em voz alta.', voiceTest:'Olá. É assim que esta voz soa.',
 and:'e', to:'a', rootsLbl:'Raízes', rootLbl:'Raiz', spinalRoot:'Raiz espinhal',
 frac:{'1/2':'metade','1/3':'um terço','2/3':'dois terços','1/4':'um quarto','3/4':'três quartos'},
 clRange:'de {0} a {1} graus', clDeg:'{0} graus', or:'ou',
 spAct:'Ação', spNerve:'Nervo', spMove:'Movimento principal', spDerm:'Dermátomo', spReflex:'Reflexo',
 sndOn:'🔊 Som: sim', sndOff:'🔇 Som: não', sndHello:'O som está ligado. Toque em um músculo, nervo ou raiz para ouvir a descrição.',
 allBody:'Corpo inteiro', allBodyL:'o corpo inteiro', micDenied:'O microfone não é permitido aqui; continuo com tempo para pensar.',
 cmd:{next:'proxim|seguinte|avanc|continua', again:'de novo|outra vez|repet', stop:'para|pare|chega|fim|termina', pause:'pausa'},
 stopw:'o a os as um uma de do da dos das no na nos nas em com por para e ou que se ao raiz raizes nervo musculo',
 qNerve:'Qual nervo inerva o músculo {0}?', qAct:'Qual é a ação do músculo {0}?', qOri:'Onde se origina o músculo {0}?', qIns:'Onde se insere o músculo {0}?', qRoots:'Quais raízes espinhais inervam o músculo {0}?',
 thinkAns:'pense na resposta…', qRight:'Correto!', qAlmost:'Quase.', qWrong:'Não exatamente.', theAns:'A resposta:',
 progress:'Você concluiu {0} de {1}. Vamos continuar.', doneSay:'Fim da seção. Muito bem!',
 start:'▶ Iniciar', stop:'■ Parar', stopped:'Parado.', startSay:'Vamos começar: {0}, {1} músculos.',
 quizIntro:'Você vai ouvir uma pergunta, ter um pouco de tempo para responder em voz alta e depois ouvir a resposta correta.',
 noSR:'Este navegador não tem reconhecimento de voz',
 intro:'Gire o corpo, aproxime e escolha uma raiz. A raiz se ilumina da medula espinhal até o forame de saída, segue o trajeto do nervo, colore seu dermátomo e destaca os músculos que inerva (miótomo). Toque em qualquer um dos <b id="musCount">…</b> músculos do modelo anatômico real para ver seu nervo, suas raízes e o movimento que realiza.',
 rule1:`<h3>Por onde sai cada raiz</h3>
        <ul>
          <li><span class="k">C1–C7</span>: <b>acima</b> da vértebra de mesmo número</li>
          <li><span class="k">C8</span>: entre C7 e T1 (não tem vértebra própria)</li>
          <li><span class="k">T1 e abaixo</span>: <b>abaixo</b> da vértebra de mesmo número</li>
        </ul>
        <p style="margin-top:8px">Por isso há 7 vértebras cervicais mas 8 nervos cervicais. Total: 31 pares (8 C, 12 T, 5 L, 5 S, 1 Co).</p>`,
 rule2:`<h3>Hérnia de disco: qual raiz é comprimida</h3>
        <ul>
          <li>Pescoço: C5–C6 → <span class="k">C6</span> · C6–C7 → <span class="k">C7</span></li>
          <li>Lombar: L4–L5 → <span class="k">L5</span> · L5–S1 → <span class="k">S1</span></li>
        </ul>
        <p style="margin-top:8px">Na coluna lombar, a hérnia habitual (posterolateral) pega a raiz que sai no nível <b>seguinte</b>.</p>`,
 rule3:`<h3>Reflexos para lembrar</h3>
        <ul>
          <li><span class="k">S1–S2</span> «amarro o sapato» → aquileu</li>
          <li><span class="k">L3–L4</span> «chuto a porta» → patelar</li>
          <li><span class="k">C5–C6</span> «junto os gravetos» → bicipital, braquiorradial</li>
          <li><span class="k">C7–C8</span> «deixo tudo reto» → tricipital</li>
        </ul>`,
 rule4:`<h3>Referências na pele</h3>
        <ul>
          <li><span class="k">C4</span> ponta do ombro · <span class="k">C6</span> polegar · <span class="k">C7</span> dedo médio · <span class="k">C8</span> dedo mínimo</li>
          <li><span class="k">T4</span> mamilos · <span class="k">T6</span> xifoide · <span class="k">T10</span> umbigo · <span class="k">T12/L1</span> virilha</li>
          <li><span class="k">L4</span> maléolo medial · <span class="k">L5</span> hálux · <span class="k">S1</span> dedo mínimo do pé e calcanhar</li>
          <li><span class="k">S3–S5</span> área «em sela» ao redor do ânus</li>
        </ul>`,
 rule5:`<h3>Respiração e esfíncteres</h3>
        <ul>
          <li><span class="k">C3, C4, C5</span> mantêm o diafragma vivo (nervo frênico)</li>
          <li><span class="k">T1–T12</span> intercostais e abdominais (tosse, expiração forçada)</li>
          <li><span class="k">S2, S3, S4</span> bexiga, intestino, ereção (nervo pudendo e nervos esplâncnicos pélvicos)</li>
          <li><span class="k">T1–L2</span> saída simpática</li>
        </ul>`,
 rule6:`<h3>Graduação da força muscular (MRC)</h3>
        <div class="mrc">
          <b>0</b><span>Nenhuma contração</span>
          <b>1</b><span>Esboço de contração, sem movimento</span>
          <b>2</b><span>Movimento sem gravidade</span>
          <b>3</b><span>Movimento contra a gravidade</span>
          <b>4</b><span>Contra resistência, diminuída</span>
          <b>5</b><span>Força normal</span>
        </div>`,
 foot:'Material educativo. Dermátomos e miótomos se sobrepõem e variam de pessoa para pessoa; os mapas são esquemáticos e seguem os pontos-chave da classificação ASIA / ISNCSCI. Ossos, músculos, pele, vasos e órgãos vêm do modelo anatômico <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, sob licença <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> (preparação das malhas: Human Atlas / Dagno). Corpo feminino: órgãos do Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0), pele MakeHuman (CC0), via <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener">open-anatomy-3d</a> (CC BY 4.0), adaptados a este modelo. O esqueleto e os músculos do corpo feminino são os do modelo masculino de referência. As malhas foram simplificadas e receberam um esqueleto de animação; os músculos que faltam no modelo aparecem de forma esquemática. A medula e as raízes são esquemáticas. Cada músculo costuma ser inervado por 2–3 raízes; aqui aparecem as principais. Abreviaturas: C = cervical, T = torácico, L = lombar, S = sacral, Co = coccígeo.',
 lesBtn:'🩺 Lesão', lesTip:'Simulação de lesão: nervo, raiz ou medula espinal', lesH:'Simulação de lesão', lesPick:'Lesão', lesExit:'Sair da simulação',
 lesGrpUL:'Nervos do membro superior', lesGrpLL:'Nervos do membro inferior', lesGrpPl:'Plexo braquial', lesGrpR:'Raízes (radiculopatia)', lesGrpSC:'Medula espinal (lesão completa)',
 lesErb:'Paralisia de Erb (tronco superior, {0})', lesKlu:'Paralisia de Klumpke (tronco inferior, {0})', lesBplAll:'Lesão completa do plexo braquial ({0})',
 lesRootOpt:'Radiculopatia {0}', lesCordOpt:'Lesão no nível {0}',
 lesCause:'Causa comum', lesSign:'O que se vê', lesRefl:'Reflexos', lesSens:'Sensibilidade', lesPara:'Músculos paralisados', lesWeak:'Músculos fracos',
 lgPara:'paralisia', lgWeak:'fraqueza', lgNumb:'dormência', lesNone:'nenhum',
 lesSide:'A lesão é mostrada no lado esquerdo do paciente; o direito fica normal para comparação.',
 lesNoSens:'Sem alteração sensitiva (nervo motor).', lesReflNone:'Nenhum reflexo principal se altera.',
 lesRootCause:'Geralmente hérnia do disco intervertebral {0}.', lesRootSign:'Fraqueza em: {0}.', lesRootSens:'Dormência e dor irradiada no dermátomo {0}: {1}.', lesRootRefl:'Diminuído: {0}.',
 lesRootNote:'Na radiculopatia os músculos ficam fracos mas raramente paralisam, porque cada músculo recebe 2–3 raízes.',
 lesCordCause:'Acidente de trânsito, queda, mergulho em água rasa ou lesão esportiva.', lesTetra:'Tetraplegia', lesParapl:'Paraplegia',
 lesCordSign:'{0}: paralisia abaixo de {1} nos dois lados; perda do controle da bexiga e do intestino.',
 lesCordDia:'O diafragma (C3–C5) fica fraco: risco de insuficiência respiratória.', lesCordAD:'Risco de disreflexia autonômica (lesão em T6 ou acima).',
 lesCordRefl:'No início abolidos abaixo da lesão (choque medular); após dias ou semanas exaltados, com clônus e sinal de Babinski positivo.',
 lesCordSens:'Nenhuma sensibilidade abaixo do dermátomo {0}, nem ao redor do ânus (S4–S5).',
 lesNow:'músculos paralisados: {0} · fracos: {1}', lesNumbNow:'azul: dormência',
 les:{
  ax:['Fratura do colo cirúrgico do úmero ou luxação do ombro.','Fraqueza da abdução do ombro, atrofia do deltoide (ombro «quadrado»).','Dormência na face lateral do ombro, sobre o deltoide.',''],
  mc:['Raramente isolada; trauma ou estiramento na axila.','Fraqueza da flexão do cotovelo e da supinação (bíceps, braquial).','Dormência na face lateral do antebraço.','Reflexo bicipital: diminuído.'],
  med:['Lesão alta: fratura supracondiliana ou trauma no cotovelo. Na síndrome do túnel do carpo só os músculos tenares e os dedos são afetados.','«Mão de bênção» ao tentar fechar o punho; não faz oposição do polegar («mão de macaco»), atrofia tenar.','Dormência na face palmar do polegar, indicador, médio e metade do anelar.',''],
  uln:['Trauma ou compressão atrás do epicôndilo medial (síndrome do túnel cubital).','Garra ulnar do anelar e do mínimo; não abre nem fecha os dedos; sinal de Froment positivo.','Dormência do mínimo e de metade do anelar.',''],
  rad:['Lesão alta: compressão na axila (muleta) ou fratura do úmero.','Mão caída (punho e dedos); fraqueza da extensão do cotovelo.','Dormência no dorso da mão perto do polegar e na face posterior do braço e do antebraço.','Reflexos tricipital e braquiorradial: diminuídos.'],
  pin:['Compressão no supinador (arcada de Frohse) ou fratura da cabeça do rádio.','Queda dos dedos sem queda do punho; o punho desvia para o lado radial na extensão.','',''],
  lth:['Trauma na parede lateral do tórax, mastectomia ou mochila pesada.','Escápula alada (a borda medial levanta) ao empurrar a parede; dificuldade para elevar o braço acima da cabeça.','',''],
  ssc:['Compressão na incisura escapular (cisto, tração, jogadores de vôlei).','Fraqueza no início da abdução e na rotação externa; atrofia do supraespinal e do infraespinal.','',''],
  dsc:['Rara; compressão no escaleno médio.','Fraqueza dos romboides e do levantador da escápula; escápula alada leve.','',''],
  tdo:['Trauma ou cirurgia na axila.','Fraqueza da extensão, adução e rotação medial do ombro (latíssimo do dorso).','',''],
  phr:['Tumor do mediastino, cirurgia torácica ou lesão cervical.','Paralisia do hemidiafragma: elevado na radiografia, movimento paradoxal, falta de ar ao deitar.','',''],
  fem:['Hematoma do iliopsoas, cirurgia do quadril ou da pelve.','Fraqueza da extensão do joelho (quadríceps); o joelho falseia ao andar, dificuldade nas escadas.','Dormência na face anterior da coxa e na face medial da perna (nervo safeno).','Reflexo patelar: diminuído ou abolido.'],
  obt:['Parto difícil, cirurgia ou fratura da pelve.','Fraqueza da adução da coxa; anda com a perna para fora.','Dormência numa pequena área na face medial da coxa.','Reflexo adutor: diminuído.'],
  sgl:['Injeção glútea no lugar errado ou cirurgia do quadril.','Sinal de Trendelenburg positivo: a pelve cai para o lado sadio ao apoiar na perna afetada.','',''],
  igl:['Cirurgia do quadril por via posterior.','Fraqueza do glúteo máximo: dificuldade para subir escadas e levantar da cadeira.','',''],
  sci:['Luxação posterior do quadril, fratura do acetábulo ou injeção glútea.','Fraqueza da flexão do joelho e de todos os músculos abaixo do joelho: pé caído.','Dormência abaixo do joelho, exceto a face medial da perna.','Reflexo aquileu: diminuído ou abolido.'],
  tib:['Trauma na fossa poplítea; distalmente, síndrome do túnel do tarso.','Fraqueza da flexão plantar e da inversão; não fica na ponta dos pés.','Dormência na planta e no calcanhar.','Reflexo aquileu: diminuído.'],
  cpn:['Compressão no colo da fíbula (pernas cruzadas, gesso, fratura).','Pé caído com marcha escarvante; fraqueza da dorsiflexão e da eversão.','Dormência na face lateral da perna e no dorso do pé.','O reflexo aquileu fica normal.'],
  dpn:['Síndrome compartimental anterior da perna.','Pé caído; a eversão está preservada.','Dormência só entre o hálux e o segundo dedo.',''],
  spn:['Trauma ou síndrome compartimental lateral da perna.','Fraqueza da eversão do pé.','Dormência no dorso do pé.',''],
  bpl:['Tração grave (acidente de moto) ou avulsão das raízes da medula.','Braço flácido e paralisado; se T1 for avulsionada, síndrome de Horner (ptose, miose).','Sem sensibilidade em quase todo o braço.','Reflexos bicipital, braquiorradial e tricipital: abolidos.'],
  erb:['Parto difícil (distocia de ombro) ou queda sobre o ombro.','Posição de «gorjeta do garçom»: ombro aduzido e em rotação medial, cotovelo estendido, antebraço pronado.','Dormência na face lateral do braço e do antebraço.','Reflexos bicipital e braquiorradial: diminuídos.'],
  klu:['Tração brusca do braço para cima (parto, agarrar-se ao cair) ou tumor de Pancoast.','Mão em garra de todos os dedos, atrofia dos pequenos músculos da mão, muitas vezes síndrome de Horner.','Dormência na face medial do antebraço e da mão.','Reflexo flexor dos dedos: diminuído.']
 },
 lesTabSim:'Simulação', lesTabCase:'Casos clínicos', casePt:'O paciente', caseQ:'Onde está a lesão?', caseHint:'escolha uma resposta no cartão',
 caseN:'Caso {0} de {1}', caseScore:'Acertos: {0} de {1}', caseWrong:'Não. Correto: {0}.', caseNext:'Próximo caso ▶',
 cases:[
  ['Uma idosa usa muletas que pressionam a axila. Não consegue estender o cotovelo, o punho e os dedos e tem dormência no dorso da mão perto do polegar.','Mão caída junto com tríceps fraco significa que o nervo radial foi lesado alto, na axila, antes dos ramos para o tríceps.'],
  ['Mulher com fratura supracondiliana. Ao fechar a mão, o indicador e o médio ficam estendidos. Tem dormência na palma do polegar ao médio.','A «mão de bênção» e a dormência dos 3½ dedos laterais apontam para o nervo mediano.'],
  ['Apoia os cotovelos na mesa o dia todo. O anelar e o mínimo dobram em garra, não segura um papel entre o polegar e o indicador e o mínimo está dormente.','Dormência só em 1½ dedo, sem dormência do antebraço: nervo ulnar. A raiz C8 atingiria também a face medial do antebraço.'],
  ['Após uma luxação do ombro não consegue levantar o braço para o lado. Tem dormência numa pequena área na face lateral do ombro.','O nervo axilar contorna o colo cirúrgico do úmero. A pequena área dormente sobre o deltoide é a chave.'],
  ['Após uma mastectomia, a escápula se afasta da parede torácica quando ela empurra a parede. Não há dormência.','Escápula alada sem alteração sensitiva: nervo torácico longo, que inerva o serrátil anterior.'],
  ['Recém-nascido após parto difícil. O braço pende em rotação medial, com o cotovelo estendido e a palma virada para trás.','A posição de «gorjeta do garçom» aponta para o tronco superior do plexo braquial (C5–C6).'],
  ['Agarrou-se a um galho ao cair. Agora todos os dedos estão em garra, a face medial do antebraço está dormente e a pálpebra caída do mesmo lado.','Garra de todos os dedos e síndrome de Horner: tronco inferior (C8–T1).'],
  ['Dor cervical que desce até o polegar. Fraqueza da flexão do cotovelo e da extensão do punho; reflexo braquiorradial diminuído.','Dor cervical, polegar dormente e reflexo braquiorradial diminuído: raiz C6 (disco C5–C6).'],
  ['Dor cervical que desce até o dedo médio. Tríceps fraco e reflexo tricipital diminuído.','Dedo médio, tríceps e reflexo tricipital: raiz C7, a radiculopatia cervical mais comum.'],
  ['Depois de horas com as pernas cruzadas, arrasta os dedos do pé e levanta muito o joelho para andar. Tem dormência no dorso do pé. O reflexo aquileu é normal e a inversão do pé é forte.','Pé caído com inversão forte (tibial posterior, nervo tibial) significa nervo fibular comum e não raiz L5.'],
  ['Dor lombar que desce pela face lateral da perna até o hálux. Extensão do hálux fraca e abdução do quadril fraca; reflexos normais.','A abdução do quadril (glúteos) também está fraca: a lesão está na raiz L5, não no nervo fibular.'],
  ['Dor lombar que desce pela panturrilha até a borda lateral da planta. Não fica na ponta dos pés; o reflexo aquileu está ausente.','Dor lombar, dormência na borda lateral da planta e reflexo aquileu abolido: raiz S1 (disco L5–S1).'],
  ['Dor lombar que desce pela face medial da perna. Fraqueza da extensão do joelho e da dorsiflexão do pé; reflexo patelar diminuído.','Reflexo patelar diminuído com tibial anterior fraco e dor lombar: raiz L4. O nervo femoral não inerva o tibial anterior.'],
  ['Após um cateterismo na virilha (hematoma), o joelho falseia ao andar e a frente da coxa está dormente. O reflexo patelar está ausente. Não tem dor lombar.','Coxa anterior dormente, quadríceps fraco e sem dor lombar após procedimento na virilha: nervo femoral.'],
  ['Após uma injeção no glúteo, quando ele se apoia na perna esquerda a pelve cai para a direita.','O sinal de Trendelenburg mostra glúteo médio e mínimo fracos: nervo glúteo superior.'],
  ['Mergulhou em água rasa. Flexiona os cotovelos e levanta os punhos, mas não estende os cotovelos nem mexe os dedos ou as pernas. Sente até o polegar, não abaixo.','Bíceps e extensores do punho funcionam, o tríceps não: o último nível normal é C6.'],
  ['Caiu de uma escada. Mexe os braços normalmente mas não mexe as pernas e não sente nada abaixo do umbigo.','O umbigo é o dermátomo T10: lesão no nível T10.']
 ],
 pracBtn:'🩺 Prática', pracTip:'Prática clínica: simulação de lesões, casos clínicos e quiz em 3D', pracH:'Prática clínica',
 qzTab:'Encontre em 3D', qzAsk:'Mostre o músculo: {0}', qzHint:'Toque nele no modelo; gire o corpo se precisar.', qzReg:'Região', qzN:'Pergunta {0}',
 qzRight:'Certo! Este é o músculo «{0}».', qzNo:'Não, este é o músculo «{0}».', qzShowMe:'Mostre-me', qzShown:'O músculo «{0}» é o que está iluminado.', qzNext:'Próximo músculo ▶', qzNone:'Não há músculos nesta região.',
 prgH:'📈 Meu progresso', prgOk:'Acertos', prgLearnt:'Aprendidos', prgSolved:'Resolvidos', prgDue:'Para revisar agora: {0}', prgWrongOnly:'Só os que errei',
 prgNoWrong:'Você não tem erros para revisar. Muito bem!', prgReset:'Zerar o progresso', prgSure:'Tem certeza? Toque de novo para zerar',
 prgNote:'O que você erra volta logo; o que você sabe volta depois de 1, 3 e 7 dias. Um músculo conta como «aprendido» quando você o acerta duas vezes seguidas. O progresso fica salvo só neste aparelho.',
 linkTip:'Copiar um link para o que você está vendo', linkCopied:'link copiado',
boneL:"Osso",
jointL:"Articulação",
tapBone:"Toque para ver o nome do osso e da articulação",
bVert:"Vértebra {0}",
bRib:"{0}ª costela",
bCost:"{0}ª cartilagem costal",
bMc:"{0}º metacarpal",
bMt:"{0}º metatarsal",
bPh:"Falange {0} {1}",
bTooth:"{0} ({1})",
bDisc:"Disco intervertebral abaixo de {0}",
bWords:{"proximal": "proximal", "middle": "média", "distal": "distal", "upper": "maxila", "lower": "mandíbula", "thumb": "do polegar", "index finger": "do indicador", "middle finger": "do dedo médio", "ring finger": "do anelar", "little finger": "do dedo mínimo", "big toe": "do hálux", "second toe": "do 2º dedo do pé", "third toe": "do 3º dedo do pé", "fourth toe": "do 4º dedo do pé", "little toe": "do 5º dedo do pé", "central secondary incisor": "Incisivo central", "lateral secondary incisor": "Incisivo lateral", "secondary canine": "Canino", "first secondary premolar": "Primeiro pré-molar", "second secondary premolar": "Segundo pré-molar", "first secondary molar": "Primeiro molar", "second secondary molar": "Segundo molar"},
bones:{"arytenoid cartilage": "Cartilagem aritenoide", "atlas": "Atlas (C1)", "axis": "Áxis (C2)", "body of sternum": "Corpo do esterno", "calcaneal tendon": "Tendão do calcâneo (de Aquiles)", "calcaneus": "Calcâneo", "capitate": "Capitato", "clavicle": "Clavícula", "corniculate cartilage": "Cartilagem corniculada", "cricoid cartilage": "Cartilagem cricoide", "cuboid bone": "Cuboide", "cuneiform cartilage": "Cartilagem cuneiforme", "ethmoid": "Etmoide", "femur": "Fêmur", "fibula": "Fíbula", "frontal bone": "Osso frontal", "gingiva of lower jaw": "Gengiva inferior", "gingiva of upper jaw": "Gengiva superior", "hamate": "Hamato", "hip bone": "Osso do quadril (ílio, ísquio, púbis)", "humerus": "Úmero", "hyoid bone": "Osso hioide", "iliotibial tract": "Trato iliotibial", "intermediate cuneiform bone": "Cuneiforme intermédio", "interosseous membrane of forearm": "Membrana interóssea do antebraço", "interosseous membrane of leg": "Membrana interóssea da perna", "intervertebral disk": "Disco intervertebral", "lateral cuneiform bone": "Cuneiforme lateral", "lunate": "Semilunar", "major alar cartilage": "Cartilagem alar maior", "mandible": "Mandíbula", "manubrium": "Manúbrio do esterno", "maxilla": "Maxila", "medial cuneiform bone": "Cuneiforme medial", "nasal bone": "Osso nasal", "navicular bone of foot": "Navicular (pé)", "occipital bone": "Osso occipital", "palatine bone": "Osso palatino", "parietal bone": "Osso parietal", "patella": "Patela", "pisiform": "Pisiforme", "radius": "Rádio", "sacrum": "Sacro", "scaphoid": "Escafoide (mão)", "scapula": "Escápula", "sesamoid bone of foot": "Osso sesamoide do pé", "sphenoid bone": "Esfenoide", "talus": "Tálus", "temporal bone": "Osso temporal", "thyroid cartilage": "Cartilagem tireoide", "tibia": "Tíbia", "trapezium": "Trapézio", "trapezoid": "Trapezoide", "triquetral": "Piramidal", "ulna": "Ulna", "vomer": "Vômer", "xiphoid process": "Processo xifoide", "zygomatic bone": "Osso zigomático"},
joints:{"sho": "Articulação do ombro (glenoumeral)", "elb": "Articulação do cotovelo", "wri": "Articulação do punho (radiocárpica)", "hip": "Articulação do quadril", "kne": "Articulação do joelho", "pf": "Articulação patelofemoral", "ank": "Articulação do tornozelo (talocrural)", "ac": "Articulação acromioclavicular", "sc": "Articulação esternoclavicular", "si": "Articulação sacroilíaca", "sym": "Sínfise púbica", "tmj": "Articulação temporomandibular", "ao": "Articulação atlantoccipital", "aa": "Articulação atlantoaxial"},
 bvBtn:"🦴 Ver no osso",
 bvBack:"↩ Vista normal",
 npRoute:"Trajeto",
 plx:{"UT": "Tronco superior", "MT": "Tronco médio", "LT": "Tronco inferior", "LC": "Fascículo lateral", "PC": "Fascículo posterior", "MC": "Fascículo medial", "L": "Plexo lombar", "LST": "Tronco lombossacral", "SCI": "Plexo sacral"},
 npMus:"seus músculos, na ordem em que o sinal chega a eles",
 romBtn:"📐 Amplitude de movimento",
 romH:"Amplitude de movimento articular",
 romPick:"Movimento",
 romNorm:"Amplitude normal (AAOS)",
 romMus:"Músculos em ação (motores principais)",
 romFrom:"a partir de {0}°",
 romPlay:"▶ Reproduzir",
 romStop:"⏸ Parar",
 romAngle:"Ângulo em graus",
 romSrc:"Amplitude normal: AAOS (Greene e Heckman, 1994). Músculos: Kendall, Neumann, Moore. O modelo move só a articulação escolhida, do lado esquerdo. Os músculos marcados «a partir de …°» entram em ação quando o ângulo chega lá.",
 romJ:{"sh": "Ombro", "el": "Cotovelo", "fa": "Antebraço", "wr": "Punho", "hip": "Quadril", "kn": "Joelho", "an": "Tornozelo e pé", "neck": "Coluna cervical", "trunk": "Coluna toracolombar"},
 romPhH:"Fases (Kapandji)",
 romPh:{"f1": "Flexão na articulação glenoumeral: deltoide anterior, coracobraquial, porção clavicular do peitoral maior.", "f2": "A escápula roda para cima: trapézio e serrátil anterior.", "f3": "A coluna ajuda: aumento da lordose lombar (eretores da espinha).", "a1": "Abdução na articulação glenoumeral: deltoide e supraespinal (o supraespinal sobretudo no início).", "a2": "A escápula roda para cima: trapézio e serrátil anterior. O úmero roda lateralmente para o tubérculo maior passar sob o acrômio.", "a3": "A coluna inclina-se para o lado oposto (eretores do lado oposto). Com os dois braços para cima: aumento da lordose lombar."},
 romM:{"flex": "Flexão", "ext": "Extensão", "extf": "Extensão (a partir da flexão completa)", "abd": "Abdução", "add": "Adução", "er": "Rotação lateral", "ir": "Rotação medial", "pron": "Pronação", "sup": "Supinação", "rd": "Desvio radial", "ud": "Desvio ulnar", "df": "Dorsiflexão", "pf": "Flexão plantar", "inv": "Inversão", "ev": "Eversão", "lat": "Flexão lateral", "rot": "Rotação", "hab": "Abdução horizontal", "had": "Adução horizontal"},
 romN:{"shFlex": "As fases seguem o esquema clássico de Kapandji: na realidade a escápula começa a rodar mais cedo e as fases sobrepõem-se. No modelo só o braço se move.", "shAbd": "O supraespinal é mais importante nos primeiros ~15°; o deltoide trabalha em toda a amplitude. As fases seguem o esquema clássico de Kapandji: na realidade a escápula começa a rodar já por volta dos 30° (ritmo escapuloumeral de cerca de 2:1). No modelo só o braço se move.", "shRot": "Aqui o braço está junto ao corpo, com o cotovelo a 90°. Na goniometria o ombro costuma estar em 90° de abdução.", "faMid": "Cotovelo a 90°. O ponto de partida (0°) é a posição neutra, com o polegar para cima. O modelo não consegue girar o antebraço, por isso aqui só os músculos se acendem.", "fromFlex": "Parte da flexão completa e volta a 0°, para mostrar quais músculos fazem a extensão.", "hipFlex": "Com o joelho fletido: com o joelho estendido os isquiotibiais limitam a flexão a cerca de 90°.", "hipAdd": "Na medição, a outra perna é afastada para não atrapalhar.", "knFlex": "O poplíteo «destrava» o joelho no início da flexão.", "latIpsi": "Trabalham sobretudo os músculos do lado para o qual o corpo se inclina.", "neckRot": "Rotação para um lado: esternocleidomastoideo do lado oposto e esplênio do mesmo lado.", "trRot": "Rotação para um lado: oblíquo externo do lado oposto junto com o oblíquo interno do mesmo lado.", "shHor": "Início (0°): ombro em 90° de abdução, braço para o lado. A escápula aproxima-se da coluna (trapézio, romboides) ou afasta-se (serrátil anterior)."},
 prnBtn:"🖨️ Fichas",
 prnH:"Fichas para imprimir ou salvar em PDF",
 prnIntro:"Escolha o que quiser. Cada ficha é uma página A4, no idioma que você escolheu.",
 prnDerm:"Dermátomos",
 prnMyo:"Miótomos e reflexos",
 prnNerv:"Nervos periféricos",
 prnNerve:"Nervo · raízes",
 prnGo:"🖨️ Imprimir ou PDF",
 prnHint:"Para PDF, escolha «Salvar como PDF» na janela de impressão (no iPhone: Compartilhar → Imprimir e afaste dois dedos na pré-visualização).",
 prnFront:"Vista anterior",
 prnBack:"Vista posterior",
 prnTable:"áreas e pontos-chave",
 prnDermNote:"Os pontos são os pontos sensitivos-chave ISNCSCI (ASIA). Os dermátomos se sobrepõem e variam entre as pessoas; o mapa é esquemático. O rosto é inervado pelo nervo trigêmeo.",
 prnNervNote:"Músculos de cada nervo, incluindo seus ramos. As áreas sensitivas são esquemáticas.",
 prnFoot:"3D Anatomy Ultimate · mariostrouthos-wq.github.io/Anatomy3D · Material educativo; não substitui o exame clínico. Fontes: ISNCSCI 2019, Moore, Gray’s.",
 romMusH:"Movimentos e amplitude em graus (AAOS) · toque para ver",
 own:"© 2026 Mario Strouthos. Todos os direitos reservados. O código, os textos, as perguntas, os casos clínicos, o design e o logótipo pertencem ao autor; é proibida a cópia ou republicação sem autorização escrita. Os modelos anatómicos e as bibliotecas de terceiros (three.js, three-mesh-bvh: MIT) mantêm as suas próprias licenças, indicadas acima. <a href=\"privacy.html\" target=\"_blank\" rel=\"noopener\">Política de privacidade</a>",
 fsOn:"3D grande em ecrã inteiro",
 fsOff:"Sair do ecrã inteiro",
 detShow:"Mostrar o painel de informações",
 detHide:"Ocultar o painel de informações (3D maior)",
 shMore:"Mais detalhes (arraste ou toque)",
 shLess:"Recolher detalhes (arraste ou toque)",
 f3dTip:"👁 oculta os botões (ou toque num ponto vazio). Toque em qualquer lado para voltarem. ✕ para sair.",
 uiHide:"Ocultar os botões"
})
