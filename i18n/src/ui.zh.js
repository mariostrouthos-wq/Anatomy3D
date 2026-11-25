({
 title:'三维脊神经根', appTitle:'3D Anatomy Ultimate',
 ordName:(n,p)=>'第'+n+({C:'颈',T:'胸',L:'腰',S:'骶',Co:'尾'})[p]+'神经',
 exit:'出口：', exitLow:'出口', prevRoot:'上一个神经根', nextRoot:'下一个神经根',
 lblMove:'主要运动 · 肌节', lblMus:'支配的肌肉', lblDerm:'皮节 · 感觉', lblAsia:'ASIA 感觉关键点',
 lblNerves:'神经', lblReflex:'反射', lblTest:'检查方法', lblNote:'临床要点',
 grpC:'颈神经', grpT:'胸神经', grpL:'腰神经', grpS:'骶神经', grpCo:'尾神经',
 slow3d:'三维模型加载较慢。请检查网络或换一个浏览器；图谱和表格可正常使用。',
 ld1:'正在加载解剖模型（约 2 MB）…', ld2:'正在加载解剖模型…', ld3:'正在准备肌肉、骨骼和皮肤…', ld4:'正在连接关节…', ld5:'皮节…',
 asiaPt:'ASIA 点', origin:'起点', insertion:'止点',
 tendIns:'“{0}”的止点肌腱', tendOri:'“{0}”的起点肌腱',
 phStart:'起始姿势', phMove:'▶ 肌肉的作用', phBack:'返回', phNeutral:'中立位',
 myoLbl:'肌节 · 点击查看三维动作', myoKey:'ISNCSCI 关键肌（0–5 级）',
 myoNote:'肌节相互重叠：每块肌肉通常接受 2–3 个神经根支配。ISNCSCI 检查用 0–5 级评定 10 块关键肌（C5–T1、L2–S1），并用轻触觉和针刺觉（0–2）检查 28 个感觉点。',
 myotome:'肌节', keyMus:'ISNCSCI 关键肌', myoLit:'已突出显示该神经根的 {0} 块肌肉',
 left:'左', right:'右', schem:'示意形状', belongsL:'属于肌肉', belongsU:'属于肌肉',
 noAnim:'此处不模拟该肌肉的动作（面部、眼、喉、舌、足趾的精细动作）',
 roots:'神经根', innervates:'支配 {0} 块肌肉', andOthersN:'另有 {0} 块（已在模型中突出显示）', andMore:'等',
 sensory:'感觉神经，无肌肉', nervHint:'仅显示该神经支配的肌肉；点击其中一块查看动作，或点 ✕ 显示全部肌肉',
 tendonRe:'腱|tendo', ldOrg:'正在加载器官（约 1.5 MB）…', orgErr:'器官未能加载：',
 schemTip:'示意形状：BodyParts3D 中没有这块肌肉', tapMove:'点击查看动作', tapNerve:'点击突出显示其支配的肌肉', tapSel:'点击选择',
 spRootL:'脊神经根', dermL:'皮节', face:'<b>面部</b>：由三叉神经（V）支配，而非脊神经根', beneath:'下方：',
 loading:'加载中…', female:'♀ 女性', male:'♂ 男性', femBody:'女性身体',
 femDesc:'皮肤、乳房、子宫、卵巢、输卵管和阴道（请打开“泌尿与生殖”）。骨骼和肌肉来自男性参考模型。',
 femErr:'女性模型未能加载：', surfNow:'当前在表面',
 axH:'离地 {0} 厘米', axVert:'约平第 {0} 椎骨', axSac:'约平骶骨',
 midline:'正中线上', leftMm:'偏左 {0} 毫米', rightMm:'偏右 {0} 毫米', frontMm:'偏前 {0} 毫米', backMm:'偏后 {0} 毫米', musCut:'截面中的肌肉',
 noVoice:'此设备没有中文语音。Android：设置 › 无障碍 › 文字转语音 › Google › 安装“中文”。iPhone：设置 › 辅助功能 › 朗读内容 › 声音 › 中文。',
 noTTS:'此浏览器不支持语音合成。', voiceTest:'你好。这个声音听起来是这样的。',
 and:'和', sep:'、', to:'至', rootsLbl:'神经根', rootLbl:'神经根', spinalRoot:'脊神经根',
 frac:{'1/2':'一半','1/3':'三分之一','2/3':'三分之二','1/4':'四分之一','3/4':'四分之三'},
 clRange:'{0} 至 {1} 度', clDeg:'{0} 度', or:'或',
 spAct:'作用', spNerve:'神经', spMove:'主要运动', spDerm:'皮节', spReflex:'反射',
 sndOn:'🔊 声音：开', sndOff:'🔇 声音：关', sndHello:'声音已开启。点击肌肉、神经或神经根即可听到说明。',
 allBody:'全身', allBodyL:'全身', micDenied:'此处不允许使用麦克风；我将继续，并留出思考时间。',
 cmd:{next:'下一|下个|跳过|继续', again:'再来|重复|再说|再听', stop:'停止|结束|停下|别说', pause:'暂停'},
 stopw:'的 和 与 或 在 是 神经根 神经 肌肉',
 qNerve:'{0}由哪条神经支配？', qAct:'{0}的作用是什么？', qOri:'{0}起于何处？', qIns:'{0}止于何处？', qRoots:'{0}由哪些脊神经根支配？',
 thinkAns:'想一想答案…', qRight:'正确！', qAlmost:'差不多。', qWrong:'不太对。', theAns:'答案：',
 progress:'已完成 {0}/{1}。继续。', doneSay:'本部分结束。做得好！',
 start:'▶ 开始', stop:'■ 停止', stopped:'已停止。', startSay:'开始：{0}，共 {1} 块肌肉。',
 quizIntro:'你会听到一个问题，有一点时间大声回答，然后会听到正确答案。',
 noSR:'此浏览器不支持语音识别',
 intro:'旋转身体、缩放并选择一个神经根。神经根会从脊髓一直亮到椎间孔，沿神经走行，给其皮节着色，并突出显示它所支配的肌肉（肌节）。点击真实解剖模型中 <b id="musCount">…</b> 块肌肉中的任意一块，即可查看其神经、神经根和动作。',
 rule1:`<h3>各神经根从哪里穿出</h3>
        <ul>
          <li><span class="k">C1–C7</span>：在同序数椎骨<b>上方</b></li>
          <li><span class="k">C8</span>：在 C7 与 T1 之间（没有对应的椎骨）</li>
          <li><span class="k">T1 及以下</span>：在同序数椎骨<b>下方</b></li>
        </ul>
        <p style="margin-top:8px">所以颈椎有 7 块，颈神经却有 8 对。共 31 对（8 C、12 T、5 L、5 S、1 Co）。</p>`,
 rule2:`<h3>椎间盘突出：哪个神经根受压</h3>
        <ul>
          <li>颈部：C5–C6 → <span class="k">C6</span> · C6–C7 → <span class="k">C7</span></li>
          <li>腰部：L4–L5 → <span class="k">L5</span> · L5–S1 → <span class="k">S1</span></li>
        </ul>
        <p style="margin-top:8px">在腰段，常见的（后外侧）突出压迫的是在<b>下一节段</b>穿出的神经根。</p>`,
 rule3:`<h3>便于记忆的反射</h3>
        <ul>
          <li><span class="k">S1–S2</span> “系鞋带” → 跟腱反射</li>
          <li><span class="k">L3–L4</span> “踢门” → 膝反射</li>
          <li><span class="k">C5–C6</span> “捡小棍” → 肱二头肌反射、肱桡肌反射</li>
          <li><span class="k">C7–C8</span> “站直” → 肱三头肌反射</li>
        </ul>`,
 rule4:`<h3>皮肤上的标志</h3>
        <ul>
          <li><span class="k">C4</span> 肩顶 · <span class="k">C6</span> 拇指 · <span class="k">C7</span> 中指 · <span class="k">C8</span> 小指</li>
          <li><span class="k">T4</span> 乳头 · <span class="k">T6</span> 剑突 · <span class="k">T10</span> 脐 · <span class="k">T12/L1</span> 腹股沟</li>
          <li><span class="k">L4</span> 内踝 · <span class="k">L5</span> 踇趾 · <span class="k">S1</span> 小趾和足跟</li>
          <li><span class="k">S3–S5</span> 肛门周围的“鞍区”</li>
        </ul>`,
 rule5:`<h3>呼吸与括约肌</h3>
        <ul>
          <li><span class="k">C3、C4、C5</span> 维持膈肌工作（膈神经）</li>
          <li><span class="k">T1–T12</span> 肋间肌和腹肌（咳嗽、用力呼气）</li>
          <li><span class="k">S2、S3、S4</span> 膀胱、肠道、勃起（阴部神经和盆内脏神经）</li>
          <li><span class="k">T1–L2</span> 交感神经输出</li>
        </ul>`,
 rule6:`<h3>肌力分级（MRC）</h3>
        <div class="mrc">
          <b>0</b><span>无收缩</span>
          <b>1</b><span>可见收缩，无运动</span>
          <b>2</b><span>去除重力后可运动</span>
          <b>3</b><span>可抗重力运动</span>
          <b>4</b><span>可抗部分阻力</span>
          <b>5</b><span>肌力正常</span>
        </div>`,
 foot:'教学资料。皮节和肌节相互重叠且因人而异；图谱为示意性，遵循 ASIA/ISNCSCI 分类的关键点。骨骼、肌肉、皮肤、血管和器官来自解剖模型 <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>，© The Database Center for Life Science，许可证 <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>（网格处理：Human Atlas / Dagno）。女性身体：器官来自 Human Reference Atlas 3D Reference Organs，HuBMAP（CC BY 4.0），皮肤来自 MakeHuman（CC0），经由 <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener">open-anatomy-3d</a>（CC BY 4.0）获取并适配到本模型。女性身体的骨骼和肌肉来自男性参考模型。网格已简化并绑定运动骨架；模型中缺失的肌肉以示意形状显示。脊髓和神经根为示意。每块肌肉通常受 2–3 个神经根支配；此处显示主要的。缩写：C = 颈，T = 胸，L = 腰，S = 骶，Co = 尾。',
 lesBtn:'🩺 损伤', lesTip:'损伤模拟：神经、神经根或脊髓', lesH:'损伤模拟', lesPick:'损伤', lesExit:'退出模拟',
 lesGrpUL:'上肢神经', lesGrpLL:'下肢神经', lesGrpPl:'臂丛', lesGrpR:'神经根（神经根病）', lesGrpSC:'脊髓（完全性损伤）',
 lesErb:'Erb 麻痹（上干，{0}）', lesKlu:'Klumpke 麻痹（下干，{0}）', lesBplAll:'全臂丛损伤（{0}）',
 lesRootOpt:'{0} 神经根病', lesCordOpt:'{0} 平面损伤',
 lesCause:'常见原因', lesSign:'表现', lesRefl:'反射', lesSens:'感觉', lesPara:'瘫痪的肌肉', lesWeak:'无力的肌肉',
 lgPara:'瘫痪', lgWeak:'无力', lgNumb:'麻木', lesNone:'无',
 lesSide:'损伤显示在患者左侧；右侧保持正常，便于对比。',
 lesNoSens:'无感觉障碍（运动神经）。', lesReflNone:'主要反射无变化。',
 lesRootCause:'通常为 {0} 椎间盘突出。', lesRootSign:'无力：{0}。', lesRootSens:'{0} 皮节麻木和放射痛：{1}。', lesRootRefl:'减弱：{0}。',
 lesRootNote:'神经根病时肌肉无力但很少瘫痪，因为每块肌肉接受 2–3 个神经根支配。',
 lesCordCause:'交通事故、跌落、浅水跳水或运动损伤。', lesTetra:'四肢瘫', lesParapl:'截瘫',
 lesCordSign:'{0}：{1} 以下双侧瘫痪；膀胱和肠道失去控制。',
 lesCordDia:'膈肌（C3–C5）无力：有呼吸衰竭风险。', lesCordAD:'有自主神经反射异常的风险（T6 或以上损伤）。',
 lesCordRefl:'早期损伤平面以下反射消失（脊髓休克）；数天至数周后亢进，伴阵挛和 Babinski 征阳性。',
 lesCordSens:'{0} 皮节以下无任何感觉，包括肛门周围（S4–S5）。',
 lesNow:'瘫痪肌肉：{0} · 无力：{1}', lesNumbNow:'蓝色：麻木',
 les:{
  ax:['肱骨外科颈骨折或肩关节脱位。','肩外展无力，三角肌萎缩（“方肩”）。','肩外侧三角肌表面麻木。',''],
  mc:['单独损伤少见；腋部外伤或牵拉。','屈肘和旋后无力（肱二头肌、肱肌）。','前臂外侧麻木。','肱二头肌反射：减弱。'],
  med:['高位损伤：肱骨髁上骨折或肘部外伤。腕管综合征只累及鱼际肌和手指。','握拳时呈“祝福手”；拇指不能对掌（“猿手”），鱼际萎缩。','拇指、示指、中指和环指一半的掌侧麻木。',''],
  uln:['内上髁后方外伤或卡压（肘管综合征）。','环指和小指尺侧爪形手；手指不能分开和并拢；Froment 征阳性。','小指和环指一半麻木。',''],
  rad:['高位损伤：腋部受压（拐杖）或肱骨骨折。','垂腕垂指；伸肘无力。','手背靠近拇指处以及上臂和前臂后侧麻木。','肱三头肌反射和肱桡肌反射：减弱。'],
  pin:['旋后肌处卡压（Frohse 弓）或桡骨头骨折。','垂指而无垂腕；伸腕时偏向桡侧。','',''],
  lth:['胸外侧壁外伤、乳房切除术或沉重背包。','推墙时出现翼状肩胛（内侧缘翘起）；手臂难以举过头顶。','',''],
  ssc:['肩胛上切迹处受压（囊肿、牵拉、排球运动员）。','外展起始和外旋无力；冈上肌和冈下肌萎缩。','',''],
  dsc:['少见；中斜角肌内卡压。','菱形肌和肩胛提肌无力；轻度翼状肩胛。','',''],
  tdo:['腋部外伤或手术。','肩伸展、内收和内旋无力（背阔肌）。','',''],
  phr:['纵隔肿瘤、胸部手术或颈部损伤。','一侧膈肌麻痹：X 线上抬高，反常运动，平卧时气短。','',''],
  fem:['髂腰肌血肿、髋部或骨盆手术。','伸膝无力（股四头肌）；行走时膝关节打软，上下楼困难。','大腿前面和小腿内侧麻木（隐神经）。','膝反射：减弱或消失。'],
  obt:['难产、骨盆手术或骨盆骨折。','大腿内收无力；行走时下肢外甩。','大腿内侧一小块区域麻木。','内收肌反射：减弱。'],
  sgl:['臀部注射位置错误或髋部手术。','Trendelenburg 征阳性：患肢单腿站立时骨盆向健侧下沉。','',''],
  igl:['后入路髋关节手术。','臀大肌无力：上楼和从椅子上站起困难。','',''],
  sci:['髋关节后脱位、髋臼骨折或臀部注射。','屈膝无力及膝以下全部肌肉无力：足下垂。','膝以下麻木，小腿内侧除外。','跟腱反射：减弱或消失。'],
  tib:['腘窝外伤；远端为踝管综合征。','跖屈和内翻无力；不能踮脚站立。','足底和足跟麻木。','跟腱反射：减弱。'],
  cpn:['腓骨颈处受压（跷二郎腿、石膏、骨折）。','足下垂，跨阈步态；背屈和外翻无力。','小腿外侧和足背麻木。','跟腱反射保持正常。'],
  dpn:['小腿前骨筋膜室综合征。','足下垂；外翻保留。','仅踇趾与第二趾之间麻木。',''],
  spn:['小腿外侧骨筋膜室外伤或骨筋膜室综合征。','足外翻无力。','足背麻木。',''],
  bpl:['严重牵拉（摩托车事故）或神经根自脊髓撕脱。','上肢松弛性瘫痪；若 T1 撕脱，出现 Horner 综合征（上睑下垂、瞳孔缩小）。','几乎整个上肢无感觉。','肱二头肌、肱桡肌和肱三头肌反射：消失。'],
  erb:['难产（肩难产）或肩部着地跌倒。','“服务员讨小费”姿势：肩内收内旋，肘伸直，前臂旋前。','上臂和前臂外侧麻木。','肱二头肌和肱桡肌反射：减弱。'],
  klu:['手臂突然被向上拉（分娩、跌倒时抓物）或 Pancoast 瘤。','全部手指爪形手，手部小肌肉萎缩，常伴 Horner 综合征。','前臂和手内侧麻木。','指屈肌反射：减弱。']
 },
 lesTabSim:'模拟', lesTabCase:'临床病例', casePt:'患者', caseQ:'损伤在哪里？', caseHint:'在卡片上选择答案',
 caseN:'病例 {0}/{1}', caseScore:'答对：{0}/{1}', caseWrong:'不对。正确答案：{0}。', caseNext:'下一个病例 ▶',
 cases:[
  ['一位老年女性使用压迫腋窝的拐杖。她不能伸肘、伸腕和伸指，拇指附近的手背麻木。','垂腕加上肱三头肌无力，说明桡神经在腋部高位受损，位于发出肱三头肌分支之前。'],
  ['一位肱骨髁上骨折的女性。握拳时示指和中指仍伸直。手掌从拇指到中指麻木。','“祝福手”和桡侧 3½ 指麻木提示正中神经。'],
  ['他整天把肘部撑在桌上。环指和小指呈爪形弯曲，拇指和示指之间夹不住纸，小指麻木。','只有 1½ 指麻木、前臂不麻：尺神经。C8 神经根还会累及前臂内侧。'],
  ['肩关节脱位后不能把手臂向侧方抬起。肩外侧有一小块区域麻木。','腋神经绕肱骨外科颈走行。三角肌表面的小块麻木区是关键。'],
  ['乳房切除术后，她推墙时肩胛骨离开胸壁。没有麻木。','翼状肩胛而无感觉障碍：胸长神经，支配前锯肌。'],
  ['难产后的新生儿。上肢下垂并内旋，肘伸直，掌心朝后。','“服务员讨小费”姿势提示臂丛上干（C5–C6）。'],
  ['他跌倒时抓住了一根树枝。现在所有手指呈爪形，前臂内侧麻木，同侧上睑下垂。','全部手指爪形手加 Horner 综合征：下干（C8–T1）。'],
  ['颈痛放射到拇指。屈肘和伸腕无力；肱桡肌反射减弱。','颈痛、拇指麻木和肱桡肌反射减弱：C6 神经根（C5–C6 椎间盘）。'],
  ['颈痛放射到中指。肱三头肌无力，肱三头肌反射减弱。','中指、肱三头肌和肱三头肌反射：C7 神经根，最常见的颈神经根病。'],
  ['跷二郎腿几个小时后，他走路时拖着脚趾并高抬膝盖。足背麻木。跟腱反射正常，足内翻有力。','足下垂而内翻有力（胫骨后肌，胫神经）提示腓总神经，而不是 L5 神经根。'],
  ['腰痛沿小腿外侧放射到踇趾。踇趾背伸无力，髋外展无力；反射正常。','髋外展（臀肌）也无力：损伤在 L5 神经根，而不在腓神经。'],
  ['腰痛沿小腿后面放射到足外侧缘。不能踮脚站立；跟腱反射消失。','腰痛、足外侧缘麻木和跟腱反射消失：S1 神经根（L5–S1 椎间盘）。'],
  ['腰痛沿小腿内侧放射。伸膝和足背屈无力；膝反射减弱。','膝反射减弱、胫骨前肌无力并有腰痛：L4 神经根。股神经不支配胫骨前肌。'],
  ['腹股沟插管后（血肿），走路时膝关节打软，大腿前面麻木。膝反射消失。没有腰痛。','腹股沟操作后大腿前面麻木、股四头肌无力且无腰痛：股神经。'],
  ['臀部注射后，他用左腿站立时骨盆向右侧下沉。','Trendelenburg 征提示臀中肌和臀小肌无力：臀上神经。'],
  ['他在浅水中跳水。能屈肘和抬腕，但不能伸肘，手指和双腿都不能动。感觉到拇指为止，再往下没有。','肱二头肌和腕伸肌有力，肱三头肌无力：最低正常平面是 C6。'],
  ['她从梯子上摔下。双臂活动正常，双腿完全不能动，肚脐以下没有任何感觉。','肚脐是 T10 皮节：T10 平面损伤。']
 ],
 pracBtn:'🩺 练习', pracTip:'临床练习：损伤模拟、临床病例和三维测验', pracH:'临床练习',
 qzTab:'在 3D 中找', qzAsk:'指出这块肌肉：{0}', qzHint:'在模型上点击它；需要时旋转身体。', qzReg:'区域', qzN:'第 {0} 题',
 qzRight:'正确！这是{0}。', qzNo:'不对，这是{0}。', qzShowMe:'告诉我', qzShown:'高亮的就是{0}。', qzNext:'下一块肌肉 ▶', qzNone:'该区域没有肌肉。',
 prgH:'📈 我的进度', prgOk:'答对', prgLearnt:'已掌握', prgSolved:'已解决', prgDue:'现在需要复习：{0}', prgWrongOnly:'只练我答错的',
 prgNoWrong:'没有需要复习的错题。很好！', prgReset:'重置进度', prgSure:'确定吗？再点一次即重置',
 prgNote:'答错的题很快会再出现；已掌握的会在 1、3、7 天后再出现。连续两次找对一块肌肉即算“已掌握”。进度只保存在本设备上。',
 linkTip:'复制当前内容的链接', linkCopied:'链接已复制',
boneL:"骨",
jointL:"关节",
tapBone:"点击查看骨骼和关节名称",
bVert:"{0} 椎骨",
bRib:"第{0}肋",
bCost:"第{0}肋软骨",
bMc:"第{0}掌骨",
bMt:"第{0}跖骨",
bPh:"{1}{0}节骨",
bTooth:"{0}（{1}）",
bDisc:"{0} 下方的椎间盘",
bWords:{"proximal": "近", "middle": "中", "distal": "远", "upper": "上颌", "lower": "下颌", "thumb": "拇指", "index finger": "示指", "middle finger": "中指", "ring finger": "环指", "little finger": "小指", "big toe": "踇趾", "second toe": "第二趾", "third toe": "第三趾", "fourth toe": "第四趾", "little toe": "小趾", "central secondary incisor": "中切牙", "lateral secondary incisor": "侧切牙", "secondary canine": "尖牙", "first secondary premolar": "第一前磨牙", "second secondary premolar": "第二前磨牙", "first secondary molar": "第一磨牙", "second secondary molar": "第二磨牙"},
bones:{"arytenoid cartilage": "杓状软骨", "atlas": "寰椎 (C1)", "axis": "枢椎 (C2)", "body of sternum": "胸骨体", "calcaneal tendon": "跟腱", "calcaneus": "跟骨", "capitate": "头状骨", "clavicle": "锁骨", "corniculate cartilage": "小角软骨", "cricoid cartilage": "环状软骨", "cuboid bone": "骰骨", "cuneiform cartilage": "楔状软骨", "ethmoid": "筛骨", "femur": "股骨", "fibula": "腓骨", "frontal bone": "额骨", "gingiva of lower jaw": "下颌牙龈", "gingiva of upper jaw": "上颌牙龈", "hamate": "钩骨", "hip bone": "髋骨 (髂骨、坐骨、耻骨)", "humerus": "肱骨", "hyoid bone": "舌骨", "iliotibial tract": "髂胫束", "intermediate cuneiform bone": "中间楔骨", "interosseous membrane of forearm": "前臂骨间膜", "interosseous membrane of leg": "小腿骨间膜", "intervertebral disk": "椎间盘", "lateral cuneiform bone": "外侧楔骨", "lunate": "月骨", "major alar cartilage": "鼻翼大软骨", "mandible": "下颌骨", "manubrium": "胸骨柄", "maxilla": "上颌骨", "medial cuneiform bone": "内侧楔骨", "nasal bone": "鼻骨", "navicular bone of foot": "足舟骨", "occipital bone": "枕骨", "palatine bone": "腭骨", "parietal bone": "顶骨", "patella": "髌骨", "pisiform": "豌豆骨", "radius": "桡骨", "sacrum": "骶骨", "scaphoid": "手舟骨", "scapula": "肩胛骨", "sesamoid bone of foot": "足籽骨", "sphenoid bone": "蝶骨", "talus": "距骨", "temporal bone": "颞骨", "thyroid cartilage": "甲状软骨", "tibia": "胫骨", "trapezium": "大多角骨", "trapezoid": "小多角骨", "triquetral": "三角骨", "ulna": "尺骨", "vomer": "犁骨", "xiphoid process": "剑突", "zygomatic bone": "颧骨"},
joints:{"sho": "肩关节 (盂肱关节)", "elb": "肘关节", "wri": "腕关节 (桡腕关节)", "hip": "髋关节", "kne": "膝关节", "pf": "髌股关节", "ank": "踝关节 (距小腿关节)", "ac": "肩锁关节", "sc": "胸锁关节", "si": "骶髂关节", "sym": "耻骨联合", "tmj": "颞下颌关节", "ao": "寰枕关节", "aa": "寰枢关节"},
 bvBtn:"🦴 在骨上显示",
 bvBack:"↩ 普通视图",
 npRoute:"路径",
 plx:{"UT": "上干", "MT": "中干", "LT": "下干", "LC": "外侧束", "PC": "后束", "MC": "内侧束", "L": "腰丛", "LST": "腰骶干", "SCI": "骶丛"},
 npMus:"它支配的肌肉，按信号到达的先后顺序",
 romBtn:"📐 关节活动度",
 romH:"关节活动度",
 romPick:"动作",
 romNorm:"正常活动度 (AAOS)",
 romMus:"参与的肌肉 (主动肌)",
 romFrom:"从 {0}° 起",
 romPlay:"▶ 播放",
 romStop:"⏸ 停止",
 romAngle:"角度 (度)",
 romSrc:"正常活动度: AAOS (Greene 和 Heckman, 1994)。肌肉: Kendall、Neumann、Moore。模型只活动你选择的关节 (左侧)。标有“从 …° 起”的肌肉在角度到达时开始参与。",
 romJ:{"sh": "肩", "el": "肘", "fa": "前臂", "wr": "腕", "hip": "髋", "kn": "膝", "an": "踝与足", "neck": "颈椎", "trunk": "胸腰椎"},
 romPhH:"分期 (Kapandji)",
 romPh:{"f1": "盂肱关节屈曲：三角肌前部、喙肱肌、胸大肌锁骨部。", "f2": "肩胛骨上旋：斜方肌和前锯肌。", "f3": "脊柱参与：腰椎前凸增加 (竖脊肌)。", "a1": "盂肱关节外展：三角肌和冈上肌 (冈上肌主要在开始阶段)。", "a2": "肩胛骨上旋：斜方肌和前锯肌。肱骨外旋，使大结节从肩峰下通过。", "a3": "脊柱向对侧侧屈 (对侧竖脊肌)。双臂同时上举时：腰椎前凸增加。"},
 romM:{"flex": "屈曲", "ext": "伸展", "extf": "伸展 (从完全屈曲)", "abd": "外展", "add": "内收", "er": "外旋", "ir": "内旋", "pron": "旋前", "sup": "旋后", "rd": "桡偏", "ud": "尺偏", "df": "背屈", "pf": "跖屈", "inv": "内翻", "ev": "外翻", "lat": "侧屈", "rot": "旋转", "hab": "水平外展", "had": "水平内收"},
 romN:{"shFlex": "分期采用 Kapandji 的经典划分：实际上肩胛骨更早开始旋转，各期互相重叠。模型中只有上臂在动。", "shAbd": "冈上肌在最初约 15° 最重要，三角肌在整个范围内都参与。分期采用 Kapandji 的经典划分：实际上肩胛骨约 30° 起就开始旋转 (肩肱节律约 2:1)。模型中只有上臂在动。", "shRot": "此处上臂贴在体侧，肘屈 90°。量角时肩关节通常外展 90°。", "faMid": "肘屈 90°。起始位 (0°) 为中立位，拇指朝上。 模型无法旋转前臂，因此这里只高亮相关肌肉。", "fromFlex": "从完全屈曲回到 0°，以显示哪些肌肉完成伸展。", "hipFlex": "屈膝时测量：伸膝时腘绳肌把屈髋限制在约 90°。", "hipAdd": "测量时把另一侧下肢移开，以免阻挡。", "knFlex": "腘肌在屈膝开始时为膝关节“解锁”。", "latIpsi": "主要是身体侧屈一侧的肌肉在工作。", "neckRot": "向一侧转头：对侧胸锁乳突肌和同侧头夹肌。", "trRot": "向一侧转体：对侧腹外斜肌与同侧腹内斜肌协同。", "shHor": "起始位 (0°)：肩外展 90°，上臂伸向侧方。肩胛骨向脊柱靠拢 (斜方肌、菱形肌) 或离开脊柱 (前锯肌)。"},
 prnBtn:"🖨️ 打印讲义",
 prnH:"可打印或保存为 PDF 的讲义",
 prnIntro:"选择需要的内容。每份讲义为一页 A4，使用你所选的语言。",
 prnDerm:"皮节",
 prnMyo:"肌节与反射",
 prnNerv:"周围神经",
 prnNerve:"神经 · 神经根",
 prnGo:"🖨️ 打印或 PDF",
 prnHint:"如需 PDF，在打印窗口中选择“另存为 PDF”(iPhone：共享 → 打印，然后在预览上用两指放大)。",
 prnFront:"前面观",
 prnBack:"后面观",
 prnTable:"区域与关键点",
 prnDermNote:"圆点为 ISNCSCI (ASIA) 感觉关键点。皮节相互重叠且因人而异，此图为示意图。面部由三叉神经支配。",
 prnNervNote:"每条神经 (含其分支) 支配的肌肉。感觉区为示意。",
 prnFoot:"3D Anatomy Ultimate · mariostrouthos-wq.github.io/Anatomy3D · 教学材料，不能替代临床检查。来源：ISNCSCI 2019、Moore、Gray’s。",
 romMusH:"动作与活动度 (AAOS) · 点按查看",
 own:"© 2026 Mario Strouthos。保留所有权利。代码、文本、题目、临床病例、设计和标志均归作者所有；未经书面许可，禁止复制或转载。第三方解剖模型和库（three.js、three-mesh-bvh：MIT）沿用上文所列的各自许可。 <a href=\"privacy.html\" target=\"_blank\" rel=\"noopener\">隐私政策</a>",
 fsOn:"全屏大 3D",
 fsOff:"退出全屏",
 detShow:"显示信息面板",
 detHide:"隐藏信息面板（3D 更大）",
 shMore:"更多信息（拖动或点按）",
 shLess:"收起信息（拖动或点按）",
 f3dTip:"👁 隐藏按钮（或点按空白处）。点按任意位置即可恢复。点 ✕ 退出。",
 uiHide:"隐藏按钮"
})
