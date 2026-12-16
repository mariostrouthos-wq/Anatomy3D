#!/usr/bin/env bash
# Ρυθμίζει το έργο Android που φτιάχνει το «npx cap add android»: εικονίδια, οθόνη έναρξης,
# αριθμός έκδοσης και υπογραφή. Τρέχει στο Codemagic (Linux) ή σε υπολογιστή με Android Studio.
# Configures the generated Android project (icons, splash, version, release signing).
# Usage: ./android-setup.sh <build-number>
# Signing: if CM_KEYSTORE_PATH is set (Codemagic keystore reference), the release build is signed with it.
set -euo pipefail
cd "$(dirname "$0")"
BUILD="${1:-1}"
VERSION="$(node -p "require('./package.json').version")"
A=android/app
cp -R resources/android-res/res/. "$A/src/main/res/"

G=$A/build.gradle
perl -pi -e "s/versionCode \d+/versionCode $BUILD/; s/versionName \"[^\"]*\"/versionName \"$VERSION\"/" "$G"
if [ -n "${CM_KEYSTORE_PATH:-}" ]; then
  # Η υπογραφή διαβάζει τα στοιχεία από το περιβάλλον του Codemagic· τίποτα μυστικό δεν γράφεται στο αποθετήριο.
  perl -0pi -e 's/    buildTypes \{\n        release \{/    signingConfigs {\n        release {\n            storeFile file(System.getenv("CM_KEYSTORE_PATH"))\n            storePassword System.getenv("CM_KEYSTORE_PASSWORD")\n            keyAlias System.getenv("CM_KEY_ALIAS")\n            keyPassword System.getenv("CM_KEY_PASSWORD")\n        }\n    }\n    buildTypes {\n        release {\n            signingConfig signingConfigs.release/' "$G"
  grep -q "signingConfig signingConfigs.release" "$G" || { echo "signing patch failed"; exit 1; }
fi
echo "Android project ready: version $VERSION ($BUILD)"
