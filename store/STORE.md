<<<<<<< HEAD
# 3D ANATOMY ULTIMATE στο Google Play και στο App Store
=======
# 3D Anatomy Ultimate στο Google Play και στο App Store
>>>>>>> origin/main

Αυτός ο φάκελος έχει ό,τι μπορεί να ετοιμαστεί χωρίς τους δικούς σου λογαριασμούς. Τα βήματα που μένουν θέλουν εσένα, γιατί απαιτούν πληρωμή, ταυτοποίηση και υπογραφή με το δικό σου όνομα.

## Τι είναι ήδη έτοιμο

| Αρχείο | Τι είναι |
|---|---|
| `listing.md` | Τίτλος, σύντομη και πλήρης περιγραφή, λέξεις-κλειδιά, κατηγορία (ελληνικά και αγγλικά) |
| `screenshots/` | Στιγμιότυπα: `ios/` 1290×2796 (iPhone 6.9"), `android/` 1080×1920, σε ελληνικά και αγγλικά |
| `../privacy.html` | Πολιτική απορρήτου (ελληνικά και αγγλικά). Διεύθυνση: https://mariostrouthos-wq.github.io/Anatomy3D/privacy.html |
| `../manifest.webmanifest` | Πλήρες manifest (id, περιγραφή, στιγμιότυπα, συντομεύσεις) που ζητά το PWABuilder |
| `capacitor/` | Έτοιμο έργο Capacitor (appId `com.mariostrouthos.anatomy3d`). Βάζει τη βιβλιοθήκη 3D μέσα στην εφαρμογή, άρα δουλεύει εντελώς χωρίς ίντερνετ |
| `assetlinks.template.json` | Πρότυπο για τη σύνδεση της εφαρμογής Android με τη σελίδα (βλ. Android, βήμα 4) |
| `icons/` | Λογότυπο: `appstore-1024.png` (App Store), `play-512.png` (Google Play), `maskable-1024.png`, `logo.svg` |
| `../icons/` | Εικονίδια της εφαρμογής 180, 192, 512 και maskable 512 |
| `../LICENSE` | © Mario Strouthos, με επιφύλαξη παντός δικαιώματος, και οι άδειες των υλικών τρίτων |

## Κόστος

- **Google Play:** 25 $ μία φορά. https://play.google.com/console/signup
- **Apple:** 99 $ τον χρόνο (Apple Developer Program). https://developer.apple.com/programs/enroll/
- Για προσωπικό λογαριασμό χρειάζεσαι ταυτότητα ή διαβατήριο. Η έγκριση παίρνει από λίγες ώρες ως λίγες μέρες.
- Και τα δύο καταστήματα ρωτούν αν είσαι «έμπορος» (trader, κανόνας της ΕΕ). Για δωρεάν εφαρμογή χωρίς έσοδα συνήθως δηλώνεις ότι δεν είσαι, και έτσι δεν δημοσιεύεται η διεύθυνσή σου.

## Android (Google Play)

Ο πιο εύκολος δρόμος, χωρίς να εγκαταστήσεις τίποτα:

1. Άνοιξε λογαριασμό στο Google Play Console (25 $).
2. Πήγαινε στο https://www.pwabuilder.com, γράψε `https://mariostrouthos-wq.github.io/Anatomy3D/` και πάτα Start. Θα δει το manifest, τα εικονίδια και τα στιγμιότυπα.
3. Πάτα **Package for stores → Android**. Βάλε Package ID `com.mariostrouthos.anatomy3d` και κατέβασε το zip. Μέσα έχει το `.aab` (αυτό ανεβαίνει στο Play), το κλειδί υπογραφής (`signing.keystore` και `signing-key-info.txt`) και ένα `assetlinks.json`.
   **Φύλαξε το κλειδί υπογραφής σε ασφαλές μέρος.** Χωρίς αυτό δεν μπορείς να βγάλεις ενημέρωση.
4. Για να ανοίγει χωρίς μπάρα διεύθυνσης, το Android πρέπει να βρει το `assetlinks.json` στο `https://mariostrouthos-wq.github.io/.well-known/assetlinks.json` (στη ρίζα του domain, όχι μέσα στο /Anatomy3D/). Γι' αυτό:
   - φτιάξε στο GitHub ένα νέο δημόσιο αποθετήριο με όνομα ακριβώς `mariostrouthos-wq.github.io`,
   - ενεργοποίησε Pages (main, root) και πρόσθεσε ένα κενό αρχείο `.nojekyll`, γιατί αλλιώς το GitHub κρύβει τους φακέλους που αρχίζουν με τελεία,
   - βάλε το `assetlinks.json` στο `.well-known/assetlinks.json`.
   Μετά την πρώτη ανάρτηση στο Play, πρόσθεσε στο ίδιο αρχείο και το SHA-256 από **Play Console → Test and release → App integrity → App signing**. Το πρότυπο `assetlinks.template.json` δείχνει πού μπαίνει. Αυτό το βήμα μπορώ να το κάνω εγώ, αν φτιάξεις το αποθετήριο και μου πεις.
5. Στο Play Console: Create app, ανέβασε το `.aab`, και συμπλήρωσε τα κείμενα από το `listing.md`, τα στιγμιότυπα από `screenshots/android/`, την πολιτική απορρήτου, το Data safety (όπως γράφει το `listing.md`: μόνο τα μηνύματα του κουμπιού 💬) και την ηλικιακή διαβάθμιση.
6. **Προσοχή:** οι νέοι προσωπικοί λογαριασμοί πρέπει πρώτα να κάνουν κλειστή δοκιμή (closed testing) με τουλάχιστον 12 δοκιμαστές για 14 συνεχόμενες μέρες. Μετά ζητάς έγκριση για production. Συμφοιτητές σου είναι ιδανικοί δοκιμαστές.

Πλεονέκτημα αυτού του δρόμου: κάθε αλλαγή που ανεβαίνει στο GitHub Pages φτάνει αμέσως και στην εφαρμογή του Play, χωρίς νέα έκδοση.

## iPhone (App Store)

Η Apple θέλει την εφαρμογή χτισμένη με Xcode, που τρέχει μόνο σε Mac.

1. Γράψου στο Apple Developer Program (99 $/χρόνο).
2. Χρειάζεσαι ένα από τα δύο:
   - **Mac με Xcode** (δωρεάν από το Mac App Store), ή
   - **υπηρεσία build στο cloud** που χτίζει έργα Capacitor χωρίς δικό σου Mac, όπως το Codemagic (έχει δωρεάν μηνιαία λεπτά). Συνδέεις το GitHub και τον λογαριασμό Apple, και ανεβάζει το build στο App Store Connect.
3. Σε Mac, από τον φάκελο `store/capacitor`:
   ```
   npm install
   npm run ios
   ```
   Ανοίγει το Xcode. Διάλεξε την ομάδα σου (Signing & Capabilities), μετά **Product → Archive → Distribute App → App Store Connect**.
4. Στο App Store Connect: νέα εφαρμογή με Bundle ID `com.mariostrouthos.anatomy3d`, κείμενα από το `listing.md`, στιγμιότυπα από `screenshots/ios/`, πολιτική απορρήτου, App Privacy (όπως γράφει το `listing.md`). Μετά Submit for Review.

**Κίνδυνος απόρριψης (κανόνας 4.2):** η Apple απορρίπτει εφαρμογές που είναι απλώς μια ιστοσελίδα σε πλαίσιο. Γι' αυτό το έργο Capacitor βάζει όλη την εφαρμογή και τη βιβλιοθήκη 3D μέσα στο πακέτο, ώστε να δουλεύει χωρίς ίντερνετ. Το 3D μοντέλο, τα κουίζ και η προσομοίωση βοηθούν. Αν παρ' όλα αυτά απορριφθεί, απαντάς στον έλεγχο εξηγώντας ότι είναι εργαλείο μελέτης που δουλεύει offline. Συχνά αρκεί.

**Ενημερώσεις στο iPhone:** εδώ η εφαρμογή είναι μέσα στο πακέτο, άρα κάθε αλλαγή θέλει νέο build και νέο έλεγχο από την Apple.

## Android με Capacitor (εναλλακτικά)

Αν προτιμάς και στο Android την ίδια offline έκδοση με το iPhone, χωρίς το αποθετήριο `.github.io`: εγκατέστησε το Android Studio, και από το `store/capacitor` τρέξε `npm install` και `npm run android`. Μετά **Build → Generate Signed App Bundle**.

## Τι μπορώ να κάνω εγώ μετά

- Το `assetlinks.json` στο αποθετήριο `.github.io`, μόλις το φτιάξεις.
- Νέα στιγμιότυπα ή κείμενα και σε άλλες γλώσσες (έχουμε 11).
- Απαντήσεις σε απόρριψη από την Apple ή τη Google.

## Έκδοση Pro (αγορές μέσα στην εφαρμογή)

Δύο προϊόντα, όπως αποφάσισες (26/11/2026):

| Προϊόν | Τύπος | Τιμή | ID (ίδιο στα δύο καταστήματα) |
|---|---|---|---|
| Ετήσια συνδρομή | Αυτόματα ανανεούμενη συνδρομή, 7 μέρες δωρεάν | 24,99 € | `pro_yearly` |
| Εφάπαξ «για πάντα» | Μη αναλώσιμη αγορά (non-consumable) | 39,99 € | `pro_lifetime` |

**Τι μένει δωρεάν:** ρίζες, δερμοτόμια, μυοτόμια, όλοι οι μύες και τα νεύρα, έκφυση/κατάφυση, διαδρομή νεύρου, οστά, μεγάλο 3D. Από τα υπόλοιπα: 3 βλάβες (κερκιδικό, Α5, Ο5), 3 κλινικά περιστατικά και 10 ερωτήσεις κουίζ την ημέρα, 5 κινήσεις στο εύρος κίνησης.
**Pro:** όλες οι βλάβες, απεριόριστα περιστατικά και κουίζ, όλες οι 35 κινήσεις, φυλλάδια, ακρόαση χωρίς χέρια.
Τα όρια αλλάζουν από ένα σημείο στον κώδικα (`PRO_CFG` στο index.html).

**Η ιστοσελίδα** (GitHub Pages) μένει προς το παρόν ανοιχτή σε όλους (`webFree:true`). Όταν βγει η εφαρμογή στα καταστήματα, το αλλάζουμε σε `false` και η ιστοσελίδα δείχνει μόνο τη δωρεάν έκδοση.

### Βήματα (μετά τους λογαριασμούς developer)

1. **Google Play Console → Monetize → Products:** φτιάξε τη συνδρομή `pro_yearly` (base plan ετήσιο, 24,99 €, offer 7 μέρες δωρεάν) και το in-app product `pro_lifetime` (39,99 €). Θέλει πρώτα ενεργό «payments profile».
2. **App Store Connect → In-App Purchases / Subscriptions:** τα ίδια δύο IDs. Θέλει υπογραμμένη τη σύμβαση «Paid Apps» και τραπεζικά στοιχεία.
3. **RevenueCat** (https://www.revenuecat.com, δωρεάν για μικρά έσοδα): νέο project, σύνδεσε τα δύο καταστήματα, φτιάξε entitlement `pro` με τα δύο προϊόντα, και offering με πακέτα Annual και Lifetime.
4. Στείλε μου τα δύο δημόσια API keys της RevenueCat (Apple και Google). Τα βάζω στο `PRO_CFG` (`rcApple`, `rcGoogle`). Δεν είναι μυστικά, είναι φτιαγμένα για να μπαίνουν στην εφαρμογή.
5. Δοκιμή με λογαριασμούς δοκιμής (license testers στο Play, Sandbox στην Apple) πριν την κυκλοφορία.

Το πρόσθετο `@revenuecat/purchases-capacitor` είναι ήδη στο `store/capacitor/package.json`.
