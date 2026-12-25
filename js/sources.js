/* Πηγές και βιβλιογραφία (Apple 1.4.1: οι πηγές να φαίνονται εύκολα, με συνδέσμους).
   1) Οθόνη «📚 Πηγές και βιβλιογραφία» (μενού ☰, #sources, κουμπί σε κάθε κάρτα) με όλες τις πηγές της εφαρμογής.
   2) Οι γραμμές «Πηγές: …» των καρτών γίνονται σύνδεσμοι (βιβλία → WorldCat, μελέτες → PubMed, StatPearls → NCBI Bookshelf).
   3) Κάθε κάρτα στο #detail παίρνει στο τέλος τη γραμμή «📚 Πηγές και βιβλιογραφία · εκπαιδευτικό υλικό». */
(function(){
const L=String(window.LANG||document.documentElement.lang||'en').slice(0,2);
const T={
 el:{h:'Πηγές και βιβλιογραφία',btn:'Πηγές και βιβλιογραφία',intro:'Όλο το κλινικό περιεχόμενο της εφαρμογής βασίζεται στις παρακάτω πηγές. Πάτα μια πηγή για να την ανοίξεις. Κάθε κάρτα δείχνει και τις δικές της πηγές.',disc:'Εκπαιδευτικό υλικό για φοιτητές και επαγγελματίες υγείας. Δεν αποτελεί ιατρική συμβουλή, διάγνωση ή θεραπεία και δεν αντικαθιστά την κλινική εξέταση. Για οποιοδήποτε πρόβλημα υγείας απευθύνσου σε γιατρό ή φυσικοθεραπευτή.',books:'Ανατομία, κινησιολογία και κλινική εξέταση',neuro:'Ρίζες, δερμοτόμια, μυοτόμια και αντανακλαστικά',tests:'Κλινικά τεστ: ευαισθησία και ειδικότητα',rhb:'Πρωτόκολλα αποκατάστασης',ref:'Κλινικός οδηγός ανατομίας',data:'3D μοντέλο και εικόνες',ask:'Ο βοηθός 🤖 δείχνει κάτω από κάθε απάντηση τους συνδέσμους των πηγών του.',foot:'Εκπαιδευτικό υλικό, όχι ιατρική συμβουλή',close:'Κλείσιμο',n:'πηγές'},
 en:{h:'Sources and references',btn:'Sources and references',intro:'All clinical content in the app is based on the sources below. Tap a source to open it. Each card also shows its own sources.',disc:'Educational content for students and health professionals. It is not medical advice, diagnosis or treatment and does not replace a clinical examination. For any health problem, see a doctor or physiotherapist.',books:'Anatomy, kinesiology and clinical examination',neuro:'Roots, dermatomes, myotomes and reflexes',tests:'Clinical tests: sensitivity and specificity',rhb:'Rehabilitation protocols',ref:'Clinical anatomy guide',data:'3D model and images',ask:'The 🤖 assistant shows the links to its sources under every answer.',foot:'Educational content, not medical advice',close:'Close',n:'sources'},
 es:{h:'Fuentes y referencias',btn:'Fuentes y referencias',intro:'Todo el contenido clínico de la app se basa en las fuentes siguientes. Toca una fuente para abrirla. Cada tarjeta muestra también sus propias fuentes.',disc:'Contenido educativo para estudiantes y profesionales de la salud. No es consejo médico, diagnóstico ni tratamiento y no sustituye la exploración clínica. Ante cualquier problema de salud, consulta a un médico o fisioterapeuta.',books:'Anatomía, kinesiología y exploración clínica',neuro:'Raíces, dermatomas, miotomas y reflejos',tests:'Pruebas clínicas: sensibilidad y especificidad',rhb:'Protocolos de rehabilitación',ref:'Guía de anatomía clínica',data:'Modelo 3D e imágenes',ask:'El asistente 🤖 muestra los enlaces a sus fuentes debajo de cada respuesta.',foot:'Contenido educativo, no consejo médico',close:'Cerrar',n:'fuentes'},
 fr:{h:'Sources et références',btn:'Sources et références',intro:'Tout le contenu clinique de l’application repose sur les sources ci-dessous. Touchez une source pour l’ouvrir. Chaque fiche indique aussi ses propres sources.',disc:'Contenu pédagogique pour les étudiants et les professionnels de santé. Ce n’est ni un avis médical, ni un diagnostic, ni un traitement, et cela ne remplace pas l’examen clinique. Pour tout problème de santé, consultez un médecin ou un kinésithérapeute.',books:'Anatomie, kinésiologie et examen clinique',neuro:'Racines, dermatomes, myotomes et réflexes',tests:'Tests cliniques : sensibilité et spécificité',rhb:'Protocoles de rééducation',ref:'Guide d’anatomie clinique',data:'Modèle 3D et images',ask:'L’assistant 🤖 affiche les liens vers ses sources sous chaque réponse.',foot:'Contenu pédagogique, pas un avis médical',close:'Fermer',n:'sources'},
 de:{h:'Quellen und Literatur',btn:'Quellen und Literatur',intro:'Alle klinischen Inhalte der App beruhen auf den folgenden Quellen. Tippe auf eine Quelle, um sie zu öffnen. Jede Karte zeigt außerdem ihre eigenen Quellen.',disc:'Lernmaterial für Studierende und Gesundheitsfachleute. Es ist keine medizinische Beratung, Diagnose oder Behandlung und ersetzt keine klinische Untersuchung. Bei gesundheitlichen Beschwerden wende dich an eine Ärztin, einen Arzt oder eine Physiotherapeutin bzw. einen Physiotherapeuten.',books:'Anatomie, Kinesiologie und klinische Untersuchung',neuro:'Wurzeln, Dermatome, Myotome und Reflexe',tests:'Klinische Tests: Sensitivität und Spezifität',rhb:'Rehabilitationsprotokolle',ref:'Leitfaden klinische Anatomie',data:'3D-Modell und Bilder',ask:'Der 🤖 Assistent zeigt unter jeder Antwort die Links zu seinen Quellen.',foot:'Lernmaterial, keine medizinische Beratung',close:'Schließen',n:'Quellen'},
 it:{h:'Fonti e bibliografia',btn:'Fonti e bibliografia',intro:'Tutti i contenuti clinici dell’app si basano sulle fonti qui sotto. Tocca una fonte per aprirla. Ogni scheda mostra anche le proprie fonti.',disc:'Materiale didattico per studenti e professionisti sanitari. Non è un consiglio medico, una diagnosi o una terapia e non sostituisce l’esame clinico. Per qualsiasi problema di salute rivolgiti a un medico o a un fisioterapista.',books:'Anatomia, chinesiologia ed esame clinico',neuro:'Radici, dermatomeri, miotomeri e riflessi',tests:'Test clinici: sensibilità e specificità',rhb:'Protocolli di riabilitazione',ref:'Guida di anatomia clinica',data:'Modello 3D e immagini',ask:'L’assistente 🤖 mostra i link alle sue fonti sotto ogni risposta.',foot:'Materiale didattico, non consiglio medico',close:'Chiudi',n:'fonti'},
 pt:{h:'Fontes e referências',btn:'Fontes e referências',intro:'Todo o conteúdo clínico do app se baseia nas fontes abaixo. Toque em uma fonte para abri-la. Cada cartão também mostra as próprias fontes.',disc:'Conteúdo educativo para estudantes e profissionais de saúde. Não é aconselhamento médico, diagnóstico nem tratamento e não substitui o exame clínico. Para qualquer problema de saúde, procure um médico ou fisioterapeuta.',books:'Anatomia, cinesiologia e exame clínico',neuro:'Raízes, dermátomos, miótomos e reflexos',tests:'Testes clínicos: sensibilidade e especificidade',rhb:'Protocolos de reabilitação',ref:'Guia de anatomia clínica',data:'Modelo 3D e imagens',ask:'O assistente 🤖 mostra os links das fontes abaixo de cada resposta.',foot:'Conteúdo educativo, não aconselhamento médico',close:'Fechar',n:'fontes'},
 ru:{h:'Источники и литература',btn:'Источники и литература',intro:'Весь клинический материал приложения основан на источниках ниже. Нажмите на источник, чтобы открыть его. Каждая карточка также показывает свои источники.',disc:'Учебный материал для студентов и медицинских специалистов. Это не медицинская консультация, диагноз или лечение, и он не заменяет клинический осмотр. При любых проблемах со здоровьем обратитесь к врачу или физиотерапевту.',books:'Анатомия, кинезиология и клиническое обследование',neuro:'Корешки, дерматомы, миотомы и рефлексы',tests:'Клинические тесты: чувствительность и специфичность',rhb:'Протоколы реабилитации',ref:'Справочник по клинической анатомии',data:'3D-модель и изображения',ask:'Ассистент 🤖 показывает ссылки на источники под каждым ответом.',foot:'Учебный материал, не медицинская консультация',close:'Закрыть',n:'источников'},
 tr:{h:'Kaynaklar ve referanslar',btn:'Kaynaklar ve referanslar',intro:'Uygulamadaki tüm klinik içerik aşağıdaki kaynaklara dayanır. Açmak için bir kaynağa dokun. Her kart kendi kaynaklarını da gösterir.',disc:'Öğrenciler ve sağlık profesyonelleri için eğitim içeriğidir. Tıbbi tavsiye, tanı veya tedavi değildir ve klinik muayenenin yerini tutmaz. Herhangi bir sağlık sorununda bir hekime veya fizyoterapiste başvur.',books:'Anatomi, kinezyoloji ve klinik muayene',neuro:'Kökler, dermatomlar, miyotomlar ve refleksler',tests:'Klinik testler: duyarlılık ve özgüllük',rhb:'Rehabilitasyon protokolleri',ref:'Klinik anatomi rehberi',data:'3D model ve görüntüler',ask:'🤖 asistan her yanıtın altında kaynaklarının bağlantılarını gösterir.',foot:'Eğitim içeriği, tıbbi tavsiye değildir',close:'Kapat',n:'kaynak'},
 ar:{h:'المصادر والمراجع',btn:'المصادر والمراجع',intro:'يعتمد كل المحتوى السريري في التطبيق على المصادر أدناه. اضغط على أي مصدر لفتحه. تعرض كل بطاقة أيضاً مصادرها الخاصة.',disc:'محتوى تعليمي للطلاب والعاملين في المجال الصحي. ليس نصيحة طبية أو تشخيصاً أو علاجاً، ولا يغني عن الفحص السريري. لأي مشكلة صحية راجع طبيباً أو أخصائي علاج طبيعي.',books:'التشريح وعلم الحركة والفحص السريري',neuro:'الجذور والقطاعات الجلدية والعضلية والمنعكسات',tests:'الاختبارات السريرية: الحساسية والنوعية',rhb:'بروتوكولات إعادة التأهيل',ref:'دليل التشريح السريري',data:'النموذج ثلاثي الأبعاد والصور',ask:'يعرض المساعد 🤖 روابط مصادره تحت كل إجابة.',foot:'محتوى تعليمي وليس نصيحة طبية',close:'إغلاق',n:'مصدراً'},
 zh:{h:'来源与参考文献',btn:'来源与参考文献',intro:'本应用的所有临床内容均基于以下来源。点击来源即可打开。每张卡片也会显示其自身的来源。',disc:'面向学生和医疗专业人员的教育内容。不构成医疗建议、诊断或治疗，也不能替代临床检查。如有任何健康问题，请咨询医生或物理治疗师。',books:'解剖学、运动学与临床检查',neuro:'神经根、皮节、肌节与反射',tests:'临床检查：敏感性与特异性',rhb:'康复方案',ref:'临床解剖指南',data:'3D 模型与图像',ask:'🤖 助手在每个回答下方显示其来源链接。',foot:'教育内容，非医疗建议',close:'关闭',n:'个来源'}};
const t=k=>(T[L]||T.en)[k]||T.en[k];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const WC=q=>'https://search.worldcat.org/search?q='+encodeURIComponent(q);
const PM=q=>'https://pubmed.ncbi.nlm.nih.gov/?term='+encodeURIComponent(q);
const PMC=c=>PM(c.replace(/\.\s*[^.]*\d{4};.*$/,'').replace(/[.:,;]/g,' ').replace(/\s+/g,' ').trim());
const SP='https://www.ncbi.nlm.nih.gov/books/NBK430685/';
// [ταίριασμα στο κείμενο της κάρτας, πλήρης παραπομπή, σύνδεσμος]
const BOOKS=[
 // μύες στις κινήσεις (εύρος κίνησης): η σελίδα που ελέγχθηκε. Πριν από τις γενικές, για να πιάνουν πρώτες
 [/Como 2024/g,"Como CJ, LeVasseur CM, Oyekan A, et al. Dynamic in vivo 3D atlantooccipital kinematics during multiplanar physiologic motions. J Biomech. 2024;173:112236.","https://doi.org/10.1016/j.jbiomech.2024.112236"],
 [/Kenhub \(Atlantoaxial\)/g,"Kenhub. Atlantoaxial joint.","https://www.kenhub.com/en/library/anatomy/atlantoaxial-joint"],
 [/Ishii 2004/g,"Ishii T, et al. Kinematics of the upper cervical spine in rotation: in vivo three-dimensional analysis. Spine. 2004.","https://pubmed.ncbi.nlm.nih.gov/15087810/"],
 [/Ishii 2006/g,"Ishii T, Mukai Y, Hosono N, et al. Kinematics of the cervical spine in lateral bending: in vivo three-dimensional analysis. Spine. 2006.","https://pubmed.ncbi.nlm.nih.gov/16418633/"],
 [/Boszczyk 2012/g,"Boszczyk BM, Littlewood AP, Putz R. A geometrical model of vertical translation and alar ligament tension in atlanto-axial rotation. Eur Spine J. 2012;21(8):1575-1579.","https://pmc.ncbi.nlm.nih.gov/articles/PMC3535240/"],
 [/Neumann \(Hip\)/g,"Neumann DA. Kinesiology of the Musculoskeletal System: Foundations for Rehabilitation. Chapter 12: Hip.","https://clinicalgate.com/2015/03/18/hip-5/"],
 [/Neumann \(Shoulder Complex\)/g,"Neumann DA. Kinesiology of the Musculoskeletal System: Foundations for Rehabilitation. Chapter 5: Shoulder Complex.","https://clinicalgate.com/shoulder-complex/"],
 [/Neumann \(Wrist\)/g,"Neumann DA. Anatomy and Kinesiology of the Wrist: Reviewing the Essentials. Lecture slides, 2024.","https://sites.uwm.edu/wihand/files/2024/04/01-Thursday-Neumann-Anatomy-and-Kinesiology-of-the-Wrist-Reviewing-the-Essentials-9647c935db580609.pdf"],
 [/Bagg & Forrest 1986/g,"Bagg SD, Forrest WJ. Electromyographic study of the scapular rotators during arm abduction in the scapular plane. Am J Phys Med. 1986;65(3):111-124.","https://pubmed.ncbi.nlm.nih.gov/3717317/"],
 [/StatPearls \(Shoulder\)/g,"Miniato MA, Anand P, Varacallo M. Anatomy, Shoulder and Upper Limb, Shoulder. StatPearls Publishing.","https://www.ncbi.nlm.nih.gov/books/NBK536933/"],
 [/StatPearls \(Scapula\)/g,"Cowan PT, Mudreac A, Varacallo M. Anatomy, Back, Scapula. StatPearls Publishing.","https://www.ncbi.nlm.nih.gov/books/NBK531475/"],
 [/StatPearls \(Hand Flexors\)/g,"Nguyen JD, Duong H. Anatomy, Shoulder and Upper Limb, Hand Long Flexor Tendons and Sheaths. StatPearls Publishing.","https://www.ncbi.nlm.nih.gov/books/NBK546607/"],
 [/StatPearls \(Foot Muscles\)/g,"Card RK, Bordoni B. Anatomy, Bony Pelvis and Lower Limb, Foot Muscles. StatPearls Publishing.","https://www.ncbi.nlm.nih.gov/books/NBK539705/"],
 [/StatPearls \(Back\)/g,"Anatomy, Back. StatPearls Publishing.","https://www.statpearls.com/point-of-care/18088"],
 [/Kinetic Anatomy/g,"Behnke RS, Koldenhoven RM. Kinetic Anatomy. 5th ed. Human Kinetics.","https://us.humankinetics.com/blogs/excerpt/muscles-of-the-knee-and-lower-leg"],
 [/OpenStax \(Upper Limb\)/g,"OpenStax. Anatomy and Physiology, 11.5 Muscles of the Pectoral Girdle and Upper Limbs.","https://openstax.org/books/anatomy-and-physiology/pages/11-5-muscles-of-the-pectoral-girdle-and-upper-limbs"],
 [/OpenStax \(Trunk\)/g,"OpenStax. Anatomy and Physiology, 11.4 Axial Muscles of the Abdominal Wall and Thorax.","https://openstax.org/books/anatomy-and-physiology/pages/11-4-axial-muscles-of-the-abdominal-wall-and-thorax"],
 [/WSU \(Hand\)/g,"Washington State University, College of Medicine. Gross Anatomy: Hand.","https://learning.medicine.wsu.edu/gross-anatomy/textbook/11-hand"],
 [/Thompson \(Thumb\)/g,"Thompson D. Intrinsic muscles of the thumb. University of Oklahoma Health Sciences Center.","https://ouhsc.edu/bserdac/dthompso/web/namics/thumm2.htm"],
 [/Kenhub \(Back Muscles\)/g,"Kenhub. Intrinsic back muscles.","https://www.kenhub.com/en/library/anatomy/intrinsic-back-muscles"],
 [/Brookbush \(Shoulder\)/g,"Brookbush B. Kinesiology of the Shoulder and Scapula. Brookbush Institute.","https://brookbushinstitute.com/article/kinesiology-of-the-shoulder-and-scapula"],
 [/Brookbush \(Ankle\)/g,"Kinesiology of the Ankle. Brookbush Institute.","https://brookbushinstitute.com/articles/kinesiology-of-the-ankle"],
 [/Radiopaedia \(Pronator Teres\)/g,"Radiopaedia. Pronator teres muscle.","https://radiopaedia.org/articles/23238"],
 [/Thompson \(Hand\)/g,"Thompson D. Muscles of the hand. University of Oklahoma Health Sciences Center.","https://ouhsc.edu/bserdac/dthompso/web/namics/handmm.htm"],
 [/OpenStax \(Lower Limb\)/g,"OpenStax. Anatomy and Physiology, 11.6 Appendicular Muscles of the Pelvic Girdle and Lower Limbs.","https://openstax.org/books/anatomy-and-physiology/pages/11-6-appendicular-muscles-of-the-pelvic-girdle-and-lower-limbs"],
 [/WSU \(Ankle\)/g,"Washington State University, College of Medicine. Gross Anatomy: Anterior and lateral leg, ankle joint.","https://learning.medicine.wsu.edu/gross-anatomy/textbook/26-ankle"],
 [/Kenhub \(Leg\)/g,"Kenhub. Leg muscles.","https://www.kenhub.com/en/library/anatomy/leg-muscles"],
 [/Kenhub \(Neck\)/g,"Kenhub. Muscles of the neck: an overview.","https://www.kenhub.com/en/library/anatomy/muscles-of-the-neck-an-overview"],
 [/Kenhub \(Suboccipital\)/g,"Kenhub. Suboccipital muscles.","https://www.kenhub.com/en/library/anatomy/suboccipital-muscles"],
 [/Kenhub \(Semispinalis\)/g,"Kenhub. Semispinalis cervicis muscle.","https://www.kenhub.com/en/library/anatomy/semispinalis-cervicis-muscle"],
 [/Kenhub \(Levator\)/g,"Kenhub. Levator scapulae muscle.","https://www.kenhub.com/en/library/anatomy/levator-scapulae-muscle"],
 [/Kenhub \(Trapezius\)/g,"Kenhub. Trapezius muscle.","https://www.kenhub.com/en/library/anatomy/trapezius-muscle"],
 [/Lecturio \(Neck\)/g,"Lecturio. Muscles of the Neck: Anatomy.","https://lecturio.com/concepts/muscles-of-the-neck"],
 [/Scalene rotation study 2010/g,"Functional anatomy of human scalene musculature: rotation of the cervical spine. J Manipulative Physiol Ther. 2010;33(8):594-602.","https://pubmed.ncbi.nlm.nih.gov/21036281/"],
 [/Kenhub \(Trunk\)/g,"Kenhub. Muscles of the trunk.","https://www.kenhub.com/en/library/anatomy/muscles-of-the-trunk"],
 [/Gray[’']s(?: Anatomy)?/g,'Standring S (ed.). Gray’s Anatomy: The Anatomical Basis of Clinical Practice. 42nd ed. Elsevier; 2020.',WC("Gray's Anatomy anatomical basis of clinical practice Standring")],
 [/Moore(?:, Clinically Oriented Anatomy)?/g,'Moore KL, Dalley AF, Agur AMR. Clinically Oriented Anatomy. 9th ed. Wolters Kluwer; 2022.',WC('Clinically Oriented Anatomy Moore Dalley Agur')],
 [/Muscolino(?:, Manual Therapy for the Low Back and Pelvis)?(?:,? 2015)?/g,'Muscolino JE. Manual Therapy for the Low Back and Pelvis: A Clinical Orthopedic Approach. Wolters Kluwer; 2015.','https://learnmuscles.com/blog/2026/02/17/motions-lumbar-spine/'],
 [/White (?:&|and|και) Panjabi(?: 1990)?/g,'White AA, Panjabi MM. Clinical Biomechanics of the Spine. 2nd ed. Lippincott; 1990.',WC('Clinical Biomechanics of the Spine White Panjabi')],
 [/Dvo[řr][áa]k 1991/g,'Dvořák J, Panjabi MM, Chang DG, Theiler R, Grob D. Functional radiographic diagnosis of the lumbar spine: flexion–extension and lateral bending. Spine. 1991;16(5):562–571.','https://doi.org/10.1097/00007632-199105000-00014'],
 [/Neumann(?:, Kinesiology of the Musculoskeletal System)?/g,'Neumann DA. Kinesiology of the Musculoskeletal System: Foundations for Rehabilitation. 3rd ed. Elsevier; 2017.',WC('Kinesiology of the Musculoskeletal System Neumann')],
 [/Magee(?:, Orthopedic Physical Assessment)?/g,'Magee DJ, Manske RC. Orthopedic Physical Assessment. 7th ed. Elsevier; 2021.',WC('Orthopedic Physical Assessment Magee')],
 [/Kendall/g,'Kendall FP, McCreary EK, Provance PG, et al. Muscles: Testing and Function with Posture and Pain. 5th ed. Lippincott Williams & Wilkins; 2005.',WC('Muscles Testing and Function with Posture and Pain Kendall')],
 [/Hislop & Montgomery(?: \(Daniels and Worthingham\))?/g,'Hislop HJ, Avers D, Brown M. Daniels and Worthingham’s Muscle Testing: Techniques of Manual Examination and Performance Testing. 9th ed. Elsevier; 2014.',WC("Daniels and Worthingham's Muscle Testing Hislop")],
 [/Brukner & Khan/g,'Brukner P, Khan K, et al. Brukner & Khan’s Clinical Sports Medicine. 5th ed. McGraw-Hill; 2017.',WC("Brukner & Khan's Clinical Sports Medicine")],
 [/Kaltenborn(?:, Manual Mobilization of the Joints)?/g,'Kaltenborn FM. Manual Mobilization of the Joints: The Kaltenborn Method of Joint Examination and Treatment. Vol. I–II. Norli.',WC('Manual Mobilization of the Joints Kaltenborn')],
 [/Bogduk(?:, Clinical and Radiological Anatomy of the Lumbar Spine)?/g,'Bogduk N. Clinical and Radiological Anatomy of the Lumbar Spine. 5th ed. Churchill Livingstone; 2012.',WC('Clinical and Radiological Anatomy of the Lumbar Spine Bogduk')],
 [/Sarrafian(?:, Anatomy of the Foot and Ankle)?/g,'Kelikian AS, Sarrafian SK. Sarrafian’s Anatomy of the Foot and Ankle. 3rd ed. Lippincott Williams & Wilkins; 2011.',WC("Sarrafian's Anatomy of the Foot and Ankle")],
 [/AAOS/g,'Greene WB, Heckman JD (eds.). The Clinical Measurement of Joint Motion. American Academy of Orthopaedic Surgeons; 1994.',WC('The Clinical Measurement of Joint Motion Greene Heckman')],
 [/StatPearls/g,'StatPearls [Internet]. Treasure Island (FL): StatPearls Publishing; updated continuously. NCBI Bookshelf.',SP],
 [/Golanó/g,'Golanó P, Vega J, de Leeuw PAJ, et al. Anatomy of the ankle ligaments: a pictorial essay. Knee Surg Sports Traumatol Arthrosc. 2010;18(5):557-569.',PM('Golano anatomy of the ankle ligaments pictorial essay')],
 [/Wu 2007/g,'Wu SK, Kuo LC, Lan HC, Tsai SW, Chen CL, Su FC. The quantitative measurements of the intervertebral angulation and translation during cervical flexion and extension. Eur Spine J. 2007;16(9):1435-1444. doi:10.1007/s00586-007-0372-4','https://doi.org/10.1007/s00586-007-0372-4'],
 [/Zhou 2019/g,'Zhou C, Wang H, Wang C, et al. Intervertebral range of motion characteristics of normal cervical spinal segments (C0-T1) during in vivo neck motions. J Biomech. 2019;98:109418. doi:10.1016/j.jbiomech.2019.109418','https://doi.org/10.1016/j.jbiomech.2019.109418'],
 [/Zhao 2013/g,'Zhao X, Wu ZX, Han BJ, Yan YB, Zhang Y, Lei W. Three-dimensional analysis of cervical spine segmental motion in rotation. Arch Med Sci. 2013;9(3):515-520. doi:10.5114/aoms.2013.35325','https://doi.org/10.5114/aoms.2013.35325'],
 [/Vleeming/g,'Vleeming A, Schuenke MD, Masi AT, et al. The sacroiliac joint: an overview of its anatomy, function and potential clinical implications. J Anat. 2012;221(6):537-567.',PM('Vleeming sacroiliac joint overview anatomy function potential clinical implications')],
 [/Berger 2001/g,'Berger RA. The anatomy of the ligaments of the wrist and distal radioulnar joints. Clin Orthop Relat Res. 2001;(383):32-40.',PM('Berger anatomy of the ligaments of the wrist and distal radioulnar joints')],
 // μύες που συμπληρώθηκαν με βάση τη διεθνή ονοματολογία (παραλλαγές, μεσεγκάρσιοι θώρακα)
 [/TA98 \(IFAA\)/g,'Federative Committee on Anatomical Terminology. Terminologia Anatomica (TA98), chapter 4: Muscles; chapter 15: Sense organs. Online version, IFAA / University of Fribourg.','https://ifaa.unifr.ch/Public/EntryPage/TA98NavigCh04.html'],
 [/Elsevier: Intertransversarii thoracis/g,'Intertransversarii thoracis muscles. Complete Anatomy, Elsevier.','https://www.elsevier.com/resources/anatomy/muscular-system/muscles-of-back/intertransversarii-thoracis-muscles-right/16628'],
 [/Anatomy Atlases: Depressor anguli oris/g,'Bergman RA, Afifi AK, Miyauchi R. Illustrated Encyclopedia of Human Anatomic Variation: Depressor anguli oris (transversus menti). Anatomy Atlases.','https://www.anatomyatlases.org/AnatomicVariants/MuscularSystem/Text/D/03Depressor.shtml'],
 [/Anatomy Atlases: Abductor ossis metatarsi quinti/g,'Bergman RA, Afifi AK, Miyauchi R. Illustrated Encyclopedia of Human Anatomic Variation: Abductor ossis metatarsi quinti. Anatomy Atlases.','https://www.anatomyatlases.org/AnatomicVariants/MuscularSystem/Text/A/07Abductor.shtml'],
 [/IMAIOS/g,'Muscle of terminal notch. e-Anatomy, IMAIOS.','https://www.imaios.cn/en/e-anatomy/anatomical-structures/muscle-of-terminal-notch-14214804'],
 [/Transversus menti 1978/g,'Frequency of occurrence of the transversus menti muscle. Plast Reconstr Surg. 1978;61(2):231-233.','https://experts.umn.edu/en/publications/frequency-of-occurrence-of-the-transversus-menti-muscle/'],
 [/Transversus nuchae 2017/g,'Anatomical study of the transversus nuchae muscle (124 sides of 62 cadavers). Clin Anat. 2017;30(1):32-38. doi:10.1002/ca.22797','https://doi.org/10.1002/ca.22797'],
 [/Nayyar 2010/g,'Nayyar et al. Anatomy (Int J Exp Clin Anat). 2010;4:72-75 (abductor ossis metatarsi quinti). doi:10.2399/ana.09.040','https://doi.org/10.2399/ana.09.040'],
 [/Maranillo 2009/g,'Maranillo E, Vázquez T, Mirapeix R, et al. Ceratocricoid muscle: an embryological and anatomical study. Clin Anat. 2009;22(4):463-470.','https://doi.org/10.1002/ca.20795']];
const NEURO=[
 [/(?:ASIA\/ISCoS )?ISNCSCI(?: 2019)?/g,'Rupp R, Biering-Sørensen F, Burns SP, et al. International Standards for Neurological Classification of Spinal Cord Injury: Revised 2019. Top Spinal Cord Inj Rehabil. 2021;27(2):1-22.',PM('International Standards for Neurological Classification of Spinal Cord Injury revised 2019 Rupp')],
 [null,'Lee MWL, McPhee RW, Stringer MD. An evidence-based approach to human dermatomes. Clin Anat. 2008;21(5):363-373.',PM('Lee McPhee Stringer evidence-based approach to human dermatomes')],
 [null,'American Spinal Injury Association. International Standards for Neurological Classification of SCI (ISNCSCI) worksheet.','https://asia-spinalinjury.org/']];
// Κλινικά τεστ: η σύντομη παραπομπή της κάρτας (π.χ. «Wainner 2003») → πλήρης παραπομπή
const TESTS={
 'Thoomes 2026':'Thoomes EJ, Arvanitidis M, van Geest S, et al. Diagnostic accuracy of physical examination tests for painful cervical radiculopathy: update of a systematic review and meta-analysis. BMC Musculoskelet Disord. 2026;27(1):338.',
 'Goossens 2015':'Goossens P, Keijsers E, van Geenen RJ, et al. Validity of the Thessaly test in evaluating meniscal tears compared with arthroscopy: a diagnostic accuracy study. J Orthop Sports Phys Ther. 2015;45(1):18-24.',
 'Uitvlugt 1988':'Uitvlugt G, Indenbaum S. Clinical assessment of atlantoaxial instability using the Sharp-Purser test. Arthritis Rheum. 1988;31(7):918-922.',
 'Mansfield 2019':'Mansfield CJ, Domnisch C, Iglar L, et al. Systematic review of the diagnostic accuracy, reliability, and safety of the Sharp-Purser test. J Man Manip Ther. 2020;28(2):72-81.',
 'Cook 2010':'Cook C, Brown C, Isaacs R, et al. Clustered clinical findings for diagnosis of cervical spine myelopathy. J Man Manip Ther. 2010;18(4):175-180.',
 'Wainner 2003':'Wainner RS, Fritz JM, Irrgang JJ, et al. Reliability and diagnostic accuracy of the clinical examination and patient self-report measures for cervical radiculopathy. Spine. 2003;28(1):52-62.',
 'Gillard 2001':'Gillard J, Pérez-Cousin M, Hachulla E, et al. Diagnosing thoracic outlet syndrome: contribution of provocative tests, ultrasonography, electrophysiology, and helical computed tomography. Joint Bone Spine. 2001;68(5):416-424.',
 'Glaser 2001':'Glaser JA, Cure JK, Bailey KL, Morrow DL. Cervical spinal cord compression and the Hoffmann sign. Iowa Orthop J. 2001;21:49-52.',
 'Hegedus 2012':'Hegedus EJ, Goode AP, Cook CE, et al. Which physical examination tests provide clinicians with the most value when examining the shoulder? Update of a systematic review with meta-analysis of individual tests. Br J Sports Med. 2012;46(14):964-978.',
 'Park 2005':'Park HB, Yokota A, Gill HS, et al. Diagnostic accuracy of clinical tests for the different degrees of subacromial impingement syndrome. J Bone Joint Surg Am. 2005;87(7):1446-1455.',
 'Holtby 2004':'Holtby R, Razmjou H. Accuracy of the Speed’s and Yergason’s tests in detecting biceps pathology and SLAP lesions: comparison with arthroscopic findings. Arthroscopy. 2004;20(3):231-236.',
 'Farber 2006':'Farber AJ, Castillo R, Clough M, et al. Clinical assessment of three common tests for traumatic anterior shoulder instability. J Bone Joint Surg Am. 2006;88(7):1467-1474.',
 'Chronopoulos 2004':'Chronopoulos E, Kim TK, Park HB, et al. Diagnostic value of physical tests for isolated chronic acromioclavicular lesions. Am J Sports Med. 2004;32(3):655-661.',
 'MacDermid 2004':'MacDermid JC, Wessel J. Clinical diagnosis of carpal tunnel syndrome: a systematic review. J Hand Ther. 2004;17(2):309-319.',
 'LaStayo 1995':'LaStayo P, Howell J. Clinical provocative tests used in evaluating wrist pain: a descriptive study. J Hand Ther. 1995;8(1):10-17.',
 'Devillé 2000':'Devillé WL, van der Windt DA, Dzaferagić A, et al. The test of Lasègue: systematic review of the accuracy in diagnosing herniated discs. Spine. 2000;25(9):1140-1147.',
 'Majlesi 2008':'Majlesi J, Togay H, Ünalan H, Toprak S. The sensitivity and specificity of the Slump and the Straight Leg Raising tests in patients with lumbar disc herniation. J Clin Rheumatol. 2008;14(2):87-91.',
 'Laslett 2005':'Laslett M, Aprill CN, McDonald B, Young SB. Diagnosis of sacroiliac joint pain: validity of individual provocation tests and composites of tests. Man Ther. 2005;10(3):207-218.',
 'Bird 2001':'Bird PA, Oakley SP, Shnier R, Kirkham BW. Prospective evaluation of magnetic resonance imaging and physical examination findings in patients with greater trochanteric pain syndrome. Arthritis Rheum. 2001;44(9):2138-2145.',
 'Fishman 2002':'Fishman LM, Dombi GW, Michaelsen C, et al. Piriformis syndrome: diagnosis, treatment, and outcome — a 10-year study. Arch Phys Med Rehabil. 2002;83(3):295-301.',
 'Benjaminse 2006':'Benjaminse A, Gokeler A, van der Schans CP. Clinical diagnosis of an anterior cruciate ligament rupture: a meta-analysis. J Orthop Sports Phys Ther. 2006;36(5):267-288.',
 'Rubinstein 1994':'Rubinstein RA, Shelbourne KD, McCarroll JR, et al. The accuracy of the clinical examination in the setting of posterior cruciate ligament injuries. Am J Sports Med. 1994;22(4):550-557.',
 'Hegedus 2007':'Hegedus EJ, Cook C, Hasselblad V, et al. Physical examination tests for assessing a torn meniscus in the knee: a systematic review with meta-analysis. J Orthop Sports Phys Ther. 2007;37(9):541-550.',
 'Karachalios 2005':'Karachalios T, Hantes M, Zibis AH, et al. Diagnostic accuracy of a new clinical test (the Thessaly test) for early detection of meniscal tears. J Bone Joint Surg Am. 2005;87(5):955-962.',
 'Maffulli 1998':'Maffulli N. The clinical diagnosis of subcutaneous tear of the Achilles tendon: a prospective study in 174 patients. Am J Sports Med. 1998;26(2):266-270.',
 'Bachmann 2003':'Bachmann LM, Kolb E, Koller MT, et al. Accuracy of Ottawa ankle rules to exclude fractures of the ankle and mid-foot: systematic review. BMJ. 2003;326(7386):417.',
 'De Garceau 2003':'De Garceau D, Dean D, Requejo SM, Thordarson DB. The association between diagnosis of plantar fasciitis and Windlass test results. Foot Ankle Int. 2003;24(3):251-255.',
 'Nunes 2013':'Nunes GS, Stapait EL, Kirsten MH, de Noronha M, Santos GM. Clinical test for diagnosis of patellofemoral pain syndrome: systematic review with meta-analysis. Phys Ther Sport. 2013;14(1):54-59.',
 'Piva 2006':'Piva SR, Fitzgerald K, Irrgang JJ, et al. Reliability of measures of impairments associated with patellofemoral pain syndrome. BMC Musculoskelet Disord. 2006;7:33.',
 'Kim 2005':'Kim SH, Park JS, Jeong WK, Shin SK. The Kim test: a novel test for posteroinferior labral lesion of the shoulder — a comparison to the jerk test. Am J Sports Med. 2005;33(8):1188-1192.',
 'Barth 2006':'Barth JR, Burkhart SS, De Beer JF. The bear-hug test: a new and sensitive test for diagnosing a subscapularis tear. Arthroscopy. 2006;22(10):1076-1084.',
 'Walch 1998':'Walch G, Boulahia A, Calderone S, Robinson AH. The ‘dropping’ and ‘hornblower’s’ signs in evaluation of rotator-cuff tears. J Bone Joint Surg Br. 1998;80(4):624-628.',
 'Walton 2004':'Walton J, Mahajan S, Paxinos A, et al. Diagnostic values of tests for acromioclavicular joint pain. J Bone Joint Surg Am. 2004;86(4):807-812.',
 "O'Driscoll 2005":'O’Driscoll SW, Lawton RL, Smith AM. The “moving valgus stress test” for medial collateral ligament tears of the elbow. Am J Sports Med. 2005;33(2):231-239.',
 "O'Driscoll 2007":'O’Driscoll SW, Goncalves LB, Dietz P. The hook test for distal biceps tendon avulsion. Am J Sports Med. 2007;35(11):1865-1869.',
 "O'Driscoll 1991":'O’Driscoll SW, Bell DF, Morrey BF. Posterolateral rotatory instability of the elbow. J Bone Joint Surg Am. 1991;73(3):440-446.',
 'Novak 1994':'Novak CB, Lee GW, Mackinnon SE, Lay L. Provocative testing for cubital tunnel syndrome. J Hand Surg Am. 1994;19(5):817-820.',
 'Model 2016':'Model Z, Liu AY, Kang L, Wolfe SW, Burket JC, Lee SK. Evaluation of physical examination tests for thumb basal joint osteoarthritis. Hand (N Y). 2016;11(1):108-112.',
 'Tay 2007':'Tay SC, Tomita K, Berger RA. The “ulnar fovea sign” for defining ulnar wrist pain: an analysis of sensitivity and specificity. J Hand Surg Am. 2007;32(4):438-444.',
 'Lequesne 2008':'Lequesne M, Mathieu P, Vuillemin-Bodaghi V, Bard H, Djian P. Gluteal tendinopathy in refractory greater trochanter pain syndrome: diagnostic value of two clinical tests. Arthritis Rheum. 2008;59(2):241-246.',
 'Grimaldi 2017':'Grimaldi A, Mellor R, Nicolson P, et al. Utility of clinical tests to diagnose MRI-confirmed gluteal tendinopathy in patients presenting with lateral hip pain. Br J Sports Med. 2017;51(6):519-524.',
 'Maffulli 2003':'Maffulli N, Kenward MG, Testa V, et al. Clinical diagnosis of Achilles tendinopathy with tendinosis. Clin J Sport Med. 2003;13(1):11-15.',
 'Ogince 2007':'Ogince M, Hall T, Robinson K, Blackmore AM. The diagnostic validity of the cervical flexion-rotation test in C1/2-related cervicogenic headache. Man Ther. 2007;12(3):256-262.',
 'Halker 2008':'Halker RB, Barrs DM, Wellik KE, et al. Establishing a diagnosis of benign paroxysmal positional vertigo through the Dix-Hallpike and side-lying maneuvers: a critically appraised topic. Neurologist. 2008;14(3):201-204.',
 'Kasai 2006':'Kasai Y, Morishita K, Kawakita E, Kondo T, Uchida A. A new evaluation method for lumbar spinal instability: passive lumbar extension test. Phys Ther. 2006;86(12):1661-1667.',
 'Jobe 1982':'Jobe FW, Moynes DR. Delineation of diagnostic criteria and a rehabilitation program for rotator cuff injuries. Am J Sports Med. 1982;10(6):336-339.',
 'Hertel 1996':'Hertel R, Ballmer FT, Lombert SM, Gerber C. Lag signs in the diagnosis of rotator cuff rupture. J Shoulder Elbow Surg. 1996;5(4):307-313.',
 'Gerber 1996':'Gerber C, Hersche O, Farron A. Isolated rupture of the subscapularis tendon. J Bone Joint Surg Am. 1996;78(7):1015-1023.',
 'Gerber 1991':'Gerber C, Krushell RJ. Isolated rupture of the tendon of the subscapularis muscle: clinical features in 16 cases. J Bone Joint Surg Br. 1991;73(3):389-394.',
 "O'Brien 1998":'O’Brien SJ, Pagnani MJ, Fealy S, McGlynn SR, Wilson JB. The active compression test: a new and effective test for diagnosing labral tears and acromioclavicular joint abnormality. Am J Sports Med. 1998;26(5):610-613.',
 'Lucado 2022':'Lucado AM, Day JM, Vincent JI, et al. Lateral elbow pain and muscle function impairments: clinical practice guidelines. J Orthop Sports Phys Ther. 2022;52(12):CPG1-CPG111.',
 'Durkan 1991':'Durkan JA. A new diagnostic test for carpal tunnel syndrome. J Bone Joint Surg Am. 1991;73(4):535-538.',
 'Finkelstein 1930':'Finkelstein H. Stenosing tendovaginitis at the radial styloid process. J Bone Joint Surg. 1930;12(3):509-540.',
 'Reiman 2015':'Reiman MP, Goode AP, Cook CE, Hölmich P, Thorborg K. Diagnostic accuracy of clinical tests for the diagnosis of hip femoroacetabular impingement/labral tear: a systematic review with meta-analysis. Br J Sports Med. 2015;49(12):811.',
 'Ober 1936':'Ober FR. The role of the iliotibial band and fascia lata as a factor in back disability and sciatica. J Bone Joint Surg. 1936;18(1):105-110.',
 'van Dijk 1996':'van Dijk CN, Lim LS, Bossuyt PM, Marti RK. Physical examination is sufficient for the diagnosis of sprained ankles. J Bone Joint Surg Br. 1996;78(6):958-962.',
 'Hopkinson 1990':'Hopkinson WJ, St Pierre P, Ryan JB, Wheeler JH. Syndesmosis sprains of the ankle. Foot Ankle. 1990;10(6):325-330.',
 'Neer 1980':'Neer CS 2nd, Foster CR. Inferior capsular shift for involuntary inferior and multidirectional instability of the shoulder: a preliminary report. J Bone Joint Surg Am. 1980;62(6):897-908.',
 'Allen 1929':'Allen EV. Thromboangiitis obliterans: methods of diagnosis of chronic occlusive arterial lesions distal to the wrist with illustrative cases. Am J Med Sci. 1929;178:237-244.',
 'Elson 1986':'Elson RA. Rupture of the central slip of the extensor hood of the finger: a test for early diagnosis. J Bone Joint Surg Br. 1986;68(2):229-231.',
 'Parvizi 1998':'Parvizi J, Wayman J, Kelly P, Moran CG. Combining the clinical signs improves diagnosis of scaphoid fractures: a prospective study with follow-up. J Hand Surg Br. 1998;23(3):324-327.',
 'Weir 2015':'Weir A, Brukner P, Delahunt E, et al. Doha agreement meeting on terminology and definitions in groin pain in athletes. Br J Sports Med. 2015;49(12):768-774.',
 'Ruwe 1992':'Ruwe PA, Gage JR, Ozonoff MB, DeLuca PA. Clinical determination of femoral anteversion: a comparison with established techniques. J Bone Joint Surg Am. 1992;74(6):820-830.',
 'Sturgill 2009':'Sturgill LP, Snyder-Mackler L, Manal TJ, Axe MJ. Interrater reliability of a clinical scale to assess knee joint effusion. J Orthop Sports Phys Ther. 2009;39(12):845-849.',
 'Purdam 2003':'Purdam CR, Cook JL, Hopper DM, et al. Discriminative ability of functional loading tests for adolescent jumper’s knee. Phys Ther Sport. 2003;4(1):3-9.',
 'Mulder 1951':'Mulder JD. The causative mechanism in Morton’s metatarsalgia. J Bone Joint Surg Br. 1951;33-B(1):94-95.',
 'Johnson 1989':'Johnson KA, Strom DE. Tibialis posterior tendon dysfunction. Clin Orthop Relat Res. 1989;(239):196-206.',
 'Bhattacharyya 2017':'Bhattacharyya N, Gubbels SP, Schwartz SR, et al. Clinical practice guideline: benign paroxysmal positional vertigo (update). Otolaryngol Head Neck Surg. 2017;156(3 Suppl):S1-S47.',
 'Halmagyi 1988':'Halmagyi GM, Curthoys IS. A clinical sign of canal paresis. Arch Neurol. 1988;45(7):737-739.'
};
const DATA=[
 ['BodyParts3D, © The Database Center for Life Science (DBCLS), licensed under CC BY-SA 2.1 Japan.','https://lifesciencedb.jp/bp3d/'],
 ['The Visible Human Project®, U.S. National Library of Medicine (public domain images).','https://www.nlm.nih.gov/research/visible/visible_human.html']];
window.SRC_DB={BOOKS,NEURO,TESTS,DATA,PM,WC};

// ---- γραμμές πηγών μέσα στις κάρτες → σύνδεσμοι ----
const PAT=[...BOOKS,...NEURO].filter(b=>b[0]).map(([re,c,u])=>({re,c,u})).concat(Object.entries(TESTS).map(([k,c])=>({re:new RegExp(k.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'g'),c,u:PMC(c)})));
const SEL='.clxs,.rom-src,.sysn,.fbi,.st-src,.prn-foot,.src-l';
function linkText(node){ const s=node.nodeValue; let hits=[];
  PAT.forEach(p=>{ p.re.lastIndex=0; let m; while((m=p.re.exec(s))){ hits.push({i:m.index,j:m.index+m[0].length,p}); if(!m[0].length) break; } });
  if(!hits.length) return; hits.sort((a,b)=>a.i-b.i||b.j-a.j); const keep=[]; let end=-1; hits.forEach(h=>{ if(h.i>=end){ keep.push(h); end=h.j; } });
  const f=document.createDocumentFragment(); let k=0;
  keep.forEach(h=>{ if(h.i>k) f.appendChild(document.createTextNode(s.slice(k,h.i))); const a=document.createElement('a'); a.href=h.p.u; a.target='_blank'; a.rel='noopener'; a.className='src-a'; a.title=h.p.c; a.textContent=s.slice(h.i,h.j); f.appendChild(a); k=h.j; });
  if(k<s.length) f.appendChild(document.createTextNode(s.slice(k))); node.parentNode.replaceChild(f,node); }
function linkify(root){ (root.matches&&root.matches(SEL)?[root]:[]).concat([...root.querySelectorAll(SEL)]).forEach(el=>{ if(el.dataset.srcl) return; el.dataset.srcl='1';
  const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentNode.closest('a')?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}), ns=[]; while(w.nextNode()) ns.push(w.currentNode); ns.forEach(linkText); }); }
window.srcLinkify=linkify;

// ---- γραμμή «📚 Πηγές» στο τέλος κάθε κάρτας ----
function footer(el){ if(!el||!el.firstElementChild||el.querySelector(':scope > .src-all')) return; const p=document.createElement('p'); p.className='src-all';
  p.innerHTML=`<button type="button" class="src-b">📚 ${esc(t('btn'))}</button><span>${esc(t('foot'))}</span>`; el.appendChild(p); }
function scan(){ const d=document.getElementById('detail'); if(d){ linkify(d); footer(d); } const n=document.getElementById('now'); if(n){ linkify(n); const x=document.getElementById('nowTxt'); if(x&&x.querySelector('.clx,.clxs,.st-src,.sysn')) footer(x); } }
let q=0; const mo=new MutationObserver(()=>{ if(q) return; q=requestAnimationFrame(()=>{ q=0; scan(); }); });
function start(){ ['detail','now'].forEach(id=>{ const e=document.getElementById(id); if(e) mo.observe(e,{childList:true,subtree:true}); }); scan(); }
document.addEventListener('click',e=>{ const b=e.target.closest('.src-b'); if(b){ e.preventDefault(); show(); } });

// ---- οθόνη «Πηγές και βιβλιογραφία» ----
const li=(c,u)=>`<li>${u?`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(c)}</a>`:esc(c)}</li>`;
const sec=(h,items,open)=>items.length?`<details class="src-sec"${open?' open':''}><summary>${esc(h)} <span class="src-n">${items.length} ${esc(t('n'))}</span></summary><ol>${items.join('')}</ol></details>`:'';
function add(src){ return new Promise(ok=>{ const s=document.createElement('script'); s.src=src; s.onload=ok; s.onerror=ok; document.head.appendChild(s); }); }
let dlg=null;
async function show(){ if(!window.REF_META) await add('ref/meta.js?v=17'); const cl=window.clnSources?await window.clnSources().catch(()=>[]):[];
  if(!dlg){ dlg=document.createElement('dialog'); dlg.id='srcDlg'; dlg.className='fbd src-d'; dlg.setAttribute('aria-labelledby','srcT'); document.body.appendChild(dlg);
    dlg.addEventListener('click',e=>{ if(e.target===dlg||e.target.closest('[data-x]')) dlg.close(); }); dlg.addEventListener('close',()=>{ if(location.hash==='#sources') history.replaceState(null,'',location.pathname+location.search); }); }
  const R=window.RHB_SRC||{}, rh=[...new Map(Object.values(R).map(([c,u])=>[u+c,[c,u]])).values()].sort((a,b)=>a[0].localeCompare(b[0]));
  const S=(window.REF_META&&REF_META.S)||{}, rf=Object.values(S).map(([c,u])=>li(c,u==='p'?PMC(c):u||WC(c.replace(/\.\s.*$/,''))));
  dlg.innerHTML=`<div class="src-w"><h2 id="srcT">📚 ${esc(t('h'))}</h2><p class="src-disc">⚠️ ${esc(t('disc'))}</p><p>${esc(t('intro'))}</p>
   ${sec(t('books'),BOOKS.map(([,c,u])=>li(c,u)),true)}${sec(t('neuro'),NEURO.map(([,c,u])=>li(c,u)),true)}
   ${sec(t('tests'),Object.values(TESTS).map(c=>li(c,PMC(c))),true)}${sec(t('rhb'),rh.map(([c,u])=>li(c,u)))}${sec(t('ref'),rf)}${sec((window.clnUi&&window.clnUi('hS'))||'',cl.map(([c,u])=>li(c,u)))}
   ${sec(t('data'),DATA.map(([c,u])=>li(c,u)),true)}<p class="sysn">${esc(t('ask'))}</p>
   <div class="fbbtns"><button type="button" class="vb" data-x="1">${esc(t('close'))}</button></div></div>`;
  if(!dlg.open) dlg.showModal(); const w=dlg.querySelector('.src-w'); if(w) w.scrollTop=0; }
window.srcShow=show; window.srcLabel=()=>t('btn');
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',start); else start();
const hs=()=>{ if(location.hash==='#sources') show(); }; addEventListener('hashchange',hs); setTimeout(hs,1500);
})();
