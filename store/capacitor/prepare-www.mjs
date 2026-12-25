// Αντιγράφει την εφαρμογή στο www/ για το Capacitor. Όλα τα αρχεία (και η βιβλιοθήκη 3D και οι γραμματοσειρές)
// είναι μέσα στο αποθετήριο, ώστε η εφαρμογή του καταστήματος να δουλεύει εντελώς χωρίς ίντερνετ.
// Copies the web app into www/ for Capacitor. Everything it loads is in the repository (no CDN).
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, rmSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const app = join(here, '..', '..');
const www = join(here, 'www');

rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
const files = ['index.html', 'manifest.webmanifest', 'privacy.html', 's.html',
  'anatomy2.json', 'anatomy2.bin', 'organs.json', 'organs.bin', 'extra.json', 'extra.bin', 'ao2.bin'];
for (const f of files) cpSync(join(app, f), join(www, f));
for (const d of ['i18n', 'icons', 'css', 'js', 'rehab', 'tests', 'vhp', 'ref', 'clinic', 'fonts']) cpSync(join(app, d), join(www, d), { recursive: true, filter: s => !s.includes(join('i18n', 'src')) && !s.includes(join('ref', 'src')) && !s.endsWith('.py') });

// Τα κείμενα Pro βγαίνουν και από την εφαρμογή του καταστήματος: τα κατεβάζει μία φορά όποιος έχει συνδρομή (js/pro.js)
execFileSync(process.execPath, [join(app, 'tools', 'site', 'split-pro.mjs'), 'public', www], { stdio: 'inherit' });

const html = readFileSync(join(www, 'index.html'), 'utf8');
const far = html.match(/<(?:script|link)\b[^>]*(?:src|href)="https?:[^>]*>/) || html.match(/"imports":\{[^}]*https?:[^}]*\}/);
if (far) { console.error('Το index.html φορτώνει αρχείο από το διαδίκτυο:', far[0]); process.exit(1); }
console.log('Έτοιμο: www/ με', files.length, 'αρχεία και οι φάκελοι');
