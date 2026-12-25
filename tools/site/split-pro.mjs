/* Separates the free from the Pro texts at build time. The files in the repository stay whole.
 *
 *   node tools/site/split-pro.mjs public <folder>   in a built site (or the www/ of the store apps): keeps the texts of the free
 *                                                   items and leaves only what the lists need (titles) for the Pro ones
 *   node tools/site/split-pro.mjs packs  <folder>   writes one file per language with the Pro texts, for the server (assistant-server)
 *
 * Both runs work out the same version from the same sources; js/pro.js of the built site gets it and asks the server for that pack.
 * What a "stub" looks like (js/pro.js, stub()): an array with fewer than 3 items, or an object with x:1.
 * The lists of free items are read from the app itself (PRO_CFG in js/app.js, FREE in js/ref.js and js/clinic.js). */
import { createHash } from 'node:crypto';
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const LANGS = ['el', 'en', 'es', 'fr', 'de', 'it', 'pt', 'ru', 'tr', 'ar', 'zh'];
const die = m => { console.error('::error::split-pro: ' + m); process.exit(1); };
const src = f => readFileSync(join(root, f), 'utf8');
// Runs a data file (window.X = …) and gives back the window
const run = f => { const w = {}; w.window = w; vm.runInNewContext(src(f), w, { filename: f }); return w; };
const js = v => JSON.stringify(v).replace(/\u2028|\u2029/g, c => '\\u' + c.charCodeAt(0).toString(16)).replace(/<\/(script)/gi, '<\\/$1');
const stub = v => Array.isArray(v) ? v.length < 3 : !!v && v.x === 1;

// ---- what is free ----
const lit = (file, re) => { const m = src(file).match(re); if (!m) die(`the list of free items was not found in ${file} (${re})`); return vm.runInNewContext('(' + m[1] + ')'); };
if (!/\bwebFree:false\b/.test(src('js/app.js'))) die('webFree is not false: with everything open there is no subscription to check, do not split');
const cln = lit('js/clinic.js', /const FREE=(\{[^}]*\});/);
const FREE = {
  rhb: new Set(lit('js/app.js', /freeRhb:new Set\((\[[^\]]*\])\)/)), stx: new Set(lit('js/app.js', /freeTst:new Set\((\[[^\]]*\])\)/)),
  clx: new Set(lit('js/app.js', /freeClx:new Set\((\[[^\]]*\])\)/)), ref: new Set(lit('js/ref.js', /const FREE=new Set\((\[[^\]]*\])\);/)),
  P: new Set(cln.prob), O: new Set(cln.osce), A: new Set(cln.appr) };

// The cases (clinic, C) stay public: one of them is free every day, so everyone gets all of them in turn.
// ---- the stubs: only what the lists and the search show ----
const STUB = {
  rhb: p => ({ t: p.t, s: '', ph: p.ph.map(f => [f[0], f[1], '', f[3].map(() => ''), '', '']), x: 1 }), // title, names of the phases, number of exercises (the Pro screen shows them)
  stx: t => [t[0], t[1]],                                                               // name, what it is for
  clx: () => [], ref: e => [e[0]],
  P: p => ({ rf: p.rf, c: Object.fromEntries(Object.entries(p.c).slice(0, 3).map(([k, c]) => [k, [c[0]]])), x: 1 }), // the red flags are free for everyone
  O: o => ({ task: o.task, g: o.g.map(g => ['', g[1].map(() => '')]), x: 1 }), A: a => ({ t: a.t, use: a.use, x: 1 }) };

const sources = {}; // the same file is read once
const load = f => sources[f] ||= run(f);
const merge = (a, b) => { if (!b || typeof b !== 'object' || Array.isArray(b)) return b === undefined ? a : b; const o = { ...a }; for (const k of Object.keys(b)) o[k] = a && a[k] && typeof a[k] === 'object' && !Array.isArray(a[k]) ? merge(a[k], b[k]) : b[k]; return o; }; // as in js/clinic.js
const only = (o, keep) => Object.fromEntries(Object.entries(o || {}).filter(([k]) => keep(k)));

// ---- the packs: per language, with whatever is missing already filled in from English or Greek, as the app does ----
const text = l => ({ rhb: load(`rehab/${l}.js`).RHB_TX.p, stx: load(`tests/${l}.js`).STX.t, clx: load(`js/clinical/${l}.js`).CLX[l], cln: load(`clinic/${l}.js`).CLN_TX, ref: load(`ref/${l}.js`).REF_TX.E || {} });
const YT = load('rehab/yt.js').RHB_YT, VM = load('rehab/vidmap.js').RHB_VM;
const alias = C => k => typeof C[k] === 'string' ? C[C[k]] : C[k];
function pack(l) {
  const t = text(l), en = text('en'), el = text('el'), c = l === 'el' || l === 'en' ? t.cln : merge(en.cln, t.cln), paid = k => id => !FREE[k].has(id), cx = alias(t.clx);
  const d = {
    rhb: only({ ...el.rhb, ...en.rhb, ...t.rhb }, paid('rhb')), yt: only(YT, paid('rhb')), vm: only(VM, paid('rhb')),
    stx: only(t.stx, paid('stx')), clx: Object.fromEntries(Object.keys(t.clx).filter(paid('clx')).map(k => [k, cx(k)])),
    cln: Object.fromEntries(['P', 'O', 'A'].map(k => [k, only(c[k], paid(k))])), ref: only({ ...en.ref, ...t.ref }, paid('ref')) };
  for (const [k, o] of Object.entries({ ...d, ...d.cln, cln: {}, yt: {}, vm: {} })) for (const [id, v] of Object.entries(o)) if (!v || stub(v)) die(`${l}: ${k} ${id} looks like a stub in the sources`);
  return d;
}
const packs = Object.fromEntries(LANGS.map(l => [l, JSON.stringify(pack(l))]));
const version = createHash('sha256').update(LANGS.map(l => packs[l]).join('\n')).digest('hex').slice(0, 12);

