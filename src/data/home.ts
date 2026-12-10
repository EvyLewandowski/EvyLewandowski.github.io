/**
 * Textes de la page d'accueil, en français et en anglais.
 * Source : contenu/textes_1_accueil_BTC_PHP.md (validés par Evy).
 * Pour modifier un texte : changer la phrase entre guillemets, sans toucher au reste.
 */
import type { Lang } from '../i18n/ui';

export interface TimelineStep {
  date: string;
  title: string;
  text: string;
  /** L'étape en cours (mise en avant et ouverte par défaut). */
  current?: boolean;
  /** Étape à venir. */
  future?: boolean;
}

export interface HomeContent {
  description: string;
  hero: {
    name: string;
    subtitle: string;
    availability: string;
    ctaProjects: string;
    ctaCv: string;
    photoAlt: string;
  };
  about: { title: string; paragraphs: string[] };
  qualities: { title: string; items: { name: string; proof: string }[] };
  career: { title: string; paragraphs: string[] };
  timeline: { title: string; steps: TimelineStep[] };
  outside: { title: string; text: string; cta: string };
}

export const home: Record<Lang, HomeContent> = {
  fr: {
    description:
      "Étudiant en 2e année de BUT Informatique, parcours applications et systèmes d'information, à l'IUT de Montpellier-Sète. Je cherche un stage de 8 à 10 semaines à partir du 5 avril 2027, à Montpellier ou dans les environs. Une alternance m'intéresse aussi, dès maintenant.",
    hero: {
      name: 'Evy Lewandowski',
      subtitle: "Étudiant en 2e année de BUT Informatique, parcours applications et systèmes d'information, à l'IUT de Montpellier-Sète.",
      availability:
        "Je cherche un stage de 8 à 10 semaines à partir du 5 avril 2027, à Montpellier ou dans les environs. Une alternance m'intéresse aussi, dès maintenant.",
      ctaProjects: 'Voir mes réalisations',
      ctaCv: 'Télécharger mon CV',
      photoAlt: "Portrait d'Evy Lewandowski, souriant, devant un feuillage ensoleillé.",
    },
    about: {
      title: 'Qui je suis',
      paragraphs: [
        "Je m'appelle Evy, j'ai 27 ans et je suis en deuxième année de BUT Informatique, dans le parcours Intégration d'applications et management du système d'information.",
        "Mon parcours est atypique. J'ai suivi une instruction en famille jusqu'au lycée, puis des études de lettres et de langues, avant de rejoindre le BUT en janvier 2025, directement au second semestre et sans bagage scientifique. J'ai dû rattraper beaucoup de retard, et j'ai choisi de refaire ma première année pour repartir sur des bases solides. Reculer pour mieux sauter : je ne le regrette pas.",
        "J'ai toujours été attiré par la technologie, surtout pour comprendre comment les choses fonctionnent et pourquoi. Dans mon projet actuel, une plateforme de cybersécurité réalisée pour une association, je suis Scrum Master. J'anime l'équipe et je rédige des user stories, mais je code aussi des défis et des plugins. Organiser et faire avancer un groupe, je le fais depuis 2012 dans une ludothèque associative, et c'est ce que je souhaite faire de mon métier.",
      ],
    },
    qualities: {
      title: 'Mes qualités',
      items: [
        {
          name: 'Résilience',
          proof:
            "Je suis entré en BUT au second semestre, sans bases scientifiques. J'ai refait ma première année pour consolider, puis j'ai intégré le parcours que je visais.",
        },
        {
          name: 'Engagement sur la durée',
          proof: "Je suis bénévole dans la même association depuis 2012, avec une cinquantaine d'événements par an.",
        },
        {
          name: "Esprit d'analyse",
          proof:
            "Dans une simulation d'entreprise, j'étais directeur financier. Nos décisions s'appuyaient sur des simulations chiffrées, et nous avons terminé premiers au cours de bourse cinq périodes de suite.",
        },
        {
          name: 'Pédagogie',
          proof:
            "J'explique les règles d'un jeu à des enfants comme à des élus, et des choix techniques à un client qui n'est pas du métier.",
        },
        {
          name: 'Adaptabilité',
          proof: "Java, PHP, Python, Docker : j'ai appris chaque outil au moment où le projet en avait besoin.",
        },
        {
          name: 'Curiosité technique',
          proof:
            "J'ai mené un projet personnel de bout en bout avec l'IA, jusqu'à programmer un Raspberry Pi pour qu'il se comporte comme un clavier.",
        },
      ],
    },
    career: {
      title: 'Mon projet professionnel',
      paragraphs: [
        "Pour mon stage de deuxième année, je cherche une mission technique en support, en systèmes et réseaux ou en développement. Travailler au plus près des outils m'aidera à comprendre les contraintes des équipes techniques, avec lesquelles je veux travailler plus tard.",
        "Après le stage, je vise une troisième année de BUT en alternance, puis un master à l'IAE. Mon objectif est de devenir Product Owner ou Business Analyst dans la FinTech. La finance me passionne, et je gère mon propre portefeuille d'investissement depuis 2022.",
      ],
    },
    timeline: {
      title: 'Mon parcours',
      steps: [
        {
          date: '2005 – 2016',
          title: 'Instruction en famille',
          text: "J'ai été déscolarisé à 6 ans. J'ai appris à la maison tout en voyageant beaucoup avec ma mère : Europe, La Réunion, Maroc. Je passais un contrôle académique tous les deux ans, que j'ai toujours validé.",
        },
        {
          date: '2012',
          title: "L'association",
          text: "Je m'engage dans la ludothèque nomade « Jouons ensemble, tous ensemble », renommée Ô Jeux Nomades en 2026. J'en suis aujourd'hui vice-président.",
        },
        {
          date: '2016 – 2019',
          title: 'Le lycée',
          text: "J'entre en seconde générale. Je tente une première S, puis je me réoriente en L. J'obtiens mon bac L en 2019.",
        },
        {
          date: '2019 – 2022',
          title: "L'université",
          text: 'Trois années, trois essais : le japonais (LLCER), puis la sociologie, puis la biologie. Les confinements perturbent ces années, et je fais ensuite une pause pour réfléchir à ce que je veux vraiment.',
        },
        {
          date: '2023 – 2024',
          title: 'Le DU AccES',
          text: "Une remise à niveau scientifique à l'Université de Montpellier. En testant plusieurs matières, je confirme mon intérêt pour l'informatique.",
        },
        {
          date: '2024',
          title: 'La L1 Informatique',
          text: "La formation est trop orientée mathématiques pour moi. Une passerelle m'ouvre les portes du BUT.",
        },
        {
          date: 'Janvier 2025',
          title: 'Le BUT Informatique',
          text: "J'arrive directement au second semestre.",
        },
        {
          date: '2025 – 2026',
          title: 'Je refais ma première année',
          text: "Je comble mes lacunes, je suis chef de projet sur deux projets d'équipe et je participe à ma première game jam.",
        },
        {
          date: 'Septembre 2026',
          title: "La deuxième année, parcours systèmes d'information",
          text: "Scrum Master sur le projet de CTF, site e-commerce en PHP, simulation d'entreprise.",
          current: true,
        },
        {
          date: 'Avril 2027',
          title: 'Le stage',
          text: 'À venir.',
          future: true,
        },
        {
          date: 'Après le BUT',
          title: 'Après le BUT',
          text: "Une troisième année en alternance, un master à l'IAE, puis un poste de Product Owner ou de Business Analyst.",
          future: true,
        },
      ],
    },
    outside: {
      title: 'En dehors des cours',
      text: "top 90 France sur osu!, top 0,5 % sur League of Legends, dix ans de violon, un portefeuille d'investissement depuis 2022 et une association depuis 2012. Des domaines différents, avec un point commun : la progression sur le temps long.",
      cta: 'Découvrir',
    },
  },

  en: {
    description:
      "Second-year student in Computer Science (BUT Informatique, applications and information systems track) at IUT Montpellier-Sète, France. I am looking for an 8 to 10-week internship starting April 5, 2027, in or around Montpellier. I'm also interested in a work-study placement (alternance), starting now.",
    hero: {
      name: 'Evy Lewandowski',
      subtitle: 'Second-year student in Computer Science (BUT Informatique, applications and information systems track) at IUT Montpellier-Sète, France.',
      availability: "I am looking for an 8 to 10-week internship starting April 5, 2027, in or around Montpellier. I'm also interested in a work-study placement (alternance), starting now.",
      ctaProjects: 'See my projects',
      ctaCv: 'Download my CV',
      photoAlt: 'Portrait of Evy Lewandowski, smiling, in front of sunlit foliage.',
    },
    about: {
      title: 'About me',
      paragraphs: [
        "My name is Evy. I'm 27 and in my second year of a BUT in Computer Science, specialising in application integration and information systems management.",
        "My path has been anything but standard. I was home-schooled until high school, then studied languages and humanities before joining the BUT in January 2025, straight into the second semester and with no scientific background. I had a lot of catching up to do, so I chose to redo my first year and build solid foundations. One step back, two steps forward: I don't regret it.",
        "I've always been drawn to technology, mostly to understand how things work and why. On my current project, a cybersecurity platform built for a non-profit, I'm the Scrum Master. I run the team and write user stories, but I also code challenges and plugins. Organising a group and moving it forward is something I've done since 2012 in a travelling game library, and it's what I want to do for a living.",
      ],
    },
    qualities: {
      title: 'My strengths',
      items: [
        {
          name: 'Resilience',
          proof:
            'I joined the BUT in the second semester with no science background. I redid my first year to consolidate, then got into the track I was aiming for.',
        },
        {
          name: 'Long-term commitment',
          proof: "I've volunteered for the same non-profit since 2012, with around fifty events a year.",
        },
        {
          name: 'Analytical mind',
          proof:
            'In a business simulation, I was the finance director. Our decisions were based on numerical simulations, and we finished first in share price five periods in a row.',
        },
        {
          name: 'Teaching',
          proof:
            'I explain the rules of a game to children and local officials alike, and technical choices to a client with no technical background.',
        },
        {
          name: 'Adaptability',
          proof: 'Java, PHP, Python, Docker: I learned each tool when the project needed it.',
        },
        {
          name: 'Technical curiosity',
          proof:
            'I led a personal project from start to finish with AI, down to programming a Raspberry Pi to act as a keyboard.',
        },
      ],
    },
    career: {
      title: 'Career plans',
      paragraphs: [
        "For my second-year internship, I'm looking for a technical role in IT support, systems and networks, or development. Working hands-on with the tools will help me understand the constraints of technical teams, whom I want to work with later on.",
        "After the internship, I plan to do my third year as a work-study student (alternance), then a master's degree at an IAE (university school of management). My goal is to become a Product Owner or Business Analyst in FinTech. Finance is a passion of mine, and I have managed my own investment portfolio since 2022.",
      ],
    },
    timeline: {
      title: 'Timeline',
      steps: [
        {
          date: '2005 – 2016',
          title: 'Home-schooling',
          text: 'I left school at 6. I learned at home while travelling a lot with my mother: Europe, Réunion Island, Morocco. I took an official academic assessment every two years and passed every one.',
        },
        {
          date: '2012',
          title: 'The non-profit',
          text: 'I join the travelling game library "Jouons ensemble, tous ensemble", renamed Ô Jeux Nomades in 2026. I am now its vice-president.',
        },
        {
          date: '2016 – 2019',
          title: 'High school',
          text: 'I start in a general high school, try the science track, then switch to literature. I graduate (baccalauréat L) in 2019.',
        },
        {
          date: '2019 – 2022',
          title: 'University',
          text: 'Three years, three attempts: Japanese studies, then sociology, then biology. The lockdowns disrupted those years, and I then took a break to think about what I really wanted.',
        },
        {
          date: '2023 – 2024',
          title: 'DU AccES',
          text: 'A science foundation programme at the University of Montpellier. Trying out several subjects confirmed my interest in computer science.',
        },
        {
          date: '2024',
          title: "First year of a CS bachelor's",
          text: 'It was too maths-heavy for me. A bridge programme opened the door to the BUT.',
        },
        {
          date: 'January 2025',
          title: 'BUT in Computer Science',
          text: 'I join directly in the second semester.',
        },
        {
          date: '2025 – 2026',
          title: 'I redo my first year',
          text: 'I fill my gaps, lead two team projects and take part in my first game jam.',
        },
        {
          date: 'September 2026',
          title: 'Second year, information systems track',
          text: 'Scrum Master on the CTF project, PHP e-commerce website, business simulation.',
          current: true,
        },
        {
          date: 'April 2027',
          title: 'Internship',
          text: 'Coming up.',
          future: true,
        },
        {
          date: 'After the BUT',
          title: 'After the BUT',
          text: "A work-study third year, a master's at an IAE, then a Product Owner or Business Analyst role.",
          future: true,
        },
      ],
    },
    outside: {
      title: 'Outside class',
      text: 'top 90 in France on osu!, top 0.5% on League of Legends, ten years of violin, an investment portfolio since 2022 and a non-profit since 2012. Very different fields, with one thing in common: progress over the long run.',
      cta: 'Discover',
    },
  },
};
