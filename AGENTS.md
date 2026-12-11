# HippolyteDev V2

HippolyteDev est un site commercial B2B qui présente une activité de conception
et de développement de logiciels sur mesure.

## Architecture

- Générer toutes les pages en statique avec Astro. Placer les routes dans
  `src/pages/` et les ressources publiques dans `public/`.
- Utiliser Node.js 24 et npm. Conserver `package-lock.json` et utiliser `npm ci`
  pour les installations reproductibles.
- Utiliser TypeScript en mode strict et Tailwind CSS v4 via le plugin Vite
  officiel. La feuille `src/styles/global.css` limite la détection des classes à
  `src/`.
- Utiliser le HTML natif et limiter le JavaScript navigateur aux interactions
  qui le nécessitent. Prioriser la performance, l’accessibilité et le
  référencement.
- Garder une architecture simple. Exclure les frameworks UI supplémentaires,
  les bibliothèques de composants ou d’animations, le backend, la base de
  données, les ORM, l’authentification et le back-office.

## Vérifications et hébergement

- Pour les modifications courantes, relire uniquement les fichiers touchés.
  Ne lancer ni tests, ni build, ni lint, ni contrôle de formatage ou de typage
  par défaut. Ne pas démarrer de serveur pour effectuer des captures ou une
  vérification responsive systématique.
- Réserver ces vérifications à une demande explicite ou à l'audit final demandé
  par l'utilisateur. Lors d'une demande ponctuelle, exécuter uniquement les
  vérifications demandées. Lors de l'audit final, utiliser `npm run lint`,
  `npm run format:check`, `npm run typecheck`, `npm run build` et `npm test`,
  puis vérifier le rendu sur ordinateur, tablette et mobile.
- Héberger la sortie statique `dist/` sur Vercel. Préserver `maintenance/` et
  les visuels des réalisations dans `public/image/`.
- Garder les secrets et les configurations locales hors de Git. La V2
  fonctionne sans fichier d’environnement et ne charge pas le fichier
  `.env` hérité.
