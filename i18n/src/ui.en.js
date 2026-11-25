({
 title:'Spinal roots in 3D', appTitle:'3D Anatomy Ultimate',
 ordName:(n,p)=>n+(n%10==1&&n!=11?'st':n%10==2&&n!=12?'nd':n%10==3&&n!=13?'rd':'th')+' '+({C:'cervical',T:'thoracic',L:'lumbar',S:'sacral',Co:'coccygeal'})[p]+' spinal nerve',
 exit:'Exit:', exitLow:'exit', prevRoot:'Previous root', nextRoot:'Next root',
 lblMove:'Main movement · myotome', lblMus:'Muscles it supplies', lblDerm:'Dermatome · sensation', lblAsia:'ASIA key sensory point',
 lblNerves:'Nerves', lblReflex:'Reflex', lblTest:'How to test it', lblNote:'Clinical notes',
 grpC:'Cervical nerves', grpT:'Thoracic nerves', grpL:'Lumbar nerves', grpS:'Sacral nerves', grpCo:'Coccygeal nerve',
 slow3d:'The 3D model is slow to load. Check your connection or try another browser; the cards and the table work normally.',
 ld1:'Loading the anatomical model (about 2 MB)…', ld2:'Loading the anatomical model…', ld3:'Preparing muscles, bones and skin…', ld4:'Linking to the joints…', ld5:'Dermatomes…',
 asiaPt:'ASIA point', origin:'Origin', insertion:'Insertion',
 tendIns:'Insertion tendon of {0}', tendOri:'Origin tendon of {0}',
 phStart:'Starting position', phMove:'▶ The muscle’s action', phBack:'Return', phNeutral:'Neutral position',
 myoLbl:'Myotome · tap to see the movement in 3D', myoKey:'ISNCSCI key muscle (grade 0–5)',
 myoNote:'Myotomes overlap: each muscle usually receives 2–3 roots. The ISNCSCI examination tests 10 key muscles (C5–T1, L2–S1) on a 0–5 scale and 28 sensory points with light touch and pinprick (0–2).',
 myotome:'Myotome', keyMus:'ISNCSCI key muscle', myoLit:'{0} muscles of this root are highlighted',
 left:'left', right:'right', schem:'schematic shape', belongsL:'belongs to the muscle', belongsU:'Belongs to the muscle',
 noAnim:'this muscle’s movement is not simulated here (face, eye, larynx, tongue, small toe movements)',
 roots:'Roots', innervates:'Supplies {0} muscles', andOthersN:'and {0} more (highlighted on the model)', andMore:'and others',
 sensory:'sensory nerve, no muscles', nervHint:'Only this nerve’s muscles are shown; tap one to see its movement, or ✕ for all muscles',
 tendonRe:'tendon', ldOrg:'Loading organs (about 1.5 MB)…', orgErr:'The organs did not load: ',
 schemTip:'Schematic shape: this muscle is not in BodyParts3D', tapMove:'Tap to see the movement', tapNerve:'Tap to light up the muscles it supplies', tapSel:'Tap to select',
 spRootL:'spinal root', dermL:'dermatome', face:'<b>Face</b>: supplied by the trigeminal nerve (V), not by a spinal root', beneath:'Underneath:',
 loading:'Loading…', female:'♀ Female', male:'♂ Male', femBody:'Female body',
 femDesc:'skin, breasts, uterus, ovaries, uterine tubes and vagina (open “Urinary and genital”). The skeleton and muscles come from the male reference model.',
 femErr:'The female model did not load: ', surfNow:'On the surface now',
 axH:'{0} cm above the ground', axVert:'roughly at the level of vertebra {0}', axSac:'roughly at the level of the sacrum',
 midline:'in the midline', leftMm:'{0} mm left', rightMm:'{0} mm right', frontMm:'{0} mm anterior', backMm:'{0} mm posterior', musCut:'Muscles in this section',
 noVoice:'This device has no English voice. Android: Settings › Accessibility › Text-to-speech › Google › install “English”. iPhone: Settings › Accessibility › Spoken Content › Voices › English.',
 noTTS:'This browser does not support speech.', voiceTest:'Hello. This is how this voice sounds.',
 and:'and', to:'to', rootsLbl:'Roots', rootLbl:'Root', spinalRoot:'Spinal root',
 frac:{'1/2':'one half','1/3':'one third','2/3':'two thirds','1/4':'one quarter','3/4':'three quarters'},
 clRange:'from {0} to {1} degrees', clDeg:'{0} degrees', or:'or',
 spAct:'Action', spNerve:'Nerve', spMove:'Main movement', spDerm:'Dermatome', spReflex:'Reflex',
 sndOn:'🔊 Sound: on', sndOff:'🔇 Sound: off', sndHello:'Sound is on. Tap a muscle, a nerve or a root to hear its description.',
 allBody:'Whole body', allBodyL:'the whole body', micDenied:'The microphone is not allowed here; continuing with thinking time.',
 cmd:{next:'next|continue|go on|skip', again:'again|repeat', stop:'stop|end|finish', pause:'pause'},
 stopw:'the a an of to in on at by from for and with is are root roots nerve muscle',
 qNerve:'Which nerve supplies {0}?', qAct:'What is the action of {0}?', qOri:'Where does {0} originate?', qIns:'Where does {0} insert?', qRoots:'Which spinal roots supply {0}?',
 thinkAns:'think about the answer…', qRight:'Correct!', qAlmost:'Almost.', qWrong:'Not quite.', theAns:'The answer:',
 progress:'You have finished {0} of {1}. Let’s continue.', doneSay:'End of this section. Well done!',
 start:'▶ Start', stop:'■ Stop', stopped:'Stopped.', startSay:'Let’s begin: {0}, {1} muscles.',
 quizIntro:'You will hear a question, have a little time to answer out loud, and then hear the correct answer.',
 noSR:'This browser has no speech recognition',
 intro:'Rotate the body, zoom, and pick a root. The root lights up from the spinal cord to its exit foramen, follows the course of the nerve, colours its dermatome and lights up the muscles it supplies (myotome). Tap any of the <b id="musCount">…</b> muscles of the real anatomical model to see its nerve, its roots and the movement it performs.',
 rule1:`<h3>Where each root exits</h3>
        <ul>
          <li><span class="k">C1–C7</span>: <b>above</b> the vertebra of the same number</li>
          <li><span class="k">C8</span>: between C7 and T1 (it has no vertebra of its own)</li>
          <li><span class="k">T1 and below</span>: <b>below</b> the vertebra of the same number</li>
        </ul>
        <p style="margin-top:8px">That is why there are 7 cervical vertebrae but 8 cervical nerves. Total: 31 pairs (8 C, 12 T, 5 L, 5 S, 1 Co).</p>`,
 rule2:`<h3>Disc herniation: which root is compressed</h3>
        <ul>
          <li>Neck: C5–C6 → <span class="k">C6</span> · C6–C7 → <span class="k">C7</span></li>
          <li>Low back: L4–L5 → <span class="k">L5</span> · L5–S1 → <span class="k">S1</span></li>
        </ul>
        <p style="margin-top:8px">In the lumbar spine the usual (posterolateral) herniation catches the root that exits at the <b>next</b> level down.</p>`,
 rule3:`<h3>Reflexes by rhyme</h3>
        <ul>
          <li><span class="k">S1–S2</span> “buckle my shoe” → Achilles (ankle)</li>
          <li><span class="k">L3–L4</span> “kick the door” → patellar (knee)</li>
          <li><span class="k">C5–C6</span> “pick up sticks” → biceps, brachioradialis</li>
          <li><span class="k">C7–C8</span> “lay them straight” → triceps</li>
        </ul>`,
 rule4:`<h3>Skin landmarks</h3>
        <ul>
          <li><span class="k">C4</span> top of the shoulder · <span class="k">C6</span> thumb · <span class="k">C7</span> middle finger · <span class="k">C8</span> little finger</li>
          <li><span class="k">T4</span> nipples · <span class="k">T6</span> xiphoid · <span class="k">T10</span> umbilicus · <span class="k">T12/L1</span> groin</li>
          <li><span class="k">L4</span> medial malleolus · <span class="k">L5</span> big toe · <span class="k">S1</span> little toe &amp; heel</li>
          <li><span class="k">S3–S5</span> “saddle” area around the anus</li>
        </ul>`,
 rule5:`<h3>Breathing &amp; sphincters</h3>
        <ul>
          <li><span class="k">C3, C4, C5</span> keep the diaphragm alive (phrenic nerve)</li>
          <li><span class="k">T1–T12</span> intercostals and abdominals (cough, forced expiration)</li>
          <li><span class="k">S2, S3, S4</span> bladder, bowel, erection (pudendal &amp; pelvic splanchnic nerves)</li>
          <li><span class="k">T1–L2</span> sympathetic outflow</li>
        </ul>`,
 rule6:`<h3>Muscle strength grading (MRC)</h3>
        <div class="mrc">
          <b>0</b><span>No contraction</span>
          <b>1</b><span>Flicker of contraction, no movement</span>
          <b>2</b><span>Movement with gravity eliminated</span>
          <b>3</b><span>Movement against gravity</span>
          <b>4</b><span>Against resistance, reduced</span>
          <b>5</b><span>Normal power</span>
        </div>`,
 foot:'Educational material. Dermatomes and myotomes overlap and vary between people; the maps are schematic and follow the key points of the ASIA / ISNCSCI classification. Bones, muscles, skin, vessels and organs come from the anatomical model <a href="https://dbarchive.biosciencedbc.jp/en/bodyparts3d/" target="_blank" rel="noopener">BodyParts3D</a>, © The Database Center for Life Science, licensed <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a> (mesh preparation: Human Atlas / Dagno). Female body: organs from the Human Reference Atlas 3D Reference Organs, HuBMAP (CC BY 4.0), MakeHuman skin (CC0), via <a href="https://github.com/MervinR07/open-anatomy-3d" target="_blank" rel="noopener">open-anatomy-3d</a> (CC BY 4.0), fitted to this model. The skeleton and muscles of the female body come from the male reference model. The meshes were simplified and given a rig for movement; muscles missing from the model are shown schematically. The spinal cord and roots are schematic. Each muscle is usually supplied by 2–3 roots; the main ones are shown here. Abbreviations: C = cervical, T = thoracic, L = lumbar, S = sacral, Co = coccygeal.',
 lesBtn:'🩺 Lesion', lesTip:'Lesion simulation: nerve, root or spinal cord', lesH:'Lesion simulation', lesPick:'Lesion', lesExit:'Exit the simulation',
 lesGrpUL:'Upper limb nerves', lesGrpLL:'Lower limb nerves', lesGrpPl:'Brachial plexus', lesGrpR:'Roots (radiculopathy)', lesGrpSC:'Spinal cord (complete injury)',
 lesErb:'Erb palsy (upper trunk, {0})', lesKlu:'Klumpke palsy (lower trunk, {0})', lesBplAll:'Complete brachial plexus injury ({0})',
 lesRootOpt:'{0} radiculopathy', lesCordOpt:'Injury at level {0}',
 lesCause:'Common cause', lesSign:'What you see', lesRefl:'Reflexes', lesSens:'Sensation', lesPara:'Paralysed muscles', lesWeak:'Weak muscles',
 lgPara:'paralysis', lgWeak:'weakness', lgNumb:'numbness', lesNone:'none',
 lesSide:'The lesion is shown on the patient’s left side; the right side stays normal for comparison.',
 lesNoSens:'No sensory loss (motor nerve).', lesReflNone:'No key reflex changes.',
 lesRootCause:'Usually a herniated {0} intervertebral disc.', lesRootSign:'Weakness in: {0}.', lesRootSens:'Numbness and radiating pain in the {0} dermatome: {1}.', lesRootRefl:'Reduced: {0}.',
 lesRootNote:'In radiculopathy muscles become weak but rarely paralysed, because each muscle receives 2–3 roots.',
 lesCordCause:'Road accident, fall, diving into shallow water or sports injury.', lesTetra:'Tetraplegia', lesParapl:'Paraplegia',
 lesCordSign:'{0}: paralysis below {1} on both sides; loss of bladder and bowel control.',
 lesCordDia:'The diaphragm (C3–C5) is weak: risk of respiratory failure.', lesCordAD:'Risk of autonomic dysreflexia (injury at T6 or above).',
 lesCordRefl:'Absent below the lesion at first (spinal shock); after days to weeks brisk, with clonus and a positive Babinski sign.',
 lesCordSens:'No sensation below the {0} dermatome, including around the anus (S4–S5).',
 lesNow:'paralysed muscles: {0} · weak: {1}', lesNumbNow:'blue: numbness',
 les:{
  ax:['Fracture of the surgical neck of the humerus or shoulder dislocation.','Weak shoulder abduction, deltoid wasting (“squared-off” shoulder).','Numbness over the lateral shoulder, over the deltoid.',''],
  mc:['Rarely isolated; trauma or stretch in the axilla.','Weak elbow flexion and supination (biceps, brachialis).','Numbness on the lateral forearm.','Biceps reflex: reduced.'],
  med:['High lesion: supracondylar fracture or injury at the elbow. In carpal tunnel syndrome only the thenar muscles and the fingers are affected.','“Hand of benediction” when trying to make a fist; cannot oppose the thumb (“ape hand”), thenar wasting.','Numbness on the palmar side of the thumb, index, middle and half of the ring finger.',''],
  uln:['Trauma or compression behind the medial epicondyle (cubital tunnel syndrome).','Ulnar claw of the ring and little fingers; cannot spread or close the fingers; positive Froment sign.','Numbness of the little finger and half of the ring finger.',''],
  rad:['High lesion: pressure in the axilla (crutch) or fracture of the humerus.','Wrist and finger drop; weak elbow extension.','Numbness on the back of the hand near the thumb and on the back of the arm and forearm.','Triceps and brachioradialis reflexes: reduced.'],
  pin:['Entrapment at the supinator (arcade of Frohse) or fracture of the radial head.','Finger drop without wrist drop; the wrist deviates radially on extension.','',''],
  lth:['Injury to the lateral chest wall, mastectomy or a heavy backpack.','Winged scapula (medial border lifts) when pushing against a wall; difficulty raising the arm overhead.','',''],
  ssc:['Compression at the suprascapular notch (cyst, traction, volleyball players).','Weak start of abduction and external rotation; wasting of supraspinatus and infraspinatus.','',''],
  dsc:['Rare; entrapment in the middle scalene.','Weak rhomboids and levator scapulae; mild scapular winging.','',''],
  tdo:['Trauma or surgery in the axilla.','Weak extension, adduction and internal rotation of the shoulder (latissimus dorsi).','',''],
  phr:['Mediastinal tumour, chest surgery or neck injury.','Paralysed hemidiaphragm: raised on X-ray, paradoxical movement, breathlessness when lying flat.','',''],
  fem:['Iliopsoas haematoma, hip or pelvic surgery.','Weak knee extension (quadriceps); the knee buckles when walking, difficulty with stairs.','Numbness on the front of the thigh and the medial leg (saphenous nerve).','Patellar reflex: reduced or absent.'],
  obt:['Difficult labour, pelvic surgery or pelvic fracture.','Weak thigh adduction; walks with the leg swung outwards.','Numbness in a small area on the medial thigh.','Adductor reflex: reduced.'],
  sgl:['Gluteal injection in the wrong place or hip surgery.','Positive Trendelenburg sign: the pelvis drops to the healthy side when standing on the affected leg.','',''],
  igl:['Hip surgery through a posterior approach.','Weak gluteus maximus: difficulty climbing stairs and rising from a chair.','',''],
  sci:['Posterior hip dislocation, acetabular fracture or gluteal injection.','Weak knee flexion and all muscles below the knee: foot drop.','Numbness below the knee, except the medial side of the leg.','Ankle reflex: reduced or absent.'],
  tib:['Injury in the popliteal fossa; distally, tarsal tunnel syndrome.','Weak plantar flexion and inversion; cannot stand on tiptoe.','Numbness of the sole and heel.','Ankle reflex: reduced.'],
  cpn:['Pressure at the fibular neck (crossed legs, plaster cast, fracture).','Foot drop with a steppage gait; weak dorsiflexion and eversion.','Numbness on the lateral leg and the dorsum of the foot.','The ankle reflex stays normal.'],
  dpn:['Anterior compartment syndrome of the leg.','Foot drop; eversion is preserved.','Numbness only between the big and second toes.',''],
  spn:['Injury or lateral compartment syndrome of the leg.','Weak eversion of the foot.','Numbness on the dorsum of the foot.',''],
  bpl:['Severe traction (motorcycle accident) or avulsion of the roots from the cord.','Flaccid, paralysed arm; if T1 is avulsed, Horner syndrome (ptosis, miosis).','No sensation over almost the whole arm.','Biceps, brachioradialis and triceps reflexes: absent.'],
  erb:['Difficult birth (shoulder dystocia) or a fall onto the shoulder.','“Waiter’s tip” position: shoulder adducted and internally rotated, elbow extended, forearm pronated.','Numbness on the lateral arm and forearm.','Biceps and brachioradialis reflexes: reduced.'],
  klu:['Sudden upward pull of the arm (birth, grabbing to break a fall) or Pancoast tumour.','Claw hand of all fingers, wasting of the small hand muscles, often Horner syndrome.','Numbness on the medial forearm and hand.','Finger flexor reflex: reduced.']
 },
 lesTabSim:'Simulation', lesTabCase:'Clinical cases', casePt:'The patient', caseQ:'Where is the lesion?', caseHint:'pick an answer on the card',
 caseN:'Case {0} of {1}', caseScore:'Correct: {0} of {1}', caseWrong:'No. Correct: {0}.', caseNext:'Next case ▶',
 cases:[
  ['An elderly woman uses crutches that press into the armpit. She cannot straighten the elbow, wrist or fingers and has numbness on the back of the hand near the thumb.','Wrist drop together with a weak triceps means the radial nerve is damaged high up, in the axilla, before its branches to the triceps.'],
  ['A woman with a supracondylar fracture. When she makes a fist, the index and middle fingers stay straight. She has numbness on the palm from the thumb to the middle finger.','The “hand of benediction” and numbness of the lateral 3½ fingers point to the median nerve.'],
  ['He leans on his elbows at the desk all day. The ring and little fingers curl like a claw, he cannot hold paper between thumb and index finger, and the little finger is numb.','Numbness only in 1½ fingers, with no numbness of the forearm: ulnar nerve. A C8 root lesion would also involve the medial forearm.'],
  ['After a shoulder dislocation he cannot lift the arm out to the side. He has numbness in a small patch on the outer shoulder.','The axillary nerve winds around the surgical neck of the humerus. The small numb patch over the deltoid is the key.'],
  ['After a mastectomy, the shoulder blade lifts off the chest wall when she pushes against a wall. There is no numbness.','Winged scapula with no sensory loss: long thoracic nerve, which supplies serratus anterior.'],
  ['A newborn after a difficult delivery. The arm hangs internally rotated, with the elbow straight and the palm facing backwards.','The “waiter’s tip” position points to the upper trunk of the brachial plexus (C5–C6).'],
  ['He grabbed a branch while falling. Now all fingers are clawed, the medial forearm is numb and the eyelid droops on the same side.','Claw of all fingers plus Horner syndrome: lower trunk (C8–T1).'],
  ['Neck pain running down to the thumb. Weak elbow flexion and wrist extension; reduced brachioradialis reflex.','Neck pain, numb thumb and a reduced brachioradialis reflex: C6 root (C5–C6 disc).'],
  ['Neck pain running down to the middle finger. Weak triceps and a reduced triceps reflex.','Middle finger, triceps and triceps reflex: C7 root, the most common cervical radiculopathy.'],
  ['After hours with crossed legs, he drags his toes and lifts the knee high to walk. The dorsum of the foot is numb. The ankle reflex is normal and foot inversion is strong.','Foot drop with strong inversion (tibialis posterior, tibial nerve) means the common fibular nerve, not the L5 root.'],
  ['Low back pain running down the outer leg to the big toe. Weak big-toe extension and weak hip abduction; reflexes are normal.','Hip abduction (gluteal muscles) is weak too: the lesion is at the L5 root, not the fibular nerve.'],
  ['Low back pain running down the back of the calf to the outer sole. She cannot stand on tiptoe; the ankle reflex is absent.','Back pain, numbness of the outer sole and a lost ankle reflex: S1 root (L5–S1 disc).'],
  ['Low back pain running down the inner leg. Weak knee extension and ankle dorsiflexion; reduced patellar reflex.','Reduced patellar reflex with a weak tibialis anterior and back pain: L4 root. The femoral nerve does not supply tibialis anterior.'],
  ['After a groin catheterisation (haematoma), the knee buckles when walking and the front of the thigh is numb. The patellar reflex is absent. No back pain.','Numb anterior thigh, weak quadriceps and no back pain after a groin procedure: femoral nerve.'],
  ['After a gluteal injection, when he stands on the left leg the pelvis drops to the right.','The Trendelenburg sign shows weak gluteus medius and minimus: superior gluteal nerve.'],
  ['He dived into shallow water. He can bend the elbows and lift the wrists, but cannot straighten the elbows or move the fingers or legs. He feels down to the thumb, not below.','Biceps and wrist extensors work, triceps does not: the lowest normal level is C6.'],
  ['She fell from a ladder. She moves her arms normally but not her legs at all, and feels nothing below the navel.','The navel is the T10 dermatome: injury at level T10.']
 ],
 pracBtn:'🩺 Practice', pracTip:'Clinical practice: lesion simulation, clinical cases and a 3D quiz', pracH:'Clinical practice',
 qzTab:'Find it in 3D', qzAsk:'Show the muscle: {0}', qzHint:'Tap it on the model; rotate the body if needed.', qzReg:'Region', qzN:'Question {0}',
 qzRight:'Correct! This is {0}.', qzNo:'No, this is {0}.', qzShowMe:'Show me', qzShown:'{0} is the highlighted muscle.', qzNext:'Next muscle ▶', qzNone:'There are no muscles in this region.',
 prgH:'📈 My progress', prgOk:'Correct', prgLearnt:'Learnt', prgSolved:'Solved', prgDue:'Due for review now: {0}', prgWrongOnly:'Only the ones I got wrong',
 prgNoWrong:'You have no mistakes to review. Well done!', prgReset:'Reset progress', prgSure:'Sure? Tap again to reset',
 prgNote:'What you get wrong comes back soon; what you know comes back after 1, 3 and 7 days. A muscle counts as “learnt” once you find it correctly twice in a row. Progress is saved on this device only.',
 linkTip:'Copy a link to what you are viewing', linkCopied:'link copied',
boneL:"Bone",
jointL:"Joint",
tapBone:"Tap for the name of the bone and joint",
bVert:"{0} vertebra",
bRib:"Rib {0}",
bCost:"Costal cartilage {0}",
bMc:"Metacarpal {0}",
bMt:"Metatarsal {0}",
bPh:"{0} phalanx of the {1}",
bTooth:"{0} ({1})",
bDisc:"Intervertebral disc below {0}",
bWords:{"proximal": "Proximal", "middle": "Middle", "distal": "Distal", "upper": "upper jaw", "lower": "lower jaw", "thumb": "thumb", "index finger": "index finger", "middle finger": "middle finger", "ring finger": "ring finger", "little finger": "little finger", "big toe": "big toe", "second toe": "second toe", "third toe": "third toe", "fourth toe": "fourth toe", "little toe": "little toe", "central secondary incisor": "Central incisor", "lateral secondary incisor": "Lateral incisor", "secondary canine": "Canine", "first secondary premolar": "First premolar", "second secondary premolar": "Second premolar", "first secondary molar": "First molar", "second secondary molar": "Second molar"},
bones:{"arytenoid cartilage": "Arytenoid cartilage", "atlas": "Atlas (C1)", "axis": "Axis (C2)", "body of sternum": "Body of sternum", "calcaneal tendon": "Achilles (calcaneal) tendon", "calcaneus": "Calcaneus", "capitate": "Capitate", "clavicle": "Clavicle", "corniculate cartilage": "Corniculate cartilage", "cricoid cartilage": "Cricoid cartilage", "cuboid bone": "Cuboid", "cuneiform cartilage": "Cuneiform cartilage", "ethmoid": "Ethmoid bone", "femur": "Femur", "fibula": "Fibula", "frontal bone": "Frontal bone", "gingiva of lower jaw": "Gingiva of lower jaw", "gingiva of upper jaw": "Gingiva of upper jaw", "hamate": "Hamate", "hip bone": "Hip bone (ilium, ischium, pubis)", "humerus": "Humerus", "hyoid bone": "Hyoid bone", "iliotibial tract": "Iliotibial tract", "intermediate cuneiform bone": "Intermediate cuneiform", "interosseous membrane of forearm": "Interosseous membrane of forearm", "interosseous membrane of leg": "Interosseous membrane of leg", "intervertebral disk": "Intervertebral disc", "lateral cuneiform bone": "Lateral cuneiform", "lunate": "Lunate", "major alar cartilage": "Major alar cartilage", "mandible": "Mandible", "manubrium": "Manubrium of sternum", "maxilla": "Maxilla", "medial cuneiform bone": "Medial cuneiform", "nasal bone": "Nasal bone", "navicular bone of foot": "Navicular (foot)", "occipital bone": "Occipital bone", "palatine bone": "Palatine bone", "parietal bone": "Parietal bone", "patella": "Patella", "pisiform": "Pisiform", "radius": "Radius", "sacrum": "Sacrum", "scaphoid": "Scaphoid (hand)", "scapula": "Scapula", "sesamoid bone of foot": "Sesamoid bone of foot", "sphenoid bone": "Sphenoid bone", "talus": "Talus", "temporal bone": "Temporal bone", "thyroid cartilage": "Thyroid cartilage", "tibia": "Tibia", "trapezium": "Trapezium", "trapezoid": "Trapezoid", "triquetral": "Triquetrum", "ulna": "Ulna", "vomer": "Vomer", "xiphoid process": "Xiphoid process", "zygomatic bone": "Zygomatic bone"},
joints:{"sho": "Shoulder joint (glenohumeral)", "elb": "Elbow joint", "wri": "Wrist joint (radiocarpal)", "hip": "Hip joint", "kne": "Knee joint", "pf": "Patellofemoral joint", "ank": "Ankle joint (talocrural)", "ac": "Acromioclavicular joint", "sc": "Sternoclavicular joint", "si": "Sacroiliac joint", "sym": "Pubic symphysis", "tmj": "Temporomandibular joint", "ao": "Atlanto-occipital joint", "aa": "Atlantoaxial joint"},
 bvBtn:"🦴 Show on bone",
 bvBack:"↩ Normal view",
 npRoute:"Pathway",
 plx:{"UT": "Upper trunk", "MT": "Middle trunk", "LT": "Lower trunk", "LC": "Lateral cord", "PC": "Posterior cord", "MC": "Medial cord", "L": "Lumbar plexus", "LST": "Lumbosacral trunk", "SCI": "Sacral plexus"},
 npMus:"its muscles, in the order the signal reaches them",
 romBtn:"📐 Range of motion",
 romH:"Joint range of motion",
 romPick:"Movement",
 romNorm:"Normal range (AAOS)",
 romMus:"Muscles at work (prime movers)",
 romFrom:"from {0}°",
 romPlay:"▶ Play",
 romStop:"⏸ Stop",
 romAngle:"Angle in degrees",
 romSrc:"Normal range: AAOS (Greene & Heckman, 1994). Muscles: Kendall, Neumann, Moore. The model moves only the joint you choose, on the left side. Muscles marked “from …°” join in once the angle gets there.",
 romJ:{"sh": "Shoulder", "el": "Elbow", "fa": "Forearm", "wr": "Wrist", "hip": "Hip", "kn": "Knee", "an": "Ankle and foot", "neck": "Cervical spine", "trunk": "Thoracolumbar spine"},
 romPhH:"Phases (Kapandji)",
 romPh:{"f1": "Flexion at the glenohumeral joint: anterior deltoid, coracobrachialis, clavicular head of pectoralis major.", "f2": "The scapula rotates upward: trapezius and serratus anterior.", "f3": "The spine helps: increased lumbar lordosis (erector spinae).", "a1": "Abduction at the glenohumeral joint: deltoid and supraspinatus (supraspinatus mostly at the start).", "a2": "The scapula rotates upward: trapezius and serratus anterior. The humerus rotates laterally so the greater tubercle clears the acromion.", "a3": "The spine bends to the opposite side (erector spinae of the opposite side). With both arms up: increased lumbar lordosis."},
 romM:{"flex": "Flexion", "ext": "Extension", "extf": "Extension (from full flexion)", "abd": "Abduction", "add": "Adduction", "er": "External rotation", "ir": "Internal rotation", "pron": "Pronation", "sup": "Supination", "rd": "Radial deviation", "ud": "Ulnar deviation", "df": "Dorsiflexion", "pf": "Plantarflexion", "inv": "Inversion", "ev": "Eversion", "lat": "Lateral flexion", "rot": "Rotation", "hab": "Horizontal abduction", "had": "Horizontal adduction"},
 romN:{"shFlex": "The phases follow Kapandji’s classic scheme: in reality the scapula starts rotating earlier and the phases overlap. In the model only the arm moves.", "shAbd": "Supraspinatus matters most in the first ~15°; deltoid works through the whole range. The phases follow Kapandji’s classic scheme: in reality the scapula starts rotating from about 30° (scapulohumeral rhythm about 2:1). In the model only the arm moves.", "shRot": "Here the arm is by the side with the elbow at 90°. For goniometry the shoulder is usually abducted to 90°.", "faMid": "Elbow at 90°. The starting point (0°) is mid-position, thumb pointing up. The model cannot twist the forearm, so here only the muscles light up.", "fromFlex": "Starts from full flexion and returns to 0°, to show which muscles do the extension.", "hipFlex": "With the knee bent: with the knee straight the hamstrings limit flexion to about 90°.", "hipAdd": "When measuring, the other leg is moved out of the way.", "knFlex": "Popliteus “unlocks” the knee at the start of flexion.", "latIpsi": "Mainly the muscles on the side the body bends towards are working.", "neckRot": "Turning to one side: sternocleidomastoid of the opposite side and splenius of the same side.", "trRot": "Turning to one side: external oblique of the opposite side together with internal oblique of the same side.", "shHor": "Start (0°) is the shoulder abducted to 90°, arm out to the side. The scapula moves towards the spine (trapezius, rhomboids) or away from it (serratus anterior)."},
 prnBtn:"🖨️ Handouts",
 prnH:"Handouts to print or save as PDF",
 prnIntro:"Choose what you want. Each handout is an A4 page, in the language you have selected.",
 prnDerm:"Dermatomes",
 prnMyo:"Myotomes and reflexes",
 prnNerv:"Peripheral nerves",
 prnNerve:"Nerve · roots",
 prnGo:"🖨️ Print or PDF",
 prnHint:"For a PDF, choose “Save as PDF” in the print window (on iPhone: Share → Print, then pinch out on the preview).",
 prnFront:"Front view",
 prnBack:"Back view",
 prnTable:"areas and key points",
 prnDermNote:"Dots are the ISNCSCI (ASIA) key sensory points. Dermatomes overlap and vary between people; the map is schematic. The face is supplied by the trigeminal nerve.",
 prnNervNote:"Muscles of each nerve including its branches. Sensory areas are schematic.",
 prnFoot:"3D Anatomy Ultimate · mariostrouthos-wq.github.io/Anatomy3D · Educational material; not a substitute for clinical examination. Sources: ISNCSCI 2019, Moore, Gray’s.",
 romMusH:"Movements and range in degrees (AAOS) · tap to see it",
 own:"© 2026 Mario Strouthos. All rights reserved. The code, texts, questions, clinical cases, design and logo belong to the author; copying or republishing without written permission is prohibited. Third-party anatomical models and libraries (three.js, three-mesh-bvh: MIT) keep their own licences, as listed above. <a href=\"privacy.html\" target=\"_blank\" rel=\"noopener\">Privacy policy</a>",
 fsOn:"Big 3D, full screen",
 fsOff:"Exit full screen",
 detShow:"Show the info panel",
 detHide:"Hide the info panel (bigger 3D)",
 shMore:"More details (drag or tap)",
 shLess:"Collapse details (drag or tap)",
 f3dTip:"👁 hides the buttons (or tap an empty spot). Tap anywhere to bring them back. ✕ to exit.",
 uiHide:"Hide the buttons"
})
