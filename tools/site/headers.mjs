// Writes _headers (Cloudflare Pages) into the site folder: which scripts, servers and frames the browser may use.
// Usage: node tools/site/headers.mjs <site folder>
// Inline <script> blocks are allowed by their SHA-256, computed here, so editing one needs no extra step.
// A new outside address (fetch, iframe, script) must be added below, otherwise the browser blocks it on the website.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.argv[2];
const hashes = new Set();
for (const f of readdirSync(out).filter(f => f.endsWith('.html'))) {
  const html = readFileSync(join(out, f), 'utf8');
  const attr = html.replace(/<script\b[\s\S]*?<\/script>/g, '').match(/<[^>]+\son[a-z]+=/);
  if (attr) { console.error(`::error::${f}: inline event handler, blocked by the security policy: ${attr[0].slice(0, 80)}`); process.exit(1); }
  // a missing file (e.g. not committed) would leave a blank page
  for (const [, u] of html.replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/g, '$1').matchAll(/(?:src|href)="(?!https?:|mailto:|#|data:)([^"?#]+)/g)) if (u !== '/' && !existsSync(join(out, u))) { console.error(`::error::${f}: missing file ${u}`); process.exit(1); }
  for (const [, tag, code] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) if (!/\ssrc=/.test(tag)) hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
}

const csp = {
  'default-src': ["'self'"],
  'script-src': ["'self'", "'wasm-unsafe-eval'", ...hashes],
  'style-src': ["'self'", "'unsafe-inline'"],
  'img-src': ["'self'", 'data:', 'blob:'],
  'connect-src': ["'self'", 'data:', 'blob:', 'https://anatomy3d-assistant.mariostrouthos.workers.dev', 'https://fitnutriplans-api.mariostrouthos.workers.dev', 'https://api.web3forms.com'],
  'frame-src': ["'self'", 'https://www.youtube-nocookie.com', 'https://player.vimeo.com'],
  'worker-src': ["'self'", 'blob:'],
  'object-src': ["'none'"],
  'base-uri': ["'none'"],
  'form-action': ["'self'"],
  'frame-ancestors': ["'self'"],
};
const policy = c => '  Content-Security-Policy: ' + Object.entries(c).map(([k, v]) => k + ' ' + v.join(' ')).join('; ');
const lines = ['/*',
  policy(csp),
  '  X-Frame-Options: SAMEORIGIN',
  '  Strict-Transport-Security: max-age=31536000',
  '  Permissions-Policy: camera=(), geolocation=(), microphone=(self)',
  // the only page that other websites may show in a frame (no purchase or sign-in there, see js/embed.js)
  ...['/embed', '/embed.html'].flatMap(p => [p, '  ! Content-Security-Policy', '  ! X-Frame-Options', policy({ ...csp, 'frame-ancestors': ['https:'] })]),
  // these folders carry the version in their name, so the files never change
  '/js/vendor/three-*', '  ! Cache-Control', '  Cache-Control: public, max-age=31536000, immutable',
  '/fonts/*', '  ! Cache-Control', '  Cache-Control: public, max-age=31536000, immutable'];
const long = lines.find(l => l.length > 2000);
if (long) { console.error('::error::Cloudflare Pages ignores header lines over 2000 characters: ' + long.slice(0, 60)); process.exit(1); }
writeFileSync(join(out, '_headers'), lines.join('\n') + '\n');
