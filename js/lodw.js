/* Απλοποιημένα τρίγωνα (LOD) για μακρινή θέα: τρέχει στο παρασκήνιο ώστε να μην κολλάει η εφαρμογή.
   Κρατά τις ίδιες κορυφές (θέση, χρώμα, ίνες κ.λπ.)· αλλάζει μόνο ποια τρίγωνα σχεδιάζονται.
   meshoptimizer (MIT, © Arseny Kapoulkine) στο vendor/meshopt_simplifier.js. */
importScripts('vendor/meshopt_simplifier.js?v=1');
self.onmessage = async e => {
  const {id, pos, idx, groups, err, permissive} = e.data;
  try {
    await MeshoptSimplifier.ready;
    const flags = permissive ? ['ErrorAbsolute', 'Permissive'] : ['ErrorAbsolute'];
    const G = groups && groups.length ? groups : new Uint32Array([0, idx.length]);
    const n = G.length / 2, R = new Uint32Array(n * 2), parts = []; let tot = 0;
    for (let g = 0; g < n; g++) {
      const s = G[2 * g], c = G[2 * g + 1];
      if (c < 3) { R[2 * g] = tot; R[2 * g + 1] = 0; continue; }
      let a = 4294967295, b = 0;
      for (let i = s; i < s + c; i++) { const v = idx[i]; if (v < a) a = v; if (v > b) b = v; }
      const sub = new Uint32Array(c); for (let i = 0; i < c; i++) sub[i] = idx[s + i] - a;
      // μικρά κομμάτια μένουν όπως είναι (δεν κερδίζουμε τίποτα και κρατάμε τη μορφή τους)
      let out = sub;
      if (c >= 300 && !(err.length && err[g] === 0)) { const r = MeshoptSimplifier.simplify(sub, pos.subarray(3 * a, 3 * (b + 1)), 3, 0, err.length ? err[g] : err, err.length && err[g] > 0.0002 ? ['ErrorAbsolute'] : flags); if (r[0].length >= 3) out = r[0]; }
      const o = new Uint32Array(out.length); for (let i = 0; i < out.length; i++) o[i] = out[i] + a;
      R[2 * g] = tot; R[2 * g + 1] = o.length; tot += o.length; parts.push(o);
    }
    const I = new Uint32Array(tot); let p = 0; for (const o of parts) { I.set(o, p); p += o.length; }
    self.postMessage({id, idx: I, ranges: R}, [I.buffer, R.buffer]);
  } catch (x) { self.postMessage({id, error: String(x && x.message || x)}); }
};