const [, , mode, out] = process.argv;
if (!out || !['public', 'packs'].includes(mode)) die('usage: split-pro.mjs public|packs <folder>');
if (mode === 'packs') {
  rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
  for (const l of LANGS) writeFileSync(join(out, l + '.json'), `{"v":"${version}","l":"${l}","d":${packs[l]}}`);
  writeFileSync(join(out, 'v.json'), JSON.stringify({ v: version }));
  console.log(`Pro packs ${version}: ${LANGS.map(l => l + ' ' + Math.round(Buffer.byteLength(packs[l]) / 1024) + ' KB').join(', ')}`);
} else {
  const put = (f, s) => writeFileSync(join(out, f), '/* Free part; the Pro texts come from the server (tools/site/split-pro.mjs) */\n' + s + '\n');
  const cut = (o, k) => Object.fromEntries(Object.entries(o).map(([id, v]) => [id, FREE[k].has(id) ? v : STUB[k](v)]));
  for (const l of LANGS) {
    const R = load(`rehab/${l}.js`).RHB_TX, S = load(`tests/${l}.js`).STX, C = load(`js/clinical/${l}.js`).CLX[l], N = load(`clinic/${l}.js`).CLN_TX, F = load(`ref/${l}.js`).REF_TX;
    put(`rehab/${l}.js`, `window.RHB_TX=${js({ ...R, p: cut(R.p, 'rhb') })};`);
    put(`tests/${l}.js`, `window.STX=${js({ ...S, t: cut(S.t, 'stx') })};`);
    put(`js/clinical/${l}.js`, `(window.CLX=window.CLX||{})[${js(l)}]=${js(Object.fromEntries(Object.keys(C).map(k => [k, FREE.clx.has(k) ? alias(C)(k) : []])))};`);
    // a language may have only some of the clinic texts (the rest come from English): the stub is made from the complete one
    const full = l === 'el' || l === 'en' ? N : merge(load('clinic/en.js').CLN_TX, N);
    put(`clinic/${l}.js`, `window.CLN_TX=${js({ ...N, ...Object.fromEntries(['P', 'O', 'A'].map(k => [k, cut(full[k], k)])) })};`);
    put(`ref/${l}.js`, `window.REF_TX=${js({ ...F, E: cut(F.E || {}, 'ref') })};`);
  }
  put('rehab/yt.js', `window.RHB_YT=${js(only(YT, id => FREE.rhb.has(id)))};`);
  put('rehab/vidmap.js', `window.RHB_VM=${js(only(VM, id => FREE.rhb.has(id)))};`);
  const p = join(out, 'js/pro.js'), s = readFileSync(p, 'utf8'), n = s.replace("const PROV='';", `const PROV='${version}';`);
  if (s === n) die("js/pro.js has no line const PROV='';"); writeFileSync(p, n);

  // ---- check: no Pro sentence is left in any file that goes out ----
  const strings = (v, f) => { if (typeof v === 'string') f(v); else if (v && typeof v === 'object') Object.values(v).forEach(x => strings(x, f)); };
  const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
  const files = walk(out).filter(f => /\.(js|mjs|json|html|txt|md|py|css)$/.test(f) && !/[\\/]js[\\/]vendor[\\/]/.test(f)).map(f => [relative(out, f), readFileSync(f, 'utf8')]);
  const free = new Set(), bad = new Map();
  for (const l of LANGS) { const t = text(l); // sentences that a free item or the interface also has, or that a stub shows on purpose
    strings([{ ...load(`rehab/${l}.js`).RHB_TX, p: 0 }, { ...load(`tests/${l}.js`).STX, t: 0 }, t.cln.ui, { ...load(`ref/${l}.js`).REF_TX, E: 0 }], x => free.add(x));
    for (const k of ['rhb', 'stx', 'clx', 'ref']) for (const [id, v] of Object.entries(t[k])) strings(FREE[k].has(id) ? v : STUB[k](v), x => free.add(x));
    for (const k of ['P', 'O', 'A']) for (const [id, v] of Object.entries(t.cln[k] || {})) strings(FREE[k].has(id) ? v : STUB[k]({ rf: [], c: {}, g: [], ...v }), x => free.add(x)); }
  // 40-character windows of every public file, in a set: a search for each of the ~200.000 sentences would take minutes
  const W = 40, paid = new Map();
  for (const l of LANGS) strings(JSON.parse(packs[l]), x => { if (x.length >= W && !free.has(x)) paid.set(js(x).slice(1, 1 + W), x); });
  for (const [f, s] of files) for (let i = 0; i + W <= s.length; i++) { const k = s.slice(i, i + W); if (paid.has(k)) { const x = paid.get(k); if (s.startsWith(js(x).slice(1, -1), i)) { if (!bad.has(f)) bad.set(f, new Set()); bad.get(f).add(x); } } }
  // A few stock phrases are shared with free tools and titles, e.g. «Biceps, brachioradialis and triceps reflexes». Today at most 4 in one file.
  const SHARED = 6, wrong = [...bad].filter(([, x]) => x.size > SHARED);
  for (const [f, x] of wrong.slice(0, 20)) console.error(`  ${f}: ${x.size}, e.g. ${[...x].slice(0, 3).map(t => t.slice(0, 90)).join(' / ')}`);
  if (wrong.length) die('Pro texts are still in public files');
  console.log(`Pro texts removed (pack ${version}, ${paid.size} sentences checked in ${files.length} files, at most ${Math.max(0, ...[...bad.values()].map(x => x.size))} shared phrases in one file)`);
}
