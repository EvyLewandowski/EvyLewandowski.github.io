/**
 * Schéma des réalisations : un fichier .mdx par projet et par langue,
 * dans src/content/projets/fr/ et src/content/projets/en/.
 * Pour ajouter un projet : copier un fichier existant, changer le frontmatter
 * et le texte, puis ajouter les images dans src/assets/medias/<dossier>/.
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projets = defineCollection({
  // Identifiant = chemin du fichier (fr/exige, en/exige) : sinon le champ « slug » ferait se chevaucher les deux langues.
  loader: glob({ pattern: '**/*.mdx', base: './src/content/projets', generateId: ({ entry }) => entry.replace(/\.mdx$/, '') }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Nom court, pour la matrice des compétences et la navigation. */
      shortTitle: z.string(),
      slug: z.string(),
      lang: z.enum(['fr', 'en']),
      type: z.enum(['complet', 'court']),
      category: z.enum(['academique', 'personnel']),
      year: z.enum(['BUT1', 'BUT2']),
      period: z.string(),
      team: z.string(),
      role: z.string(),
      /** Ligne d'en-tête de la page, élément par élément (ex. « SAE 3.01 », « Équipe de 4 »). */
      meta: z.array(z.string()),
      tools: z.array(z.string()).default([]),
      /** Une phrase pour la carte de la grille. */
      summary: z.string(),
      /** Les points de « En bref » (pages complètes). */
      glance: z.array(z.string()).default([]),
      cover: image(),
      coverAlt: z.string(),
      order: z.number(),
      /** Compétences du BUT ; facultatif si FEATURES.butSkills est à false (src/config.ts). */
      skills: z.array(
        z.object({
          competence: z.enum(['C1', 'C2', 'C3', 'C4', 'C5', 'C6']),
          level: z.union([z.literal(1), z.literal(2)]),
          ac: z.number(),
          label: z.string(),
          trace: z.string(),
          status: z.enum(['maitrise', 'en-cours', 'decouvert']),
        }),
      ).default([]),
    }),
});

export const collections = { projets };
