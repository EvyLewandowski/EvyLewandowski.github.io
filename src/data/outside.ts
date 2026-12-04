/**
 * Page « Ce qui se construit dans la durée » : textes validés par Evy, mot pour mot.
 * Source : contenu/textes_2_autres_pages.md.
 * Les éléments interactifs de chaque carte arrivent en phase 3.
 */
import type { Lang } from '../i18n/ui';

export interface OutsideCard {
  id: 'osu' | 'lol' | 'music' | 'finance' | 'asso';
  title: string;
  /** Première année de la petite frise sous le titre (absente si non fournie). */
  since?: number;
  /** Dernière année de la frise, si l'activité est terminée (sinon « aujourd'hui »). */
  until?: number;
  keyFigure: string;
  /** Paragraphe ; {link} est remplacé par un lien vers le projet indiqué dans `link`. */
  text: string;
  link?: { slug: string; label: string };
  learns: string;
}

export interface OutsideContent {
  title: string;
  description: string;
  intro: string;
  cards: OutsideCard[];
  /** Les six anecdotes du dé (carte Association, composant interactif en phase 3). */
  diceFacts: string[];
}

export const outside: Record<Lang, OutsideContent> = {
  fr: {
    title: 'Ce qui se construit dans la durée',
    description:
      "osu!, League of Legends, la musique, la finance et l'association : cinq domaines où Evy Lewandowski progresse par la régularité.",
    intro:
      "Ces cinq domaines n'ont, à première vue, rien en commun. Ils partagent pourtant une chose : les progrès n'y viennent jamais d'un coup d'éclat, mais de la régularité. C'est aussi comme ça que j'avance dans mes études.",
    cards: [
      {
        id: 'osu',
        title: 'osu!',
        since: 2015,
        keyFigure: '3 750e mondial, top 50 France (meilleur rang, septembre 2022)',
        text: "Je joue à osu!, un jeu de rythme et de précision, depuis 2015 : près de 98 jours de jeu cumulés. Arriver dans le haut du classement mondial m'a demandé des milliers d'heures de répétition, et une habitude : analyser mes erreurs plutôt que de les subir. C'est d'ailleurs ce qui a donné naissance à mon projet {link}.",
        link: { slug: 'osu-replay-analyzer', label: 'osu! Replay Analyzer' },
        learns: 'la précision et la patience.',
      },
      {
        id: 'lol',
        title: 'League of Legends',
        since: 2011,
        keyFigure: 'top 0,5 % des joueurs classés (rang Maître, serveur Europe de l\'Ouest)',
        text: "League of Legends se joue à cinq contre cinq. Pour atteindre le rang Maître, il faut savoir décider vite, communiquer avec des coéquipiers qu'on ne connaît pas, et surtout analyser une défaite au lieu d'en rejeter la faute sur les autres.",
        learns: 'décider sous pression et jouer en équipe.',
      },
      {
        id: 'music',
        title: 'La musique',
        since: 2008,
        until: 2018,
        keyFigure: '10 ans de violon, 5 ans de piano',
        text: "J'ai appris le violon et le piano au conservatoire. Un instrument ne pardonne pas l'irrégularité : quelques minutes chaque jour valent mieux qu'une longue séance par semaine.",
        learns: 'la discipline et le travail quotidien.',
      },
      {
        id: 'finance',
        title: 'La finance',
        since: 2022,
        keyFigure: 'investisseur particulier depuis 2022',
        text: "Je gère mon propre portefeuille d'investissement, avec une approche de long terme. C'est aussi ce qui m'attire vers la FinTech, et ce qui m'a servi comme directeur financier dans la simulation {link}.",
        link: { slug: 'exige', label: 'EXIGE' },
        learns: 'penser à long terme et décider avec des chiffres.',
      },
      {
        id: 'asso',
        title: "L'association",
        since: 2012,
        keyFigure: 'depuis 2012, une cinquantaine d\'événements par an',
        text: "Je suis vice-président d'Ô Jeux Nomades (anciennement « Jouons ensemble, tous ensemble »), une ludothèque nomade qui fait jouer petits et grands. J'y organise et j'anime des événements, je fais le lien avec les collectivités et les partenaires, et je suis le budget.",
        learns: "organiser, expliquer et m'adapter à tous les publics.",
      },
    ],
    diceFacts: [
      "L'idée de l'association est née à La Réunion, en 2006, bien avant sa création officielle.",
      "J'ai commencé à y participer à 12 ans : c'est l'association de ma mère.",
      'Notre ludothèque compte une cinquantaine de jeux, venus d\'une trentaine de pays.',
      "Une cinquantaine d'événements par an, pour tous les publics.",
      'Notre événement le plus inattendu : animer le mariage d\'une célébrité, dont je tairai le nom.',
      'Depuis 2026, « Jouons ensemble, tous ensemble » s\'appelle Ô Jeux Nomades.',
    ],
  },
  en: {
    title: 'What builds over time',
    description:
      "osu!, League of Legends, music, finance and a non-profit: five fields where Evy Lewandowski progresses through consistency.",
    intro:
      "These five fields seem to have nothing in common. Yet they share one thing: progress never comes from a single breakthrough, but from consistency. That's also how I move forward in my studies.",
    cards: [
      {
        id: 'osu',
        title: 'osu!',
        since: 2015,
        keyFigure: '3,750th worldwide, top 50 in France (best rank, September 2022)',
        text: "I've played osu!, a rhythm and precision game, since 2015, with nearly 98 days of total playtime. Reaching the top of the world rankings took thousands of hours of practice, and one habit: analysing my mistakes rather than putting up with them. That's what led to my {link} project.",
        link: { slug: 'osu-replay-analyzer', label: 'osu! Replay Analyzer' },
        learns: 'precision and patience.',
      },
      {
        id: 'lol',
        title: 'League of Legends',
        since: 2011,
        keyFigure: 'top 0.5% of ranked players (Master rank, EU West)',
        text: "League of Legends is played five against five. Reaching Master means deciding fast, communicating with teammates you don't know and, above all, analysing a loss instead of blaming others.",
        learns: 'deciding under pressure and playing as a team.',
      },
      {
        id: 'music',
        title: 'Music',
        since: 2008,
        until: 2018,
        keyFigure: '10 years of violin, 5 years of piano',
        text: "I learned violin and piano at the conservatoire. An instrument doesn't forgive irregular practice: a few minutes every day beat one long session a week.",
        learns: 'discipline and daily work.',
      },
      {
        id: 'finance',
        title: 'Finance',
        since: 2022,
        keyFigure: 'individual investor since 2022',
        text: "I manage my own investment portfolio with a long-term approach. That's also what draws me to FinTech, and what helped me as finance director in the {link} simulation.",
        link: { slug: 'exige', label: 'EXIGE' },
        learns: 'thinking long term and deciding with numbers.',
      },
      {
        id: 'asso',
        title: 'The non-profit',
        since: 2012,
        keyFigure: 'since 2012, around fifty events a year',
        text: "I'm vice-president of Ô Jeux Nomades (formerly \"Jouons ensemble, tous ensemble\"), a travelling game library for all ages. I organise and run events, liaise with local authorities and partners, and track the budget.",
        learns: 'organising, explaining and adapting to every audience.',
      },
    ],
    diceFacts: [
      'The idea for the association was born on Réunion Island in 2006, long before it was officially founded.',
      "I started taking part at 12: it's my mother's association.",
      'Our library holds around fifty games from some thirty countries.',
      'Around fifty events a year, for all audiences.',
      "Our most unexpected event: running the games at a celebrity's wedding, whose name I'll keep to myself.",
      'Since 2026, "Jouons ensemble, tous ensemble" has been called Ô Jeux Nomades.',
    ],
  },
};
