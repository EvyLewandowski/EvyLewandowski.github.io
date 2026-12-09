// Vérifie, après la construction, que chaque lien interne du site mène quelque part :
// pages, images, vidéos, CV, et ancres (#section) vers un identifiant qui existe.
// Les liens externes (https://…, mailto:…) ne sont pas testés : ils dépendent d'autres sites.
// Usage : npm run build puis node scripts/check-links.mjs
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const dist = resolve(new URL('../dist', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));

const pages = [];
(function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walk(p);
    else if (entry.name.endsWith('.html')) pages.push(p);
  }
})(dist);

/** Adresse publique d'un fichier HTML (dist/realisations/x/index.html → /realisations/x/). */
const urlOf = (file) => '/' + relative(dist, file).split(sep).join('/').replace(/index\.html$/, '');

/** Fichier servi pour une adresse, ou null s'il n'existe pas. */
function fileFor(pathname) {
  const p = join(dist, decodeURIComponent(pathname));
  if (existsSync(p) && statSync(p).isFile()) return p;
  const index = join(p, 'index.html');
  return existsSync(index) ? index : null;
}

const idsCache = new Map();
function idsOf(file) {
  if (!idsCache.has(file)) {
    const html = readFileSync(file, 'utf8');
    idsCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsCache.get(file);
}

const problems = [];
let checked = 0;
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const base = new URL(urlOf(page), 'https://site.local');
  const refs = [];
  for (const m of html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)) refs.push(m[1]);
  for (const m of html.matchAll(/\ssrcset="([^"]+)"/g)) {
    for (const part of m[1].split(',')) refs.push(part.trim().split(/\s+/)[0]);
  }
  for (const ref of refs) {
    if (!ref || /^(https?:|mailto:|tel:|data:|javascript:)/.test(ref) || ref.startsWith('//')) continue;
    const url = new URL(ref.replace(/&amp;/g, '&'), base);
    if (url.origin !== base.origin) continue;
    checked++;
    const target = fileFor(url.pathname);
    if (!target) {
      problems.push(`${urlOf(page)} → ${ref} : la cible n'existe pas`);
      continue;
    }
    const hash = decodeURIComponent(url.hash.slice(1));
    if (hash && target.endsWith('.html') && !idsOf(target).has(hash)) {
      problems.push(`${urlOf(page)} → ${ref} : aucun élément avec l'identifiant « ${hash} »`);
    }
  }
}

console.log(`${pages.length} pages, ${checked} liens internes vérifiés.`);
if (problems.length) {
  console.log(`\n${problems.length} lien(s) cassé(s) :`);
  for (const p of problems) console.log(`  ${p}`);
  process.exit(1);
}
console.log('Aucun lien cassé.');
