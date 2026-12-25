/* Μετρητές ορίων σε Durable Object. Το KV αργεί να ενημερωθεί, οπότε πολλές ταυτόχρονες ερωτήσεις περνούσαν όλες πριν
 * μετρηθεί η πρώτη. Εδώ ο έλεγχος και η καταγραφή γίνονται σε ένα βήμα, πριν ερωτηθεί (και πληρωθεί) το AI.
 *
 * POST {op:'take', items:[{k, max, ttl}]} → {ok:true, n:[…]} και μετρά +1 σε όλα, ή {ok:false, full:k} και δεν μετρά τίποτα.
 * POST {op:'back', keys:[…]}              → −1 (η ερώτηση δεν απαντήθηκε: ο χρήστης δεν χάνει από το όριό του).
 * POST {op:'read', keys:[…]}              → {n:[…]}
 */
export class Limits {
  constructor(state) {
    this.sql = state.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS c (k TEXT PRIMARY KEY, n INTEGER NOT NULL, exp INTEGER NOT NULL)');
  }

  n(k) { const r = [...this.sql.exec('SELECT n FROM c WHERE k = ? AND exp > ?', k, Date.now())]; return r.length ? r[0].n : 0; }

  // Χωρίς await από τον έλεγχο ως την καταγραφή, ώστε να μη μπαίνει άλλο αίτημα ανάμεσα.
  take(items) {
    const now = Date.now(), n = items.map(i => this.n(i.k)), full = items.findIndex((i, j) => n[j] >= i.max);
    if (full >= 0) return { ok: false, full: items[full].k };
    this.sql.exec('DELETE FROM c WHERE exp <= ?', now);
    for (const i of items) this.sql.exec('INSERT INTO c (k, n, exp) VALUES (?, 1, ?) ON CONFLICT (k) DO UPDATE SET n = n + 1', i.k, now + i.ttl * 1000);
    return { ok: true, n: n.map(x => x + 1) };
  }

  async fetch(req) {
    const b = await req.json();
    if (b.op === 'take') return Response.json(this.take(b.items));
    if (b.op === 'back') { for (const k of b.keys) this.sql.exec('UPDATE c SET n = n - 1 WHERE k = ? AND n > 0', k); return Response.json({ ok: true }); }
    if (b.op === 'read') return Response.json({ n: b.keys.map(k => this.n(k)) });
    return new Response(null, { status: 400 });
  }
}
