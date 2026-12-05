# Portfolio d'Evy Lewandowski

Site personnel bilingue : le français est à la racine (`/`), l'anglais sous `/en/`.
Il est publié sur GitHub Pages : https://evylewandowski.github.io/

## Technologies

- [Astro](https://astro.build) (site statique) et MDX pour les pages de projets.
- Polices libres (Fontsource) : Cinzel, Cormorant Garamond, Source Sans 3.
- Icônes : Lucide et Simple Icons.
- Aucun cookie, aucun traceur, aucune mesure d'audience.

## Lancer le site sur son ordinateur

Il faut Node.js 22 ou plus récent. Dans PowerShell, depuis ce dossier :

```powershell
npm.cmd install
npm.cmd run dev
```

Le site s'ouvre sur http://localhost:4321/. (`npm.cmd` évite le blocage des scripts `.ps1` par PowerShell.)

Pour fabriquer la version finale dans le dossier `dist/` : `npm.cmd run build`.

## Où modifier quoi

| Quoi | Où |
|---|---|
| Adresse e-mail, LinkedIn, GitHub, CV, identifiant Formspree | `src/config.ts` (le seul endroit) |
| Textes de l'interface (menus, boutons, pied de page) | `src/i18n/ui.ts` |
| Textes de l'accueil | `src/data/home.ts` |
| Pages de projets | `src/content/projets/fr/` et `src/content/projets/en/` (fichiers `.mdx`) |
| Cartes « En dehors des cours » | `src/data/outside.ts` |
| Couleurs et thèmes clair / sombre | `src/styles/theme.css` |
| Images | `src/assets/` (optimisées automatiquement à la construction) |
| CV en PDF | `public/CV_Evy_Lewandowski.pdf` |

## Publication

Chaque envoi (`git push`) sur la branche `main` déclenche le workflow `.github/workflows/deploy.yml`,
qui construit le site et le publie sur GitHub Pages en une à deux minutes.
L'avancement se suit dans l'onglet **Actions** du dépôt.

## Formulaire de contact

Le formulaire envoie les messages à Formspree, qui les transfère par e-mail.
L'identifiant du formulaire (la partie après `https://formspree.io/f/`) se règle dans `src/config.ts`.
Il est public par nature : ce n'est pas un secret.

## Réalisation

Ce portfolio est un projet d'Evy Lewandowski, conçu et piloté de bout en bout :

- **Contenu** : rédaction de tous les textes en français et en anglais, choix et préparation des captures, photos et vidéos.
- **Cahier des charges** : constitution du dossier de départ (structure des pages, contraintes, règles de confidentialité) et des consignes détaillées pour chaque étape.
- **Direction artistique** : choix de l'univers « Corporate + Zelda + naturel », de la palette et des polices, puis arbitrage de chaque proposition visuelle.
- **Relecture et validation** : relecture des textes à chaque phase, audits du site, tests et validation avant chaque mise en ligne.

Le code a été écrit avec Claude Code (Anthropic), un assistant de programmation par IA, sous la direction d'Evy.
