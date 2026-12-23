# 3D Anatomy Ultimate στο Google Play και στο App Store

Αυτός ο φάκελος έχει ό,τι μπορεί να ετοιμαστεί χωρίς τους δικούς σου λογαριασμούς. Τα βήματα που μένουν θέλουν εσένα, γιατί απαιτούν πληρωμή, ταυτοποίηση και υπογραφή με το δικό σου όνομα.

## Τι είναι ήδη έτοιμο

| Αρχείο | Τι είναι |
|---|---|
| `listing.md` | Τίτλος, σύντομη και πλήρης περιγραφή, λέξεις-κλειδιά, κατηγορία (ελληνικά και αγγλικά) |
| `screenshots/` | Στιγμιότυπα: `ios/` 1290×2796 (iPhone 6.9"), `android/` 1080×1920, σε ελληνικά και αγγλικά |
| `../privacy.html` | Πολιτική απορρήτου (ελληνικά και αγγλικά). Διεύθυνση: https://anatomy3d-ultimate.pages.dev/privacy.html |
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
- Και τα δύο καταστήματα ρωτούν αν είσαι «έμπορος» (trader, κανόνας της ΕΕ για τις ψηφιακές υπηρεσίες). **Επειδή η εφαρμογή πουλά την έκδοση Pro, απαντάς «Ναι».** Τότε τα καταστήματα δείχνουν στους χρήστες της ΕΕ το όνομα, μια διεύθυνση, ένα τηλέφωνο και ένα email επικοινωνίας. Αν δεν θέλεις να φαίνεται το σπίτι σου, μπορείς να δώσεις διεύθυνση γραφείου ή θυρίδα (P.O. Box), εφόσον είναι διεύθυνση όπου σε βρίσκουν.
- Και τα δύο κρατούν προμήθεια από κάθε αγορά: **15%** αντί για 30%, αν γραφτείς στα προγράμματα για μικρούς developers (βλ. «Έκδοση Pro», βήματα 3 και 6).

## Android (Google Play)

> **Σημαντικό, από τότε που έχουμε έκδοση Pro:** η Google επιτρέπει πωλήσεις μέσα στην εφαρμογή μόνο μέσω Google Play Billing, και το πρόσθετο αγορών (RevenueCat) δουλεύει μόνο στην έκδοση Capacitor. Γι' αυτό **για το Play χρησιμοποίησε το «Android με Capacitor» πιο κάτω.** Ο δρόμος με το PWABuilder που ακολουθεί κάνει μόνο για δωρεάν εφαρμογή χωρίς αγορές και τον κρατάμε ως σημείωση.

Δρόμος PWABuilder (μόνο χωρίς αγορές):

1. Άνοιξε λογαριασμό στο Google Play Console (25 $).
2. Πήγαινε στο https://www.pwabuilder.com, γράψε `https://anatomy3d-ultimate.pages.dev/` και πάτα Start. Θα δει το manifest, τα εικονίδια και τα στιγμιότυπα.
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

## Android με Capacitor (ο δρόμος για το Play)

Η ίδια offline έκδοση με το iPhone, με τις αγορές Pro. Δεν χρειάζεται το αποθετήριο `.github.io`.

1. Εγκατέστησε το Android Studio (Windows, Mac ή Linux) και το Node.js.
2. Από τον φάκελο `store/capacitor`: `npm install` και μετά `npm run android`. Ανοίγει το Android Studio.
3. **Build → Generate Signed App Bundle**, φτιάξε νέο κλειδί υπογραφής και **φύλαξέ το σε ασφαλές μέρος** (χωρίς αυτό δεν βγαίνει ενημέρωση).
4. Ανέβασε το `.aab` στο Play Console και συνέχισε από το βήμα 5 της προηγούμενης ενότητας (κείμενα, Data safety, κλειστή δοκιμή με 12 δοκιμαστές για 14 μέρες).

Κάθε αλλαγή στην εφαρμογή θέλει νέο build (`npm run android` ξανά) και νέα ανάρτηση, όπως και στο iPhone.

## Τι μπορώ να κάνω εγώ μετά

- Το `assetlinks.json` στο αποθετήριο `.github.io`, μόλις το φτιάξεις.
- Νέα στιγμιότυπα ή κείμενα και σε άλλες γλώσσες (έχουμε 11).
- Απαντήσεις σε απόρριψη από την Apple ή τη Google.

## Έκδοση Pro (αγορές μέσα στην εφαρμογή)

Η εφαρμογή κατεβαίνει δωρεάν. Η έκδοση Pro ξεκλειδώνει με αγορά μέσα στην εφαρμογή (απόφαση 28/11/2026).

| Προϊόν | Τύπος | Τιμή | Product ID (ίδιο στα δύο καταστήματα) |
|---|---|---|---|
| Ετήσια συνδρομή | Αυτόματα ανανεούμενη συνδρομή, 7 μέρες δωρεάν δοκιμή | 19,99 € | `pro_yearly` |
| Εφάπαξ «για πάντα» | Μη αναλώσιμη αγορά (non-consumable) | 49,99 € | `pro_lifetime` |

RevenueCat: entitlement `pro`, offering `default` με τα πακέτα **Annual** (`pro_yearly`) και **Lifetime** (`pro_lifetime`).

### Τι είναι δωρεάν και τι Pro

**Δωρεάν για πάντα (όλη η ανατομία):** το 3D μοντέλο, όλοι οι μύες, τα νεύρα, οι ρίζες, τα οστά, οι σύνδεσμοι, τα όργανα, οι χάρτες (δερμοτόμια, μυοτόμια, αντανακλαστικά), το εύρος κίνησης, η έκφυση/κατάφυση και η διαδρομή νεύρου.

**Pro (κλινική και μελέτη)**, με ένα δωρεάν «δείγμα» από το καθένα ώστε ο χρήστης να δει τι παίρνει:

| Λειτουργία | Δωρεάν δείγμα | Pro |
|---|---|---|
| 🏋️ Αποκατάσταση | 3 πρωτόκολλα (αυχεναλγία, οσφυαλγία, διάστρεμμα ποδοκνημικής) | και τα 123 |
| 🧪 Κλινικά τεστ | 6 (Spurling, SLR, Lachman, Neer, Phalen, Thompson) | και τα 62 |
| 🧭 Εντοπισμός βλάβης | η πιο πιθανή βλάβη | όλη η λίστα και το επόμενο τεστ |
| 🩺 Εξάσκηση | 3 βλάβες, 3 περιστατικά και 10 ερωτήσεις κουίζ την ημέρα | απεριόριστα, και ακρόαση χωρίς χέρια |
| 🤖 Βοηθός | απαντήσεις από την εφαρμογή + 3 online ερωτήσεις τον μήνα | 30 online ερωτήσεις τον μήνα |

Όλα αλλάζουν από ένα σημείο: `PRO_CFG` στο `js/app.js` (ενότητα «13θ»). Το όριο του βοηθού είναι στον server (`FREE_MONTHLY`, `PRO_MONTHLY` στο `assistant-server/wrangler.toml`).

Το paywall ανοίγει όταν πατάς κάτι κλειδωμένο (🔒), από το κουμπί **PRO** δίπλα στο BETA και από **☰ Περισσότερα → 💎 Έκδοση Pro**. Δείχνει τι περιέχει το Pro, τι μένει δωρεάν, τις δύο τιμές, «Επαναφορά αγορών», τους όρους της συνδρομής και συνδέσμους για Όρους χρήσης και Απόρρητο (η Apple τα ζητά). Είναι μεταφρασμένο και στις 11 γλώσσες.

### Η ιστοσελίδα (Cloudflare Pages: https://anatomy3d-ultimate.pages.dev)

- **Ως τον Δεκέμβριο 2026** η ιστοσελίδα ήταν ανοιχτή σε όλους (`webFree:true`).
- **Από την έκδοση 114** (`webFree:false`): ίδια δωρεάν έκδοση με το κινητό, και το Pro πωλείται με κάρτα (Viva / Revolut), μία πληρωμή, στον server του Fit&NutriPlans (`server/src/a3d.js`, `PRO_CFG.pay`). Οι εφαρμογές κινητού συνεχίζουν με RevenueCat.
- Μια αγορά στο κινητό δεν ξεκλειδώνει την ιστοσελίδα, ούτε το αντίστροφο.
- Για δοκιμή: πρόσθεσε `?free=1` στη διεύθυνση και βλέπεις τη δωρεάν έκδοση ακόμα και τώρα.

### Τι κάνεις εσύ, με τη σειρά

**1. Λογαριασμοί developer.** Google Play Console (25 $) και Apple Developer Program (99 $/χρόνο), όπως στην αρχή του οδηγού.

**2. Δήλωση «έμπορος» (trader): Ναι.**
- Play Console → **Settings → Developer account → Account details → Trader status**.
- App Store Connect → **Business → Digital Services Act** (ή Agreements, Tax, and Banking → Compliance).
- Δίνεις διεύθυνση, τηλέφωνο και email που θα φαίνονται στους χρήστες της ΕΕ. Η Apple και η Google τα επαληθεύουν (συνήθως με κωδικό).

**3. Συμφωνίες, τράπεζα, φόροι.**
- **Apple:** App Store Connect → **Business** (παλιότερα «Agreements, Tax, and Banking») → υπέγραψε τη **Paid Apps Agreement**, πρόσθεσε **τραπεζικό λογαριασμό** (IBAN) και συμπλήρωσε τη **φορολογική φόρμα των ΗΠΑ W-8BEN** (για ιδιώτη εκτός ΗΠΑ· βάζεις τον ΑΦΜ σου και δηλώνεις Κύπρο για τη σύμβαση αποφυγής διπλής φορολογίας). Χωρίς ενεργή Paid Apps Agreement δεν εμφανίζονται οι αγορές, ούτε στη δοκιμή.
- **Google:** Play Console → **Settings → Payments profile**: δημιούργησε προφίλ πληρωμών, πρόσθεσε τράπεζα και φορολογικά στοιχεία.
- Τον ΦΠΑ των πωλήσεων στην ΕΕ τον εισπράττουν και τον αποδίδουν τα ίδια τα καταστήματα. Τα έσοδα όμως τα δηλώνεις εσύ στη φορολογική σου δήλωση· ρώτα λογιστή αν χρειάζεσαι εγγραφή ως αυτοαπασχολούμενος.

**4. Τα προϊόντα στα καταστήματα** (θέλουν πρώτα ανεβασμένο ένα build με το πρόσθετο αγορών, έστω σε εσωτερική δοκιμή):
- **App Store Connect → η εφαρμογή → Monetization → Subscriptions:** φτιάξε Subscription Group με όνομα `Pro`, και μέσα συνδρομή με Product ID `pro_yearly`, διάρκεια 1 year, τιμή 19,99 €, **Introductory Offer: Free, 1 week**. Μετά **In-App Purchases → +**, τύπος **Non-Consumable**, Product ID `pro_lifetime`, τιμή 49,99 €. Σε καθένα βάλε όνομα και περιγραφή (ελληνικά και αγγλικά) και ένα στιγμιότυπο του paywall για τον έλεγχο.
- **Play Console → η εφαρμογή → Monetize with Play → Products:**
  - **Subscriptions → Create subscription:** Product ID `pro_yearly`, base plan ID `yearly`, αυτόματη ανανέωση κάθε 1 χρόνο, 19,99 €. Πρόσθεσε **offer** με ID `trial7`: free trial 7 ημερών, για νέους πελάτες.
  - **In-app products → Create product:** Product ID `pro_lifetime`, 49,99 €.
  - Ενεργοποίησε (Activate) και τα δύο.

**5. RevenueCat** (https://www.revenuecat.com, δωρεάν ως 2.500 $ έσοδα τον μήνα):
- Νέο project «3D Anatomy Ultimate». Πρόσθεσε δύο apps: **App Store** (Bundle ID `com.mariostrouthos.anatomy3d`, με το In-App Purchase Key από το App Store Connect → Users and Access → Integrations) και **Play Store** (package `com.mariostrouthos.anatomy3d`, με το JSON κλειδί service account από το Google Cloud, όπως δείχνει ο οδηγός της RevenueCat).
- **Products:** εισήγαγε τα `pro_yearly` και `pro_lifetime` και από τα δύο καταστήματα.
- **Entitlements → New:** identifier `pro`, και σύνδεσε σε αυτό και τα τέσσερα προϊόντα.
- **Offerings → New:** identifier `default` (Current), πακέτα **Annual** → `pro_yearly` και **Lifetime** → `pro_lifetime`.
- **API keys:** αντέγραψε τα δύο **public** κλειδιά: της Apple (αρχίζει με `appl_`) και της Google (αρχίζει με `goog_`). **Στείλε μου τα δύο αυτά κλειδιά** και τα βάζω στο `PRO_CFG` (`rcApple`, `rcGoogle`). Δεν είναι μυστικά· είναι φτιαγμένα για να μπαίνουν μέσα στην εφαρμογή. **Μη μου στείλεις** τα secret κλειδιά (`sk_…`) ή το JSON του service account.

**6. Προμήθεια 15% αντί για 30%.**
- **Apple App Store Small Business Program:** κάνε αίτηση στο https://developer.apple.com/app-store/small-business-program/ αφού υπογράψεις την Paid Apps Agreement. Ισχύει από τον επόμενο μήνα μετά την έγκριση, για έσοδα ως 1 εκατ. $ τον χρόνο.
- **Google:** οι συνδρομές έχουν ήδη 15%. Για την εφάπαξ αγορά, γράψου στο **15% service fee tier**: Play Console → **Settings → Developer account → Account groups** (φτιάχνεις account group, ακόμα κι αν έχεις έναν μόνο λογαριασμό).

**7. Δοκιμή πριν την κυκλοφορία.**
- **Apple:** App Store Connect → Users and Access → **Sandbox** → φτιάξε δοκιμαστικό λογαριασμό. Στο iPhone: Ρυθμίσεις → App Store → Sandbox Account. Οι αγορές δεν χρεώνονται και η ετήσια συνδρομή ανανεώνεται κάθε λίγα λεπτά.
- **Google:** Play Console → Settings → **License testing** → πρόσθεσε το Gmail σου. Εγκατέστησε την εφαρμογή από την εσωτερική ή κλειστή δοκιμή.
- Έλεγξε: αγορά ετήσιας, αγορά εφάπαξ, «Επαναφορά αγορών» μετά από απεγκατάσταση, και ότι τα 🔒 φεύγουν.

**8. Κυκλοφορία.** Στείλε μου τους συνδέσμους της εφαρμογής στα δύο καταστήματα. Βάζω τα `PRO_CFG.ios` / `PRO_CFG.play`, αλλάζω την ιστοσελίδα σε `webFree:false` και ενημερώνω το κείμενο του καταστήματος («Περιέχει αγορές εντός εφαρμογής»).

Το πρόσθετο `@revenuecat/purchases-capacitor` είναι ήδη στο `store/capacitor/package.json`, και το `prepare-www.mjs` αντιγράφει πλέον και τους φακέλους `css/`, `js/`, `rehab/`, `tests/` (χωρίς αυτούς το build του καταστήματος θα άνοιγε κενό).
