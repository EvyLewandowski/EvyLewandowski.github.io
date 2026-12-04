// Génère la favicon (SVG + PNG) et l'image de partage Open Graph (public/og.png).
// À relancer seulement si la photo ou les couleurs changent :
//   node scripts/generate-icons.mjs
import sharp from 'sharp';
import { writeFileSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const pub = (p) => new URL(`public/${p}`, root).pathname.replace(/^\/([A-Za-z]:)/, '$1');

// Couleurs du thème (vert forêt, or brossé, noir pierre)
const NIGHT = '#0F1311';
const GOLD = '#CFA94F';
const TEAL = '#2F7D63'; // vert forêt (halo)
const CREAM = '#EEE6D3';

// ----- Favicon « EL » : or brossé, lettres sombres -----
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
  <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#F1D88F"/><stop offset=".4" stop-color="#CFA94F"/><stop offset=".7" stop-color="#A8832F"/><stop offset="1" stop-color="#E4C574"/>
  </linearGradient></defs>
  <rect x="2" y="2" width="60" height="60" rx="10" fill="url(#g)" stroke="#6E5418" stroke-width="2"/>
  <text x="32" y="43" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="29" font-weight="700" fill="#17140C" letter-spacing="1">EL</text>
</svg>`;
writeFileSync(pub('favicon.svg'), favicon);
await sharp(Buffer.from(favicon), { density: 300 }).resize(32, 32).png().toFile(pub('favicon-32.png'));
await sharp(Buffer.from(favicon), { density: 600 }).resize(180, 180).flatten({ background: NIGHT }).png().toFile(pub('apple-touch-icon.png'));

// ----- Image Open Graph 1200 × 630 -----
const W = 1200;
const H = 630;
const P = 400; // taille de la photo
const photo = await sharp(new URL('src/assets/medias/accueil/photo_evy_portrait.jpg', root).pathname.replace(/^\/([A-Za-z]:)/, '$1'))
  .resize(P, P, { fit: 'cover' })
  .composite([
    {
      input: Buffer.from(`<svg width="${P}" height="${P}"><rect width="${P}" height="${P}" rx="36" fill="#fff"/></svg>`),
      blend: 'dest-in',
    },
  ])
  .png()
  .toBuffer();

const bg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs>
    <radialGradient id="g1" cx="85%" cy="0%" r="70%">
      <stop offset="0" stop-color="${TEAL}" stop-opacity="0.22"/>
      <stop offset="1" stop-color="${TEAL}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="g2" cx="0%" cy="100%" r="60%">
      <stop offset="0" stop-color="${GOLD}" stop-opacity="0.14"/>
      <stop offset="1" stop-color="${GOLD}" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="${NIGHT}"/>
  <rect width="${W}" height="${H}" fill="url(#g1)"/>
  <rect width="${W}" height="${H}" fill="url(#g2)"/>
  <rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="20" fill="none" stroke="${GOLD}" stroke-opacity="0.7" stroke-width="2"/>
  <rect x="${W - 80 - P - 14}" y="${(H - P) / 2 - 14}" width="${P}" height="${P}" rx="40" fill="none" stroke="${GOLD}" stroke-width="2"/>
  <line x1="88" y1="250" x2="148" y2="250" stroke="${GOLD}" stroke-width="3"/>
  <text x="88" y="230" font-family="Georgia, 'Times New Roman', serif" font-size="30" fill="${GOLD}" letter-spacing="6">PORTFOLIO</text>
  <text x="88" y="340" font-family="Georgia, 'Times New Roman', serif" font-size="72" font-weight="700" fill="${CREAM}">Evy</text>
  <text x="88" y="425" font-family="Georgia, 'Times New Roman', serif" font-size="72" font-weight="700" fill="${CREAM}">Lewandowski</text>
  <text x="88" y="490" font-family="'Segoe UI', Arial, sans-serif" font-size="28" fill="#A9B4C2">BUT Informatique · IAMSI · IUT Montpellier-Sète</text>
</svg>`;

await sharp(Buffer.from(bg))
  .composite([{ input: photo, left: W - 80 - P, top: (H - P) / 2 }])
  .png({ compressionLevel: 9 })
  .toFile(pub('og.png'));

console.log('Favicon et image de partage générées dans public/.');
