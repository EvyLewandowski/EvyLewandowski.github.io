/**
 * Configuration unique du site : coordonnées, liens et identifiant Formspree.
 * C'est le SEUL endroit où modifier ces valeurs.
 */

export const SITE = {
  name: 'Evy Lewandowski',
  title: 'Evy Lewandowski · Portfolio',
  url: 'https://evylewandowski.github.io',
  email: 'evy.lewandowski1@gmail.com',
  linkedin: 'https://www.linkedin.com/in/evy-lewandowski-16432418a',
  github: 'https://github.com/EvyLewandowski',
  gameJam: 'https://matthewskfox.itch.io/barcade',
  /** Le CV est servi depuis public/CV_Evy_Lewandowski.pdf */
  cv: '/CV_Evy_Lewandowski.pdf',
} as const;

/**
 * Identifiant du formulaire Formspree (la partie après https://formspree.io/f/).
 * Il est public par nature : ce n'est pas un secret.
 */
export const FORMSPREE_ID = 'xljnrzyr';

/**
 * Fonctionnalités liées à la notation du BUT.
 * Passer `butSkills` à false quand le portfolio devient 100 % personnel :
 * - les pastilles C1…C6 disparaissent des cartes et des pages projet ;
 * - la section « Compétences mobilisées » et le filtre « Compétence » aussi ;
 * - la page « Portfolio d'apprentissage » sort du menu et du plan du site,
 *   et son adresse renvoie vers l'accueil.
 * Le champ `skills` des fichiers .mdx devient alors facultatif.
 */
export const FEATURES = {
  butSkills: true,
} as const;
