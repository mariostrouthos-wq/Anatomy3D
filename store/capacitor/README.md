# Capacitor wrapper

```
npm install
npm run android   # Android Studio
npm run ios       # Xcode (Mac)
```

`prepare-www.mjs` copies the web app from the repo root into `www/` and swaps the CDN import map for local copies of three.js 0.170.0 and three-mesh-bvh 0.8.3, so the store app works fully offline. Re-run it (the npm scripts do) after every change to the app. `www/`, `android/` and `ios/` are generated and not committed.

Οδηγίες στα ελληνικά: `../STORE.md`.
