/**
 * Image d'aperçu (Open Graph) d'une réalisation, générée à la construction :
 * /og/fr/<slug>.jpg et /og/en/<slug>.jpg, 1200 × 630.
 * Rien à faire en ajoutant un projet : l'image se crée toute seule à partir
 * du titre, de l'année et de la couverture du fichier .mdx.
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { getProjects, splitTitle, type Project } from '../../../lib/projects';
import { useTranslations, type Lang } from '../../../i18n/ui';

const W = 1200;
const H = 630;
const NIGHT = '#0F1311';
const GOLD = '#CFA94F';
const TEAL = '#2F7D63';
const CREAM = '#EEE6D3';
const PAPER = '#F4ECD8';

const font = (pkg: string, file: string) => readFileSync(resolve(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));
const fonts = [
  { name: 'Cinzel', data: font('cinzel', 'cinzel-latin-700-normal.woff'), weight: 700 as const, style: 'normal' as const },
  { name: 'Source Sans', data: font('source-sans-3', 'source-sans-3-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
  { name: 'Source Sans', data: font('source-sans-3', 'source-sans-3-latin-600-normal.woff'), weight: 600 as const, style: 'normal' as const },
];

export const getStaticPaths = (async () => {
  const langs: Lang[] = ['fr', 'en'];
  const all = await Promise.all(langs.map((lang) => getProjects(lang)));
  return all.flat().map((project) => ({
    params: { lang: project.data.lang, slug: project.data.slug },
    props: { project },
  }));
}) satisfies GetStaticPaths;

/** Chemin du fichier de couverture, lu dans le frontmatter du .mdx. */
function coverPath(project: Project): string {
  const file = resolve(process.cwd(), project.filePath ?? '');
  const raw = readFileSync(file, 'utf8');
  const m = raw.match(/^cover:\s*["']?(.+?)["']?\s*$/m);
  if (!m) throw new Error(`Couverture introuvable dans ${project.filePath}`);
  return resolve(dirname(file), m[1]);
}

// Petit équivalent de JSX pour satori
type Node = { type: string; props: Record<string, unknown> };
const h = (style: Record<string, unknown>, children?: unknown, type = 'div'): Node => ({
  type,
  props: { style, children },
});

export const GET: APIRoute = async ({ props }) => {
  const { project } = props as { project: Project };
  const d = project.data;
  const t = useTranslations(d.lang);
  const { name, rest } = splitTitle(d.title);
  const size = name.length <= 16 ? 66 : name.length <= 30 ? 50 : 42;

  const cover = await sharp(coverPath(project))
    .resize(864, 600, { fit: 'cover', position: 'top' })
    .jpeg({ quality: 85 })
    .toBuffer();
  const coverUri = `data:image/jpeg;base64,${cover.toString('base64')}`;

  const tree = h(
    {
      width: W,
      height: H,
      display: 'flex',
      position: 'relative',
      backgroundColor: NIGHT,
      backgroundImage: `radial-gradient(circle at 85% 0%, ${TEAL}38 0%, ${NIGHT}00 60%), radial-gradient(circle at 0% 100%, ${GOLD}24 0%, ${NIGHT}00 55%)`,
      fontFamily: 'Source Sans',
      color: CREAM,
    },
    [
      // Cadre doré
      h({ position: 'absolute', top: 24, left: 24, right: 24, bottom: 24, border: `2px solid ${GOLD}b3`, borderRadius: 20 }),
      // Colonne de texte
      h(
        { position: 'absolute', top: 0, bottom: 0, left: 88, width: 560, display: 'flex', flexDirection: 'column', justifyContent: 'center' },
        [
          h({ fontFamily: 'Cinzel', fontSize: 22, color: GOLD, letterSpacing: 5 }, 'Portfolio · Evy Lewandowski'),
          h({ width: 60, height: 3, backgroundColor: GOLD, marginTop: 20, marginBottom: 30 }),
          h({ fontFamily: 'Cinzel', fontWeight: 700, fontSize: size, lineHeight: 1.12, color: CREAM }, name),
          ...(rest ? [h({ fontSize: 30, lineHeight: 1.3, marginTop: 18, color: `${CREAM}d9` }, rest)] : []),
          h(
            { fontSize: 22, fontWeight: 600, color: GOLD, marginTop: 34, letterSpacing: 1 },
            `${d.year} · ${t(d.category === 'academique' ? 'filters.academic' : 'filters.personal')}`,
          ),
        ],
      ),
      // Couverture en tirage photo scotché
      h(
        {
          position: 'absolute',
          right: 84,
          top: 150,
          display: 'flex',
          padding: 14,
          backgroundColor: PAPER,
          boxShadow: '0 18px 40px rgba(0,0,0,0.55)',
          transform: 'rotate(2deg)',
        },
        [
          { type: 'img', props: { src: coverUri, width: 432, height: 300, style: { objectFit: 'cover' } } },
          h({
            position: 'absolute',
            top: -16,
            left: 170,
            width: 120,
            height: 34,
            backgroundColor: 'rgba(232,220,180,0.78)',
            transform: 'rotate(-4deg)',
          }),
        ],
      ),
    ],
  );

  const svg = await satori(tree as Parameters<typeof satori>[0], { width: W, height: H, fonts });
  const jpg = await sharp(Buffer.from(svg)).jpeg({ quality: 88, mozjpeg: true }).toBuffer();
  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
