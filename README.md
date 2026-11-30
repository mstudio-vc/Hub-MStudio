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
pnpm dev          # http://localhost:5173
pnpm build        # typecheck + build de production
```

## Front (`apps/web`)

- `src/screens/` — un fichier par écran de la maquette (`P2Brand.tsx`, `P2Assets.tsx`, …).
- `src/lib/paths.ts` — table écran → URL ; le routeur (`src/router.tsx`) charge chaque écran à la demande.
- `src/components/Shell.tsx` — coque commune : rail, en-têtes (studio / startup à onglets), fil d'Ariane.
- `src/components/ToolLogo.tsx` — logos Google Drive, Figma, Canva, Claude, Illustrator.
- `src/styles/hubv2.css` — feuille de style de la maquette (noir et blanc).
- `CONVERSION.md` — règles suivies pour convertir la maquette.

Toutes les données sont des données de démonstration (startup Tajiri), codées en dur dans les écrans.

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
