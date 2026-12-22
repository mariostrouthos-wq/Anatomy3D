// Ρυθμίζει το έργο Android που φτιάχνει το «npx cap add android»: αριθμός έκδοσης και εικονίδιο.
// Τρέχει μετά το «npx cap sync android».
// Configures the generated Android project: versionCode/versionName and launcher icon.
// Usage: node android-setup.mjs [build-number]
import { readFileSync, writeFileSync, existsSync, readdirSync, cpSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const here = dirname(fileURLToPath(import.meta.url)), and = join(here, 'android');
if (!existsSync(and)) { console.error('Τρέξε πρώτα: npx cap add android'); process.exit(1); }
// Το Play θέλει κάθε versionCode μεγαλύτερο από το προηγούμενο· οι πρώτες εκδόσεις ανέβηκαν ως 1-3, άρα +100.
// Play needs an increasing versionCode; early uploads used 1-3, so offset the Codemagic build number by 100.
const build = 100 + (parseInt(process.argv[2] || '1', 10) || 1), version = JSON.parse(readFileSync(join(here, 'package.json'), 'utf8')).version;
const edit = (f, fn) => { const p = join(and, f), s = readFileSync(p, 'utf8'), o = fn(s); if (o !== s) writeFileSync(p, o); };

edit('app/build.gradle', s => s.replace(/versionCode \d+/, `versionCode ${build}`).replace(/versionName "[^"]*"/, `versionName "${version}"`));
// εικονίδιο: το ίδιο PNG σε όλες τις πυκνότητες (το Android το κλιμακώνει)
const res = join(and, 'app/src/main/res'), icon = join(here, '..', '..', 'icons', 'icon-512.png');
for (const d of readdirSync(res).filter(d => d.startsWith('mipmap-') && !d.includes('anydpi')))
  for (const f of ['ic_launcher.png', 'ic_launcher_round.png', 'ic_launcher_foreground.png']) if (existsSync(join(res, d, f))) cpSync(icon, join(res, d, f));
console.log(`Android project ready: version ${version} (${build})`);
