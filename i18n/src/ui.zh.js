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
 foot:'教学资料。皮节和肌节相互重叠且因人而异；图谱为示意性，遵循 ASIA/ISNCSCI 分类的关键点。骨骼、肌肉、皮肤、血管和器官来自解剖模型 <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>，© The Database Center for Life Science，许可证 <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>（网格处理：Human Atlas / Dagno）。女性身体：器官来自 Human Reference Atlas 3D Reference Organs，HuBMAP（CC BY 4.0），皮肤来自 MakeHuman（CC0），经由 <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener">open-anatomy-3d</a>（CC BY 4.0）获取并适配到本模型。女性身体的骨骼和肌肉来自男性参考模型。网格已简化并绑定运动骨架；模型中缺失的肌肉以示意形状显示。脊髓和神经根为示意。每块肌肉通常受 2–3 个神经根支配；此处显示主要的。缩写：C = 颈，T = 胸，L = 腰，S = 骶，Co = 尾。'
})
