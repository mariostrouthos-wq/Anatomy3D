#!/usr/bin/env bash
# Ρυθμίζει το έργο iOS που φτιάχνει το «npx cap add ios»: εικονίδιο, οθόνη έναρξης,
# μόνο iPhone, άδειες μικροφώνου, αριθμός έκδοσης. Τρέχει στο Codemagic (macOS).
# Configures the generated iOS project (icon, splash, iPhone only, plist keys, version).
# Usage: ./ios-setup.sh <build-number>
set -euo pipefail
cd "$(dirname "$0")"
BUILD="${1:-1}"
VERSION="$(node -p "require('./package.json').version")"
APP=ios/App/App
PBX=ios/App/App.xcodeproj/project.pbxproj
PL=$APP/Info.plist

cp resources/icon-1024.png "$APP/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png"
for f in splash-2732x2732.png splash-2732x2732-1.png splash-2732x2732-2.png; do
  cp resources/splash-2732.png "$APP/Assets.xcassets/Splash.imageset/$f"
done

# Μόνο iPhone: αλλιώς η Apple ζητά και στιγμιότυπα iPad. Στο iPad η εφαρμογή ανοίγει σε λειτουργία iPhone.
perl -pi -e 's/TARGETED_DEVICE_FAMILY = "1,2";/TARGETED_DEVICE_FAMILY = 1;/g' "$PBX"
perl -pi -e "s/CURRENT_PROJECT_VERSION = [^;]*;/CURRENT_PROJECT_VERSION = $BUILD;/g; s/MARKETING_VERSION = [^;]*;/MARKETING_VERSION = $VERSION;/g" "$PBX"

pset() { /usr/libexec/PlistBuddy -c "Delete :$1" "$PL" >/dev/null 2>&1 || true; /usr/libexec/PlistBuddy -c "Add :$1 $2 $3" "$PL"; }
pset CFBundleDisplayName string "Anatomy 3D"
pset ITSAppUsesNonExemptEncryption bool false
pset NSMicrophoneUsageDescription string "Το μικρόφωνο χρησιμοποιείται μόνο όταν πατάς 🎤 για να κάνεις ερώτηση με τη φωνή σου. / The microphone is used only when you tap 🎤 to ask a question by voice."
pset NSSpeechRecognitionUsageDescription string "Η αναγνώριση ομιλίας μετατρέπει τη φωνητική σου ερώτηση σε κείμενο. / Speech recognition turns your spoken question into text."
pset UIStatusBarStyle string UIStatusBarStyleLightContent
# Γλώσσες της εφαρμογής: αυτές δείχνει το App Store στο «Languages»
/usr/libexec/PlistBuddy -c "Delete :CFBundleLocalizations" "$PL" >/dev/null 2>&1 || true
/usr/libexec/PlistBuddy -c "Add :CFBundleLocalizations array" "$PL"
for l in en el es fr de it pt-BR ru tr ar zh-Hans; do
  /usr/libexec/PlistBuddy -c "Add :CFBundleLocalizations: string $l" "$PL"
done

echo "iOS project ready: version $VERSION ($BUILD)"
