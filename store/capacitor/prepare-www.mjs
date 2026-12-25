// Αντιγράφει την εφαρμογή στο www/ για το Capacitor, με τη βιβλιοθήκη 3D μέσα στο πακέτο
// (χωρίς CDN), ώστε η εφαρμογή του καταστήματος να δουλεύει εντελώς χωρίς ίντερνετ.
// Copies the web app into www/ for Capacitor and bundles three.js locally (no CDN).
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const app = join(here, '..', '..');
const www = join(here, 'www');
const nm = join(here, 'node_modules');
if (!existsSync(join(nm, 'three'))) { console.error('Τρέξε πρώτα: npm install'); process.exit(1); }

rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
const files = ['index.html', 'manifest.webmanifest', 'privacy.html', 's.html',
  'anatomy2.json', 'anatomy2.bin', 'organs.json', 'organs.bin', 'extra.json', 'extra.bin', 'ao2.bin'];
for (const f of files) cpSync(join(app, f), join(www, f));
for (const d of ['i18n', 'icons', 'css', 'js', 'rehab', 'tests', 'vhp', 'ref', 'clinic']) cpSync(join(app, d), join(www, d), { recursive: true, filter: s => !s.includes(join('i18n', 'src')) && !s.endsWith('.py') });

const vend = {
  'three.module.js': 'three/build/three.module.js',
  'three.core.js': 'three/build/three.core.js',
  'addons/controls/OrbitControls.js': 'three/examples/jsm/controls/OrbitControls.js',
  'addons/renderers/CSS2DRenderer.js': 'three/examples/jsm/renderers/CSS2DRenderer.js',
  'addons/environments/RoomEnvironment.js': 'three/examples/jsm/environments/RoomEnvironment.js',
  'addons/libs/meshopt_decoder.module.js': 'three/examples/jsm/libs/meshopt_decoder.module.js',
  'three-mesh-bvh.module.js': 'three-mesh-bvh/build/index.module.js',
};
for (const [to, from] of Object.entries(vend)) {
  const src = join(nm, from);
  if (!existsSync(src)) continue; // three.core.js υπάρχει μόνο σε νεότερες εκδόσεις
  mkdirSync(dirname(join(www, 'vendor', to)), { recursive: true });
  cpSync(src, join(www, 'vendor', to));
}

let html = readFileSync(join(www, 'index.html'), 'utf8');
const map = { imports: { three: './vendor/three.module.js', 'three/addons/': './vendor/addons/', 'three-mesh-bvh': './vendor/three-mesh-bvh.module.js' } };
const before = html;
html = html.replace(/<script type="importmap">[\s\S]*?<\/script>/, `<script type="importmap">${JSON.stringify(map)}</script>`);
if (html === before) { console.error('Δεν βρέθηκε το importmap στο index.html'); process.exit(1); }
// και τα modulepreload στα τοπικά αρχεία, αλλιώς η εφαρμογή κατεβάζει άσκοπα το three.js από το διαδίκτυο
for (const [to, from] of Object.entries(vend)) html = html.replace(new RegExp(`https://cdn\\.jsdelivr\\.net/npm/${from.replace(/^([^/]+)\//, '$1@[\\d.]+/').replace(/\.js$/, '\\.js')}`, 'g'), './vendor/' + to);
if (html.includes('cdn.jsdelivr.net')) { console.error('Έμεινε σύνδεσμος προς το CDN στο index.html'); process.exit(1); }
writeFileSync(join(www, 'index.html'), html);
console.log('Έτοιμο: www/ με', files.length, 'αρχεία, i18n, icons και vendor/three.js');
