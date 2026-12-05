/* Program engine 1.3.0: GENERATED from biofitness-app/src/lib/engine by scripts/build-engine-bundle.mjs. Do not edit by hand. */
(function () {
  var defs = {
"./types": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });

},
"./pools": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CONDITION_AVOID = exports.CONDITION_LABEL = exports.CONDITIONS = exports.REHAB_SAFE = exports.STRESS_NAMES = exports.OTHER_STRESS = exports.stress = exports.REGION_LABEL = exports.REGIONS = exports.POOL_MUSCLES = exports.FALLBACK = exports.POOLS = exports.EQUIPMENT = exports.ALL_TOKENS = void 0;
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
            injuries.push({ region, status, surgery: i.surgery === true, pain: numOr(i.pain, 0, 10) });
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
    };
}
const HEALTH_KEYS = ["injuries", "conditions", "parq_yes", "cleared"];
const hasHealthData = (p) => p.injuries.length > 0 || p.conditions.length > 0 || !!p.parq_yes;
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
exports.ENGINE_VERSION = "1.3.0";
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
    for (const e of library ?? []) {
        if (curated.has(e.n.toLowerCase()) || lib.has(e.n))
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
    const avoid = new Map();
    for (const inj of p.injuries ?? []) {
        if (inj.status === "healed" && !inj.surgery)
            continue;
        const limit = inj.status === "active" ? ((inj.pain ?? 0) >= 7 ? 1 : 2) : 3;
        const label = pools_1.REGION_LABEL[inj.region];
        reasons.push(m(inj.status === "active" ? "{region} (ενεργός τραυματισμός): εξαιρούνται οι ασκήσεις που την καταπονούν μέτρια ή πολύ. {hint}" : "{region} (χρόνιο ή παλιό πρόβλημα): εξαιρούνται οι ασκήσεις που την καταπονούν πολύ. {hint}", undefined, { tv: { region: label, hint: REGION_HINT[inj.region] } }));
        if ((inj.pain ?? 0) >= 7)
            warnings.push(m("Πόνος {pain}/10 ({region}): πρώτα αξιολόγηση από φυσικοθεραπευτή ή γιατρό.", { pain: inj.pain }, { tv: { region: label } }));
        const names = [...[...Object.values(pools_1.POOLS), ...extras.values()].flatMap((l) => l.map((x) => x.name)), ...(0, pools_1.STRESS_NAMES)()];
        for (const n of names)
            if (stressOf(n, inj.region) >= limit && !avoid.has(n))
                avoid.set(n, m("{region}", undefined, { tv: { region: label } }));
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
    function choose(pool, today, depth = 0) {
        const all = candidates(pool);
        const ok = all.filter((x) => !avoid.has(x.name) && !today.has(x.name));
        if (!ok.length) {
            for (const f of depth < 2 ? pools_1.FALLBACK[pool] ?? [] : []) {
                const r = choose(f, today, depth + 1);
                if (r)
                    return { ...r, why: r.why ?? (all[0] && avoid.has(all[0].name) ? m("{new} αντί για {old} ({reason})", undefined, { ex: { new: r.name, old: all[0].name }, ...flat(avoid.get(all[0].name)) }) : null) };
            }
            return null;
        }
        const fav = ok.find((x) => favorites.has(x.name.toLowerCase()) && !used.has(x.name));
        let pickIt;
        if (fav)
            pickIt = fav;
        else {
            const fresh = ok.filter((x) => !used.has(x.name));
            const list = fresh.length ? fresh : ok;
            const own = list.filter((x) => !lib.has(x.name)).slice(0, 3);
            const more = list.filter((x) => (lib.get(x.name)?.w ?? 9) <= 1).slice(0, 6);
            const pickFrom = variant > 0 && own.length + more.length ? [...own, ...more] : list;
            variety = (Math.imul(variety, 1103515245) + 12345) >>> 0;
            pickIt = pickFrom[variant > 0 ? variety % pickFrom.length : 0];
        }
        const usual = all.find((x) => !used.has(x.name));
        used.add(pickIt.name);
        let why = fav ? m("αγαπημένη άσκηση") : null;
        if (!why && usual && usual.name !== pickIt.name && avoid.has(usual.name)) {
            why = m("{new} αντί για {old} ({reason})", undefined, { ex: { new: pickIt.name, old: usual.name }, ...flat(avoid.get(usual.name)) });
        }
        return { name: pickIt.name, pool, why };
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
    const poorSleep = p.sleep_hours != null && p.sleep_hours < 6;
    const highStress = p.stress != null && p.stress >= 4;
    const volume = poorSleep || highStress ? 0.8 : 1;
    if (volume < 1)
        reasons.push(m(poorSleep && highStress ? "Λίγος ύπνος και πολύ στρες: 20% λιγότερα σετ μέχρι να βελτιωθεί η ανάκαμψη." : poorSleep ? "Λιγότερες από 6 ώρες ύπνου: 20% λιγότερα σετ μέχρι να βελτιωθεί η ανάκαμψη." : "Πολύ στρες: 20% λιγότερα σετ μέχρι να βελτιωθεί η ανάκαμψη."));
    if (p.job === "sedentary")
        reasons.push(m("Καθιστική εργασία: ασκήσεις στάσης σώματος (οπίσθιοι δελτοειδείς, γλουτοί, κινητικότητα θωρακικής μοίρας)."));
    function dose(ex, role) {
        const r = adapt(ex, baseRx(p.goal, role, li), li, ruleName(ex));
        let sets = r.sets;
        if (volume < 1 && sets > 1)
            sets = Math.max(role === "main" ? 2 : 1, Math.round(sets * volume));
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
        return { sets, reps, rest: r.rest, load, tempo: null, duration: r.duration ?? null, distance: r.distance ?? null, note: null };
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
        if (p.goal === "ath")
            extra.push([di % 2 ? "rotation" : "carry", "core"]);
        if (senior || cond.has("osteoporosis") || p.goal === "health")
            extra.push(["balance", "bal"]);
        if (p.goal === "mob")
            extra.push(["mobility", "mob"], ["mobility", "mob"], ["mobility", "mob"]);
        if (p.job === "sedentary" && tpl.focus !== "lower")
            extra.push(["rear", "iso"]);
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
            const c = choose(pool, today);
            if (!c)
                continue;
            families.add(family(c.pool));
            const it = item(c.name, role, dose(c.name, role), c.why);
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
        const items = [...warmItems, ...chosen];
        for (const r of acute.slice(0, 3)) {
            const list = pools_1.REHAB_SAFE[r].filter((n) => exists(n) && !items.some((x) => x.ex === n));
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
    for (const [mu, v] of counted)
        weeklySets[mu] = (weeklySets[mu] ?? 0) + v;
    for (const k of Object.keys(weeklySets))
        weeklySets[k] = Math.round(weeklySets[k]);
    const target = by(li, ["6-10", "10-16", "14-22"]);
    reasons.push(m("Στόχος εβδομαδιαίων σετ ανά μυϊκή ομάδα για το επίπεδο {level}: {range}.", { range: target }, { tv: { level: exports.LEVEL_LABEL[level] } }));
    let weeks = by(li, [8, 10, 12]);
    if (p.target_date && today) {
        const diff = Math.round((Date.parse(p.target_date) - Date.parse(today)) / (7 * 86400000));
        if (diff > 0)
            weeks = Math.min(Math.max(diff, 4), 16);
    }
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
    if (p.goal === "fat")
        progression.push(m("Διατροφή: μικρό έλλειμμα θερμίδων και πρωτεΐνη 1,6-2 g/kg. Στόχος −0,5 έως −1% σωματικού βάρους την εβδομάδα."));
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
    };
}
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
function weekDays(r, model, phase) {
    const seen = new Map();
    return r.days.map((d) => {
        const key = baseTitle(d.title);
        const n = seen.get(key) ?? 0;
        seen.set(key, n + 1);
        let noted = false;
        const items = d.items.map((x) => {
            const y = { ...x };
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
        return { week: i + 1, phase, days: weekDays(r, model, phase) };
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
const pools_1 = require("./pools");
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
  var g = req("./generate"), w = req("./weeks"), a = req("./adjust"), p = req("./pools"), pr = req("./profile");
  /** Text of an engine message. t(greek, vars) translates a Greek sentence; exName gives an exercise's display name. */
  function render(msg, t, exName) {
    exName = exName || function (n) { return n; };
    var vars = Object.assign({}, msg.v || {});
    Object.keys(msg.tv || {}).forEach(function (k) { vars[k] = t(msg.tv[k]); });
    Object.keys(msg.ex || {}).forEach(function (k) { vars[k] = exName(msg.ex[k]); });
    return t(t(msg.k, vars), vars);
  }
  window.ProgramEngine = {
    version: "1.3.0",
    generate: g.generate, expandWeeks: w.expandWeeks, phaseSummary: w.phaseSummary, PHASE_LABEL: w.PHASE_LABEL,
    nextLoad: a.nextLoad, attendance: a.attendance, easierVariants: a.easierVariants,
    sanitizeProfile: pr.sanitizeProfile, GOALS: pr.GOALS, LEVELS: pr.LEVELS, DEFAULT_PROFILE: pr.DEFAULT_PROFILE,
    GOAL_LABEL: g.GOAL_LABEL, LEVEL_LABEL: g.LEVEL_LABEL, EQUIPMENT: p.EQUIPMENT, REGIONS: p.REGIONS, REGION_LABEL: p.REGION_LABEL,
    CONDITIONS: p.CONDITIONS, CONDITION_LABEL: p.CONDITION_LABEL, POOL_MUSCLES: p.POOL_MUSCLES,
    render: render,
  };
})();
