#!/usr/bin/env bash
# Collects the files of the website into a folder, exactly as they go to Cloudflare Pages.
# Usage: tools/site/build-site.sh <output folder>
# A new top-level file or folder must be listed below as public or private; otherwise the
# script stops, so that nothing is published or left out by accident.
set -euo pipefail

out=${1:?usage: build-site.sh <output folder>}
cd "$(dirname "$0")/../.."
if [ -e "$out" ] && [ -n "$(ls -A "$out")" ]; then
  echo "::error::Output folder is not empty: $out"; exit 1
fi
mkdir -p "$out"

public=()
unknown=()
while IFS= read -r entry; do
  case "$entry" in
    clinic|css|fonts|i18n|icons|js|ref|rehab|tests|vhp) public+=("$entry") ;;
    *.html|sw.js|manifest.webmanifest|LICENSE|.nojekyll) public+=("$entry") ;;
    anatomy2.bin|anatomy2.json|ao2.bin|extra.bin|extra.json|organs.bin|organs.json) public+=("$entry") ;;
    .github|.gitignore|README.md|assistant-server|codemagic.yaml|program|store|tools) ;;
    *) unknown+=("$entry") ;;
  esac
done < <(git ls-files | cut -d/ -f1 | sort -u)

if [ ${#unknown[@]} -gt 0 ]; then
  echo "::error::Not listed as public or private in tools/site/build-site.sh: ${unknown[*]}"
  exit 1
fi

# Not the source texts (ref/src, i18n/src) and scripts: the app does not load them, and ref/src holds all the Pro texts
git ls-files -z -- "${public[@]}" ':!:ref/src' ':!:i18n/src' ':!:*.py' | xargs -0 cp --parents -t "$out"

for f in index.html sw.js manifest.webmanifest js/app.js css/app.css anatomy2.bin anatomy2.json; do
  [ -s "$out/$f" ] || { echo "::error::Missing or empty: $f"; exit 1; }
done
# Cloudflare Pages refuses files over 25 MiB.
big=$(find "$out" -type f -size +25600k)
[ -z "$big" ] || { echo "::error::Over 25 MiB: $big"; exit 1; }

# The Pro texts leave the public files; subscribers get them from the server (assistant-server, POST /pro)
node tools/site/split-pro.mjs public "$out"

node tools/site/headers.mjs "$out"

version=$(sed -n "s/^const VERSION = '\(.*\)';.*/\1/p" "$out/sw.js")
[ -n "$version" ] || { echo "::error::No VERSION in sw.js"; exit 1; }
# The offline copy needs one number everywhere: VERSION and AV in sw.js, ?v= in index.html.
av=$(sed -n "s/^const AV = '\(.*\)';.*/\1/p" "$out/sw.js")
page=$(grep -oE 'js/app\.js\?v=[0-9]+' "$out/index.html" | sed 's/.*=//' | sort -u | tr '\n' ' ' || true)
if [ "$version" != "anatomy3d-v$av" ] || [ "$page" != "$av " ]; then
  echo "::error::Version numbers differ: VERSION $version, AV $av (sw.js), js/app.js?v=$page(index.html)"; exit 1
fi
echo "$version: $(find "$out" -type f | wc -l) files, $(du -sh "$out" | cut -f1)"
