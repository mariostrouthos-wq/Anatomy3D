// Δοκιμές του server χωρίς δίκτυο και χωρίς κόστος: npm test
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { DatabaseSync } from 'node:sqlite';
import test from 'node:test';

registerHooks({ load: (url, ctx, next) => url.endsWith('.html') ? { format: 'module', shortCircuit: true, source: 'export default ' + JSON.stringify(readFileSync(new URL(url), 'utf8')) } : next(url, ctx) });
const { handle, Limits } = await import('./src/index.js');

const SITE = 'https://anatomy3d-ultimate.pages.dev', TOKEN = 'web-token-0123456789abcdef', FUTURE = Date.now() + 864e5;
function setup(vars = {}, pay = () => Response.json({ until: FUTURE })) {
  const db = new DatabaseSync(':memory:'), kv = new Map();
  const obj = new Limits({ storage: { sql: { exec: (q, ...a) => { const s = db.prepare(q); return /^SELECT/.test(q) ? s.all(...a) : (s.run(...a), []); } } } });
  const calls = { ai: 0, pay: [], list: 0, packs: [] };
  const env = { ADMIN_TOKEN: 'correct horse', PRO_MONTHLY: '30', FREE_MONTHLY: '0', IP_DAILY: '10', CLAIM_DAILY: '5', GLOBAL_DAILY: '30', ALLOWED_ORIGINS: SITE, SITE, PAY_HOST: 'pay.test', RC_APPLE: 'appl_x', RC_GOOGLE: 'goog_x', ...vars,
    LIMITS: { idFromName: n => n, get: () => ({ fetch: (u, i) => obj.fetch(new Request(u, i)) }) },
    PACKS: { fetch: async u => { calls.packs.push(u); return u.endsWith('/v.json') ? Response.json({ v: 'v1' }) : Response.json({ v: 'v1', d: { secret: 1 } }); } },
    PAY: { fetch: async (u, i) => { calls.pay.push([u, i.headers.authorization]); return pay(i); } },
    KV: { get: async (k, t) => { const v = kv.get(k); return v === undefined ? null : t === 'json' ? JSON.parse(v) : v; }, put: async (k, v) => { kv.set(k, v); }, delete: async k => { kv.delete(k); },
      list: async ({ prefix }) => { calls.list++; return { keys: [...kv.keys()].filter(k => k.startsWith(prefix)).map(name => ({ name })), list_complete: true }; } } };
  let reply = async () => ({ stop_reason: 'end_turn', content: [{ type: 'text', text: '{"answer":"ok","structures":[],"sources":[],"confidence":"high"}' }] });
  const client = { beta: { messages: { create: async () => { calls.ai++; await new Promise(r => setTimeout(r, 5)); return reply(); } } } };
  let n = 0;
  const ask = async (b = {}, ip = '1.2.3.4') => { const r = await handle(new Request('https://a.test/ask', { method: 'POST', headers: { origin: SITE, 'cf-connecting-ip': ip }, body: JSON.stringify({ q: 'question number ' + (++n), lang: 'en', device: 'dev-1', ...b }) }), env, client); return { s: r.status, ...(await r.json()) }; };
  const get = (path, h = {}, init = {}) => handle(new Request('https://a.test' + path, { headers: h, ...init }), env, client);
  const pack = async (b = {}, ip = '1.2.3.4') => { const r = await handle(new Request('https://a.test/pro', { method: 'POST', headers: { origin: SITE, 'cf-connecting-ip': ip }, body: JSON.stringify({ lang: 'en', ...b }) }), env, client); return { s: r.status, cache: r.headers.get('cache-control'), ...(await r.json()) }; };
  return { env, kv, calls, ask, pack, get, setReply: f => { reply = f; } };
}
const rc = f => { const old = globalThis.fetch, seen = []; globalThis.fetch = async (u, i) => { seen.push([String(u), i.headers.authorization]); return f(); }; return { seen, off: () => { globalThis.fetch = old; } }; };
const sub = exp => Response.json({ subscriber: { original_app_user_id: '$RCAnonymousID:abc', entitlements: { pro: { expires_date: exp } } } });

