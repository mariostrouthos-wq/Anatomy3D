/* Κλινικός οδηγός ανατομίας: δομή (ίδια για όλες τις γλώσσες). Κείμενα στο ref/<γλώσσα>.js.
   E: [id, περιοχή, κατηγορία, ελληνικό όνομα, αγγλικό/λατινικό όνομα, [σύνδεσμοι], [πηγές]]
   Σύνδεσμοι: m:<μυς> b:<οστό> l:<σύνδεσμος> n:<νεύρο> o:<αγγείο/όργανο> r:<ρίζα> t:<τεστ> h:<πρωτόκολλο> j:<εύρος κίνησης> e:<άλλη κάρτα>
   S: πηγή → [κείμενο, διεύθυνση] ('p' = αναζήτηση στο PubMed, '' = βιβλίο χωρίς σύνδεσμο) */
window.REF_META={
regs:['hn','cs','ts','ls','pel','sh','arm','wh','hip','thi','kn','leg','af'],
cats:['mus','bone','joint','lig','tend','art','vein','nerv','plex','fasc','cart','lab','caps','bursa','apon','prop','lymph','disc','nmj','comp','misc'],
R:{
 sh:{mus:['Υπερακάνθιος','Υπακάνθιος','Ελάσσων στρογγύλος','Υποπλάτιος','Δελτοειδής – κλειδική (πρόσθια) μοίρα','Δελτοειδής – ακρωμιακή (μέση) μοίρα','Δελτοειδής – ακανθική (οπίσθια) μοίρα','Μείζων στρογγύλος','Δικέφαλος βραχιόνιος – μακρά κεφαλή','Δικέφαλος βραχιόνιος – βραχεία κεφαλή','Κορακοβραχιόνιος','Τρικέφαλος βραχιόνιος – μακρά κεφαλή','Μείζων θωρακικός – κλειδική μοίρα','Μείζων θωρακικός – στερνοπλευρική μοίρα','Μείζων θωρακικός – κοιλιακή μοίρα','Ελάσσων θωρακικός','Υποκλείδιος','Πρόσθιος οδοντωτός','Τραπεζοειδής – κατιούσα (άνω) μοίρα','Τραπεζοειδής – εγκάρσια (μέση) μοίρα','Τραπεζοειδής – ανιούσα (κάτω) μοίρα','Μείζων ρομβοειδής','Ελάσσων ρομβοειδής','Ανελκτήρας της ωμοπλάτης','Πλατύς ραχιαίος','Ωμοϋοειδής'],
  src:['gray','moore','neumann','magee']}
},
E:[
 // Οστά
 ['clav','sh','bone','Κλείδα','Clavicle',['b:clavicle','e:acj','e:scj','e:ccl','h:clav'],['robinson98','gray']],
 ['scap','sh','bone','Ωμοπλάτη','Scapula',['b:scapula','e:stj','e:ssnotch','h:scapd'],['gray','kibler13']],
 ['phum','sh','bone','Εγγύς βραχιόνιο (κεφαλή, αυχένες, ογκώματα)','Proximal humerus',['b:humerus','n:ax','h:phfx'],['neer70','gray']],
 // Αρθρώσεις
 ['ghj','sh','joint','Γληνοβραχιόνια άρθρωση','Glenohumeral joint',['b:humerus','l:ghl','j:sh_abd','j:sh_er','j:sh_ir','e:glab','e:ghcap','e:ghl','t:appr','h:shdisl','h:mdi','h:frozen'],['lippitt93','neumann']],
 ['acj','sh','joint','Ακρωμιοκλειδική άρθρωση','Acromioclavicular joint',['l:ac','l:conoid','l:trapz','e:ccl','e:acdisc','t:crossb','h:acj'],['fukuda86','rockwoodG']],
 ['scj','sh','joint','Στερνοκλειδική άρθρωση','Sternoclavicular joint',['l:scl','l:ccl','e:scl','e:acdisc','b:clavicle'],['gray','neumann']],
 ['stj','sh','joint','Ωμοπλατοθωρακική «άρθρωση» (λειτουργική)','Scapulothoracic articulation',['m:Πρόσθιος οδοντωτός','m:Τραπεζοειδής – ανιούσα (κάτω) μοίρα','e:stbur','h:scapd'],['ludewig09','kibler13']],
 // Σύνδεσμοι
 ['ccl','sh','lig','Κορακοκλειδικός σύνδεσμος (κωνοειδής + τραπεζοειδής)','Coracoclavicular ligament (conoid + trapezoid)',['l:conoid','l:trapz','e:acj','h:acj'],['fukuda86']],
 ['acl','sh','lig','Ακρωμιοκλειδικοί σύνδεσμοι (άνω, κάτω)','Acromioclavicular ligaments',['l:ac','e:acj','t:crossb'],['fukuda86']],
 ['cal','sh','lig','Κορακοακρωμιακός σύνδεσμος','Coracoacromial ligament',['l:ca','e:sas','e:sasd'],['gray','neumann']],
 ['ghl','sh','lig','Γληνοβραχιόνιοι σύνδεσμοι (άνω, μέσος, κάτω σύμπλεγμα)','Glenohumeral ligaments (SGHL, MGHL, IGHLC)',['l:ghl','e:ghj','e:ghcap','t:appr','h:shdisl'],['obrien90','lippitt93']],
 ['chl','sh','lig','Κορακοβραχιόνιος σύνδεσμος','Coracohumeral ligament',['l:chl','e:ghcap','h:frozen'],['hunt07']],
 ['thl','sh','lig','Εγκάρσιος βραχιόνιος σύνδεσμος','Transverse humeral ligament',['e:lhb','t:speed','t:yerg'],['gray','habermeyer04']],
 ['scl','sh','lig','Στερνοκλειδικοί, μεσοκλειδικός και πλευροκλειδικός σύνδεσμος','Sternoclavicular, interclavicular and costoclavicular ligaments',['l:scl','l:ccl','e:scj'],['gray']],
 ['stsl','sh','lig','Άνω εγκάρσιος ωμοπλατιαίος σύνδεσμος','Superior transverse scapular ligament',['n:ssc','e:ssnotch','e:ssn'],['boykin10']],
 ['sgl','sh','lig','Ακανθογληνοειδής σύνδεσμος (κάτω εγκάρσιος ωμοπλατιαίος)','Spinoglenoid ligament (inferior transverse scapular)',['n:ssc','e:ssnotch'],['boykin10']],
 // Τένοντες
 ['rcuff','sh','tend','Τένοντες του στροφικού πετάλου και ένθεση','Rotator cuff tendons and footprint (enthesis)',['m:Υπερακάνθιος','m:Υπακάνθιος','m:Ελάσσων στρογγύλος','m:Υποπλάτιος','t:ecan','t:drop','t:erls','t:belly','t:lift','t:arc','h:rcr','h:rct','h:calc'],['lewis16','diercks14','ward06','cook09','benjamin09']],
 ['lhb','sh','tend','Τένοντας μακράς κεφαλής δικεφάλου και τροχαλία','Long head of biceps tendon and biceps pulley',['m:Δικέφαλος βραχιόνιος – μακρά κεφαλή','e:thl','e:glab','t:speed','t:yerg','t:obri','h:bten','h:slap'],['habermeyer04','snyder90']],
 ['pmt','sh','tend','Τένοντας του μείζονος θωρακικού','Pectoralis major tendon',['m:Μείζων θωρακικός – στερνοπλευρική μοίρα','m:Μείζων θωρακικός – κλειδική μοίρα','h:pec'],['bak00']],
 // Αρτηρίες
 ['subca','sh','art','Υποκλείδια αρτηρία','Subclavian artery',['o:Υποκλείδια αρτηρία','e:tos'],['gray','illig16']],
 ['axa','sh','art','Μασχαλιαία αρτηρία (3 μοίρες)','Axillary artery',['o:Μασχαλιαία αρτηρία','e:axilla','e:quad'],['gray','moore']],
 ['ssa','sh','art','Υπερπλάτια αρτηρία','Suprascapular artery',['o:Υπερπλάτια αρτηρία','e:ssnotch'],['gray']],
 ['cha','sh','art','Πρόσθια και οπίσθια περισπωμένη βραχιόνια αρτηρία','Anterior and posterior circumflex humeral arteries',['o:Οπίσθια περισπωμένη βραχιόνια αρτηρία','o:Πρόσθια περισπωμένη βραχιόνια αρτηρία','e:quad','e:phum'],['gray','hangge18']],
 ['tca','sh','art','Θωρακοακρωμιακή αρτηρία','Thoracoacromial artery',['o:Θωρακοακρωμιακή αρτηρία','e:clavf'],['gray']],
 ['subsa','sh','art','Υποπλάτια αρτηρία, θωρακοραχιαία και περισπωμένη ωμοπλατιαία, ωμοπλατιαία αναστόμωση','Subscapular, thoracodorsal and circumflex scapular arteries; scapular anastomosis',['o:Θωρακοραχιαία αρτηρία','e:tri'],['gray','moore']],
 ['tcva','sh','art','Εγκάρσια αυχενική αρτηρία (ραχιαία ωμοπλατιαία)','Transverse cervical (dorsal scapular) artery',['o:Εγκάρσια αυχενική αρτηρία'],['gray']],
 // Φλέβες
 ['cephv','sh','vein','Κεφαλική φλέβα','Cephalic vein',['o:Κεφαλική φλέβα','e:clavf'],['gray']],
 ['axv','sh','vein','Μασχαλιαία και υποκλείδια φλέβα','Axillary and subclavian veins',['o:Μασχαλιαία φλέβα','o:Υποκλείδια φλέβα','e:tos'],['gray','illig16']],
 // Νεύρα
 ['ssn','sh','nerv','Υπερπλάτιο νεύρο','Suprascapular nerve',['n:ssc','r:C5','e:ssnotch','m:Υπερακάνθιος','m:Υπακάνθιος'],['boykin10']],
 ['axn','sh','nerv','Μασχαλιαίο νεύρο','Axillary nerve',['n:ax','r:C5','e:quad','m:Δελτοειδής – ακρωμιακή (μέση) μοίρα','m:Ελάσσων στρογγύλος','h:shdisl'],['hangge18','gray']],
 ['ltn','sh','nerv','Μακρύ θωρακικό νεύρο','Long thoracic nerve',['n:lth','r:C6','m:Πρόσθιος οδοντωτός'],['wiater99']],
 ['dsn','sh','nerv','Ραχιαίο ωμοπλατιαίο νεύρο','Dorsal scapular nerve',['n:dsc','r:C5','m:Μείζων ρομβοειδής','m:Ανελκτήρας της ωμοπλάτης'],['gray']],
 ['acn','sh','nerv','Παραπληρωματικό νεύρο (XI)','Spinal accessory nerve (CN XI)',['n:acc','m:Τραπεζοειδής – κατιούσα (άνω) μοίρα'],['gray','magee']],
 ['mcn','sh','nerv','Μυοδερματικό νεύρο','Musculocutaneous nerve',['n:mc','r:C6','m:Κορακοβραχιόνιος','m:Δικέφαλος βραχιόνιος – βραχεία κεφαλή'],['gray']],
 ['ssbn','sh','nerv','Υποπλάτια νεύρα και θωρακοραχιαίο νεύρο','Subscapular and thoracodorsal nerves',['n:sub','n:tdo','m:Υποπλάτιος','m:Μείζων στρογγύλος','m:Πλατύς ραχιαίος'],['gray']],
 ['pecn','sh','nerv','Έσω και έξω θωρακικά νεύρα','Medial and lateral pectoral nerves',['n:pec','m:Ελάσσων θωρακικός','m:Μείζων θωρακικός – στερνοπλευρική μοίρα'],['gray']],
 ['supcn','sh','nerv','Υπερκλείδια νεύρα (αυχενικό πλέγμα)','Supraclavicular nerves (cervical plexus)',['r:C4','b:clavicle'],['gray']],
 ['bpl','sh','plex','Βραχιόνιο πλέγμα','Brachial plexus',['n:bpl','r:C5','r:C6','r:C7','r:C8','r:T1','e:tos','t:ultta'],['gray','moore']],
 // Περιτονίες
 ['clavf','sh','fasc','Κλειδοθωρακική περιτονία','Clavipectoral fascia',['m:Ελάσσων θωρακικός','m:Υποκλείδιος','e:tca','e:cephv'],['gray']],
 ['axf','sh','fasc','Μασχαλιαία περιτονία και μασχαλιαίο τόξο','Axillary fascia and axillary arch',['e:axilla','m:Πλατύς ραχιαίος'],['gray']],
 ['spf','sh','fasc','Υπερακάνθια και υπακάνθια περιτονία (οστεοϊνώδη διαμερίσματα)','Supraspinatus and infraspinatus fasciae (osteofibrous compartments)',['m:Υπερακάνθιος','m:Υπακάνθιος'],['gray']],
 // Χόνδρος
 ['ghcart','sh','cart','Αρθρικός χόνδρος γληνοβραχιόνιας','Glenohumeral articular cartilage',['e:ghj','h:tsa','h:rtsa'],['gray']],
 ['acdisc','sh','cart','Αρθρικοί δίσκοι ακρωμιοκλειδικής και στερνοκλειδικής','Acromioclavicular and sternoclavicular articular discs',['e:acj','e:scj'],['gray']],
 // Επιχείλιο
 ['glab','sh','lab','Επιχείλιο χείλος της ωμογλήνης','Glenoid labrum',['e:ghj','e:lhb','t:obri','t:appr','h:slap','h:bank','h:pbank'],['snyder90','lippitt93','hegedus12']],
 // Θύλακος
 ['ghcap','sh','caps','Θύλακος, αρθρικός υμένας και στροφικό διάστημα γληνοβραχιόνιας','Glenohumeral capsule, synovium and rotator interval',['e:ghl','e:chl','j:sh_er','h:frozen','h:mdi'],['kelley13','hunt07']],
 // Ορογόνοι θύλακοι
 ['sasd','sh','bursa','Υπακρωμιακός–υποδελτοειδής ορογόνος θύλακος','Subacromial–subdeltoid bursa',['e:sas','t:neer','t:hawk','t:arc','h:sad','h:rcr'],['diercks14','lewis16']],
 ['subcor','sh','bursa','Υποκορακοειδής ορογόνος θύλακος','Subcoracoid bursa',['m:Υποπλάτιος','m:Κορακοβραχιόνιος'],['gray']],
 ['subsb','sh','bursa','Υποπλάτιος ορογόνος θύλακος (υποπλάτια κοιλότητα)','Subscapular bursa (recess)',['m:Υποπλάτιος','e:ghcap'],['gray']],
 ['stbur','sh','bursa','Ωμοπλατοθωρακικοί ορογόνοι θύλακοι','Scapulothoracic bursae',['e:stj','m:Πρόσθιος οδοντωτός'],['kuhn98']],
 // Ιδιοδεκτικοί
 ['shprop','sh','prop','Μηχανοϋποδοχείς και ιδιοδεκτικότητα του ώμου','Shoulder mechanoreceptors and proprioception',['e:ghcap','e:rcuff','h:shdisl'],['myers00']],
 // Λεμφικό
 ['axln','sh','lymph','Μασχαλιαίοι και υπερκλείδιοι λεμφαδένες','Axillary and supraclavicular lymph nodes',['e:axilla','h:lymph','h:onco'],['gray','isl20']],
 // Χώροι, σήραγγες, αντανακλώμενος πόνος
 ['sas','sh','misc','Υπακρωμιακός χώρος','Subacromial space',['e:sasd','e:cal','t:neer','t:hawk','h:sad'],['lewis16','diercks14']],
 ['quad','sh','misc','Τετράπλευρος χώρος','Quadrangular (quadrilateral) space',['n:ax','o:Οπίσθια περισπωμένη βραχιόνια αρτηρία','m:Ελάσσων στρογγύλος','m:Μείζων στρογγύλος'],['hangge18']],
 ['tri','sh','misc','Τρίγωνος χώρος και τρίγωνο διάστημα','Triangular space and triangular interval',['m:Μείζων στρογγύλος','m:Τρικέφαλος βραχιόνιος – μακρά κεφαλή','n:rad'],['gray']],
 ['ssnotch','sh','misc','Υπερπλάτια και ακανθογληνοειδής εντομή','Suprascapular and spinoglenoid notches',['n:ssc','e:stsl','e:sgl','e:ssn'],['boykin10']],
 ['tos','sh','misc','Θωρακική έξοδος (μεσοσκαληνικό τρίγωνο, πλευροκλειδικός χώρος, χώρος ελάσσονος θωρακικού)','Thoracic outlet (interscalene triangle, costoclavicular space, subpectoral space)',['n:bpl','o:Υποκλείδια αρτηρία','t:adson','t:roos','t:ultta'],['illig16']],
 ['axilla','sh','misc','Μασχάλη','Axilla',['o:Μασχαλιαία αρτηρία','n:bpl','e:axln'],['moore']],
 ['shref','sh','misc','Αντανακλώμενος πόνος στον ώμο από σπλάχνα','Visceral referred pain to the shoulder',['n:phr','r:C4'],['moore','magee']]
],
S:{
 gray:["Standring S (ed). Gray's Anatomy: The Anatomical Basis of Clinical Practice, 42nd ed. Elsevier, 2020",''],
 moore:['Moore KL, Dalley AF, Agur AMR. Clinically Oriented Anatomy, 9th ed. Wolters Kluwer, 2022',''],
 neumann:['Neumann DA. Kinesiology of the Musculoskeletal System, 3rd ed. Elsevier, 2017',''],
 magee:['Magee DJ, Manske RC. Orthopedic Physical Assessment, 7th ed. Elsevier, 2021',''],
 rockwoodG:["Tornetta P et al. Rockwood and Green's Fractures in Adults, 9th ed. Wolters Kluwer, 2019",''],
 robinson98:['Robinson CM. Fractures of the clavicle in the adult: epidemiology and classification. J Bone Joint Surg Br 1998;80:476-484','p'],
 neer70:['Neer CS. Displaced proximal humeral fractures. Part I. Classification and evaluation. J Bone Joint Surg Am 1970;52:1077-1089','p'],
 kibler13:["Kibler WB et al. Clinical implications of scapular dyskinesis in shoulder injury: the 2013 consensus statement from the 'Scapular Summit'. Br J Sports Med 2013;47:877-885",'p'],
 ludewig09:['Ludewig PM, Reynolds JF. The association of scapular kinematics and glenohumeral joint pathologies. J Orthop Sports Phys Ther 2009;39:90-104','p'],
 lippitt93:['Lippitt S, Matsen F. Mechanisms of glenohumeral joint stability. Clin Orthop Relat Res 1993;291:20-28','p'],
 obrien90:["O'Brien SJ et al. The anatomy and histology of the inferior glenohumeral ligament complex of the shoulder. Am J Sports Med 1990;18:449-456",'p'],
 fukuda86:['Fukuda K et al. Biomechanical study of the ligamentous system of the acromioclavicular joint. J Bone Joint Surg Am 1986;68:434-440','p'],
 hunt07:['Hunt SA et al. The rotator interval: anatomy, pathology, and strategies for treatment. Am J Sports Med 2007;35:1361-1370','p'],
 habermeyer04:['Habermeyer P et al. Anterosuperior impingement of the shoulder as a result of pulley lesions: a prospective arthroscopic study. J Shoulder Elbow Surg 2004;13:5-12','p'],
 snyder90:['Snyder SJ et al. SLAP lesions of the shoulder. Arthroscopy 1990;6:274-279','p'],
 lewis16:['Lewis J. Rotator cuff related shoulder pain: assessment, management and uncertainties. Man Ther 2016;23:57-68','p'],
 diercks14:['Diercks R et al. Guideline for diagnosis and treatment of subacromial pain syndrome. Acta Orthop 2014;85:314-322','p'],
 ward06:['Ward SR et al. Rotator cuff muscle architecture: implications for glenohumeral stability. Clin Orthop Relat Res 2006;448:157-163','p'],
 cook09:['Cook JL, Purdam CR. Is tendon pathology a continuum? A pathology model to explain the clinical presentation of load-induced tendinopathy. Br J Sports Med 2009;43:409-416','p'],
 benjamin09:['Benjamin M, McGonagle D. Entheses: tendon and ligament attachment sites. Scand J Med Sci Sports 2009;19:520-527','p'],
 bak00:['Bak K et al. Rupture of the pectoralis major: a meta-analysis of 112 cases. Knee Surg Sports Traumatol Arthrosc 2000;8:113-119','p'],
 illig16:['Illig KA et al. Reporting standards of the Society for Vascular Surgery for thoracic outlet syndrome. J Vasc Surg 2016;64:e23-e35','p'],
 hangge18:['Hangge PT et al. Quadrilateral space syndrome: diagnosis and clinical management. J Clin Med 2018;7:86','p'],
 boykin10:['Boykin RE et al. Suprascapular neuropathy. J Bone Joint Surg Am 2010;92:2348-2364','p'],
 wiater99:['Wiater JM, Flatow EL. Long thoracic nerve injury. Clin Orthop Relat Res 1999;368:17-27','p'],
 kelley13:['Kelley MJ et al. Shoulder pain and mobility deficits: adhesive capsulitis. Clinical practice guidelines. J Orthop Sports Phys Ther 2013;43:A1-A31','p'],
 kuhn98:['Kuhn JE et al. Symptomatic scapulothoracic crepitus and bursitis. J Am Acad Orthop Surg 1998;6:267-273','p'],
 myers00:['Myers JB, Lephart SM. The role of the sensorimotor system in the athletic shoulder. J Athl Train 2000;35:351-363','p'],
 isl20:['International Society of Lymphology. The diagnosis and treatment of peripheral lymphedema: 2020 consensus document. Lymphology 2020;53:3-19','p'],
 hegedus12:['Hegedus EJ et al. Which physical examination tests provide clinicians with the most value when examining the shoulder? Update of a systematic review with meta-analysis. Br J Sports Med 2012;46:964-978','p']
}
};
