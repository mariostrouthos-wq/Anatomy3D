({
 title:'三维脊神经根', appTitle:'三维解剖',
 ordName:(n,p)=>'第'+n+({C:'颈',T:'胸',L:'腰',S:'骶',Co:'尾'})[p]+'神经',
 exit:'出口：', exitLow:'出口', prevRoot:'上一个神经根', nextRoot:'下一个神经根',
 lblMove:'主要运动 · 肌节', lblMus:'支配的肌肉', lblDerm:'皮节 · 感觉', lblAsia:'ASIA 感觉关键点',
 lblNerves:'神经', lblReflex:'反射', lblTest:'检查方法', lblNote:'临床要点',
 grpC:'颈神经', grpT:'胸神经', grpL:'腰神经', grpS:'骶神经', grpCo:'尾神经',
 slow3d:'三维模型加载较慢。请检查网络或换一个浏览器；图谱和表格可正常使用。',
 ld1:'正在加载解剖模型（约 4 MB）…', ld2:'正在加载解剖模型…', ld3:'正在准备肌肉、骨骼和皮肤…', ld4:'正在连接关节…', ld5:'皮节…',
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
 tendonRe:'腱|tendo', ldOrg:'正在加载器官（约 4 MB）…', orgErr:'器官未能加载：',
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
 }
})
