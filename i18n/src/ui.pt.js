({
 title:'Raízes espinhais em 3D', appTitle:'Anatomia 3D',
 ordName:(n,p)=>n+'º nervo espinhal '+({C:'cervical',T:'torácico',L:'lombar',S:'sacral',Co:'coccígeo'})[p],
 exit:'Saída:', exitLow:'saída', prevRoot:'Raiz anterior', nextRoot:'Próxima raiz',
 lblMove:'Movimento principal · miótomo', lblMus:'Músculos que inerva', lblDerm:'Dermátomo · sensibilidade', lblAsia:'Ponto sensitivo-chave ASIA',
 lblNerves:'Nervos', lblReflex:'Reflexo', lblTest:'Como examinar', lblNote:'Notas clínicas',
 grpC:'Nervos cervicais', grpT:'Nervos torácicos', grpL:'Nervos lombares', grpS:'Nervos sacrais', grpCo:'Nervo coccígeo',
 slow3d:'O modelo 3D está demorando para carregar. Verifique a conexão ou tente outro navegador; os cartões e a tabela funcionam normalmente.',
 ld1:'Carregando o modelo anatômico (cerca de 4 MB)…', ld2:'Carregando o modelo anatômico…', ld3:'Preparando músculos, ossos e pele…', ld4:'Ligando às articulações…', ld5:'Dermátomos…',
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
 tendonRe:'tend[aã]o|tendoes|tendões', ldOrg:'Carregando órgãos (cerca de 4 MB)…', orgErr:'Os órgãos não carregaram: ',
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
 foot:'Material educativo. Dermátomos e miótomos se sobrepõem e variam de pessoa para pessoa; os mapas são esquemáticos e seguem os pontos-chave da classificação ASIA / ISNCSCI. Ossos, músculos, pele, vasos e órgãos vêm do modelo anatômico <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, sob licença <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> (preparação das malhas: Human Atlas / Dagno). Corpo feminino: órgãos do Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0), pele MakeHuman (CC0), via <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener">open-anatomy-3d</a> (CC BY 4.0), adaptados a este modelo. O esqueleto e os músculos do corpo feminino são os do modelo masculino de referência. As malhas foram simplificadas e receberam um esqueleto de animação; os músculos que faltam no modelo aparecem de forma esquemática. A medula e as raízes são esquemáticas. Cada músculo costuma ser inervado por 2–3 raízes; aqui aparecem as principais. Abreviaturas: C = cervical, T = torácico, L = lombar, S = sacral, Co = coccígeo.'
})
