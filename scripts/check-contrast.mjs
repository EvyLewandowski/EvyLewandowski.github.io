// Vérifie les contrastes WCAG AA des couleurs définies dans src/styles/theme.css.
// Usage : node scripts/check-contrast.mjs
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/theme.css', import.meta.url), 'utf8');

function parseTheme(name) {
  const block = css.match(new RegExp(`\\[data-theme='${name}'\\]\\s*{([^}]*)}`))[1];
  const vars = {};
  for (const m of block.matchAll(/--([\w-]+):\s*([^;]+);/g)) vars[m[1]] = m[2].trim();
  return vars;
}

function toRgba(value) {
  if (value.startsWith('#')) {
    const h = value.slice(1);
    return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(1);
  }
  const m = value.match(/rgba?\(([^)]+)\)/);
  const parts = m[1].split(',').map((s) => parseFloat(s));
  return [parts[0], parts[1], parts[2], parts[3] ?? 1];
}

function blend(fg, bg) {
  const a = fg[3];
  return [0, 1, 2].map((i) => fg[i] * a + bg[i] * (1 - a)).concat(1);
}

function luminance([r, g, b]) {
  const f = (c) => {
    c /= 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}

function ratio(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

let failures = 0;
for (const theme of ['dark', 'light']) {
  const v = parseTheme(theme);
  const c = (k) => toRgba(v[k]);
  const checks = [];
  for (const bg of ['bg', 'surface', 'surface-2', 'bg-elevated']) {
    for (const fg of ['text', 'text-muted', 'accent', 'gold-text']) checks.push([fg, bg, 4.5]);
    checks.push(['gold', bg, 3]); // décor (bordures), contraste non textuel
    checks.push(['focus', bg, 3]);
  }
  checks.push(['on-accent', 'accent', 4.5]);
  // Couleurs d'ambiance : utilisables comme texte sur les fonds et surfaces
  for (const col of ['c-leaf', 'c-sky', 'c-gold', 'c-ember', 'c-violet', 'c-spirit']) {
    for (const bg of ['bg', 'surface', 'surface-2', 'bg-elevated']) checks.push([col, bg, 4.5]);
  }
  // Texte posé sur le ciel du bandeau
  checks.push(['text', 'sky-top', 4.5]);
  checks.push(['heading', 'sky-top', 4.5]);
  checks.push(['heading', 'bg', 4.5]);
  checks.push(['header-text', 'header-solid', 4.5]);
  checks.push(['header-active', 'header-solid', 4.5]);
  checks.push(['text', 'sky-bottom', 4.5]);
  for (const st of ['stone-1', 'stone-2']) for (const fg of ['text', 'heading', 'text-muted', 'gold-text']) checks.push([fg, st, 4.5]);
  for (const col of ['c-leaf', 'c-sky', 'c-gold', 'c-ember', 'c-violet', 'c-spirit']) checks.push(['on-medallion', col, 4.5]);
  for (const s of ['mastered', 'progress', 'discovered']) {
    for (const bg of ['bg', 'surface']) checks.push([`status-${s}`, `status-${s}-bg@${bg}`, 4.5]);
  }
  console.log(`\nThème ${theme}`);
  for (const [fg, bgKey, min] of checks) {
    let bg;
    if (bgKey.includes('@')) {
      const [over, base] = bgKey.split('@');
      bg = blend(c(over), c(base));
    } else bg = c(bgKey);
    const r = ratio(c(fg), bg);
    const ok = r >= min;
    if (!ok) failures++;
    console.log(`${ok ? '  ok ' : 'ÉCHEC'} ${fg} sur ${bgKey} : ${r.toFixed(2)} (min ${min})`);
  }
}
process.exit(failures ? 1 : 0);
