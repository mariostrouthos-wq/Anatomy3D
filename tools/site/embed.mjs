// Makes embed.html (one card with the 3D model, for use inside other websites) from index.html.
// Usage: node tools/site/embed.mjs <site folder>
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.argv[2];
const html = readFileSync(join(out, 'index.html'), 'utf8');
const ui = html.match(/<script src="js\/ui-el\.js\?v=(\d+)"><\/script>/);
if (!ui || !html.includes('<head>')) { console.error('::error::embed.mjs: index.html has changed, js/ui-el.js or <head> not found'); process.exit(1); }
writeFileSync(join(out, 'embed.html'), html
  .replace('<head>', '<head>\n<meta name="robots" content="noindex">')
  .replace(ui[0], `<script src="js/embed.js?v=${ui[1]}"></script>\n${ui[0]}`)
  .replace(/<link rel="manifest"[^>]*>\n?/, ''));
