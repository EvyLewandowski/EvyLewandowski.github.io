/**
 * Outils communs aux pages des réalisations : tri, adresses, noms des compétences.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { route, type Lang } from '../i18n/ui';

export type Project = CollectionEntry<'projets'>;
export type Skill = Project['data']['skills'][number];
export type Competence = Skill['competence'];
export type Status = Skill['status'];

export const COMPETENCES: Competence[] = ['C1', 'C2', 'C3', 'C4', 'C5', 'C6'];

/** Noms des six compétences du BUT Informatique. */
export const competenceNames: Record<Lang, Record<Competence, string>> = {
  fr: {
    C1: 'Réaliser',
    C2: 'Optimiser',
    C3: 'Administrer',
    C4: 'Gérer les données',
    C5: 'Conduire',
    C6: 'Collaborer',
  },
  en: {
    C1: 'Develop',
    C2: 'Optimise',
    C3: 'Administer',
    C4: 'Manage data',
    C5: 'Lead a project',
    C6: 'Collaborate',
  },
};

/** Une couleur de médaillon par compétence (rouge, orange, jaune, vert, bleu, violet, comme au BUT). */
export const competenceColors: Record<Competence, string> = {
  C1: 'var(--c-ember)',
  C2: 'var(--c-spirit)',
  C3: 'var(--c-gold)',
  C4: 'var(--c-leaf)',
  C5: 'var(--c-sky)',
  C6: 'var(--c-violet)',
};

export const statusLabels: Record<Lang, Record<Status, string>> = {
  fr: { maitrise: 'Maîtrisé', 'en-cours': 'En cours', decouvert: 'Découvert' },
  en: { maitrise: 'Mastered', 'en-cours': 'In progress', decouvert: 'Discovered' },
};

/** Toutes les réalisations d'une langue, dans l'ordre d'affichage. */
export async function getProjects(lang: Lang): Promise<Project[]> {
  const all = await getCollection('projets', (p) => p.data.lang === lang);
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** Adresse de la page d'une réalisation. */
export function projectUrl(slug: string, lang: Lang): string {
  return `${route('projects', lang)}${slug}/`;
}

/** Sépare « Nom : sous-titre » en deux parties pour l'affichage. */
export function splitTitle(title: string): { name: string; rest?: string } {
  const m = title.match(/^(.+?)\s?:\s(.+)$/);
  return m ? { name: m[1], rest: m[2] } : { name: title };
}

/** Compétences distinctes d'un projet (C1, C3…), dans l'ordre. */
export function projectCompetences(p: Project): Competence[] {
  return COMPETENCES.filter((c) => p.data.skills.some((s) => s.competence === c));
}
