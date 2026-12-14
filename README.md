# Hub M Studio

Monorepo pnpm : front React + TypeScript (Vite) et emplacement du backend.

```
apps/
  web/   Front — React 19, TypeScript, Vite, React Router (52 écrans de la maquette « Page 2 · V1.1 »)
  api/   Backend — vide pour l'instant
```

## Démarrer

```bash
pnpm install
pnpm dev          # http://localhost:5180
pnpm build        # typecheck + build de production
pnpm check        # typecheck + contrôle des règles front
```

Il n'y a pas encore de backend : l'API est simulée dans le navigateur par [MSW](https://mswjs.io) (`apps/web/src/mocks/`). Les appels `/api/…` sont visibles dans l'onglet Réseau. Variables : `VITE_API_MOCK=off` coupe la simulation, `VITE_API_URL` change l'adresse de l'API, `VITE_API_DELAY` règle le délai simulé (120 ms par défaut).

Avant de contribuer au front, lire [`docs/regles-front.md`](docs/regles-front.md).

## Front (`apps/web`)

- `src/screens/` — un fichier par écran de la maquette (`P2Brand.tsx`, `P2Assets.tsx`, …) : l'état de l'écran et l'assemblage des composants.
- `src/lib/paths.ts` — table écran → URL, avec les paramètres `:startup`, `:folder`, `:item`, `:app?` ; le routeur (`src/router.tsx`) charge chaque écran à la demande. `src/lib/nav.ts` fournit `useTo()` pour construire les liens.
- `src/api/` — accès aux données : client HTTP, lecture avec cache (`useResource`), hooks par domaine, types.
- `src/mocks/` — backend simulé : routes interceptées, base en mémoire, données de démonstration (`seed/`).
- `src/layouts/` — coque commune : `AppShell` (rail + zone principale), en-têtes (`StartupHeader`, `StudioHeader`, `SettingsHeader`), `StartupPage` (coque + fil d'Ariane), `SettingsPage`, `ModalScreen`.
- `src/templates/` — gabarits de page partagés par une famille d'écrans : `AssetCategoryPage`, `AssetFolderPage`, `AssetViewerPage`, `LogoDetailPage`, `TemplateGalleryPage`, `AppDetailPage`.
- `src/components/` — composants réutilisables : cartes (`FolderCard`, `VersionCard`, `TemplateCard`), titres de page, choix (`Choice`), panneau de détail (`Detail`), `Toast`, `Crumbs`, bascule grille/liste, logos d'outils (`ToolLogo`), icônes (`Icon`).
  Les composants propres à un seul écran volumineux sont rangés par sous-dossier : `components/brand/` (tuiles du brand book), `components/onboarding/` (carte de source, fenêtre d'autorisation).
- `src/lib/` — constantes de l'interface : `icons.ts` (chemins d'icônes), `marketing.ts` (familles de modèles), `format.ts`.
- `src/styles/hubv2.css` — feuille de style de la maquette (noir et blanc).
- `CONVERSION.md` — règles suivies pour convertir la maquette.

Les 20 startups du studio sont navigables. Tajiri reprend le contenu de la maquette ; les 19 autres reçoivent un contenu générique à leurs couleurs. Les ajouts (asset, application) et les réglages sont simulés en mémoire et remis à zéro au rechargement.

### Parcours principaux

| Écran | URL |
| --- | --- |
| Startups | `/` |
| Configuration | `/configuration` |
| Brand book | `/tajiri/brand-book` |
| Assets | `/tajiri/assets` |
| Applications | `/tajiri/applications` |
| Marketing | `/tajiri/marketing` |
| Réglages | `/reglages` |
