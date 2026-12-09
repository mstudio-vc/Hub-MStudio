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

Avant de contribuer au front, lire [`docs/regles-front.md`](docs/regles-front.md).

## Front (`apps/web`)

- `src/screens/` — un fichier par écran de la maquette (`P2Brand.tsx`, `P2Assets.tsx`, …) : les données de l'écran et l'assemblage des composants.
- `src/lib/paths.ts` — table écran → URL ; le routeur (`src/router.tsx`) charge chaque écran à la demande.
- `src/layouts/` — coque commune : `AppShell` (rail + zone principale), en-têtes (`StartupHeader`, `StudioHeader`, `SettingsHeader`), `StartupPage` (coque + fil d'Ariane), `SettingsPage`, `ModalScreen`.
- `src/templates/` — gabarits de page partagés par une famille d'écrans : `FolderListPage`, `VersionGridPage`, `AssetViewerPage`, `LogoDetailPage`, `TemplateGalleryPage`, `AppDetailPage`.
- `src/components/` — composants réutilisables : cartes (`FolderCard`, `VersionCard`, `TemplateCard`), titres de page, choix (`Choice`), panneau de détail (`Detail`), `Toast`, `Crumbs`, bascule grille/liste, logos d'outils (`ToolLogo`), icônes (`Icon`).
  Les composants propres à un seul écran volumineux sont rangés par sous-dossier : `components/brand/` (tuiles du brand book), `components/onboarding/` (carte de source, fenêtre d'autorisation).
- `src/lib/` — données partagées : `icons.ts` (chemins d'icônes), `palette.ts` (couleurs Tajiri), `marketing.ts` (familles de modèles), `logo.ts` (déclinaisons du logo), `brand.ts` (contenu du brand book), `onboarding.ts` (sources à connecter).
- `src/styles/hubv2.css` — feuille de style de la maquette (noir et blanc).
- `CONVERSION.md` — règles suivies pour convertir la maquette.

Toutes les données sont des données de démonstration (startup Tajiri), codées en dur : dans l'écran quand elles lui sont propres, dans `src/lib/` quand elles sont partagées.

### Parcours principaux

| Écran | URL |
| --- | --- |
| Startups | `/` |
| Configuration | `/configuration` |
| Brand book Tajiri | `/tajiri/brand-book` |
| Assets | `/tajiri/assets` |
| Applications | `/tajiri/applications` |
| Marketing | `/tajiri/marketing` |
| Réglages | `/reglages` |
