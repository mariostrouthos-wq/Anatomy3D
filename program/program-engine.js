/* Program engine 2.2.0: GENERATED from biofitness-app/src/lib/engine by scripts/build-engine-bundle.mjs. Do not edit by hand. */
(function () {
  var defs = {
"./types": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},
"./evidence": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RULES = exports.sourceLabel = exports.SOURCES = void 0;
exports.citedSources = citedSources;
exports.SOURCES = {
    acsm2009: {
        id: "acsm2009", short: "ACSM 2009", grade: "A",
        cite: "American College of Sports Medicine. Progression models in resistance training for healthy adults. Med Sci Sports Exerc. 2009;41(3):687-708.",
        url: "https://doi.org/10.1249/MSS.0b013e3181915670",
    },
    garber2011: {
        id: "garber2011", short: "ACSM 2011", grade: "A",
        cite: "Garber CE, et al. Quantity and quality of exercise for developing and maintaining cardiorespiratory, musculoskeletal, and neuromotor fitness in apparently healthy adults. Med Sci Sports Exerc. 2011;43(7):1334-59.",
        url: "https://doi.org/10.1249/MSS.0b013e318213fefb",
    },
    who2020: {
        id: "who2020", short: "WHO 2020", grade: "A",
        cite: "Bull FC, et al. World Health Organization 2020 guidelines on physical activity and sedentary behaviour. Br J Sports Med. 2020;54(24):1451-62.",
        url: "https://doi.org/10.1136/bjsports-2020-102955",
    },
    nsca2016: {
        id: "nsca2016", short: "NSCA 2016", grade: "C",
        cite: "Haff GG, Triplett NT, eds. Essentials of Strength Training and Conditioning. 4th ed. NSCA / Human Kinetics; 2016.",
        url: "https://www.nsca.com/education/books/essentials-of-strength-training-and-conditioning/",
    },
    schoenfeld2017: {
        id: "schoenfeld2017", short: "Schoenfeld 2017", grade: "A",
        cite: "Schoenfeld BJ, Ogborn D, Krieger JW. Dose-response relationship between weekly resistance training volume and increases in muscle mass: a systematic review and meta-analysis. J Sports Sci. 2017;35(11):1073-82.",
        url: "https://doi.org/10.1080/02640414.2016.1210197",
    },
    schoenfeld2016: {
        id: "schoenfeld2016", short: "Schoenfeld 2016", grade: "A",
        cite: "Schoenfeld BJ, Ogborn D, Krieger JW. Effects of resistance training frequency on measures of muscle hypertrophy: a systematic review and meta-analysis. Sports Med. 2016;46(11):1689-97.",
        url: "https://doi.org/10.1007/s40279-016-0543-8",
    },
    refalo2023: {
        id: "refalo2023", short: "Refalo 2023", grade: "A",
        cite: "Refalo MC, et al. Influence of resistance training proximity-to-failure on skeletal muscle hypertrophy: a systematic review with meta-analysis. Sports Med. 2023;53(3):649-65.",
        url: "https://doi.org/10.1007/s40279-022-01784-y",
    },
    helms2016: {
        id: "helms2016", short: "Helms 2016", grade: "C",
        cite: "Helms ER, et al. Application of the repetitions in reserve-based rating of perceived exertion scale for resistance training. Strength Cond J. 2016;38(4):42-9.",
        url: "https://doi.org/10.1519/SSC.0000000000000218",
    },
    grgic2018: {
        id: "grgic2018", short: "Grgic 2018", grade: "A",
        cite: "Grgic J, et al. Effects of rest interval duration in resistance training on measures of muscular strength: a systematic review. Sports Med. 2018;48(1):137-51.",
        url: "https://doi.org/10.1007/s40279-017-0788-x",
    },
    rhea2002: {
        id: "rhea2002", short: "Rhea 2002", grade: "B",
        cite: "Rhea MR, et al. A comparison of linear and daily undulating periodized programs with equated volume and intensity for strength. J Strength Cond Res. 2002;16(2):250-5.",
        url: "https://pubmed.ncbi.nlm.nih.gov/11991778/",
    },
    parq2011: {
        id: "parq2011", short: "PAR-Q+ 2011", grade: "A",
        cite: "Warburton DER, et al. The Physical Activity Readiness Questionnaire for Everyone (PAR-Q+) and electronic Physical Activity Readiness Medical Examination (ePARmed-X+). Health Fit J Can. 2011;4(2):3-23.",
        url: "https://hfjc.library.ubc.ca/index.php/HFJC/article/view/103",
    },
    pescatello2019: {
        id: "pescatello2019", short: "ACSM 2019 (υπέρταση)", grade: "A",
        cite: "Pescatello LS, et al. Physical activity to prevent and treat hypertension: a systematic review. Med Sci Sports Exerc. 2019;51(6):1314-23.",
        url: "https://doi.org/10.1249/MSS.0000000000001943",
    },
    kanaley2022: {
        id: "kanaley2022", short: "ACSM 2022 (διαβήτης)", grade: "A",
        cite: "Kanaley JA, et al. Exercise/physical activity in individuals with type 2 diabetes: a consensus statement from the American College of Sports Medicine. Med Sci Sports Exerc. 2022;54(2):353-68.",
        url: "https://doi.org/10.1249/MSS.0000000000002800",
    },
    acog2020: {
        id: "acog2020", short: "ACOG 2020", grade: "A",
        cite: "American College of Obstetricians and Gynecologists. Physical activity and exercise during pregnancy and the postpartum period. Committee Opinion No. 804. Obstet Gynecol. 2020;135(4):e178-88.",
        url: "https://doi.org/10.1097/AOG.0000000000003772",
    },
    beck2017: {
        id: "beck2017", short: "ESSA 2017 (οστεοπόρωση)", grade: "A",
        cite: "Beck BR, et al. Exercise and Sports Science Australia (ESSA) position statement on exercise prescription for the prevention and management of osteoporosis. J Sci Med Sport. 2017;20(5):438-45.",
        url: "https://doi.org/10.1016/j.jsams.2016.10.001",
    },
    fragala2019: {
        id: "fragala2019", short: "NSCA 2019 (ηλικιωμένοι)", grade: "A",
        cite: "Fragala MS, et al. Resistance training for older adults: position statement from the National Strength and Conditioning Association. J Strength Cond Res. 2019;33(8):2019-52.",
        url: "https://doi.org/10.1519/JSC.0000000000003230",
    },
    faigenbaum2009: {
        id: "faigenbaum2009", short: "NSCA 2009 (νέοι)", grade: "A",
        cite: "Faigenbaum AD, et al. Youth resistance training: updated position statement paper from the National Strength and Conditioning Association. J Strength Cond Res. 2009;23(5 Suppl):S60-79.",
        url: "https://doi.org/10.1519/JSC.0b013e31819df407",
    },
    silbernagel2007: {
        id: "silbernagel2007", short: "Silbernagel 2007", grade: "B",
        cite: "Silbernagel KG, et al. Continued sporting activity, using a pain-monitoring model, during rehabilitation in patients with Achilles tendinopathy: a randomized controlled study. Am J Sports Med. 2007;35(6):897-906.",
        url: "https://doi.org/10.1177/0363546506298279",
    },
    lauersen2014: {
        id: "lauersen2014", short: "Lauersen 2014", grade: "A",
        cite: "Lauersen JB, Bertelsen DM, Andersen LB. The effectiveness of exercise interventions to prevent sports injuries: a systematic review and meta-analysis of randomised controlled trials. Br J Sports Med. 2014;48(11):871-7.",
        url: "https://doi.org/10.1136/bjsports-2013-092538",
    },
    vanderhorst2015: {
        id: "vanderhorst2015", short: "van der Horst 2015", grade: "B",
        cite: "van der Horst N, et al. The preventive effect of the Nordic hamstring exercise on hamstring injuries in amateur soccer players: a randomized controlled trial. Am J Sports Med. 2015;43(6):1316-23.",
        url: "https://doi.org/10.1177/0363546515574057",
    },
    haroy2019: {
        id: "haroy2019", short: "Harøy 2019", grade: "B",
        cite: "Harøy J, et al. The Adductor Strengthening Programme prevents groin problems among male football players: a cluster-randomised controlled trial. Br J Sports Med. 2019;53(3):150-7.",
        url: "https://doi.org/10.1136/bjsports-2017-098937",
    },
    soligard2008: {
        id: "soligard2008", short: "FIFA 11+ 2008", grade: "B",
        cite: "Soligard T, et al. Comprehensive warm-up programme to prevent injuries in young female footballers: cluster randomised controlled trial. BMJ. 2008;337:a2469.",
        url: "https://doi.org/10.1136/bmj.a2469",
    },
    paluch2022: {
        id: "paluch2022", short: "Paluch 2022 (βήματα)", grade: "A",
        cite: "Paluch AE, et al. Daily steps and all-cause mortality: a meta-analysis of 15 international cohorts. Lancet Public Health. 2022;7(3):e219-28.",
        url: "https://doi.org/10.1016/S2468-2667(21)00302-9",
    },
    jager2017: {
        id: "jager2017", short: "ISSN 2017 (πρωτεΐνη)", grade: "A",
        cite: "Jäger R, et al. International Society of Sports Nutrition position stand: protein and exercise. J Int Soc Sports Nutr. 2017;14:20.",
        url: "https://doi.org/10.1186/s12970-017-0177-8",
    },
    clinical: {
        id: "clinical", short: "Κλινική κρίση", grade: "C",
        cite: "Κλινική κρίση φυσικοθεραπευτή/προπονητή (εμβιομηχανική φόρτιση των αρθρώσεων), χωρίς άμεση ερευνητική μέτρηση.",
        url: "",
    },
};
const sourceLabel = (ids) => (ids ?? []).map((i) => exports.SOURCES[i]?.short).filter(Boolean).join(", ");
exports.sourceLabel = sourceLabel;
function citedSources(msgs) {
    const seen = new Set();
    for (const m of msgs)
        for (const s of m.src ?? [])
            seen.add(s);
    return [...seen].map((s) => exports.SOURCES[s]).filter(Boolean);
}
exports.RULES = [
    { area: "Ασφάλεια και υγεία", rules: [
            { k: "Ερωτηματολόγιο PAR-Q+: με «ναι» σε κάποια ερώτηση, πρόγραμμα μόνο με ιατρική έγκριση και χαμηλή ένταση.", src: ["parq2011"] },
            { k: "Υπέρταση: χωρίς κράτηση αναπνοής, μέτρια ένταση, αερόβια τις περισσότερες ημέρες.", src: ["pescatello2019"] },
            { k: "Διαβήτης τύπου 2: αερόβια και δύναμη, όχι πάνω από 2 συνεχόμενες ημέρες χωρίς άσκηση.", src: ["kanaley2022"] },
            { k: "Οστεοπόρωση: προοδευτική δύναμη και ήπια κρούση, χωρίς κάμψη της σπονδυλικής στήλης υπό φορτίο.", src: ["beck2017"] },
            { k: "Εγκυμοσύνη και μετά τον τοκετό: μέτρια ένταση, χωρίς ύπτια θέση μετά το 1ο τρίμηνο και χωρίς κίνδυνο πτώσης.", src: ["acog2020"] },
            { k: "Ηλικιωμένοι: δύναμη 2-3 φορές την εβδομάδα, ισορροπία και ισχύς για πρόληψη πτώσεων.", src: ["fragala2019"] },
            { k: "Ανήλικοι: τεχνική πρώτα, επίβλεψη, προοδευτική επιβάρυνση.", src: ["faigenbaum2009"] },
            { k: "Τραυματισμοί: αποκλείονται οι ασκήσεις που φορτίζουν την περιοχή, ανάλογα με τον πόνο (0-10), τη διάρκεια και τις κινήσεις που πονάνε. Πόνος έως 3/10 στην άσκηση είναι αποδεκτός.", src: ["silbernagel2007", "clinical"] },
            { k: "Κάθε άσκηση και κάθε εναλλακτική ελέγχεται ξανά για ασφάλεια σε κάθε εβδομάδα.", src: ["clinical"] },
        ] },
    { area: "Όγκος, συχνότητα και ένταση", rules: [
            { k: "Εβδομαδιαία σετ ανά μεγάλη μυϊκή ομάδα ανάλογα με το επίπεδο (περίπου 6-10 αρχάριοι έως 12-20 προχωρημένοι).", src: ["schoenfeld2017", "acsm2009"] },
            { k: "Κάθε μεγάλη μυϊκή ομάδα τουλάχιστον 2 φορές την εβδομάδα.", src: ["schoenfeld2016"] },
            { k: "Ένταση με επαναλήψεις σε απόθεμα (RIR): 3-4 στην εκμάθηση, 1-3 στην πρόοδο. Όχι αποτυχία στις βασικές ασκήσεις.", src: ["helms2016", "refalo2023"] },
            { k: "Διαλείμματα: 2-3 λεπτά στις βασικές ασκήσεις δύναμης, 60-90″ στις βοηθητικές.", src: ["grgic2018"] },
            { k: "Ισορροπία ώθησης και έλξης, και μονόπλευρη άσκηση ποδιών κάθε εβδομάδα.", src: ["nsca2016"] },
        ] },
    { area: "Πρόοδος και περιοδισμός", rules: [
            { k: "Γραμμική πρόοδος για αρχάριους: +1 επανάληψη ή +2,5% βάρος όταν βγαίνουν όλες οι επαναλήψεις.", src: ["acsm2009"] },
            { k: "Κυματοειδής περιοδισμός (βαριά και ελαφριά ημέρα) για μέτριους και προχωρημένους.", src: ["rhea2002"] },
            { k: "Αποφόρτιση κάθε 4-6 εβδομάδες. Οι βοηθητικές ασκήσεις αλλάζουν κάθε 4 εβδομάδες.", src: ["nsca2016"] },
            { k: "Αρχικό βάρος από τεστ δύναμης (βάρος × επαναλήψεις → 1RM), με απόθεμα επαναλήψεων.", src: ["nsca2016", "helms2016"] },
            { k: "Επανεκτίμηση κάθε 4-6 εβδομάδες και στο τέλος κάθε προγράμματος.", src: ["acsm2009", "nsca2016"] },
        ] },
    { area: "Αερόβια, άθλημα και πρόληψη", rules: [
            { k: "Τουλάχιστον 150′ μέτριας ή 75′ έντονης αερόβιας άσκησης την εβδομάδα, και βήματα κάθε μέρα.", src: ["who2020", "garber2011", "paluch2022"] },
            { k: "Ασκήσεις πρόληψης τραυματισμών για το άθλημα (π.χ. Nordic, Copenhagen, FIFA 11+).", src: ["lauersen2014", "vanderhorst2015", "haroy2019", "soligard2008"] },
            { k: "Αγωνιστική περίοδος: −30% όγκος. Προετοιμασία: προστίθενται πλειομετρικά.", src: ["nsca2016"] },
            { k: "Πρωτεΐνη 1,6-2,2 g/kg την ημέρα για μυϊκή μάζα και δύναμη.", src: ["jager2017"] },
        ] },
    { area: "Εξατομίκευση", rules: [
            { k: "Οι ασκήσεις βαθμολογούνται από τον στόχο, το επίπεδο, τον εξοπλισμό, τους χρόνιους τραυματισμούς, τις προτιμήσεις του γυμναστηρίου και όσα μαθαίνει η μηχανή από το μέλος (αλλαγές, πόνος, στασιμότητα).", src: ["clinical"] },
            { k: "Ο πελάτης αλλάζει άσκηση μόνο σε ίδια κίνηση και ίδια ή ευκολότερη δυσκολία. Ο προπονητής ειδοποιείται.", src: ["clinical"] },
        ] },
];

},
"./pools": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sportOf = exports.SPORTS = exports.FOCUS = exports.FOCUS_POOLS = exports.MOVE_LABEL = exports.MOVES = exports.MOVE_POOLS = exports.CONDITION_AVOID = exports.CONDITION_LABEL = exports.CONDITIONS = exports.REHAB_SAFE = exports.STRESS_NAMES = exports.OTHER_STRESS = exports.stress = exports.REGION_LABEL = exports.REGIONS = exports.POOL_MUSCLES = exports.FALLBACK = exports.POOLS = exports.EQUIPMENT = exports.ALL_TOKENS = void 0;
exports.groupStress = groupStress;
exports.ALL_TOKENS = "BB RACK DB BN MC CB KB BD PU DP BOX MB SL HX GHD CARDIO WHEEL BALL LM CONE LAD ROPE TRX BW YOKE".split(" ");
exports.EQUIPMENT = {
    barbell: ["BB", "RACK", "LM"],
    dumbbells: ["DB"],
    bench: ["BN"],
    kettlebell: ["KB"],
    bands: ["BD"],
    pullup: ["PU"],
    dip: ["DP"],
    machines: ["MC", "HX", "GHD"],
    cables: ["CB"],
    cardio: ["CARDIO", "SL"],
    box: ["BOX", "CONE"],
    medball: ["MB"],
    ball: ["BALL"],
    trx: ["TRX"],
    rope: ["ROPE"],
    wheel: ["WHEEL"],
};
const X = (name, lvl, req = "BW") => ({ name, lvl, req: req.split(" ") });
exports.POOLS = {
    squat: [X("Back Squat", 1, "BB RACK"), X("Front Squat", 1, "BB RACK"), X("Hack Squat", 0, "MC"), X("Leg Press", 0, "MC"),
        X("Goblet Squat", 0, "DB|KB"), X("Smith Machine Squat", 0, "MC"), X("Front Squats With Two Kettlebells", 1, "KB"), X("Box Squat", 1, "BB RACK BOX"),
        X("Zercher Squats", 2, "BB"), X("Bodyweight Squat", 0), X("Chair Squat", 0)],
    squat2: [X("Leg Press", 0, "MC"), X("Hack Squat", 0, "MC"), X("Front Squat", 1, "BB RACK"), X("Smith Machine Squat", 0, "MC"), X("Box Squat", 1, "BB RACK BOX"),
        X("Goblet Squat", 0, "DB|KB"), X("Front Squats With Two Kettlebells", 1, "KB"), X("Bodyweight Squat", 0), X("Chair Squat", 0)],
    squatB: [X("Goblet Squat", 0, "DB|KB"), X("Leg Press", 0, "MC"), X("Back Squat", 0, "BB RACK"), X("Smith Machine Squat", 0, "MC"), X("Box Squat", 0, "BB RACK BOX"),
        X("Bodyweight Squat", 0), X("Chair Squat", 0), X("Sit-to-Stand", 0)],
    hinge: [X("Romanian Deadlift", 1, "BB"), X("Deadlift", 1, "BB"), X("Trap Bar Deadlift", 0, "HX"), X("Dumbbell Romanian Deadlift", 0, "DB"),
        X("Stiff-leg Deadlift", 1, "BB"), X("Good Morning", 2, "BB"), X("Kettlebell One-Legged Deadlift", 1, "KB"), X("Pull Through", 0, "CB"),
        X("Back Extension", 0, "MC|GHD"), X("Band Good Morning (Pull Through)", 0, "BD"), X("Glute Bridge", 0)],
    hingeB: [X("Dumbbell Romanian Deadlift", 0, "DB"), X("Trap Bar Deadlift", 0, "HX"), X("Deadlift", 0, "BB"), X("Back Extension", 0, "MC|GHD"), X("Pull Through", 0, "CB"),
        X("Kettlebell Swing", 0, "KB"), X("Glute Bridge", 0)],
    lunge: [X("Bulgarian Split Squat", 1, "BN"), X("Walking Lunge", 0, "DB|BW"), X("Reverse Lunge", 0), X("Step-up", 0, "BOX|BN"),
        X("Split Squat", 0), X("Barbell Lunge", 2, "BB RACK"), X("Lateral Lunge", 0), X("Smith Single-Leg Split Squat", 1, "MC"), X("Forward Lunge", 0)],
    glute: [X("Hip Thrust", 0, "BB BN"), X("Smith Machine Hip Raise", 0, "MC"), X("Glute Bridge", 0), X("Cable Kickback", 0, "CB"),
        X("Single-leg Glute Bridge", 0), X("Frog Pump", 0), X("Clamshell", 0)],
    abd: [X("Hip Abduction Machine", 0, "MC"), X("Banded Lateral Walk", 0, "BD"), X("Monster Walk", 0, "BD"), X("Side-lying Hip Abduction", 0), X("Fire Hydrant", 0)],
    hamCurl: [X("Lying Leg Curl", 0, "MC"), X("Seated Leg Curl", 0, "MC"), X("Nordic Hamstring Curl", 1), X("Glute Ham Raise", 2, "GHD"), X("Swiss Ball Leg Curl", 0, "BALL")],
    quadIso: [X("Leg Extension", 0, "MC"), X("Sissy Squat", 2), X("Wall Sit", 0)],
    calf: [X("Standing Calf Raise", 0, "MC"), X("Seated Calf Raise", 0, "MC"), X("Leg Press Calf Raise", 0, "MC"), X("Single-leg Calf Raise", 0)],
    hpush: [X("Barbell Bench Press", 0, "BB RACK BN"), X("Dumbbell Bench Press", 0, "DB BN"), X("Incline Dumbbell Press", 0, "DB BN"), X("Chest Press Machine", 0, "MC"),
        X("Incline Barbell Bench Press", 1, "BB RACK BN"), X("Smith Machine Bench Press", 0, "MC"), X("Chest Dip", 1, "DP"), X("Dumbbell Floor Press", 0, "DB"),
        X("Close-grip Bench Press", 1, "BB RACK BN"), X("Push-up", 0), X("Incline Push-up", 0)],
    hpushB: [X("Dumbbell Bench Press", 0, "DB BN"), X("Chest Press Machine", 0, "MC"), X("Barbell Bench Press", 0, "BB RACK BN"), X("Smith Machine Bench Press", 0, "MC"),
        X("Dumbbell Floor Press", 0, "DB"), X("Push-up", 0), X("Incline Push-up", 0), X("Knee Push-up", 0), X("Wall Push-up", 0)],
    inclinePush: [X("Incline Dumbbell Press", 0, "DB BN"), X("Incline Barbell Bench Press", 1, "BB RACK BN"), X("Smith Machine Incline Bench Press", 0, "MC"),
        X("Hammer Grip Incline DB Bench Press", 0, "DB BN"), X("Landmine Press", 0, "BB LM"), X("Decline Push-up", 1, "BN"), X("Push-up", 0), X("Incline Push-up", 0)],
    vpush: [X("Overhead Press", 0, "BB RACK"), X("Seated Dumbbell Shoulder Press", 0, "DB BN"), X("Machine Shoulder Press", 0, "MC"), X("Arnold Press", 1, "DB"),
        X("Landmine Press", 0, "BB LM"), X("Push Press", 1, "BB RACK"), X("Two-Arm Kettlebell Military Press", 1, "KB"), X("Smith Machine Overhead Shoulder Press", 0, "MC"),
        X("Pike Push-up", 1)],
    hpull: [X("Barbell Row", 1, "BB"), X("Chest-supported Row", 0, "DB BN"), X("Seated Cable Row", 0, "CB"), X("One-arm Dumbbell Row", 0, "DB BN"),
        X("Machine Row", 0, "MC"), X("T-bar Row", 1, "BB LM"), X("Pendlay Row", 2, "BB"), X("Two-Arm Kettlebell Row", 0, "KB"), X("Inverted Row", 0, "PU|TRX"),
        X("TRX Row", 0, "TRX"), X("Low Row (band)", 0, "BD"), X("Superman", 0)],
    vpull: [X("Pull-up", 1, "PU"), X("Lat Pulldown", 0, "CB"), X("Chin-up", 1, "PU"), X("Close-grip Lat Pulldown", 0, "CB"), X("Assisted Pull-up", 0, "MC"),
        X("Band Assisted Pull-Up", 0, "PU BD"), X("Straight-arm Pulldown", 0, "CB"), X("Inverted Row", 0, "PU|TRX"), X("Low Row (band)", 0, "BD")],
    latIso: [X("Straight-arm Pulldown", 0, "CB"), X("Dumbbell Pullover", 0, "DB BN")],
    chestIso: [X("Cable Crossover", 0, "CB"), X("Pec Deck", 0, "MC"), X("Dumbbell Fly", 0, "DB BN"), X("Low Cable Fly", 0, "CB"), X("Incline Dumbbell Fly", 0, "DB BN"), X("Svend Press", 0, "DB")],
    lat: [X("Lateral Raise", 0, "DB"), X("Cable Lateral Raise", 0, "CB"), X("Upright Row", 1, "BB")],
    rear: [X("Face Pull", 0, "CB"), X("Reverse Pec Deck", 0, "MC"), X("Rear Delt Fly", 0, "DB"), X("Band Pull-apart", 0, "BD"), X("Y-T-W Raise", 0, "DB"), X("Superman", 0)],
    biceps: [X("EZ-bar Curl", 0, "BB"), X("Dumbbell Curl", 0, "DB"), X("Incline Dumbbell Curl", 1, "DB BN"), X("Cable Curl", 0, "CB"), X("Hammer Curl", 0, "DB"),
        X("Preacher Curl", 1, "BB BN"), X("Barbell Curl", 0, "BB"), X("Machine Bicep Curl", 0, "MC"), X("Concentration Curl", 0, "DB"), X("Band Curl", 0, "BD")],
    triceps: [X("Triceps Pushdown", 0, "CB"), X("Overhead Triceps Extension", 0, "DB"), X("Skull Crusher", 1, "BB BN"), X("Rope Pushdown", 0, "CB"),
        X("Close-grip Bench Press", 1, "BB RACK BN"), X("Triceps Dip", 1, "DP"), X("Machine Triceps Extension", 0, "MC"), X("Dumbbell Kickback", 0, "DB"), X("Bench Dip", 0, "BN"),
        X("Diamond Push-up", 1)],
    traps: [X("Barbell Shrug", 0, "BB"), X("Dumbbell Shrug", 0, "DB")],
    coreAntiExt: [X("Plank", 0), X("Dead Bug", 0), X("Ab Wheel Rollout", 1, "WHEEL"), X("Hollow Hold", 1), X("Bear Crawl", 0), X("Knee Plank", 0)],
    coreAntiRot: [X("Pallof Press", 0, "CB|BD"), X("Side Plank", 0), X("Suitcase Carry", 0, "DB|KB"), X("Bird Dog", 0), X("Copenhagen Plank", 1, "BN")],
    coreFlex: [X("Hanging Knee Raise", 0, "PU"), X("Cable Crunch", 0, "CB"), X("Hanging Leg Raise", 2, "PU"), X("Reverse Crunch", 0), X("V-up", 1),
        X("Ab Crunch Machine", 0, "MC"), X("Lying Leg Raise", 0), X("Crunch", 0), X("Bicycle Crunch", 0), X("Dead Bug", 0), X("Bird Dog", 0)],
    rotation: [X("Medicine Ball Rotational Throw", 0, "MB"), X("Woodchopper", 0, "CB"), X("Landmine 180's", 1, "BB LM"), X("Russian Twist", 0)],
    carry: [X("Farmer's Walk", 0, "DB|KB"), X("Suitcase Carry", 0, "DB|KB")],
    jumpV: [X("Box Jump", 0, "BOX"), X("Jump Squat", 0), X("Depth Jump", 2, "BOX"), X("Hurdle Hops", 2, "CONE"), X("Tuck Jump", 1), X("Pogo Hops", 0)],
    jumpH: [X("Broad Jump", 0), X("Lateral Bound", 1), X("Skater Jump", 0), X("Single-Leg Lateral Hop", 2), X("Split Jump", 1)],
    mbThrow: [X("Medicine Ball Chest Pass", 0, "MB"), X("Medicine Ball Slam", 0, "MB"), X("Standing Two-Arm Overhead Throw", 1, "MB"), X("Medicine Ball Scoop Throw", 1, "MB"), X("Plyo Push-up", 2)],
    olympic: [X("Hang Clean", 1, "BB"), X("Power Clean", 1, "BB"), X("Push Press", 1, "BB RACK"), X("Hang Snatch", 2, "BB"), X("Power Snatch", 2, "BB"),
        X("Kettlebell Swing", 0, "KB"), X("Dumbbell Clean", 0, "DB"), X("Kettlebell Clean", 0, "KB")],
    balance: [X("Single-leg Stand", 0), X("Tandem Walk", 0), X("Heel-to-Toe Raise", 0)],
    mobility: [X("World's Greatest Stretch", 0), X("Hip 90/90", 0), X("Cat-Cow", 0), X("Open Book", 0), X("Thoracic Extension on Foam Roller", 0),
        X("Ankle Dorsiflexion Mobilization", 0), X("Deep Squat Hold", 0), X("Scapular Wall Slide", 0), X("Hip Flexor Stretch", 0), X("Pigeon Stretch", 0),
        X("Cobra Stretch", 0), X("Hamstring Stretch", 0), X("Child's Pose", 0)],
};
exports.FALLBACK = {
    squat: ["squatB", "lunge", "glute"], squat2: ["squatB", "lunge", "glute"], squatB: ["glute", "hamCurl"],
    hinge: ["hingeB", "glute", "hamCurl"], hingeB: ["glute", "hamCurl"],
    lunge: ["glute", "abd"], quadIso: ["glute"], hamCurl: ["glute"],
    hpush: ["hpushB", "inclinePush", "chestIso"], hpushB: ["inclinePush", "chestIso"], inclinePush: ["hpushB", "chestIso"],
    vpush: ["inclinePush", "lat"], hpull: ["vpull", "rear"], vpull: ["hpull", "rear"],
    coreFlex: ["coreAntiExt", "coreAntiRot"], coreAntiExt: ["coreAntiRot"], coreAntiRot: ["coreAntiExt"],
    jumpV: ["mbThrow", "olympic"], jumpH: ["jumpV", "mbThrow"], olympic: ["mbThrow", "jumpV"], mbThrow: ["olympic"],
    calf: ["balance"], chestIso: ["hpushB"], triceps: ["hpushB"], latIso: ["vpull"], lat: ["rear"], rear: ["lat"],
};
exports.POOL_MUSCLES = {
    squat: ["Τετρακέφαλοι", "Γλουτοί"], squat2: ["Τετρακέφαλοι", "Γλουτοί"], squatB: ["Τετρακέφαλοι", "Γλουτοί"],
    hinge: ["Οπίσθιοι μηριαίοι", "Γλουτοί"], hingeB: ["Οπίσθιοι μηριαίοι", "Γλουτοί"], lunge: ["Τετρακέφαλοι", "Γλουτοί"],
    glute: ["Γλουτοί"], abd: ["Γλουτοί"], hamCurl: ["Οπίσθιοι μηριαίοι"], quadIso: ["Τετρακέφαλοι"], calf: ["Γάμπες"],
    hpush: ["Στήθος", "Τρικέφαλα"], hpushB: ["Στήθος", "Τρικέφαλα"], inclinePush: ["Στήθος", "Ώμοι"], vpush: ["Ώμοι", "Τρικέφαλα"],
    hpull: ["Πλάτη", "Δικέφαλα"], vpull: ["Πλάτη", "Δικέφαλα"], latIso: ["Πλάτη"], chestIso: ["Στήθος"], lat: ["Ώμοι"], rear: ["Ώμοι"],
    biceps: ["Δικέφαλα"], triceps: ["Τρικέφαλα"], traps: ["Πλάτη"],
    coreAntiExt: ["Κοιλιακοί"], coreAntiRot: ["Πλάγιοι κοιλιακοί"], coreFlex: ["Κοιλιακοί"], rotation: ["Πλάγιοι κοιλιακοί"], carry: ["Πήχεις", "Κοιλιακοί"],
    jumpV: ["Τετρακέφαλοι", "Γλουτοί"], jumpH: ["Γλουτοί", "Τετρακέφαλοι"], mbThrow: ["Ολόσωμη"], olympic: ["Ολόσωμη"],
    balance: ["Ισορροπία"], mobility: ["Κινητικότητα"],
};
exports.REGIONS = ["knee", "shoulder", "lowback", "neck", "hip", "ankle", "elbow", "wrist"];
exports.REGION_LABEL = {
    knee: "Γόνατο", shoulder: "Ώμος", lowback: "Οσφυϊκή μοίρα", neck: "Αυχενική μοίρα", hip: "Ισχίο", ankle: "Αστράγαλος", elbow: "Αγκώνας", wrist: "Καρπός / χέρι",
};
const JUMPS = ["Box Jump", "Jump Squat", "Depth Jump", "Hurdle Hops", "Tuck Jump", "Pogo Hops", "Broad Jump", "Lateral Bound", "Skater Jump", "Single-Leg Lateral Hop", "Split Jump"];
const OVERHEAD = ["Overhead Press", "Seated Dumbbell Shoulder Press", "Machine Shoulder Press", "Arnold Press", "Push Press", "Two-Arm Kettlebell Military Press",
    "Smith Machine Overhead Shoulder Press", "Pike Push-up", "Hang Snatch", "Power Snatch", "Standing Two-Arm Overhead Throw"];
const STRESS = {
    knee: {
        3: [...JUMPS, "Back Squat", "Front Squat", "Zercher Squats", "Sissy Squat", "Bulgarian Split Squat", "Walking Lunge", "Forward Lunge", "Barbell Lunge", "Burpee", "Jump Rope", "Treadmill Run", "Deep Squat Hold"],
        2: ["Hack Squat", "Leg Press", "Goblet Squat", "Smith Machine Squat", "Front Squats With Two Kettlebells", "Reverse Lunge", "Split Squat", "Lateral Lunge",
            "Smith Single-Leg Split Squat", "Leg Extension", "Power Clean", "Hang Clean", "High Knees", "Jumping Jacks", "Mountain Climber", "Stair Climber", "Bodyweight Squat"],
        1: ["Box Squat", "Step-up", "Wall Sit", "Chair Squat", "Sit-to-Stand", "Nordic Hamstring Curl", "Lying Leg Curl", "Seated Leg Curl", "Leg Press Calf Raise"],
    },
    shoulder: {
        3: [...OVERHEAD, "Upright Row", "Chest Dip", "Triceps Dip", "Bench Dip", "Dumbbell Pullover", "Turkish Get-up"],
        2: ["Barbell Bench Press", "Incline Barbell Bench Press", "Close-grip Bench Press", "Smith Machine Bench Press", "Dumbbell Fly", "Incline Dumbbell Fly", "Pull-up", "Chin-up",
            "Overhead Triceps Extension", "Plyo Push-up", "Hanging Leg Raise", "Hanging Knee Raise", "Landmine Press", "Decline Push-up", "Cable Crossover"],
        1: ["Push-up", "Dumbbell Bench Press", "Incline Dumbbell Press", "Chest Press Machine", "Lat Pulldown", "Lateral Raise", "Cable Lateral Raise", "Skull Crusher", "Pec Deck", "Battle Rope Waves"],
    },
    lowback: {
        3: ["Back Squat", "Deadlift", "Good Morning", "Barbell Row", "Pendlay Row", "Stiff-leg Deadlift", "Zercher Squats", "Hang Clean", "Power Clean", "Hang Snatch", "Power Snatch", "Push Press"],
        2: ["Front Squat", "Romanian Deadlift", "Dumbbell Romanian Deadlift", "Trap Bar Deadlift", "T-bar Row", "Overhead Press", "Kettlebell Swing", "Leg Press", "Smith Machine Squat",
            "Barbell Lunge", "Box Squat", "V-up", "Crunch", "Bicycle Crunch", "Russian Twist", "Hanging Leg Raise", "Lying Leg Raise", "Ab Wheel Rollout", "Medicine Ball Slam",
            "Landmine 180's", "Kettlebell One-Legged Deadlift", "Burpee", "Standing Two-Arm Overhead Throw", "Medicine Ball Scoop Throw"],
        1: ["Goblet Squat", "Back Extension", "Pull Through", "One-arm Dumbbell Row", "Farmer's Walk", "Woodchopper", "Hack Squat", "Cable Crunch"],
    },
    neck: {
        3: ["Barbell Shrug", "Dumbbell Shrug"],
        2: ["Back Squat", "Crunch", "V-up", "Bicycle Crunch", "Overhead Press", "Push Press", "Hollow Hold", "Upright Row"],
        1: ["Zercher Squats", "Plank", "Farmer's Walk"],
    },
    hip: {
        3: ["Copenhagen Plank", "Lateral Lunge", "Deep Squat Hold", "Pigeon Stretch", ...JUMPS],
        2: ["Back Squat", "Front Squat", "Bulgarian Split Squat", "Walking Lunge", "Forward Lunge", "Barbell Lunge", "Deadlift", "Leg Press", "Hip Adduction Machine", "Sissy Squat"],
        1: ["Hip Thrust", "Goblet Squat", "Reverse Lunge", "Split Squat", "Step-up", "Hip Abduction Machine"],
    },
    ankle: {
        3: [...JUMPS, "Jump Rope", "Treadmill Run", "High Knees", "Burpee", "Single-leg Calf Raise"],
        2: ["Walking Lunge", "Forward Lunge", "Lateral Lunge", "Sled Push", "Jumping Jacks", "Mountain Climber", "Deep Squat Hold", "Stair Climber", "Front Squat"],
        1: ["Standing Calf Raise", "Step-up", "Reverse Lunge", "Single-leg Stand", "Tandem Walk"],
    },
    elbow: {
        3: ["Skull Crusher", "Close-grip Bench Press", "Triceps Dip", "Chest Dip", "Bench Dip", "Preacher Curl"],
        2: ["Chin-up", "Pull-up", "Overhead Triceps Extension", "EZ-bar Curl", "Barbell Curl", "Diamond Push-up", "Hang Clean", "Power Clean"],
        1: ["Triceps Pushdown", "Rope Pushdown", "Dumbbell Curl", "Hammer Curl", "Cable Curl", "Push-up"],
    },
    wrist: {
        3: ["Front Squat", "Diamond Push-up", "Plyo Push-up", "Hang Clean", "Power Clean", "Hang Snatch", "Power Snatch"],
        2: ["Push-up", "Bear Crawl", "Burpee", "Mountain Climber", "Barbell Bench Press", "EZ-bar Curl", "Barbell Curl", "Pike Push-up", "Decline Push-up", "Knee Push-up", "Wall Push-up", "Incline Push-up"],
        1: ["Plank", "Side Plank", "Dumbbell Bench Press", "Farmer's Walk", "Suitcase Carry"],
    },
};
const STRESS_MAP = new Map();
for (const r of exports.REGIONS)
    for (const lv of [1, 2, 3])
        for (const n of STRESS[r][lv]) {
            const m = STRESS_MAP.get(n) ?? {};
            m[r] = Math.max(m[r] ?? 0, lv);
            STRESS_MAP.set(n, m);
        }
const stress = (name, r) => STRESS_MAP.get(name)?.[r] ?? 0;
exports.stress = stress;
exports.OTHER_STRESS = {
    "Arm Circles": { shoulder: 2 }, "Scapular Wall Slide": { shoulder: 2 }, "Band Pull-apart": { shoulder: 2, elbow: 1, wrist: 1 },
    Inchworm: { shoulder: 2, wrist: 2, elbow: 1, lowback: 1 }, "World's Greatest Stretch": { wrist: 1, shoulder: 1, hip: 2 },
    "Rowing Machine": { shoulder: 2, elbow: 2, wrist: 2, lowback: 1 }, "Air Bike": { shoulder: 2, elbow: 2, wrist: 2, knee: 1 },
    Elliptical: { shoulder: 1, elbow: 1, wrist: 1 }, "Battle Rope Waves": { shoulder: 2, elbow: 2, wrist: 2 }, "Child's Pose": { shoulder: 1, wrist: 1 },
    "Cat-Cow": { wrist: 1 }, "Pull Through": { wrist: 2, elbow: 1 }, "Smith Machine Squat": { shoulder: 2, wrist: 1 }, "Smith Single-Leg Split Squat": { shoulder: 2, wrist: 1 }, "Leg Swings": { hip: 1 }, "Jumping Jacks": { shoulder: 1 },
    Plank: { shoulder: 2, elbow: 1 }, "Side Plank": { shoulder: 2, elbow: 1 }, "Knee Plank": { shoulder: 1, elbow: 1 }, "Bear Crawl": { shoulder: 2 },
    "Ab Wheel Rollout": { shoulder: 3, wrist: 2, elbow: 1 }, "Mountain Climber": { shoulder: 2 }, Burpee: { shoulder: 2, elbow: 1 },
    "Copenhagen Plank": { shoulder: 2, elbow: 1 }, "Pallof Press": { shoulder: 1, wrist: 1 }, Superman: { shoulder: 1 }, "Bird Dog": { wrist: 1, shoulder: 1 },
};
for (const [n, v] of Object.entries(exports.OTHER_STRESS)) {
    const m = STRESS_MAP.get(n) ?? {};
    for (const [r, lv] of Object.entries(v))
        m[r] = Math.max(m[r] ?? 0, lv);
    STRESS_MAP.set(n, m);
}
const STRESS_NAMES = () => [...STRESS_MAP.keys()];
exports.STRESS_NAMES = STRESS_NAMES;
const UPPER = (sh, el, wr) => ({ shoulder: sh, elbow: el, wrist: wr });
const POOL_STRESS = {
    hpush: UPPER(2, 2, 2), hpushB: UPPER(2, 2, 2), inclinePush: UPPER(2, 2, 2), vpush: UPPER(3, 2, 2), chestIso: UPPER(2, 1, 1),
    hpull: UPPER(2, 2, 2), vpull: UPPER(2, 2, 2), latIso: UPPER(2, 1, 1), lat: UPPER(2, 1, 1), rear: UPPER(2, 1, 1),
    biceps: UPPER(1, 2, 2), triceps: UPPER(1, 2, 1), traps: { ...UPPER(2, 1, 2), neck: 2 }, carry: UPPER(1, 2, 2),
    mbThrow: { ...UPPER(2, 2, 2), lowback: 1 }, olympic: { ...UPPER(2, 2, 2), lowback: 2, knee: 1 }, rotation: UPPER(1, 1, 1),
};
const LOWER = new Set(["squat", "squat2", "squatB", "hinge", "hingeB", "lunge", "glute", "calf"]);
function groupStress(pools, req, r) {
    let s = 0;
    for (const p of pools)
        s = Math.max(s, POOL_STRESS[p]?.[r] ?? 0);
    if (pools.some((p) => LOWER.has(p))) {
        const held = /\b(DB|KB|MB)\b/.test(req), bar = /\bBB\b/.test(req) && !/\b(MC|BN)\b/.test(req) || /\bHX\b/.test(req);
        if (held || bar)
            s = Math.max(s, { wrist: 2, elbow: 1, shoulder: bar && pools.some((p) => p.startsWith("squat") || p === "lunge") ? 2 : 1 }[r] ?? 0);
    }
    return s;
}
exports.REHAB_SAFE = {
    shoulder: ["Pendulum Swing", "Shoulder Isometrics (flexion/extension/abduction)", "Table Slide (shoulder flexion)"],
    elbow: ["Elbow Isometrics (flexion/extension)", "Elbow Flexion/Extension AROM", "Forearm Pronation/Supination"],
    wrist: ["Wrist Isometrics (flexion/extension)", "Forearm Pronation/Supination"],
    knee: ["Quad Set", "Heel Slide", "Straight Leg Raise"],
    ankle: ["Ankle Pumps", "Ankle Alphabet"],
    lowback: ["Pelvic Tilt", "Cat-Cow"],
    neck: ["Chin Tuck", "Neck Isometrics"],
    hip: ["Heel Slide", "Pelvic Tilt"],
};
exports.CONDITIONS = ["hypertension", "diabetes", "heart", "osteoporosis", "asthma", "pregnancy", "postpartum"];
exports.CONDITION_LABEL = {
    hypertension: "Υπέρταση", diabetes: "Διαβήτης", heart: "Καρδιοπάθεια", osteoporosis: "Οστεοπόρωση", asthma: "Άσθμα", pregnancy: "Εγκυμοσύνη", postpartum: "Μετά τον τοκετό",
};
const FLEXION = ["Crunch", "Bicycle Crunch", "V-up", "Russian Twist", "Cable Crunch", "Ab Crunch Machine", "Reverse Crunch", "Hanging Leg Raise", "Lying Leg Raise", "Good Morning", "Sit-up"];
const SUPINE = ["Barbell Bench Press", "Dumbbell Bench Press", "Smith Machine Bench Press", "Close-grip Bench Press", "Dumbbell Floor Press", "Skull Crusher", "Dumbbell Fly",
    "Dumbbell Pullover", "Dead Bug", "Hollow Hold", "Crunch", "Reverse Crunch", "Lying Leg Raise", "Glute Bridge", "Single-leg Glute Bridge", "Hip Thrust", "Frog Pump",
    "Smith Machine Hip Raise", "Lying Leg Curl", "Bicycle Crunch", "V-up", "Swiss Ball Leg Curl", "Supine Marching"];
const HIGH_IMPACT = [...JUMPS, "Burpee", "Jump Rope", "Treadmill Run", "High Knees", "Plyo Push-up", "Medicine Ball Slam"];
const OLYMPIC = ["Hang Clean", "Power Clean", "Hang Snatch", "Power Snatch", "Push Press"];
const CORE_PRESSURE = ["Ab Wheel Rollout", "V-up", "Hollow Hold", "Hanging Leg Raise", "Crunch", "Bicycle Crunch", "Russian Twist", "Plank", "Side Plank", "Bear Crawl", "Mountain Climber"];
exports.CONDITION_AVOID = {
    osteoporosis: [...FLEXION, "Depth Jump", "Hurdle Hops", "Tuck Jump", "Good Morning", "Zercher Squats", ...OLYMPIC],
    pregnancy: [...SUPINE, ...HIGH_IMPACT, ...OLYMPIC, "Ab Wheel Rollout", "Hanging Leg Raise", "Hanging Knee Raise", "Superman", "V-up", "Russian Twist", "Deadlift", "Back Squat", "Good Morning"],
    postpartum: [...HIGH_IMPACT, ...OLYMPIC, ...CORE_PRESSURE.filter((n) => n !== "Side Plank")],
    heart: [...HIGH_IMPACT, ...OLYMPIC],
    hypertension: ["Hollow Hold", "Wall Sit"],
};
exports.MOVE_POOLS = {
    overhead: ["vpush", "lat"],
    press: ["hpush", "hpushB", "inclinePush", "vpush", "chestIso", "triceps", "mbThrow"],
    pull: ["hpull", "vpull", "latIso", "rear", "biceps", "traps"],
    grip: ["carry", "biceps", "traps", "olympic", "hpull", "vpull"],
    squat: ["squat", "squat2", "squatB", "lunge", "quadIso", "jumpV", "jumpH"],
    hinge: ["hinge", "hingeB", "olympic", "glute"],
    impact: ["jumpV", "jumpH", "olympic"],
    flexion: ["coreFlex"],
    rotation: ["rotation", "coreAntiRot"],
};
exports.MOVES = Object.keys(exports.MOVE_POOLS);
exports.MOVE_LABEL = {
    overhead: "Πάνω από το κεφάλι", press: "Ώθηση / πιέσεις", pull: "Έλξη / κωπηλατικές", grip: "Κράτημα βάρους στο χέρι", squat: "Κάθισμα / λάκτισμα",
    hinge: "Κάμψη ισχίου (άρσεις)", impact: "Άλματα / κρούση", flexion: "Κάμψη κορμού (κοιλιακοί)", rotation: "Στροφή κορμού",
};
exports.FOCUS_POOLS = {
    "Γλουτοί": { pools: ["glute", "abd"], zone: "lower" },
    "Οπίσθιοι μηριαίοι": { pools: ["hamCurl", "hinge"], zone: "lower" },
    "Τετρακέφαλοι": { pools: ["quadIso", "lunge"], zone: "lower" },
    "Γάμπες": { pools: ["calf"], zone: "lower" },
    "Στήθος": { pools: ["chestIso", "inclinePush"], zone: "upper" },
    "Πλάτη": { pools: ["latIso", "vpull", "hpull"], zone: "upper" },
    "Ώμοι": { pools: ["lat", "rear"], zone: "upper" },
    "Δικέφαλα": { pools: ["biceps"], zone: "upper" },
    "Τρικέφαλα": { pools: ["triceps"], zone: "upper" },
    "Κοιλιακοί": { pools: ["coreFlex", "coreAntiExt"], zone: "core" },
};
exports.FOCUS = Object.keys(exports.FOCUS_POOLS);
exports.SPORTS = {
    football: { label: "Ποδόσφαιρο", words: /ποδοσφ|football|soccer|futsal/i, slots: [["hamCurl", "iso"], ["coreAntiRot", "core"], ["jumpH", "plyo"]],
        why: "Ποδόσφαιρο: Nordic για τους οπίσθιους μηριαίους, προσαγωγοί (Copenhagen) και πλάγια άλματα, που μειώνουν τους τραυματισμούς.", src: ["vanderhorst2015", "haroy2019", "soligard2008"] },
    basketball: { label: "Μπάσκετ", words: /μπασκετ|καλαθοσφ|basket/i, slots: [["jumpV", "plyo"], ["calf", "iso"], ["lunge", "acc"]],
        why: "Μπάσκετ: κατακόρυφα άλματα, γάμπες και μονοποδικές ασκήσεις για προσγειώσεις και αλλαγές κατεύθυνσης.", src: ["lauersen2014", "nsca2016"] },
    volleyball: { label: "Βόλεϊ", words: /βολε|πετοσφ|volley/i, slots: [["jumpV", "plyo"], ["rear", "iso"], ["calf", "iso"]],
        why: "Βόλεϊ: άλματα, οπίσθιοι δελτοειδείς και περιστροφικοί του ώμου για το κάρφωμα, γάμπες για τις προσγειώσεις.", src: ["lauersen2014", "nsca2016"] },
    running: { label: "Τρέξιμο", words: /τρεξ|δρομ|μαραθ|run|jog|triath/i, slots: [["calf", "iso"], ["abd", "acc"], ["lunge", "acc"]],
        why: "Τρέξιμο: γάμπες, απαγωγοί ισχίου και μονοποδικές ασκήσεις δύναμης, για οικονομία τρεξίματος και λιγότερους τραυματισμούς.", src: ["lauersen2014", "nsca2016"] },
    swimming: { label: "Κολύμβηση", words: /κολυμβ|swim/i, slots: [["rear", "iso"], ["vpull", "acc"], ["coreAntiExt", "core"]],
        why: "Κολύμβηση: έλξεις, οπίσθιος ώμος και σταθερότητα κορμού, για ισορροπία με τους έσω στροφείς του ώμου.", src: ["nsca2016"] },
    racket: { label: "Τένις / ρακέτα", words: /τενις|tenn|padel|παντελ|squash|badminton|ρακετ/i, slots: [["rotation", "core"], ["rear", "iso"], ["jumpH", "plyo"]],
        why: "Τένις/ρακέτα: στροφή κορμού, οπίσθιος ώμος και πλάγιες κινήσεις.", src: ["nsca2016"] },
    combat: { label: "Πολεμικές τέχνες", words: /πολεμικ|πυγμ|μποξ|box|mma|καρατε|karate|judo|τζουντο|ταεκβο|taekwon|παλη|wrestl|kick/i, slots: [["rotation", "core"], ["carry", "core"], ["mbThrow", "power"]],
        why: "Πολεμικές τέχνες: ισχύς από τον κορμό, ρίψεις και κράτημα.", src: ["nsca2016"] },
    cycling: { label: "Ποδηλασία", words: /ποδηλ|cycl|bike|spinning/i, slots: [["hinge", "acc"], ["coreAntiExt", "core"], ["glute", "acc"]],
        why: "Ποδηλασία: γλουτοί, οπίσθιοι και κορμός, για ισορροπία με τους τετρακέφαλους και τη στάση στο ποδήλατο.", src: ["nsca2016"] },
};
const plain = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const sportOf = (s) => (s ? Object.keys(exports.SPORTS).find((k) => exports.SPORTS[k].words.test(plain(s))) ?? null : null);
exports.sportOf = sportOf;

},
"./profile": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.joinProfile = exports.hasHealthData = exports.DEFAULT_PROFILE = exports.LEVELS = exports.GOALS = void 0;
exports.sanitizeProfile = sanitizeProfile;
exports.splitProfile = splitProfile;
const pools_1 = require("./pools");
exports.GOALS = ["hyp", "str", "fat", "fit", "end", "pow", "ath", "mob", "health"];
exports.LEVELS = ["b", "i", "a", "e"];
const obj = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});
const numOr = (v, min, max) => {
    const n = typeof v === "number" ? v : typeof v === "string" && v.trim() ? Number(v.replace(",", ".")) : NaN;
    return Number.isFinite(n) ? Math.min(Math.max(n, min), max) : null;
};
const oneOf = (v, list) => (list.includes(v) ? v : null);
const names = (v) => (Array.isArray(v) ? v : typeof v === "string" ? v.split(",") : [])
    .map((x) => String(x).trim()).filter((x) => x && x.length <= 80).slice(0, 40);
