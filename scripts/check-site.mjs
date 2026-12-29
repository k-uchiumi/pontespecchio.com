// Run after `npm run build`. Fails when a link is broken, a URL that others depend on is gone,
// a stated fact drifts from src/data/app.mjs, or the copy says something the app doesn't do.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { APP } from '../src/data/app.mjs';

const root = 'dist';
const errors = [];
const resolves = (p) => p === '/' || [p, `${p}.html`, `${p}/index.html`].some((f) => /\.\w+$/.test(f) && existsSync(join(root, f)));

// Linked from the App Store listing and the review form.
for (const p of ['/privacy/ai-catalog-match', '/demo/ai-catalog-match.mp4']) {
  if (!resolves(p)) errors.push(`required URL is missing: ${p}`);
}

const pages = readdirSync(root, { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const banned = [/guarantee/i, /increase (your )?sales/i, /boost/i, /fix(es)? your (products|catalog|listing)/i, /\bPro plan\b/];
for (const f of pages) {
  const html = readFileSync(join(root, f), 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) if (!resolves(url)) errors.push(`${f}: broken link ${url}`);
  for (const re of banned) if (re.test(html)) errors.push(`${f}: wording not allowed ${re}`);
  if (/<img(?![^>]*\balt=)/.test(html)) errors.push(`${f}: image without alt`);
}

const guide = readFileSync(join(root, `${APP.guide}.html`), 'utf8');
for (const s of [...APP.plans.flatMap((p) => [p.price, p.checks]), `up to ${APP.maxProducts} products`, `${APP.maxVariants} variants`]) {
  if (!guide.includes(s)) errors.push(`guide doesn't state "${s}" (see src/data/app.mjs)`);
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK: ${pages.length} pages`);