test('web subscriber is verified at the payment server and answered', async () => {
  const t = setup(), r = await t.ask({ web: TOKEN });
  assert.equal(r.answer, 'ok'); assert.equal(r.left, 29); assert.deepEqual(t.calls.pay, [['https://pay.test/a3d', 'Bearer ' + TOKEN]]);
});
test('expired or unknown web sign-in is not Pro, whatever the app claims', async () => {
  for (const pay of [() => Response.json({ until: 1 }), () => new Response(null, { status: 401 })]) { const t = setup({}, pay), r = await t.ask({ web: TOKEN, pro: true }); assert.equal(r.error, 'limit'); assert.equal(t.calls.ai, 0); }
});
test('app purchase is verified at RevenueCat', async () => {
  let m = rc(() => sub(new Date(FUTURE).toISOString()));
  try { const t = setup(), r = await t.ask({ rcId: '$RCAnonymousID:abc', os: 'android', pro: true }); assert.equal(r.answer, 'ok'); assert.deepEqual(m.seen, [['https://api.revenuecat.com/v1/subscribers/%24RCAnonymousID%3Aabc', 'Bearer goog_x']]); } finally { m.off(); }
  m = rc(() => sub('2020-01-01T00:00:00Z'));
  try { const t = setup(), r = await t.ask({ rcId: '$RCAnonymousID:abc', pro: true }); assert.equal(r.error, 'limit'); assert.equal(t.calls.ai, 0); } finally { m.off(); }
});
test('unproven Pro claims share a small daily pool and leave the rest to subscribers', async () => {
  const t = setup(); let ok = 0;
  for (let i = 0; i < 12; i++) if ((await t.ask({ pro: true, device: 'd' + i }, '9.9.9.' + i)).answer) ok++;
  assert.equal(ok, 5); assert.equal((await t.ask({ web: TOKEN })).answer, 'ok');
});
test('if the payment server is down, a subscriber still gets the small pool', async () => {
  const t = setup({}, () => new Response(null, { status: 500 })); assert.equal((await t.ask({ web: TOKEN, pro: true })).answer, 'ok'); assert.equal((await t.ask({ web: TOKEN })).error, 'limit');
});
test('free users cannot reach the AI', async () => { const t = setup(); assert.equal((await t.ask()).error, 'limit'); assert.equal(t.calls.ai, 0); });
test('simultaneous questions cannot pass the daily limits', async () => {
  const t = setup(); await Promise.all(Array.from({ length: 60 }, (_, i) => t.ask({ web: TOKEN, device: 'd' + i }))); assert.equal(t.calls.ai, 10);
  const u = setup({}, () => Response.json({ life: true })); await Promise.all(Array.from({ length: 90 }, (_, i) => u.ask({ web: TOKEN + i, device: 'd' + i }, '7.7.7.' + i))); assert.equal(u.calls.ai, 30);
});
test('a new device code does not reset the monthly limit of a subscription', async () => {
  const t = setup({ PRO_MONTHLY: '3' }); for (let i = 0; i < 3; i++) assert.equal((await t.ask({ web: TOKEN, device: 'd' + i })).answer, 'ok'); assert.equal((await t.ask({ web: TOKEN, device: 'new' })).error, 'limit');
});
test('failed or refused questions return the monthly question but keep the daily cost limit', async () => {
  const t = setup({ PRO_MONTHLY: '1', IP_DAILY: '3' });
  t.setReply(async () => { throw new Error('x'); }); assert.equal((await t.ask({ web: TOKEN })).error, 'upstream');
  t.setReply(async () => ({ stop_reason: 'refusal', content: [] })); assert.equal((await t.ask({ web: TOKEN })).error, 'refused'); assert.equal((await t.ask({ web: TOKEN })).error, 'refused'); assert.equal((await t.ask({ web: TOKEN })).error, 'busy');
  assert.equal(t.calls.ai, 3);
});
test('IPv6 addresses of one network count as one connection', async () => {
  const t = setup({ IP_DAILY: '2' }); const r = []; for (const ip of ['2001:db8::1', '2001:db8:0:0:5::2', '2001:0db8:0:0:1:2:3:4', '2001:db8:0:1::1']) r.push((await t.ask({ web: TOKEN }, ip)).answer); assert.deepEqual(r, ['ok', 'ok', undefined, 'ok']);
});
test('repeated questions are answered from memory without cost', async () => { const t = setup(); await t.ask({ web: TOKEN, q: 'What is C5?' }); assert.equal((await t.ask({ q: 'what is c5' })).cached, true); assert.equal(t.calls.ai, 1); });
test('bad and oversized bodies are refused', async () => {
  const t = setup(), post = body => t.get('/ask', {}, { method: 'POST', body }); assert.equal((await post('null')).status, 400); assert.equal((await post('{')).status, 400); assert.equal((await post('x'.repeat(9000))).status, 413);
  assert.equal((await t.ask({ web: { a: 1 }, rcId: 5, lang: '__proto__' })).error, 'limit');
});
test('admin: wrong passwords are limited, approving publishes without listing the store on every visit', async () => {
  const t = setup(), good = { authorization: 'Bearer correct horse' }; await t.ask({ web: TOKEN, q: 'What is C5?' });
  const [p] = await (await t.get('/admin/list', good)).json();
  assert.deepEqual(await (await t.get('/approved')).json(), []);
  assert.equal((await t.get('/admin/decide', good, { method: 'POST', headers: good, body: JSON.stringify({ id: p.id, action: 'approve' }) })).status, 200);
  const before = t.calls.list; for (let i = 0; i < 20; i++) assert.equal((await (await t.get('/approved?lang=en')).json()).length, 1); assert.equal(t.calls.list, before);
  assert.deepEqual(await (await t.get('/approved?lang=el')).json(), []);
  await t.get('/admin/decide', good, { method: 'POST', headers: good, body: JSON.stringify({ id: p.id, action: 'reject' }) }); assert.deepEqual(await (await t.get('/approved')).json(), []);
  for (let i = 0; i < 20; i++) assert.equal((await t.get('/admin/list', { authorization: 'Bearer no' })).status, 401);
  assert.equal((await t.get('/admin/list', good)).status, 429);
});
test('other websites are refused and the review page is locked down', async () => {
  const t = setup(); const r = await handle(new Request('https://a.test/ask', { method: 'POST', headers: { origin: 'https://evil.example' }, body: '{}' }), t.env); assert.equal(r.status, 403);
  assert.match((await t.get('/review')).headers.get('content-security-policy'), /default-src 'none'/);
});
test('Pro content: only a verified subscriber gets it, and it is never cached on the way', async () => {
  const t = setup(), r = await t.pack({ web: TOKEN }); assert.equal(r.s, 200); assert.deepEqual(r.d, { secret: 1 }); assert.equal(r.cache, 'no-store'); assert.deepEqual(t.calls.packs, ['https://packs/en.json']);
  for (const b of [{}, { pro: true }]) assert.equal((await t.pack(b)).s, 403);
  for (const b of [{ rcId: 5 }, { web: 'short', pro: true }]) assert.equal((await t.pack(b)).d, undefined);
  for (const pay of [() => Response.json({ until: 1 }), () => new Response(null, { status: 401 })]) assert.equal((await setup({}, pay).pack({ web: TOKEN, pro: true })).s, 403);
  assert.equal(t.calls.packs.length, 1);
  const m = rc(() => sub(new Date(FUTURE).toISOString())); try { assert.equal((await t.pack({ rcId: '$RCAnonymousID:abc', os: 'ios' })).s, 200); } finally { m.off(); }
  const x = rc(() => sub('2020-01-01T00:00:00Z')); try { assert.equal((await t.pack({ rcId: '$RCAnonymousID:abc', os: 'ios' })).s, 403); } finally { x.off(); }
});
test('Pro content: if the subscription cannot be checked, "try later" and not "no subscription"', async () => {
  const t = setup({}, () => new Response(null, { status: 500 })); assert.equal((await t.pack({ web: TOKEN })).s, 503); assert.equal(t.calls.packs.length, 0);
});
test('Pro content: same version is not sent again, unknown languages and other sites are refused, no file has a public address', async () => {
  const t = setup(); assert.equal((await t.pack({ web: TOKEN, have: 'v1' })).same, true); assert.deepEqual((await t.pack({ web: TOKEN, have: 'v0' })).d, { secret: 1 });
  for (const lang of ['xx', '../v', '__proto__', undefined]) assert.equal((await t.pack({ web: TOKEN, lang })).s, 400);
  assert.equal((await t.get('/pro', {}, { method: 'POST', headers: { origin: 'https://evil.test' }, body: '{}' })).status, 403);
  for (const p of ['/en.json', '/v.json', '/pro', '/pro/en.json', '/.pro/en.json']) assert.equal((await t.get(p)).status, 404);
});
test('Pro content: a subscription shared with many people runs out for the day', async () => {
  const t = setup({ PACK_DAILY: '3' }); for (let i = 0; i < 3; i++) assert.equal((await t.pack({ web: TOKEN }, '1.1.1.' + i)).s, 200); assert.equal((await t.pack({ web: TOKEN }, '1.1.1.9')).s, 429); assert.equal((await t.pack({ web: TOKEN, have: 'v1' })).same, true);
  const u = setup({ PACK_IP_DAILY: '2' }); await u.pack(); await u.pack(); assert.equal((await u.pack({ web: TOKEN })).s, 429);
});