const date = (v) => (typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : null);
exports.DEFAULT_PROFILE = { goal: "fit", days: 3, minutes: 60, place: "gym", equipment: [], injuries: [], conditions: [] };
function sanitizeProfile(raw) {
    const r = obj(raw);
    const injuries = [];
    for (const x of Array.isArray(r.injuries) ? r.injuries : []) {
        const i = obj(x);
        const region = oneOf(i.region, pools_1.REGIONS);
        const status = oneOf(i.status, ["active", "chronic", "healed"]);
        if (region && status && !injuries.some((j) => j.region === region))
            injuries.push({
                region, status, surgery: i.surgery === true, pain: numOr(i.pain, 0, 10), weeks: numOr(i.weeks, 0, 520),
                moves: (Array.isArray(i.moves) ? i.moves : []).filter((v) => pools_1.MOVES.includes(v)),
            });
    }
    return {
        sex: oneOf(r.sex, ["m", "f"]),
        age: numOr(r.age, 5, 110),
        height_cm: numOr(r.height_cm, 80, 250),
        weight_kg: numOr(r.weight_kg, 15, 300),
        years_training: numOr(r.years_training, 0, 60),
        level: oneOf(r.level, exports.LEVELS),
        goal: oneOf(r.goal, exports.GOALS) ?? "fit",
        goal2: oneOf(r.goal2, exports.GOALS),
        target_date: date(r.target_date),
        sport: typeof r.sport === "string" && r.sport.trim() ? r.sport.trim().slice(0, 60) : null,
        season: oneOf(r.season, ["off", "pre", "in"]),
        days: Math.round(numOr(r.days, 1, 6) ?? 3),
        minutes: Math.round(numOr(r.minutes, 20, 120) ?? 60),
        place: oneOf(r.place, ["gym", "home", "outdoor"]) ?? "gym",
        equipment: (Array.isArray(r.equipment) ? r.equipment : []).filter((e) => typeof e === "string" && e in pools_1.EQUIPMENT),
        injuries,
        conditions: (Array.isArray(r.conditions) ? r.conditions : []).filter((c) => pools_1.CONDITIONS.includes(c)),
        parq_yes: r.parq_yes === true,
        cleared: r.cleared === true,
        sleep_hours: numOr(r.sleep_hours, 2, 14),
        stress: numOr(r.stress, 1, 5),
        job: oneOf(r.job, ["sedentary", "active"]),
        never: names(r.never),
        favorites: names(r.favorites),
        style: oneOf(r.style, ["normal", "supersets", "circuit"]) ?? "normal",
        focus: (Array.isArray(r.focus) ? r.focus : []).filter((f) => pools_1.FOCUS.includes(f)).slice(0, 4),
        weeks: r.weeks == null ? null : Math.round(numOr(r.weeks, 2, 16) ?? 0) || null,
        rehab_warmup: (Array.isArray(r.rehab_warmup) ? r.rehab_warmup : []).filter((x, i, a) => pools_1.REGIONS.includes(x) && a.indexOf(x) === i).slice(0, 3),
        block: r.block == null ? null : Math.round(numOr(r.block, 1, 20) ?? 1),
        progress_pct: numOr(r.progress_pct, 0, 30),
        prefs: Object.fromEntries(Object.entries(obj(r.prefs)).map(([k, v]) => [String(k).slice(0, 80), numOr(v, -3, 3) ?? 0]).filter(([, v]) => v !== 0).slice(0, 200)),
    };
}
const HEALTH_KEYS = ["injuries", "conditions", "parq_yes", "cleared", "rehab_warmup"];
const hasHealthData = (p) => p.injuries.length > 0 || p.conditions.length > 0 || !!p.parq_yes || !!p.rehab_warmup?.length;
exports.hasHealthData = hasHealthData;
function splitProfile(p) {
    const general = { ...p };
    const health = {};
    for (const k of HEALTH_KEYS) {
        health[k] = p[k];
        delete general[k];
    }
    return { general, health: (0, exports.hasHealthData)(p) || p.cleared ? health : {} };
}
const joinProfile = (general, health) => sanitizeProfile({ ...obj(general), ...obj(health) });
exports.joinProfile = joinProfile;

},
"./generate": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ENGINE_EXERCISES = exports.GOAL_LABEL = exports.LEVEL_DB = exports.LEVEL_LABEL = exports.ENGINE_VERSION = void 0;
exports.libraryStress = libraryStress;
exports.generate = generate;
const pools_1 = require("./pools");
exports.ENGINE_VERSION = "2.2.0";
const LV = ["b", "i", "a", "e"];
exports.LEVEL_LABEL = { b: "Αρχάριος", i: "Μέσος", a: "Προχωρημένος", e: "Ελίτ / επαγγελματίας" };
exports.LEVEL_DB = { b: "beginner", i: "intermediate", a: "advanced", e: "elite" };
exports.GOAL_LABEL = {
    hyp: "Μυϊκή μάζα", str: "Δύναμη", fat: "Απώλεια βάρους", fit: "Γενική φυσική κατάσταση", end: "Αντοχή",
    pow: "Ισχύς & ταχύτητα", ath: "Αθλητική απόδοση", mob: "Κινητικότητα", health: "Υγεία & αποκατάσταση",
};
const m = (k, v, extra = {}) => ({ k, ...(v ? { v } : {}), ...extra });
function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++)
        h = Math.imul(h ^ s.charCodeAt(i), 16777619);
    return h >>> 0;
}
const by = (li, arr) => arr[Math.min(li, arr.length - 1)];
function baseRx(goal, role, li) {
    const iso = { sets: by(li, [2, 2, 3, 3]), reps: "12-15", rest: 60, load: "RIR 1-2" };
    const core = { sets: by(li, [2, 3, 3, 3]), reps: "10-12", rest: 45 };
    const power = { sets: by(li, [3, 4, 5, 5]), reps: "3", rest: by(li, [120, 150, 180, 180]), load: "εκρηκτικά, μέγιστη πρόθεση ταχύτητας" };
    const plyo = { sets: 3, reps: "5", rest: 90, load: "εκρηκτικά, μέγιστη πρόθεση ταχύτητας" };
    if (role === "power")
        return power;
    if (role === "plyo")
        return plyo;
    if (role === "core")
        return goal === "end" ? { ...core, reps: "15", rest: 30 } : core;
    if (role === "bal")
        return { sets: 2, duration: by(li, ["20″", "30″"]), rest: 30 };
    if (role === "mob")
        return { sets: 2, reps: "8-10", rest: 15 };
    switch (goal) {
        case "str":
            if (role === "main")
                return { sets: by(li, [3, 4, 5, 5]), reps: by(li, ["6-8", "4-6", "3-5", "2-5"]), rest: by(li, [150, 180, 180, 240]), load: by(li, ["RIR 3", "RIR 2", "RIR 1-2"]) };
            if (role === "sec")
                return { sets: by(li, [3, 3, 4]), reps: by(li, ["8-10", "6-8", "5-8"]), rest: 120, load: "RIR 2" };
            if (role === "acc")
                return { sets: 3, reps: "8-12", rest: 90, load: "RIR 2" };
            return { ...iso, reps: "10-15" };
        case "hyp":
            if (role === "main")
                return { sets: by(li, [3, 3, 4]), reps: by(li, ["8-12", "6-10"]), rest: by(li, [90, 120, 120, 150]), load: by(li, ["RIR 3", "RIR 2", "RIR 1-2", "RIR 0-2"]) };
            if (role === "sec")
                return { sets: by(li, [2, 3, 3, 4]), reps: "8-12", rest: 90, load: "RIR 2" };
            if (role === "acc")
                return { sets: 3, reps: "10-12", rest: 75, load: by(li, ["RIR 2", "RIR 1-2"]) };
            return { ...iso, sets: by(li, [2, 3, 3, 4]), load: by(li, ["RIR 2", "RIR 1-2", "RIR 0-2"]) };
        case "fat":
            if (role === "main")
                return { sets: by(li, [2, 3, 3, 4]), reps: by(li, ["10-12", "8-12", "8-10"]), rest: by(li, [60, 75, 90]), load: "RPE 7-8" };
            if (role === "sec" || role === "acc")
                return { sets: by(li, [2, 3]), reps: "10-12", rest: 60, load: "RPE 7-8" };
            return { ...iso, sets: by(li, [2, 2, 3]), rest: 45, load: "RPE 7-8" };
        case "end":
            if (role === "main")
                return { sets: by(li, [2, 3]), reps: by(li, ["12-15", "12-20", "15-20"]), rest: by(li, [45, 45, 30]), load: "RPE 6-7" };
            if (role === "sec" || role === "acc")
                return { sets: by(li, [2, 3]), reps: "15-20", rest: 30, load: "RPE 6-7" };
            return { ...iso, sets: 2, reps: "15-20", rest: 30, load: "RPE 6-7" };
        case "pow":
        case "ath":
            if (role === "main")
                return { sets: by(li, [3, 3, 4]), reps: by(li, ["6-8", "4-6", "3-5"]), rest: 150, load: by(li, ["RIR 3", "RIR 2"]) };
            if (role === "sec")
                return { sets: 3, reps: goal === "ath" ? "6-10" : "6-8", rest: 120, load: "RIR 2" };
            if (role === "acc")
                return { sets: 3, reps: "8-12", rest: 90, load: "RIR 2" };
            return { ...iso, reps: "10-15" };
        case "mob":
            return { sets: by(li, [2, 2, 3]), reps: "10-12", rest: 60, load: "RPE 6" };
        case "health":
            if (role === "main")
                return { sets: by(li, [2, 2, 3]), reps: "10-15", rest: 75, load: "RPE 5-7" };
            return { sets: 2, reps: "10-15", rest: 60, load: "RPE 5-7" };
        default:
            if (role === "main")
                return { sets: by(li, [2, 3]), reps: by(li, ["10-12", "8-12", "8-10"]), rest: by(li, [75, 90, 90, 120]), load: "RPE 6-7" };
            if (role === "sec" || role === "acc")
                return { sets: by(li, [2, 3]), reps: "10-12", rest: 60, load: "RPE 6-7" };
            return { ...iso, sets: 2, rest: 45, load: "RPE 6-7" };
    }
}
const TIMED = {
    Plank: ["30″", "45″", "60″", "60″"], "Knee Plank": ["20″", "30″", "40″", "40″"], "Side Plank": ["20″", "30″", "40″", "45″"],
    "Hollow Hold": ["20″", "30″", "40″", "45″"], "Wall Sit": ["30″", "45″", "60″", "60″"], "Copenhagen Plank": ["15″", "20″", "30″", "40″"],
    "Bear Crawl": ["20″", "30″", "40″", "45″"], "Single-leg Stand": ["20″", "30″", "30″", "30″"], "Deep Squat Hold": ["30″", "45″", "60″", "60″"],
    "Hip Flexor Stretch": ["30″", "30″", "45″", "45″"], "Pigeon Stretch": ["30″", "30″", "45″", "45″"], "Cobra Stretch": ["30″", "30″", "30″", "30″"],
    "Hamstring Stretch": ["30″", "30″", "45″", "45″"], "Child's Pose": ["45″", "45″", "60″", "60″"],
};
const CARRY = { "Farmer's Walk": "30 m", "Suitcase Carry": "20 m ανά χέρι", "Sled Push": "20 m", "Tandem Walk": "10 m" };
const UNI_LEG = new Set(["Bulgarian Split Squat", "Walking Lunge", "Reverse Lunge", "Step-up", "Split Squat", "Barbell Lunge", "Lateral Lunge", "Forward Lunge",
    "Smith Single-Leg Split Squat", "Single-leg Glute Bridge", "Kettlebell One-Legged Deadlift", "Single-leg Calf Raise", "Cable Kickback", "Fire Hydrant", "Single-Leg Lateral Hop", "Split Jump"]);
const UNI_SIDE = new Set(["Pallof Press", "Bird Dog", "Dead Bug", "Woodchopper", "Medicine Ball Rotational Throw", "Russian Twist", "Bicycle Crunch", "Landmine 180's", "Clamshell",
    "Side-lying Hip Abduction", "Lateral Bound", "Skater Jump", "World's Greatest Stretch", "Hip 90/90", "Open Book", "Single-leg Stand", "Side Plank", "Copenhagen Plank",
    "Hip Flexor Stretch", "Pigeon Stretch", "Hamstring Stretch"]);
const UNI_ARM = new Set(["One-arm Dumbbell Row", "Concentration Curl", "Kettlebell Clean", "Dumbbell Kickback"]);
const BALLISTIC = {
    "Kettlebell Swing": "15", "Kettlebell Clean": "8 ανά χέρι", Burpee: "10", "Plyo Push-up": "6", "Box Jump": "5", "Jump Squat": "8", "Tuck Jump": "6",
    "Split Jump": "6 ανά πόδι", "Skater Jump": "8 ανά πλευρά", "Medicine Ball Slam": "10", "Pogo Hops": "20", "Broad Jump": "5", "Depth Jump": "5", "Hurdle Hops": "5",
    "Lateral Bound": "5 ανά πλευρά", "Medicine Ball Chest Pass": "8", "Medicine Ball Rotational Throw": "6 ανά πλευρά", "Nordic Hamstring Curl": "4-6", "Glute Ham Raise": "6-8",
};
function adapt(ex, r, li, rule = ex) {
    const out = { ...r };
    const variant = rule !== ex;
    const variantName = ex;
    ex = rule;
    if (BALLISTIC[ex] && !r.duration) {
        out.reps = BALLISTIC[ex];
        if (out.load?.startsWith("RIR"))
            out.load = null;
        return out;
    }
    if (TIMED[ex]) {
        out.duration = by(li, TIMED[ex]);
        out.reps = null;
    }
    else if (CARRY[ex]) {
        out.distance = CARRY[ex];
        out.reps = null;
    }
    if (out.reps && /^[\d-]+$/.test(out.reps)) {
        if (UNI_LEG.has(ex) || (variant && /single-leg|one-leg|pistol/i.test(variantName)))
            out.reps = `${out.reps} ανά πόδι`;
        else if (UNI_SIDE.has(ex) || (variant && /alternating/i.test(variantName)))
            out.reps = `${out.reps} ανά πλευρά`;
        else if (UNI_ARM.has(ex) || (variant && /single-arm|one-arm/i.test(variantName)))
            out.reps = `${out.reps} ανά χέρι`;
    }
    if (out.duration && UNI_SIDE.has(ex))
        out.duration = `${out.duration} ανά πλευρά`;
    if ((out.duration || out.distance) && out.load?.startsWith("RIR"))
        out.load = null;
    return out;
}
const T = {
    FA: { title: "Ολόσωμη Α", focus: "full", slots: [["squat", "main"], ["hpush", "main"], ["hpull", "sec"], ["hinge", "sec"], ["coreAntiExt", "core"], ["lunge", "acc"], ["rear", "iso"], ["biceps", "iso"], ["calf", "iso"]] },
    FB: { title: "Ολόσωμη Β", focus: "full", slots: [["hinge", "main"], ["vpull", "main"], ["vpush", "sec"], ["lunge", "sec"], ["coreAntiRot", "core"], ["glute", "acc"], ["chestIso", "iso"], ["triceps", "iso"], ["hamCurl", "iso"]] },
    FC: { title: "Ολόσωμη Γ", focus: "full", slots: [["squat2", "main"], ["inclinePush", "main"], ["hpull", "sec"], ["glute", "sec"], ["coreFlex", "core"], ["vpull", "acc"], ["quadIso", "iso"], ["lat", "iso"], ["biceps", "iso"]] },
    U1: { title: "Πάνω σώμα Α", focus: "upper", slots: [["hpush", "main"], ["hpull", "main"], ["vpush", "sec"], ["vpull", "sec"], ["lat", "iso"], ["triceps", "iso"], ["biceps", "iso"], ["rear", "iso"], ["chestIso", "iso"]] },
    L1: { title: "Κάτω σώμα Α", focus: "lower", slots: [["squat", "main"], ["hinge", "sec"], ["lunge", "sec"], ["coreAntiExt", "core"], ["hamCurl", "iso"], ["quadIso", "iso"], ["calf", "iso"], ["glute", "acc"], ["abd", "iso"]] },
    U2: { title: "Πάνω σώμα Β", focus: "upper", slots: [["vpush", "main"], ["vpull", "main"], ["inclinePush", "sec"], ["hpull", "sec"], ["rear", "iso"], ["biceps", "iso"], ["triceps", "iso"], ["chestIso", "iso"], ["lat", "iso"]] },
    L2: { title: "Κάτω σώμα Β", focus: "lower", slots: [["hinge", "main"], ["squat2", "sec"], ["glute", "sec"], ["coreAntiRot", "core"], ["lunge", "acc"], ["hamCurl", "iso"], ["calf", "iso"], ["abd", "iso"], ["quadIso", "iso"]] },
    PUSH: { title: "Ώθηση (στήθος, ώμοι, τρικέφαλα)", focus: "upper", slots: [["hpush", "main"], ["vpush", "sec"], ["inclinePush", "sec"], ["lat", "iso"], ["triceps", "iso"], ["chestIso", "iso"], ["coreAntiExt", "core"], ["triceps", "iso"]] },
    PULL: { title: "Έλξη (πλάτη, δικέφαλα)", focus: "upper", slots: [["vpull", "main"], ["hpull", "main"], ["hpull", "sec"], ["rear", "iso"], ["biceps", "iso"], ["latIso", "iso"], ["coreFlex", "core"], ["biceps", "iso"], ["traps", "iso"]] },
    LEGS: { title: "Πόδια", focus: "lower", slots: [["squat", "main"], ["hinge", "sec"], ["lunge", "acc"], ["coreAntiRot", "core"], ["quadIso", "iso"], ["hamCurl", "iso"], ["calf", "iso"], ["glute", "acc"], ["abd", "iso"]] },
};
function libraryStress(e, r) {
    let s = e.m ? (0, pools_1.stress)(e.m, r) : 0;
    const f = e.f ?? "";
    if (f.includes("J") && (r === "knee" || r === "ankle" || r === "hip"))
        s = 3;
    if (f.includes("O") && r === "shoulder")
        s = 3;
    if (f.includes("N") && (r === "shoulder" || r === "neck"))
        s = Math.max(s, r === "neck" ? 2 : 3);
    if (f.includes("D") && (r === "knee" || r === "hip" || r === "lowback") && s > 0)
        s = Math.min(s + 1, 3);
    return s;
}
const ROLE_ORDER = { warm: 0, power: 1, plyo: 2, main: 3, sec: 4, acc: 5, iso: 6, bal: 7, core: 8, mob: 9, cond: 10, cool: 11 };
function split(days, goal, gentle) {
    const full = ["FA", "FB", "FC"];
    if (gentle || goal === "mob" || goal === "health" || days <= 3) {
        const keys = Array.from({ length: days }, (_, i) => full[i % 3]);
        return { keys, why: m(days <= 3 ? "{n} ημέρες → ολόσωμη προπόνηση: κάθε μυϊκή ομάδα δουλεύει σε κάθε προπόνηση." : "{n} ημέρες → ολόσωμη προπόνηση με χαμηλή ένταση, για ασφάλεια και καλή ανάκαμψη.", { n: days }) };
    }
    if (days === 4)
        return { keys: ["U1", "L1", "U2", "L2"], why: m("4 ημέρες → πάνω/κάτω σώμα: κάθε μυϊκή ομάδα 2 φορές την εβδομάδα.") };
    if (days === 5) {
        if (goal === "hyp" || goal === "str")
            return { keys: ["U1", "L1", "PUSH", "PULL", "LEGS"], why: m("5 ημέρες → πάνω/κάτω σώμα και ώθηση/έλξη/πόδια: περισσότερος όγκος ανά μυϊκή ομάδα.") };
        return { keys: ["U1", "L1", "FC", "U2", "L2"], why: m("5 ημέρες → πάνω/κάτω σώμα με μία ολόσωμη ημέρα στη μέση.") };
    }
    return { keys: ["PUSH", "PULL", "LEGS", "PUSH", "PULL", "LEGS"], why: m("6 ημέρες → ώθηση/έλξη/πόδια δύο φορές την εβδομάδα.") };
}
function generate({ profile: p, catalog, missing, library, variant = 0, today }) {
    const reasons = [];
    const warnings = [];
    const seed = (hash(JSON.stringify(p)) + variant * 7919) >>> 0;
    const age = p.age ?? null;
    const cond = new Set(p.conditions ?? []);
    const senior = age !== null && age >= 60;
    const youth = age !== null && age < 18;
    const needsClearance = !p.cleared && (!!p.parq_yes || cond.has("heart") || cond.has("pregnancy"));
    const lowIntensity = needsClearance || cond.has("heart") || cond.has("pregnancy");
    if (needsClearance)
        warnings.push(m("Μόνο με ιατρική έγκριση: ξεκινήστε όταν ο γιατρός δώσει το «εντάξει». Μέχρι τότε η ένταση μένει χαμηλή (RPE 5-6)."));
    if (cond.has("heart"))
        reasons.push(m("Καρδιοπάθεια: χαμηλή-μέτρια ένταση, χωρίς διαλείμματα υψηλής έντασης και χωρίς άλματα."));
    if (cond.has("hypertension"))
        reasons.push(m("Υπέρταση: τουλάχιστον 8 επαναλήψεις, ένταση έως RPE 7, συνεχής αναπνοή χωρίς κράτημα (Valsalva)."));
    if (cond.has("diabetes"))
        warnings.push(m("Διαβήτης: μέτρηση γλυκόζης πριν και μετά την προπόνηση, και γρήγοροι υδατάνθρακες διαθέσιμοι."));
    if (cond.has("asthma"))
        warnings.push(m("Άσθμα: μεγαλύτερο ζέσταμα και το βρογχοδιασταλτικό (εισπνεόμενο ανακουφιστικό) κοντά."));
    if (cond.has("osteoporosis"))
        reasons.push(m("Οστεοπόρωση: χωρίς κάμψη της σπονδυλικής στήλης υπό φορτίο, με ασκήσεις ισορροπίας και προοδευτική επιβάρυνση για την οστική πυκνότητα."));
    if (cond.has("pregnancy"))
        reasons.push(m("Εγκυμοσύνη: χωρίς ασκήσεις σε ύπτια θέση, άλματα και μεγάλα φορτία, ένταση έως RPE 6."));
    if (cond.has("postpartum"))
        reasons.push(m("Μετά τον τοκετό: χωρίς άλματα και ασκήσεις που αυξάνουν την ενδοκοιλιακή πίεση, με σταδιακή επιστροφή."));
    if (senior)
        reasons.push(m("Ηλικία {age}: περισσότερη προπόνηση ισορροπίας, ισχύς με ελαφρύ φορτίο και μέγιστη ταχύτητα, και ασκήσεις χαμηλής κρούσης.", { age: age }));
    if (youth)
        warnings.push(m("Για ανηλίκους: πάντα με επίβλεψη προπονητή, έμφαση στην τεχνική και όχι στο μέγιστο βάρος."));
    let level = p.level ?? "b";
    if (!p.level && p.years_training != null) {
        level = p.years_training < 0.5 ? "b" : p.years_training < 2 ? "i" : "a";
        reasons.push(m("Επίπεδο από την προπονητική ηλικία ({y} χρόνια): {level}.", { y: p.years_training }, { tv: { level: exports.LEVEL_LABEL[level] } }));
    }
    if (lowIntensity && LV.indexOf(level) > 1)
        level = "i";
    const li = LV.indexOf(level);
    const exLvl = Math.min(li, 2);
    const tokens = new Set(p.place === "gym" ? pools_1.ALL_TOKENS : ["BW", ...p.equipment.flatMap((e) => [...(pools_1.EQUIPMENT[e] ?? [])])]);
    const fits = (req) => req.every((t) => t.split("|").some((x) => tokens.has(x)));
    const known = catalog ? new Set([...catalog].map((n) => n.toLowerCase())) : null;
    const absent = new Set([...(missing ?? [])].map((n) => n.toLowerCase()));
    const exists = (n) => !absent.has(n.toLowerCase()) && (!known || known.has(n.toLowerCase()));
    const curated = new Set(Object.values(pools_1.POOLS).flatMap((l) => l.map((x) => x.name.toLowerCase())));
    const lib = new Map();
    const extras = new Map();
    const TECHNIQUE = /\((?:[^)]*, )?(?:3-Second Eccentric|Paused|1½ Reps|Partial Range|Isometric Hold)\)\s*$/;
    for (const e of library ?? []) {
        if (curated.has(e.n.toLowerCase()) || lib.has(e.n))
            continue;
        if (li === 0 && TECHNIQUE.test(e.n))
            continue;
        lib.set(e.n, e);
        for (const pool of e.p) {
            if (!(pool in pools_1.POOLS))
                continue;
            const list = extras.get(pool) ?? [];
            list.push({ name: e.n, lvl: e.l, req: e.r.split(" "), w: e.w });
            extras.set(pool, list);
        }
    }
    for (const list of extras.values())
        list.sort((a, b) => a.w - b.w || a.name.localeCompare(b.name));
    const groupsOf = new Map();
    for (const [pool, list] of Object.entries(pools_1.POOLS))
        for (const x of list) {
            const g = groupsOf.get(x.name) ?? { pools: [], req: x.req.join(" ") };
            g.pools.push(pool);
            groupsOf.set(x.name, g);
        }
    const stressOf = (name, r) => {
        const e = lib.get(name);
        const g = e ? { pools: e.p, req: e.r } : groupsOf.get(name);
        return Math.max(e ? libraryStress(e, r) : (0, pools_1.stress)(name, r), g ? (0, pools_1.groupStress)(g.pools, g.req, r) : 0);
    };
    const ruleName = (name) => lib.get(name)?.m ?? name;
    const never = new Set((p.never ?? []).map((n) => n.toLowerCase()));
    const favorites = new Set((p.favorites ?? []).map((n) => n.toLowerCase()));
    const prefs = new Map(Object.entries(p.prefs ?? {}).map(([k, v]) => [k.toLowerCase(), Math.max(-3, Math.min(3, v))]));
    const OTHER_MOVES = {
        "Rowing Machine": ["pull", "grip"], "Air Bike": ["press", "pull", "grip"], Plank: ["press"], "Side Plank": ["press"], "Knee Plank": ["press"], "Bear Crawl": ["press"],
        "Mountain Climber": ["press"], Burpee: ["press", "impact"], Inchworm: ["press"], "Arm Circles": ["overhead"], "Scapular Wall Slide": ["overhead"], "Battle Rope Waves": ["grip"],
        "Jump Rope": ["impact"], "Treadmill Run": ["impact"], "High Knees": ["impact"], "Jumping Jacks": ["impact"], "Copenhagen Plank": ["press"], "Ab Wheel Rollout": ["press", "flexion"],
        "Farmer's Walk": ["grip"], "Suitcase Carry": ["grip"],
    };
    const movesOf = (name) => {
        const e = lib.get(name);
        const g = e ? { pools: e.p, req: e.r } : groupsOf.get(name);
        const out = new Set(OTHER_MOVES[e?.m ?? name] ?? []);
        for (const [mv, pools] of Object.entries(pools_1.MOVE_POOLS))
            if (g?.pools.some((x) => pools.includes(x)))
                out.add(mv);
        const f = e?.f ?? "";
        if (f.includes("J"))
            out.add("impact");
        if (f.includes("O"))
            out.add("overhead");
        if (f.includes("F"))
            out.add("flexion");
        if (g && /\b(DB|KB|MB)\b/.test(g.req))
            out.add("grip");
        return out;
    };
    const avoid = new Map();
    for (const inj of p.injuries ?? []) {
        if (inj.status === "healed" && !inj.surgery)
            continue;
        const pain = inj.pain ?? null;
        const moves = new Set(inj.moves ?? []);
        const active = inj.status === "active";
        const limit = active ? ((pain ?? 0) >= 7 ? 1 : moves.size && pain !== null && pain <= 3 ? 3 : 2) : 3;
        const moveLimit = active ? 1 : 2;
        const label = pools_1.REGION_LABEL[inj.region];
        reasons.push(m(moves.size
            ? active ? "{region} (ενεργός τραυματισμός): εξαιρούνται οι κινήσεις που πονάνε και ό,τι καταπονεί πολύ την περιοχή· οι υπόλοιπες ασκήσεις μένουν. {hint}" : "{region} (χρόνιο ή παλιό πρόβλημα): εξαιρούνται οι κινήσεις που πονάνε με μέτριο φορτίο και ό,τι καταπονεί πολύ την περιοχή. {hint}"
            : active ? "{region} (ενεργός τραυματισμός): εξαιρούνται οι ασκήσεις που την καταπονούν μέτρια ή πολύ. {hint}" : "{region} (χρόνιο ή παλιό πρόβλημα): εξαιρούνται οι ασκήσεις που την καταπονούν πολύ. {hint}", undefined, { tv: { region: label, hint: REGION_HINT[inj.region] }, src: active ? ["silbernagel2007", "clinical"] : ["clinical"] }));
        if ((pain ?? 0) >= 7)
            warnings.push(m("Πόνος {pain}/10 ({region}): πρώτα αξιολόγηση από φυσικοθεραπευτή ή γιατρό.", { pain: pain }, { tv: { region: label }, src: ["clinical"] }));
        if (active && (inj.weeks ?? 0) > 12)
            warnings.push(m("{region}: πόνος για περισσότερο από 3 μήνες. Χρειάζεται αξιολόγηση από φυσικοθεραπευτή· η φόρτιση αυξάνεται σταδιακά, με πόνο έως 3/10 που υποχωρεί μέχρι την επόμενη μέρα.", undefined, { tv: { region: label }, src: ["silbernagel2007"] }));
        const names = [...[...Object.values(pools_1.POOLS), ...extras.values()].flatMap((l) => l.map((x) => x.name)), ...(0, pools_1.STRESS_NAMES)()];
        for (const n of names) {
            if (avoid.has(n))
                continue;
            const st = stressOf(n, inj.region);
            const hurts = moves.size > 0 && [...movesOf(n)].some((x) => moves.has(x));
            if (st >= limit || (hurts && st >= moveLimit))
                avoid.set(n, m("{region}", undefined, { tv: { region: label } }));
        }
    }
    const acute = (p.injuries ?? []).filter((i) => i.status === "active").map((i) => i.region);
    if (acute.length)
        reasons.push(m("Ενεργός τραυματισμός: στη θέση των ασκήσεων που εξαιρούνται μπαίνουν ήπιες ασκήσεις για την περιοχή (ισομετρικές, κινητικότητα χωρίς πόνο). Για πλήρη αποκατάσταση, δείτε το πρωτόκολλο αποκατάστασης."));
    const rehab = (p.injuries ?? []).filter((i) => (i.surgery && i.status !== "healed") || i.status === "active").map((i) => i.region);
    for (const r of (p.injuries ?? []).filter((i) => i.surgery && i.status !== "healed").map((i) => i.region))
        warnings.push(m("Χειρουργείο ({region}): ξεκινήστε από τη σωστή φάση του πρωτοκόλλου αποκατάστασης και περάστε σε αυτό το πρόγραμμα με έγκριση του θεράποντα.", undefined, { tv: { region: pools_1.REGION_LABEL[r] } }));
    for (const c of cond)
        for (const n of pools_1.CONDITION_AVOID[c] ?? [])
            if (!avoid.has(n))
                avoid.set(n, m("{condition}", undefined, { tv: { condition: pools_1.CONDITION_LABEL[c] } }));
    if (youth && (age ?? 99) < 16)
        for (const n of ["Hang Snatch", "Power Snatch", "Depth Jump"])
            avoid.set(n, m("ηλικία"));
    if (senior)
        for (const n of ["Depth Jump", "Hurdle Hops", "Tuck Jump", "Hang Snatch", "Power Snatch", "Single-Leg Lateral Hop"])
            if (!avoid.has(n))
                avoid.set(n, m("ηλικία"));
    const FLAG_AVOID = { pregnancy: "JSF", postpartum: "J", heart: "J", osteoporosis: "JF" };
    for (const e of lib.values()) {
        if (avoid.has(e.n))
            continue;
        if (e.m && avoid.has(e.m)) {
            avoid.set(e.n, avoid.get(e.m));
            continue;
        }
        for (const c of cond)
            if ([...(FLAG_AVOID[c] ?? "")].some((f) => e.f?.includes(f))) {
                avoid.set(e.n, m("{condition}", undefined, { tv: { condition: pools_1.CONDITION_LABEL[c] } }));
                break;
            }
        if (!avoid.has(e.n) && (senior || (youth && (age ?? 99) < 16)) && e.f?.includes("J") && e.l >= 2)
            avoid.set(e.n, m("ηλικία"));
    }
    const used = new Set();
    let variety = seed;
    const allowed = (x) => x.lvl <= exLvl && fits(x.req) && exists(x.name) && !never.has(x.name.toLowerCase());
    const candidates = (pool) => [...pools_1.POOLS[pool].filter(allowed), ...(extras.get(pool) ?? []).filter(allowed)];
    const sore = (p.injuries ?? []).filter((i) => i.status !== "healed" || i.surgery);
    const sportPrefer = new Set((0, pools_1.sportOf)(p.sport) === "football" ? ["Nordic Hamstring Curl", "Copenhagen Plank"] : (0, pools_1.sportOf)(p.sport) === "swimming" || (0, pools_1.sportOf)(p.sport) === "racket" || (0, pools_1.sportOf)(p.sport) === "volleyball" ? ["Face Pull", "Band Pull-apart"] : []);
    function score(x, idx, role) {
        let s = -idx * 0.5;
        const e = lib.get(x.name);
        if (e)
            s -= 3 + e.w;
        const req = x.req.join(" ");
        const machine = /\b(MC|CB)\b/.test(req), barbell = /\bBB\b/.test(req);
        if (role === "main" && barbell && (p.goal === "str" || p.goal === "pow" || p.goal === "ath") && li >= 1)
            s += 2;
        if (p.goal === "hyp" && (role === "iso" || role === "acc") && machine)
            s += 1.5;
        if ((li === 0 || senior || lowIntensity) && machine)
            s += 1.5;
        if ((li === 0 || senior) && x.lvl > 0)
            s -= 2;
        for (const inj of sore)
            s -= stressOf(x.name, inj.region) * 1.5;
        s += (prefs.get(x.name.toLowerCase()) ?? 0) * 2;
        if (sportPrefer.has(x.name))
            s += 4;
        return s;
    }
    const rank = (list, all, role) => {
        const pos = new Map(all.map((x, i) => [x.name, i]));
        return list.map((x) => ({ x, s: score(x, pos.get(x.name) ?? 99, role) })).sort((a, b) => b.s - a.s).map((y) => y.x);
    };
    function choose(pool, today, depth = 0, role = "acc") {
        const all = candidates(pool);
        const ok = all.filter((x) => !avoid.has(x.name) && !today.has(x.name));
        if (!ok.length) {
            for (const f of depth < 2 ? pools_1.FALLBACK[pool] ?? [] : []) {
                const r = choose(f, today, depth + 1, role);
                if (r)
                    return { ...r, why: r.why ?? (all[0] && avoid.has(all[0].name) ? m("{new} αντί για {old} ({reason})", undefined, { ex: { new: r.name, old: all[0].name }, ...flat(avoid.get(all[0].name)) }) : null) };
            }
            return null;
        }
        const fav = ok.find((x) => favorites.has(x.name.toLowerCase()) && !used.has(x.name));
        const fresh = ok.filter((x) => !used.has(x.name));
        const ranked = rank(fresh.length ? fresh : ok, all, role);
        let pickIt;
        if (fav)
            pickIt = fav;
        else {
            variety = (Math.imul(variety, 1103515245) + 12345) >>> 0;
            pickIt = ranked[variant > 0 ? variety % Math.min(ranked.length, 4) : 0];
        }
        const alt = ranked.filter((x) => x.name !== pickIt.name && !today.has(x.name)).slice(0, 2).map((x) => x.name);
        const usual = all.find((x) => !used.has(x.name));
        used.add(pickIt.name);
        let why = fav ? m("αγαπημένη άσκηση") : null;
        if (!why && usual && usual.name !== pickIt.name && avoid.has(usual.name)) {
            why = m("{new} αντί για {old} ({reason})", undefined, { ex: { new: pickIt.name, old: usual.name }, ...flat(avoid.get(usual.name)) });
        }
        return { name: pickIt.name, pool, why, alt };
    }
    const gentle = lowIntensity || (senior && level === "b") || cond.has("postpartum");
    const days = Math.min(Math.max(Math.round(p.days || 3), 1), 6);
    const { keys, why: splitWhy } = split(days, p.goal, gentle);
    reasons.unshift(splitWhy);
    if (level === "b" && days >= 5)
        warnings.push(m("Για αρχάριους προτείνονται 2-4 ημέρες την εβδομάδα, ώστε να προλαβαίνει η ανάκαμψη."));
    const minutes = Math.min(Math.max(p.minutes || 60, 20), 120);
    const cardioMin = { fat: 15, fit: 10, end: 20, health: 10 }[p.goal] ?? 0;
    const cardioUse = minutes <= 30 ? Math.min(cardioMin, 8) : cardioMin;
    const perEx = { str: 11, pow: 10, ath: 9, hyp: 8 }[p.goal] ?? 7;
    const warm = minutes <= 30 ? 5 : 8;
    const nEx = Math.min(Math.max(Math.floor((minutes - warm - cardioUse) / perEx), 3), 9);
    reasons.push(cardioUse
        ? m("{min}′ ανά προπόνηση: ζέσταμα {w}′, {n} ασκήσεις (περίπου {per}′ η καθεμία) και {c}′ καρδιο.", { min: minutes, w: warm, n: nEx, per: perEx, c: cardioUse })
        : m("{min}′ ανά προπόνηση: ζέσταμα {w}′ και {n} ασκήσεις (περίπου {per}′ η καθεμία).", { min: minutes, w: warm, n: nEx, per: perEx }));
    if (!lowIntensity)
        reasons.push(m(p.goal === "hyp" ? "Ένταση με RIR (επαναλήψεις σε απόθεμα): τα σετ τελειώνουν 0-3 επαναλήψεις πριν από την αποτυχία· τόσο κοντά δίνει την ίδια υπερτροφία με λιγότερη κούραση."
            : "Ένταση με RIR/RPE: κάθε σετ έχει στόχο πόσες επαναλήψεις μένουν ακόμα, ώστε το βάρος να προσαρμόζεται στη μέρα."));
    if (p.goal === "str" || p.goal === "pow")
        reasons.push(m("Διάλειμμα 2-4′ στις βασικές ασκήσεις: μεγαλύτερο διάλειμμα δίνει περισσότερη δύναμη."));
    const poorSleep = p.sleep_hours != null && p.sleep_hours < 6;
    const highStress = p.stress != null && p.stress >= 4;
    const inSeason = p.season === "in" && (!!p.sport || p.goal === "ath");
    const blockN = Math.max(1, p.block ?? 1);
    const pct = p.progress_pct ?? 0;
    const harder = blockN > 1 && pct > 0 ? (1 + pct / 100) ** (blockN - 1) : 1;
    const volume = (poorSleep || highStress ? 0.8 : 1) * (inSeason ? 0.7 : 1) * Math.min(harder, 1.5);
    if (harder > 1)
        reasons.push(m("Μπλοκ {n}: περίπου +{pct}% δυσκολία σε σχέση με το προηγούμενο (περισσότερα σετ και βάρος), με τα ίδια όρια ασφαλείας.", { n: blockN, pct: Math.round((harder - 1) * 100) }, { src: ["acsm2009"] }));
    if (inSeason)
        reasons.push(m("Αγωνιστική περίοδος: περίπου 30% λιγότερα σετ με την ίδια ένταση, για να διατηρηθεί η δύναμη χωρίς κούραση πριν από τους αγώνες.", undefined, { src: ["nsca2016"] }));
    if (p.season === "pre" && (!!p.sport || p.goal === "ath"))
        reasons.push(m("Προαγωνιστική περίοδος: έμφαση σε ισχύ και ταχύτητα, με τη δύναμη να διατηρείται.", undefined, { src: ["nsca2016"] }));
    if (volume < 1)
        reasons.push(m(poorSleep && highStress ? "Λίγος ύπνος και πολύ στρες: 20% λιγότερα σετ μέχρι να βελτιωθεί η ανάκαμψη." : poorSleep ? "Λιγότερες από 6 ώρες ύπνου: 20% λιγότερα σετ μέχρι να βελτιωθεί η ανάκαμψη." : "Πολύ στρες: 20% λιγότερα σετ μέχρι να βελτιωθεί η ανάκαμψη."));
    if (p.job === "sedentary")
        reasons.push(m("Καθιστική εργασία: ασκήσεις στάσης σώματος (οπίσθιοι δελτοειδείς, γλουτοί, κινητικότητα θωρακικής μοίρας)."));
    function dose(ex, role) {
        const r = adapt(ex, baseRx(p.goal, role, li), li, ruleName(ex));
        let sets = r.sets;
        if (volume < 1 && sets > 1)
            sets = Math.max(role === "main" ? 2 : 1, Math.round(sets * volume));
        else if (volume > 1 && ["main", "sec", "acc", "iso"].includes(role))
            sets = Math.min(sets + 2, Math.max(sets + (harder >= 1.1 && (role === "main" || role === "sec") ? 1 : 0), Math.round(sets * volume + 0.25)));
        let reps = r.reps ?? null;
        let load = r.load ?? null;
        if (role !== "mob" && role !== "bal" && role !== "power" && role !== "plyo") {
            if (lowIntensity)
                load = "RPE 5-6";
            else if (cond.has("hypertension") || youth) {
                if (reps && /^(\d)-(\d)\b/.test(reps) && +reps.split("-")[0] < 8)
                    reps = reps.replace(/^\d+-\d+/, "8-12");
                if (load && /RIR [0-2]/.test(load))
                    load = "RIR 2-3";
                if (cond.has("hypertension") && load?.startsWith("RPE"))
                    load = "RPE 6-7";
            }
            if (senior && role === "main" && p.goal !== "str")
                load = load ?? "RPE 6-7";
        }
        if (role === "power" && (senior || youth))
            load = "ελαφρύ φορτίο, μέγιστη ταχύτητα";
        const note = harder > 1 && ["main", "sec", "acc", "iso"].includes(role) && !lowIntensity ? "λίγο περισσότερο βάρος από το προηγούμενο μπλοκ, αν η τεχνική μένει καλή" : null;
        return { sets, reps, rest: r.rest, load, tempo: null, duration: r.duration ?? null, distance: r.distance ?? null, note };
    }
    const PULSE = ["Rowing Machine", "Stationary Bike", "Jump Rope", "Marching in Place"];
    function warmup(focus) {
        const out = [];
        const pulse = gentle || senior ? (tokens.has("CARDIO") ? "Stationary Bike" : "Marching in Place")
            : PULSE.find((n) => (n === "Jump Rope" ? tokens.has("ROPE") : n === "Marching in Place" || tokens.has("CARDIO")) && !avoid.has(n) && exists(n)) ?? "Marching in Place";
        const w = minutes <= 30 ? "3′" : cond.has("asthma") ? "8′" : "5′";
        out.push(item(pulse, "warm", { sets: 1, reps: null, rest: 0, load: null, tempo: null, duration: w, distance: null, note: "ζέσταμα, χαλαρός ρυθμός" }));
        const drills = focus === "lower" ? ["Leg Swings", "World's Greatest Stretch"] : focus === "upper" ? [tokens.has("BD") ? "Band Pull-apart" : "Arm Circles", "Scapular Wall Slide"] : ["World's Greatest Stretch", "Inchworm"];
        for (const d of drills) {
            const n = [d, "Arm Circles", "Cat-Cow", "Leg Swings"].find((x) => !avoid.has(x) && exists(x));
            if (!n || out.some((x) => x.ex === n))
                continue;
            out.push(item(n, "warm", { sets: 1, reps: n === "World's Greatest Stretch" ? "3 ανά πλευρά" : n === "Leg Swings" ? "10 ανά πόδι" : "10", rest: 0, load: null, tempo: null, duration: null, distance: null, note: "ζέσταμα" }));
        }
        return out;
    }
    function cardio(k, today) {
        if (!cardioUse)
            return null;
        const machines = ["Incline Treadmill Walk", "Stationary Bike", "Elliptical", "Rowing Machine", "Air Bike"];
        const bw = p.place === "outdoor" ? ["Brisk Walking"] : ["Brisk Walking", "Marching in Place"];
        const all = (tokens.has("CARDIO") ? machines : bw).filter((n) => exists(n) && !avoid.has(n));
        const steadyList = all.filter((n) => !today.has(n)).length ? all.filter((n) => !today.has(n)) : all;
        const hiit = p.goal === "fat" && !lowIntensity && !cond.has("hypertension") && li >= 1 && k % 2 === 0;
        if (hiit) {
            const list = (tokens.has("CARDIO") ? ["Air Bike", "Rowing Machine", "Stationary Bike"] : ["Burpee", "Mountain Climber", "Jumping Jacks"]).filter((n) => exists(n) && !avoid.has(n));
            if (list.length) {
                const [w, e] = li >= 2 ? ["40″", "20″"] : ["30″", "30″"];
                return item(list[k % list.length], "cond", { sets: by(li, [6, 8, 10, 12]), reps: null, rest: 0, load: "RPE 8-9", tempo: null, duration: w, distance: null, note: `${w} δυνατά / ${e} χαλαρά` });
            }
        }
        const ex = steadyList[k % Math.max(steadyList.length, 1)] ?? "Brisk Walking";
        return item(ex, "cond", { sets: 1, reps: null, rest: 0, load: "ζώνη 2 (μπορείς να μιλάς)", tempo: null, duration: `${cardioUse}′`, distance: null, note: null });
    }
    function item(ex, role, d, why = null) {
        const light = role === "warm" || role === "cool" || (role === "cond" && d.sets === 1);
        return { ex, role, ...d, ...(light ? { sets: d.reps ? d.sets : null, rest: null } : {}), superset: null, why };
    }
    const out = [];
    const poolOf = new Map();
    const sport = (0, pools_1.sportOf)(p.sport);
    if (sport)
        reasons.push(m(pools_1.SPORTS[sport].why, undefined, { src: pools_1.SPORTS[sport].src }));
    const focus = (p.focus ?? []).filter((f) => f in pools_1.FOCUS_POOLS);
    for (const f of focus)
        reasons.push(m("Έμφαση ({group}): μία επιπλέον άσκηση σε κάθε ημέρα που δουλεύει την περιοχή (περισσότερος εβδομαδιαίος όγκος).", undefined, { tv: { group: f }, src: ["schoenfeld2017"] }));
    const weeklySets = {};
    const counted = new Map();
    keys.forEach((key, di) => {
        const tpl = T[key];
        let slots = tpl.slots.slice();
        const extra = [];
        if ((p.goal === "pow" || p.goal === "ath") && tpl.focus !== "upper")
            extra.push([di % 2 ? "jumpH" : "jumpV", "plyo"], [tpl.focus === "lower" ? "olympic" : "mbThrow", "power"]);
        if ((p.goal === "pow" || p.goal === "ath") && tpl.focus === "upper")
            extra.push(["mbThrow", "power"]);
        if (p.season === "pre" && sport && p.goal !== "pow" && p.goal !== "ath" && tpl.focus !== "upper")
            extra.push([di % 2 ? "jumpH" : "jumpV", "plyo"]);
        if (p.goal === "ath")
            extra.push([di % 2 ? "rotation" : "carry", "core"]);
        if (senior || cond.has("osteoporosis") || p.goal === "health")
            extra.push(["balance", "bal"]);
        if (p.goal === "mob")
            extra.push(["mobility", "mob"], ["mobility", "mob"], ["mobility", "mob"]);
        if (p.job === "sedentary" && tpl.focus !== "lower")
            extra.push(["rear", "iso"]);
        if (sport)
            for (const [k, sl] of pools_1.SPORTS[sport].slots.entries())
                if (k % Math.min(days, 3) === di % Math.min(days, 3) || days === 1) {
                    const zone = ["jumpV", "jumpH", "calf", "lunge", "hamCurl", "hinge", "glute", "abd"].includes(sl[0]) ? "lower" : ["rotation", "coreAntiRot", "coreAntiExt", "carry"].includes(sl[0]) ? "core" : "upper";
                    if (zone === "core" || tpl.focus === "full" || tpl.focus === zone)
                        extra.push(sl);
                }
        for (const f of focus.filter((f) => pools_1.FOCUS_POOLS[f].zone === "core" || tpl.focus === "full" || tpl.focus === pools_1.FOCUS_POOLS[f].zone).slice(0, 2)) {
            const fp = pools_1.FOCUS_POOLS[f].pools;
            extra.push([fp[di % fp.length], "acc"]);
        }
        slots = [...slots.slice(0, 2), ...extra, ...slots.slice(2)];
        if (level === "b" || gentle)
            slots = slots.map(([pool, role]) => [{ squat: "squatB", squat2: "squatB", hinge: "hingeB", hpush: "hpushB" }[pool] ?? pool, role]);
        const n = p.goal === "mob" ? Math.max(nEx, 5) : nEx + (extra.length ? 1 : 0);
        const chosen = [];
        const muscles = new Set();
        const warmItems = warmup(tpl.focus);
        const today = new Set(warmItems.map((x) => x.ex));
        const filler = [["squatB", "main"], ["hpushB", "main"], ["hingeB", "sec"], ["hpull", "sec"], ["glute", "acc"], ["hamCurl", "iso"], ["quadIso", "iso"],
            ["abd", "acc"], ["calf", "iso"], ["coreAntiExt", "core"], ["coreAntiRot", "core"]];
        const family = (pool) => pool.replace(/(B|2)$/, "");
        const families = new Set();
        for (const [pool, role, fill] of [...slots.map(([a, b]) => [a, b, false]), ...filler.map(([a, b]) => [a, b, true])]) {
            if (chosen.length >= n)
                break;
            if (fill && families.has(family(pool)))
                continue;
            const c = choose(pool, today, 0, role);
            if (!c)
                continue;
            families.add(family(c.pool));
            const it = item(c.name, role, dose(c.name, role), c.why);
            if (c.alt.length && ["acc", "iso", "core"].includes(role))
                it.alt = c.alt;
            poolOf.set(it, c.pool);
            today.add(c.name);
            chosen.push(it);
            const mus = pools_1.POOL_MUSCLES[c.pool] ?? [];
            mus.forEach((mu) => muscles.add(mu));
            if (mus[0] && it.sets && role !== "mob" && role !== "bal") {
                weeklySets[mus[0]] = (weeklySets[mus[0]] ?? 0) + it.sets;
                if (mus[1])
                    counted.set(mus[1], (counted.get(mus[1]) ?? 0) + it.sets / 2);
            }
        }
        chosen.sort((a, b) => ROLE_ORDER[a.role] - ROLE_ORDER[b.role]);
        const style = p.style ?? (p.goal === "fat" ? "supersets" : "normal");
        const strength = chosen.filter((x) => ["main", "sec", "acc", "iso"].includes(x.role));
        if (style === "circuit")
            strength.forEach((x) => { x.superset = "A"; x.rest = 15; });
        else if (style === "supersets") {
            const pairable = strength.filter((x) => x.role !== "main" || p.goal === "fat");
            for (let i = 0; i + 1 < pairable.length; i += 2) {
                const letter = String.fromCharCode(65 + i / 2);
                pairable[i].superset = letter;
                pairable[i + 1].superset = letter;
                pairable[i].rest = 0;
            }
        }
        const rehabWarm = [];
        for (const r of (p.rehab_warmup ?? []).slice(0, 3)) {
            const list = pools_1.REHAB_SAFE[r].filter((x) => exists(x) && !avoid.has(x) && !today.has(x) && !rehabWarm.some((y) => y.ex === x));
            for (let k = 0; k < Math.min(2, list.length); k++) {
                const x = list[(di + k) % list.length];
                if (rehabWarm.some((y) => y.ex === x))
                    continue;
                const iso = /Isometrics|Quad Set/.test(x);
                rehabWarm.push(item(x, "warm", { sets: iso ? 3 : 2, reps: iso ? null : "10-15", rest: 20, load: null, tempo: null, duration: iso ? "10″" : null, distance: null, note: "αποκατάσταση στην προθέρμανση, χωρίς πόνο (έως 3/10)" }, m("αποκατάσταση στην προθέρμανση: {region}", undefined, { tv: { region: pools_1.REGION_LABEL[r] } })));
                today.add(x);
            }
        }
        const items = [...warmItems, ...rehabWarm, ...chosen];
        for (const r of acute.slice(0, 3)) {
            const list = pools_1.REHAB_SAFE[r].filter((n) => exists(n) && !avoid.has(n) && !items.some((x) => x.ex === n));
            if (!list.length)
                continue;
            const n = list[di % list.length];
            const iso = /Isometrics|Quad Set/.test(n);
            items.push(item(n, "mob", { sets: iso ? 5 : 2, reps: iso ? null : "10-15", rest: 30, load: null, tempo: null, duration: iso ? "10″" : null, distance: null, note: "χωρίς πόνο (έως 3/10), με την έγκριση του φυσικοθεραπευτή" }, m("ήπια άσκηση για: {region}", undefined, { tv: { region: pools_1.REGION_LABEL[r] } })));
        }
        const c = cardio(di, today);
        if (c)
            items.push(c);
        if (gentle || p.goal === "mob" || p.goal === "health") {
            for (const s of ["Hip Flexor Stretch", "Child's Pose"])
                if (exists(s) && !avoid.has(s) && !items.some((x) => x.ex === s)) {
                    const r = adapt(s, { sets: 1, rest: 0 }, li);
                    items.push(item(s, "cool", { sets: 1, reps: null, rest: 0, load: null, tempo: null, duration: r.duration ?? "30″", distance: null, note: "αποθεραπεία" }));
                }
        }
        const letter = ["Α", "Β", "Γ", "Δ", "Ε", "ΣΤ"];
        const title = keys.filter((k) => k === key).length > 1 && !/[ΑΒΓ]$/.test(tpl.title) ? `${tpl.title} ${letter[keys.slice(0, di).filter((k) => k === key).length]}` : tpl.title;
        out.push({ title, items, muscles: [...muscles] });
    });
    void counted;
    const checks = [];
    const strengthRoles = ["main", "sec", "acc", "iso", "core", "power"];
    const tally = () => {
        const sets = {};
        const freq = {};
        out.forEach((d, di) => d.items.forEach((x) => {
            const pool = poolOf.get(x);
            if (!pool || !x.sets || !strengthRoles.includes(x.role))
                return;
            const [a, b] = pools_1.POOL_MUSCLES[pool] ?? [];
            if (a) {
                sets[a] = (sets[a] ?? 0) + x.sets;
                (freq[a] ?? (freq[a] = new Set())).add(di);
            }
            if (b) {
                sets[b] = (sets[b] ?? 0) + x.sets / 2;
                (freq[b] ?? (freq[b] = new Set())).add(di);
            }
        }));
        return { sets, freq };
    };
    const [lo0, hi] = gentle || p.goal === "mob" || p.goal === "health" ? [4, 10] : by(li, [[6, 10], [10, 16], [12, 20], [14, 22]]);
    const lo = Math.min(lo0, days * 4);
    const MAJOR = ["Στήθος", "Πλάτη", "Τετρακέφαλοι", "Οπίσθιοι μηριαίοι", "Γλουτοί", "Ώμοι"];
    const blocked = (g) => !out.some((d) => d.items.some((x) => (pools_1.POOL_MUSCLES[poolOf.get(x)] ?? [])[0] === g));
    const volumeGoal = !["mob", "end"].includes(p.goal);
    if (volumeGoal) {
        let fixedUp = 0, fixedDown = 0;
        for (let pass = 0; pass < 6; pass++) {
            const { sets } = tally();
            for (const g of MAJOR) {
                if (blocked(g))
                    continue;
                const v = sets[g] ?? 0;
                const own = out.flatMap((d) => d.items).filter((x) => (pools_1.POOL_MUSCLES[poolOf.get(x)] ?? [])[0] === g && x.sets);
                if (v < lo) {
                    const cap = (y) => (gentle ? 3 : (y.role === "main" ? 4 : 3) + (li > 0 ? 1 : 0));
                    const x = own.filter((y) => y.sets < cap(y)).sort((a, b) => a.sets - b.sets)[0];
                    if (x) {
                        x.sets += 1;
                        fixedUp++;
                        continue;
                    }
                    const fp = pools_1.FOCUS_POOLS[g]?.pools ?? [];
                    const zone = pools_1.FOCUS_POOLS[g]?.zone;
                    const dayFor = out.map((d, i) => ({ d, i })).filter(({ i }) => zone === "core" || T[keys[i]].focus === "full" || T[keys[i]].focus === zone)
                        .sort((a, b) => a.d.items.length - b.d.items.length)[0];
                    if (!dayFor || dayFor.d.items.filter((y) => strengthRoles.includes(y.role)).length >= nEx + 3)
                        continue;
                    const today = new Set(dayFor.d.items.map((y) => y.ex));
                    const c = fp.map((pool) => choose(pool, today, 2, "iso")).find(Boolean);
                    if (!c || (pools_1.POOL_MUSCLES[c.pool] ?? [])[0] !== g)
                        continue;
                    const it = item(c.name, "iso", dose(c.name, "iso"), m("περισσότερος εβδομαδιαίος όγκος για: {group}", undefined, { tv: { group: g } }));
                    poolOf.set(it, c.pool);
                    const at = dayFor.d.items.findIndex((y) => ROLE_ORDER[y.role] > ROLE_ORDER.iso);
                    dayFor.d.items.splice(at < 0 ? dayFor.d.items.length : at, 0, it);
                    fixedUp++;
                }
                else if (v > hi + 2) {
                    const x = own.filter((y) => y.role !== "main" && y.sets > 2).sort((a, b) => b.sets - a.sets)[0];
                    if (x) {
                        x.sets -= 1;
                        fixedDown++;
                    }
                }
            }
        }
        const { sets } = tally();
        const outside = MAJOR.filter((g) => !blocked(g) && ((sets[g] ?? 0) < lo - 1 || (sets[g] ?? 0) > hi + 3));
        checks.push({
            status: outside.length ? "warn" : fixedUp + fixedDown ? "fixed" : "ok",
            msg: outside.length
                ? m("Εβδομαδιαία σετ: {n} μεγάλες μυϊκές ομάδες εκτός εύρους {lo}-{hi} (λίγες ημέρες ή λίγος χρόνος). Ο προπονητής μπορεί να προσθέσει χρόνο ή ημέρα.", { lo, hi, n: outside.length }, { src: ["schoenfeld2017", "acsm2009"] })
                : fixedUp + fixedDown
                    ? m("Εβδομαδιαία σετ ανά μεγάλη μυϊκή ομάδα μέσα στο εύρος {lo}-{hi} για το επίπεδο ({n} διορθώσεις σετ).", { lo, hi, n: fixedUp + fixedDown }, { src: ["schoenfeld2017", "acsm2009"] })
                    : m("Εβδομαδιαία σετ ανά μεγάλη μυϊκή ομάδα μέσα στο εύρος {lo}-{hi} για το επίπεδο.", { lo, hi }, { src: ["schoenfeld2017", "acsm2009"] }),
        });
    }
    if (days >= 2 && volumeGoal) {
        const { freq } = tally();
        const before = MAJOR.filter((g) => !blocked(g) && (freq[g]?.size ?? 0) < 2 && g !== "Ώμοι");
        let moved = 0;
        for (const g of before) {
            const fp = pools_1.FOCUS_POOLS[g]?.pools ?? [], zone = pools_1.FOCUS_POOLS[g]?.zone;
            const has = freq[g] ?? new Set();
            const dayFor = out.map((d, i) => ({ d, i })).filter(({ i }) => !has.has(i) && (zone === "core" || T[keys[i]].focus === "full" || T[keys[i]].focus === zone))
                .filter(({ d }) => d.items.filter((y) => strengthRoles.includes(y.role)).length < nEx + 2)
                .sort((a, b) => a.d.items.length - b.d.items.length)[0];
            if (!dayFor)
                continue;
            const today = new Set(dayFor.d.items.map((y) => y.ex));
            const c = fp.map((pool) => choose(pool, today, 2, "iso")).find((x) => x && (pools_1.POOL_MUSCLES[x.pool] ?? [])[0] === g);
            if (!c)
                continue;
            const it = item(c.name, "iso", dose(c.name, "iso"), m("2 φορές την εβδομάδα για: {group}", undefined, { tv: { group: g } }));
            if (it.sets && it.sets > 2)
                it.sets = 2;
            poolOf.set(it, c.pool);
            const at = dayFor.d.items.findIndex((y) => ROLE_ORDER[y.role] > ROLE_ORDER.iso);
            dayFor.d.items.splice(at < 0 ? dayFor.d.items.length : at, 0, it);
            const donor = out.flatMap((d) => d.items).filter((y) => y !== it && (pools_1.POOL_MUSCLES[poolOf.get(y)] ?? [])[0] === g && y.role !== "main" && (y.sets ?? 0) > 2).sort((a, b) => b.sets - a.sets)[0];
            if (donor)
                donor.sets -= 1;
            moved++;
        }
        const once = moved ? MAJOR.filter((g) => !blocked(g) && (tally().freq[g]?.size ?? 0) < 2 && g !== "Ώμοι") : before;
        if (moved && !once.length)
            checks.push({ status: "fixed", msg: m("Συχνότητα: κάθε μεγάλη μυϊκή ομάδα δουλεύει τουλάχιστον 2 φορές την εβδομάδα (διορθώθηκε).", undefined, { src: ["schoenfeld2016"] }) });
        else
            checks.push({
                status: once.length ? "warn" : "ok",
                msg: once.length
                    ? m("Συχνότητα: {n} μεγάλες μυϊκές ομάδες δουλεύουν μόνο 1 φορά την εβδομάδα· 2 φορές δίνει περισσότερη υπερτροφία με τον ίδιο όγκο.", { n: once.length }, { src: ["schoenfeld2016"] })
                    : m("Συχνότητα: κάθε μεγάλη μυϊκή ομάδα δουλεύει τουλάχιστον 2 φορές την εβδομάδα.", undefined, { src: ["schoenfeld2016"] }),
            });
    }
    {
        const PUSH = new Set(["hpush", "hpushB", "inclinePush", "vpush", "chestIso"]), PULL = new Set(["hpull", "vpull", "latIso", "rear"]);
        const count = (set) => out.flatMap((d) => d.items).filter((x) => set.has(poolOf.get(x) ?? "") && x.sets).reduce((a, x) => a + x.sets, 0);
        let push = count(PUSH), pull = count(PULL), added = 0;
        for (const d of [...out].sort((a, b) => a.items.length - b.items.length)) {
            if (pull >= push || added >= 2)
                break;
            if (!d.items.some((x) => PUSH.has(poolOf.get(x) ?? "")))
                continue;
            const today = new Set(d.items.map((x) => x.ex));
            const c = choose("rear", today, 0, "iso") ?? choose("hpull", today, 0, "iso");
            if (!c)
                break;
            const it = item(c.name, "iso", dose(c.name, "iso"), m("ισορροπία ώθησης/έλξης"));
            poolOf.set(it, c.pool);
            const at = d.items.findIndex((x) => ROLE_ORDER[x.role] > ROLE_ORDER.iso);
            d.items.splice(at < 0 ? d.items.length : at, 0, it);
            pull += it.sets ?? 0;
            added++;
        }
        for (const x of out.flatMap((d) => d.items)) {
            if (pull >= push * 0.9)
                break;
            if (PULL.has(poolOf.get(x) ?? "") && x.sets && x.sets < 4) {
                x.sets += 1;
                pull += 1;
                added++;
            }
        }
        push = count(PUSH);
        pull = count(PULL);
        if (push + pull > 0)
            checks.push({
                status: pull >= push * 0.9 ? (added ? "fixed" : "ok") : "warn",
                msg: m(added ? "Ισορροπία ώθησης/έλξης: {push} σετ ώθησης, {pull} σετ έλξης (διορθώθηκε)." : "Ισορροπία ώθησης/έλξης: {push} σετ ώθησης, {pull} σετ έλξης.", { push, pull }, { src: ["nsca2016"] }),
            });
    }
    if (out.some((d) => d.items.some((x) => ["squat", "squat2", "squatB", "hinge", "hingeB", "glute"].includes(poolOf.get(x) ?? "")))) {
        const isUni = (x) => UNI_LEG.has(ruleName(x.ex)) || /single-leg|one-leg|split|lunge|step-up/i.test(x.ex);
        let uni = out.some((d) => d.items.some(isUni)), added = false;
        if (!uni)
            for (const d of [...out].sort((a, b) => a.items.length - b.items.length)) {
                if (!d.items.some((x) => ["squat", "squat2", "squatB", "hinge", "hingeB", "glute"].includes(poolOf.get(x) ?? "")))
                    continue;
                const today = new Set(d.items.map((x) => x.ex));
                const c = choose("lunge", today, 2, "acc");
                if (!c || !isUni({ ex: c.name }))
                    continue;
                const it = item(c.name, "acc", dose(c.name, "acc"), m("μονόπλευρη άσκηση για ισορροπία δεξιού/αριστερού"));
                poolOf.set(it, c.pool);
                const at = d.items.findIndex((x) => ROLE_ORDER[x.role] > ROLE_ORDER.acc);
                d.items.splice(at < 0 ? d.items.length : at, 0, it);
                uni = added = true;
                break;
            }
        checks.push({ status: uni ? (added ? "fixed" : "ok") : "warn", msg: uni ? m("Μονόπλευρη άσκηση ποδιών: ναι.", undefined, { src: ["nsca2016"] }) : m("Χωρίς μονόπλευρη άσκηση ποδιών αυτή την εβδομάδα (λόγω τραυματισμού ή εξοπλισμού).", undefined, { src: ["nsca2016"] }) });
    }
    const unsafe = out.flatMap((d) => d.items).filter((x) => avoid.has(x.ex) && !["warm", "cool"].includes(x.role));
    checks.push({ status: unsafe.length ? "warn" : "ok", msg: unsafe.length ? m("Έλεγχος ασφάλειας: {n} ασκήσεις χρειάζονται έλεγχο.", { n: unsafe.length }) : m("Έλεγχος ασφάλειας: καμία άσκηση δεν αντενδείκνυται για τους τραυματισμούς και τις παθήσεις.", undefined, { src: ["parq2011"] }) });
    for (const d of out) {
        const taken = new Set(d.items.map((x) => x.ex));
        for (const x of d.items)
            if (x.alt) {
                x.alt = x.alt.filter((a) => !taken.has(a));
                x.alt.forEach((a) => taken.add(a));
                if (!x.alt.length)
                    delete x.alt;
            }
    }
    {
        const { sets } = tally();
        for (const [k, v] of Object.entries(sets))
            weeklySets[k] = Math.round(v);
        for (const k of Object.keys(weeklySets))
            if (!(k in sets))
                delete weeklySets[k];
    }
    reasons.push(m("Στόχος εβδομαδιαίων σετ ανά μυϊκή ομάδα για το επίπεδο {level}: {range}.", { range: `${lo}-${hi}` }, { tv: { level: exports.LEVEL_LABEL[level] }, src: ["schoenfeld2017", "acsm2009"] }));
    const parseMin = (d) => (d ? Number(d.match(/(\d+)′/)?.[1] ?? 0) : 0);
    const inProgram = out.reduce((a, d) => a + d.items.filter((x) => x.role === "cond").reduce((b, x) => b + parseMin(x.duration) * (x.sets && x.sets > 1 ? Math.max(1, Math.round(x.sets / 2)) : 1), 0), 0);
    const aerobicTarget = 150;
    const extra = Math.max(0, aerobicTarget - inProgram);
    const steps = senior ? 7000 : 8000;
    const aerobic = { inProgram, target: aerobicTarget, extra, steps };
    if (p.goal !== "pow" && p.goal !== "str" || extra > 0) {
        checks.push({
            status: "ok",
            msg: extra > 0
                ? m("Αερόβια: {a}′ την εβδομάδα στο πρόγραμμα· προτείνονται ακόμα {x}′ μέτριας έντασης εκτός (π.χ. γρήγορο περπάτημα {d}′ × {n} ημέρες) και περίπου {s} βήματα την ημέρα.", { a: inProgram, x: extra, d: Math.ceil(extra / 5 / 5) * 5, n: 5, s: steps }, { src: ["who2020", "paluch2022"] })
                : m("Αερόβια: {a}′ την εβδομάδα στο πρόγραμμα, μέσα στη σύσταση 150-300′ του ΠΟΥ.", { a: inProgram }, { src: ["who2020"] }),
        });
    }
    let weeks = by(li, [8, 10, 12]);
    if (p.target_date && today) {
        const diff = Math.round((Date.parse(p.target_date) - Date.parse(today)) / (7 * 86400000));
        if (diff > 0)
            weeks = Math.min(Math.max(diff, 4), 16);
    }
    if (p.weeks)
        weeks = p.weeks;
    const progression = [];
    const block = li >= 2 || (!!p.target_date && weeks >= 6);
    const model = lowIntensity || gentle ? "gentle" : block ? "block" : li === 1 ? "dup" : "linear";
    if (model === "gentle") {
        progression.push(m("Εβδ. 1-2: εκμάθηση τεχνικής με άνετο βάρος."), m("Κάθε εβδομάδα +1 επανάληψη· όταν βγαίνει το πάνω όριο άνετα, λίγο περισσότερο βάρος, χωρίς να ξεπερνιέται η ένταση στόχος."), m("Αποφόρτιση κάθε 4η εβδομάδα (1 σετ λιγότερο ανά άσκηση)."));
    }
    else if (block) {
        const a = Math.max(Math.round(weeks * 0.5), 2);
        const b2 = weeks - 1;
        progression.push(m("Εβδ. 1-{a}: μπλοκ συσσώρευσης (όγκου), περισσότερα σετ με RIR 2-3.", { a }), m("Εβδ. {from}-{to}: μπλοκ έντασης, λιγότερα σετ, βαρύτερα, RIR 1-2.", { from: a + 1, to: b2 }), m(p.target_date ? "Εβδ. {w}: αποφόρτιση πριν από την ημερομηνία-στόχο (−40% όγκος, ίδια ένταση)." : "Εβδ. {w}: αποφόρτιση (−40% όγκος) και επαναξιολόγηση.", { w: weeks }));
    }
    else if (li === 1) {
        progression.push(m("Κυματοειδής περιοδισμός (DUP): η πρώτη φορά της εβδομάδας για κάθε κίνηση βαριά (κάτω όριο επαναλήψεων), η δεύτερη πιο ελαφριά (πάνω όριο)."), m("+2,5% βάρος όταν όλα τα σετ βγαίνουν με το RIR στόχο."), m("Αποφόρτιση κάθε 5η εβδομάδα (−40% όγκος)."));
    }
    else {
        progression.push(m("Γραμμική πρόοδος: κάθε εβδομάδα +1-2 επαναλήψεις· όταν φτάσεις το πάνω όριο σε όλα τα σετ, +2,5-5% βάρος."), m("Εβδ. 1-2: εκμάθηση τεχνικής με RIR 3-4."), m("Αποφόρτιση κάθε 6η εβδομάδα (1 σετ λιγότερο ανά άσκηση)."));
    }
    if (cardioUse)
        progression.push(m(p.goal === "end" ? "Καρδιο: +5′ κάθε 2 εβδομάδες, 80% χαμηλή και 20% υψηλή ένταση (πολωμένη προπόνηση)." : "Καρδιο: +2′ ή +1 γύρος διαλειμμάτων κάθε εβδομάδα."));
    if (p.progress_pct)
        progression.push(m("Στο τέλος των {w} εβδομάδων: επανεκτίμηση και νέο μπλοκ με +{pct}% δυσκολία.", { w: weeks, pct: p.progress_pct }, { src: ["acsm2009", "nsca2016"] }));
    if (p.goal === "fat")
        progression.push(m("Διατροφή: μικρό έλλειμμα θερμίδων και πρωτεΐνη 1,6-2 g/kg. Στόχος −0,5 έως −1% σωματικού βάρους την εβδομάδα."));
    if (weeks >= 8 && out.some((d) => d.items.some((x) => x.alt?.length)))
        progression.push(m("Ποικιλία: οι βασικές ασκήσεις μένουν ίδιες όλο το πρόγραμμα για να φαίνεται η πρόοδος· οι βοηθητικές αλλάζουν κάθε 4 εβδομάδες.", undefined, { src: ["nsca2016"] }));
    for (const msg of [...reasons, ...progression, ...warnings]) {
        if (msg.src)
            continue;
        const hit = CITE.find(([re]) => re.test(msg.k));
        if (hit)
            msg.src = hit[1];
    }
    return {
        version: exports.ENGINE_VERSION,
        seed,
        name: m("{goal} · {level} · {days} ημέρες", { days }, { tv: { goal: exports.GOAL_LABEL[p.goal], level: exports.LEVEL_LABEL[level] } }),
        level,
        goal: p.goal,
        days_per_week: days,
        weeks,
        model,
        days: out,
        reasons,
        progression,
        warnings,
        needsClearance,
        weeklySets,
        rehab,
        checks,
        aerobic,
    };
}
const CITE = [
    [/ημέρες →/, ["schoenfeld2016", "acsm2009"]],
    [/^Για αρχάριους προτείνονται/, ["acsm2009"]],
    [/^Μόνο με ιατρική έγκριση/, ["parq2011"]],
    [/^Καρδιοπάθεια/, ["parq2011", "garber2011"]],
    [/^Υπέρταση/, ["pescatello2019"]],
    [/^Διαβήτης/, ["kanaley2022"]],
    [/^Άσθμα/, ["garber2011"]],
    [/^Οστεοπόρωση/, ["beck2017"]],
    [/^Εγκυμοσύνη|^Μετά τον τοκετό/, ["acog2020"]],
    [/^Ηλικία \{age\}/, ["fragala2019"]],
    [/^Για ανηλίκους/, ["faigenbaum2009"]],
    [/^Επίπεδο από την προπονητική ηλικία/, ["acsm2009"]],
    [/ανά προπόνηση: ζέσταμα/, ["garber2011"]],
    [/λιγότερα σετ μέχρι να βελτιωθεί/, ["clinical"]],
    [/^Καθιστική εργασία/, ["clinical"]],
    [/^Ενεργός τραυματισμός/, ["silbernagel2007", "clinical"]],
    [/^Χειρουργείο/, ["clinical"]],
    [/^Πόνος \{pain\}/, ["clinical"]],
    [/^Γραμμική πρόοδος|^\+2,5% βάρος/, ["acsm2009"]],
    [/^Κυματοειδής περιοδισμός/, ["rhea2002"]],
    [/μπλοκ|^Αποφόρτιση|αποφόρτιση/, ["nsca2016"]],
    [/^Εβδ\. 1-2: εκμάθηση/, ["acsm2009"]],
    [/^Κάθε εβδομάδα \+1 επανάληψη/, ["acsm2009", "garber2011"]],
    [/^Καρδιο:/, ["garber2011"]],
    [/^Διατροφή/, ["jager2017"]],
    [/^Ένταση/, ["helms2016", "refalo2023"]],
    [/^Διάλειμμα/, ["grgic2018"]],
];
const REGION_HINT = {
    knee: "Χωρίς άλματα και βαθιά κάμψη του γονάτου υπό φορτίο.",
    shoulder: "Χωρίς πιέσεις πάνω από το κεφάλι και βυθίσεις.",
    lowback: "Χωρίς αξονική φόρτιση της σπονδυλικής στήλης και κάμψη της οσφύος υπό φορτίο.",
    neck: "Χωρίς φόρτιση της αυχενικής μοίρας και κάμψη του αυχένα (τύπου κοιλιακών).",
    hip: "Χωρίς ακραίο εύρος κίνησης του ισχίου και άλματα.",
    ankle: "Χωρίς άλματα, τρέξιμο και μονοποδικές ασκήσεις με φορτίο.",
    elbow: "Χωρίς βαριά έκταση του αγκώνα και βυθίσεις.",
    wrist: "Χωρίς στήριξη βάρους σε ραχιαία κάμψη του καρπού και ολυμπιακές άρσεις.",
};
function flat(r) {
    return { tv: { reason: r.k, ...(r.tv ?? {}) } };
}
exports.ENGINE_EXERCISES = [...new Set([
        ...Object.values(pools_1.POOLS).flatMap((l) => l.map((x) => x.name)),
        "Rowing Machine", "Stationary Bike", "Jump Rope", "Marching in Place", "Leg Swings", "World's Greatest Stretch", "Inchworm", "Band Pull-apart", "Arm Circles",
        "Scapular Wall Slide", "Incline Treadmill Walk", "Elliptical", "Air Bike", "Brisk Walking", "Burpee", "Mountain Climber", "Jumping Jacks", "Hip Flexor Stretch", "Child's Pose",
        ...Object.values(pools_1.REHAB_SAFE).flat(), "Cat-Cow",
    ])];

},
"./weeks": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PHASE_LABEL = void 0;
exports.phaseOf = phaseOf;
exports.halfRange = halfRange;
exports.expandWeeks = expandWeeks;
exports.phaseSummary = phaseSummary;
exports.PHASE_LABEL = {
    intro: "Εκμάθηση τεχνικής",
    base: "Πρόοδος",
    acc: "Συσσώρευση (όγκος)",
    int: "Ένταση",
    deload: "Αποφόρτιση",
};
const TRAINED = ["power", "plyo", "main", "sec", "acc", "iso", "core", "bal", "cond"];
const HEAVY = ["main", "sec"];
function phaseOf(model, week, weeks) {
    if (model === "block") {
        const a = Math.max(Math.round(weeks * 0.5), 2);
        if (week === weeks)
            return "deload";
        return week <= a ? "acc" : "int";
    }
    const every = model === "gentle" ? 4 : model === "dup" ? 5 : 6;
    if (week % every === 0)
        return "deload";
    if ((model === "gentle" || model === "linear") && week <= 2)
        return "intro";
    return "base";
}
function halfRange(reps, half) {
    const m = reps?.match(/^(\d+)-(\d+)(.*)$/);
    if (!m)
        return reps;
    const lo = +m[1], hi = +m[2];
    if (hi - lo < 2)
        return reps;
    const mid = Math.round((lo + hi) / 2);
    return half === "low" ? `${lo}-${mid}${m[3]}` : `${mid}-${hi}${m[3]}`;
}
const baseTitle = (t) => t.replace(/ (Α|Β|Γ|Δ|Ε|ΣΤ)$/, "");
const DELOAD_NOTE = "Εβδομάδα αποφόρτισης: λιγότερα σετ, ίδια τεχνική, χωρίς κούραση.";
function weekDays(r, model, phase, week = 1) {
    const block = r.weeks >= 8 ? Math.floor((week - 1) / 4) : 0;
    const seen = new Map();
    return r.days.map((d) => {
        const key = baseTitle(d.title);
        const n = seen.get(key) ?? 0;
        seen.set(key, n + 1);
        let noted = false;
        const items = d.items.map((x) => {
            const y = { ...x };
            if (block > 0 && x.alt?.length) {
                y.ex = x.alt[(block - 1) % x.alt.length];
                y.why = null;
            }
            const trained = TRAINED.includes(x.role);
            if (phase === "deload" && trained && y.sets) {
                y.sets = model === "gentle" || model === "linear" ? Math.max(y.sets - 1, 1) : Math.max(Math.round(y.sets * 0.6), 1);
                if (!noted) {
                    y.note = y.note ? `${DELOAD_NOTE} ${y.note}` : DELOAD_NOTE;
                    noted = true;
                }
            }
            if (!HEAVY.includes(x.role))
                return y;
            if (phase === "intro" && y.load?.startsWith("RIR"))
                y.load = "RIR 3-4";
            if (phase === "acc" && y.load?.startsWith("RIR"))
                y.load = "RIR 2-3";
            if (phase === "int") {
                if (y.sets && y.sets > 2)
                    y.sets -= 1;
                y.reps = halfRange(y.reps, "low");
                if (y.load?.startsWith("RIR"))
                    y.load = "RIR 1-2";
            }
            if (model === "dup" && phase !== "deload")
                y.reps = halfRange(y.reps, n % 2 === 0 ? "low" : "high");
            return y;
        });
        return { ...d, items };
    });
}
function expandWeeks(r) {
    const model = r.model ?? "linear";
    return Array.from({ length: r.weeks }, (_, i) => {
        const phase = phaseOf(model, i + 1, r.weeks);
        return { week: i + 1, phase, days: weekDays(r, model, phase, i + 1) };
    });
}
function phaseSummary(r) {
    const model = r.model ?? "linear";
    const out = [];
    let start = 1;
    for (let w = 1; w <= r.weeks; w++) {
        const ph = phaseOf(model, w, r.weeks);
        if (w < r.weeks && phaseOf(model, w + 1, r.weeks) === ph)
            continue;
        out.push(start === w
            ? { k: "Εβδ. {from}: {phase}", v: { from: start }, tv: { phase: exports.PHASE_LABEL[ph] } }
            : { k: "Εβδ. {from}-{to}: {phase}", v: { from: start, to: w }, tv: { phase: exports.PHASE_LABEL[ph] } });
        start = w + 1;
    }
    return out;
}

},
"./adjust": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.nextLoad = nextLoad;
exports.attendance = attendance;
exports.easierVariants = easierVariants;
exports.loadFromTest = loadFromTest;
exports.swapOptions = swapOptions;
exports.learnPrefs = learnPrefs;
exports.readiness = readiness;
const pools_1 = require("./pools");
const records_1 = require("./records");
const range = (reps) => {
    const m = reps?.match(/^(\d+)(?:-(\d+))?/);
    return m ? { lo: +m[1], hi: +(m[2] ?? m[1]) } : null;
};
const round = (kg) => Math.round(kg * 2) / 2;
const topKg = (s) => Math.max(0, ...s.sets.map((x) => x.kg ?? 0));
function nextLoad(rx, history) {
    const last = history[0];
    if (!last)
        return null;
    const kg = topKg(last) || null;
    if (last.pain)
        return { action: "pain", kg, msg: { k: "Ανέφερε πόνο την τελευταία φορά: ελαφρύτερα ή ευκολότερη παραλλαγή, και ενημερώστε τον προπονητή." } };
    const r = range(rx.reps);
    const work = last.sets.filter((x) => x.reps != null);
    if (!r || !work.length)
        return null;
    const planned = rx.sets ?? work.length;
    const below = (s) => s.sets.some((x) => x.reps != null && x.reps < r.lo);
    if (work.length >= planned && work.every((x) => x.reps >= r.hi)) {
        if (!kg)
            return { action: "reps", kg: null, msg: { k: "Όλα τα σετ στο πάνω όριο: δυσκολότερη παραλλαγή ή πιο αργό tempo." } };
        const next = Math.max(round(kg * 1.025), kg + 1);
        return { action: "up", kg: next, msg: { k: "Όλα τα σετ στο πάνω όριο: ανεβείτε στα {kg} kg.", v: { kg: next } } };
    }
    if (below(last)) {
        const prev = history[1];
        if (kg && prev && below(prev) && topKg(prev) <= kg) {
            const next = round(kg * 0.95);
            return { action: "down", kg: next, msg: { k: "Κάτω από τις επαναλήψεις στόχο δύο φορές: κατεβείτε στα {kg} kg.", v: { kg: next } } };
        }
        return { action: "hold", kg, msg: kg ? { k: "Μείνετε στα {kg} kg μέχρι να βγαίνουν όλες οι επαναλήψεις.", v: { kg } } : { k: "Μείνετε στην ίδια δυσκολία μέχρι να βγαίνουν όλες οι επαναλήψεις." } };
    }
    return { action: "hold", kg, msg: kg ? { k: "Ίδιο βάρος ({kg} kg), +1 επανάληψη ανά σετ.", v: { kg } } : { k: "+1 επανάληψη ανά σετ." } };
}
function attendance(daysPerWeek, sessionDates, today) {
    if (daysPerWeek < 2)
        return null;
    const d = new Date(today + "T00:00:00Z");
    const monday = new Date(d);
    monday.setUTCDate(d.getUTCDate() - ((d.getUTCDay() + 6) % 7));
    const from = new Date(monday);
    from.setUTCDate(monday.getUTCDate() - 14);
    const [a, b] = [from.toISOString().slice(0, 10), monday.toISOString().slice(0, 10)];
    const done = new Set(sessionDates.filter((x) => x >= a && x < b)).size;
    const planned = daysPerWeek * 2;
    if (done >= planned * 0.6)
        return null;
    const fits = Math.max(Math.round(done / 2), 1);
    return { k: "Τις 2 τελευταίες εβδομάδες έκανε {done} από τις {planned} προπονήσεις. Ταιριάζει καλύτερα πρόγραμμα με {fits} ημέρες την εβδομάδα.", v: { done, planned, fits: Math.min(fits, daysPerWeek - 1) } };
}
function easierVariants(exercise, n = 3, library = []) {
    const inPools = (x) => Object.values(pools_1.POOLS).some((l) => l.some((y) => y.name === x));
    const model = inPools(exercise) ? undefined : library.find((e) => e.n.toLowerCase() === exercise.toLowerCase())?.m;
    const name = model ?? exercise;
    const out = [];
    for (const list of Object.values(pools_1.POOLS)) {
        const me = list.find((x) => x.name === name);
        if (!me)
            continue;
        for (const x of list)
            if (x.name !== exercise && x.lvl <= me.lvl && !out.includes(x.name))
                out.push(x.name);
    }
    const lvl = (x) => Math.min(...Object.values(pools_1.POOLS).flatMap((l) => l.filter((y) => y.name === x).map((y) => y.lvl)));
    return out.map((x, i) => ({ x, i, l: lvl(x) })).sort((a, b) => a.l - b.l || a.i - b.i).slice(0, n).map((y) => y.x);
}
function loadFromTest(test, reps, load) {
    const max = (0, records_1.e1rm)(test.kg, test.reps);
    const r = range(reps);
    if (!max || !r || r.hi > 20)
        return null;
    const rir = load?.match(/RIR\s*(\d+)(?:-(\d+))?/);
    const reserve = rir ? +(rir[2] ?? rir[1]) : 2;
    const kg = max / (1 + (r.hi + reserve) / 30);
    const step = kg > 20 ? 2.5 : 1;
    const out = Math.round(kg / step) * step;
    return out > 0 ? out : null;
}
function swapOptions(exercise, reason, library = [], n = 5) {
    const lists = Object.values(pools_1.POOLS);
    const inPools = (x) => lists.some((l) => l.some((y) => y.name === x));
    const name = inPools(exercise) ? exercise : library.find((e) => e.n.toLowerCase() === exercise.toLowerCase())?.m ?? exercise;
    const easier = reason === "hard" || reason === "pain";
    const mine = lists.flatMap((l) => l.filter((x) => x.name === name).map((x) => x.lvl));
    const lvl = mine.length ? Math.min(...mine) : 1;
    const top = (x) => Math.max(...lists.flatMap((l) => l.filter((y) => y.name === x).map((y) => y.lvl)));
    const found = new Map();
    for (const list of lists) {
        if (!list.some((x) => x.name === name))
            continue;
        list.forEach((x, i) => {
            if (x.name === exercise || (x.name === name && name !== exercise))
                return;
            if ((easier ? top(x.name) : x.lvl) > lvl + (easier ? 0 : 1))
                return;
            const rank = (easier ? x.lvl - lvl : Math.abs(x.lvl - lvl)) * 100 + i;
            found.set(x.name, Math.min(found.get(x.name) ?? Infinity, rank));
        });
    }
    if (name !== exercise && inPools(name))
        found.set(name, -1000);
    return [...found.entries()].sort((a, b) => a[1] - b[1]).slice(0, n).map(([x]) => x);
}
function learnPrefs(x) {
    const score = new Map();
    const add = (name, v) => score.set(name, (score.get(name) ?? 0) + v);
    for (const [k, v] of Object.entries(x.gym ?? {}))
        add(k, v);
    for (const s of x.swappedFrom ?? [])
        add(s.name, s.reason === "pain" ? -3 : -2);
    for (const n of x.swappedTo ?? [])
        add(n, 1);
    for (const n of new Set(x.pain ?? []))
        add(n, -2);
    for (const n of new Set(x.stalled ?? []))
        add(n, -1);
    for (const [k, v] of Object.entries(x.own ?? {}))
        score.set(k, v);
    const prefs = {};
    for (const [k, v] of score)
        if (v)
            prefs[k] = Math.max(-3, Math.min(3, v));
    const msgs = [];
    const avoided = [...new Set([...(x.swappedFrom ?? []).map((s) => s.name), ...(x.pain ?? [])])].filter((n) => (prefs[n] ?? 0) < 0);
    const liked = [...new Set(x.swappedTo ?? [])].filter((n) => (prefs[n] ?? 0) > 0);
    if (avoided.length)
        msgs.push({ k: "Από τα αποτελέσματα του μέλους: λιγότερο {list} (αλλαγή ή πόνος).", exList: { list: avoided.slice(0, 6) } });
    if (liked.length)
        msgs.push({ k: "Από τις επιλογές του μέλους: προτίμηση σε {list}.", exList: { list: liked.slice(0, 6) } });
    if (x.stalled?.length)
        msgs.push({ k: "Στασιμότητα σε {list}: προτιμάται άλλη παραλλαγή.", exList: { list: [...new Set(x.stalled)].slice(0, 6) } });
    return { prefs, msgs };
}
function readiness(r) {
    const v = [r.sleep, r.soreness, r.energy].map((x) => Math.min(Math.max(Math.round(x) || 2, 1), 3));
    const bad = v.filter((x) => x === 1).length, sum = v.reduce((a, b) => a + b, 0);
    if (bad >= 2 || sum <= 4) {
        return { level: "low", setsDelta: -1, kgFactor: 0.9, msg: { k: "Δύσκολη μέρα: ένα σετ λιγότερο σε κάθε άσκηση και περίπου 10% λιγότερο βάρος. Η προπόνηση μετράει κι έτσι.", src: ["helms2016"] } };
    }
    if (sum === 9)
        return { level: "high", setsDelta: 0, kgFactor: 1, msg: { k: "Νιώθετε καλά: κάντε το πρόγραμμα όπως είναι· αν το τελευταίο σετ βγαίνει άνετα, +1 επανάληψη.", src: ["helms2016"] } };
    return { level: "normal", setsDelta: 0, kgFactor: 1, msg: { k: "Κανονική μέρα: το πρόγραμμα όπως είναι.", src: ["helms2016"] } };
}

},
"./records": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.e1rm = e1rm;
exports.sessionE1rm = sessionE1rm;
exports.newRecords = newRecords;
exports.recordMsg = recordMsg;
exports.warmupSets = warmupSets;
function e1rm(kg, reps) {
    if (!kg || !reps || reps < 1 || reps > 12)
        return null;
    const v = reps === 1 ? kg : kg * (1 + reps / 30);
    return Math.round(v * 2) / 2;
}
function sessionE1rm(sets) {
    const v = sets.map((s) => e1rm(s.kg, s.reps)).filter((x) => x != null);
    return v.length ? Math.max(...v) : null;
}
function newRecords(history) {
    const [last, ...older] = history;
    if (!last || !older.length)
        return [];
    const out = [];
    const maxOf = (list, f) => {
        const v = list.flatMap((x) => x.sets.map(f)).filter((n) => n != null && n > 0);
        return v.length ? Math.max(...v) : null;
    };
    const kg = maxOf([last], (s) => s.kg), kgBefore = maxOf(older, (s) => s.kg);
    if (kg && kgBefore && kg > kgBefore)
        out.push({ kind: "kg", value: kg, before: kgBefore });
    const est = sessionE1rm(last.sets), estBefore = maxOf(older, (s) => e1rm(s.kg, s.reps));
    if (!out.length && est && estBefore && est > estBefore)
        out.push({ kind: "e1rm", value: est, before: estBefore });
    if (!kg) {
        const reps = maxOf([last], (s) => (s.kg ? null : s.reps)), repsBefore = maxOf(older, (s) => (s.kg ? null : s.reps));
        if (reps && repsBefore && reps > repsBefore)
            out.push({ kind: "reps", value: reps, before: repsBefore });
    }
    return out;
}
function recordMsg(r) {
    if (r.kind === "kg")
        return { k: "Νέο ρεκόρ: {value} kg (πριν {before} kg)", v: { value: r.value, before: r.before ?? 0 } };
    if (r.kind === "e1rm")
        return { k: "Νέο ρεκόρ δύναμης: εκτιμώμενο μέγιστο {value} kg (πριν {before} kg)", v: { value: r.value, before: r.before ?? 0 } };
    return { k: "Νέο ρεκόρ: {value} επαναλήψεις (πριν {before})", v: { value: r.value, before: r.before ?? 0 } };
}
function warmupSets(workKg) {
    if (!workKg || workKg < 20)
        return [];
    const r = (x) => Math.round(x / 2.5) * 2.5;
    const steps = workKg >= 60
        ? [{ kg: r(workKg * 0.4), reps: 8 }, { kg: r(workKg * 0.6), reps: 5 }, { kg: r(workKg * 0.8), reps: 3 }]
        : [{ kg: r(workKg * 0.5), reps: 8 }, { kg: r(workKg * 0.75), reps: 4 }];
    return steps.filter((s, i) => s.kg > 0 && s.kg < workKg && (i === 0 || s.kg > steps[i - 1].kg));
}

}
  };
  var cache = {};
  function req(name) {
    var key = name.replace(/\.js$/, "");
    if (cache[key]) return cache[key].exports;
    var module = (cache[key] = { exports: {} });
    defs[key](module, module.exports, req);
    return module.exports;
  }
  var g = req("./generate"), w = req("./weeks"), a = req("./adjust"), rc = req("./records"), p = req("./pools"), pr = req("./profile"), ev = req("./evidence");
  /** Text of an engine message. t(greek, vars) translates a Greek sentence; exName gives an exercise's display name. */
  function render(msg, t, exName) {
    exName = exName || function (n) { return n; };
    var vars = Object.assign({}, msg.v || {});
    Object.keys(msg.tv || {}).forEach(function (k) { vars[k] = t(msg.tv[k]); });
    Object.keys(msg.ex || {}).forEach(function (k) { vars[k] = exName(msg.ex[k]); });
    Object.keys(msg.exList || {}).forEach(function (k) { vars[k] = msg.exList[k].map(exName).join(", "); });
    return t(t(msg.k, vars), vars);
  }
  window.ProgramEngine = {
    version: "2.2.0",
    generate: g.generate, expandWeeks: w.expandWeeks, phaseSummary: w.phaseSummary, PHASE_LABEL: w.PHASE_LABEL,
    nextLoad: a.nextLoad, attendance: a.attendance, easierVariants: a.easierVariants, readiness: a.readiness,
    swapOptions: a.swapOptions, loadFromTest: a.loadFromTest, learnPrefs: a.learnPrefs,
    e1rm: rc.e1rm, sessionE1rm: rc.sessionE1rm, newRecords: rc.newRecords, recordMsg: rc.recordMsg, warmupSets: rc.warmupSets,
    sanitizeProfile: pr.sanitizeProfile, GOALS: pr.GOALS, LEVELS: pr.LEVELS, DEFAULT_PROFILE: pr.DEFAULT_PROFILE,
    GOAL_LABEL: g.GOAL_LABEL, LEVEL_LABEL: g.LEVEL_LABEL, EQUIPMENT: p.EQUIPMENT, REGIONS: p.REGIONS, REGION_LABEL: p.REGION_LABEL,
    CONDITIONS: p.CONDITIONS, CONDITION_LABEL: p.CONDITION_LABEL, POOL_MUSCLES: p.POOL_MUSCLES,
    MOVES: p.MOVES, MOVE_LABEL: p.MOVE_LABEL, FOCUS: p.FOCUS, SPORTS: p.SPORTS,
    SOURCES: ev.SOURCES, sourceLabel: ev.sourceLabel, citedSources: ev.citedSources,
    render: render,
  };
})();
