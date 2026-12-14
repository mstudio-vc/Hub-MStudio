# Conversion des écrans de maquette (.dc.html) → React + TypeScript

Source : artefact Claude `f041bcbb-f901-4bfb-9468-687b9a5a5a5c`, fichiers `project/P2*.dc.html` (Page 2 · V1.1).
Chaque écran devient `src/screens/<NomDuFichierSans.dc.html>.tsx` avec un `export default function <Nom>()`.
Le routeur charge automatiquement `src/screens/*.tsx` d'après `src/lib/paths.ts`.

Exemples de référence déjà convertis : `src/screens/P2Home.tsx` (liste lue dans l'API), `src/screens/P2Assets.tsx` (filtres locaux), `src/screens/P2AddAsset.tsx` (écriture).

Ce document décrit la procédure de conversion. Les règles générales du front (architecture, style, contribution) sont dans `docs/regles-front.md` et priment en cas de doute.

## Règles

1. **Fidélité visuelle** : mêmes classes CSS (`src/styles/hubv2.css` = `hubv2.css` de la maquette), mêmes styles inline
   (convertis en objets React : `style="font-size: 28px"` → `style={{ fontSize: 28 }}`), mêmes textes (français, typographie conservée : ’ « » …), mêmes couleurs.
   Variables CSS : `style={{ '--i': 3 }}` (typé, autorisé).
2. **Coque** : n'écrivez pas le rail ni l'en-tête à la main, utilisez `src/layouts/` :
   - `<AppShell rail="startups|activity|settings" header={...}>` (`@/layouts/AppShell`) — rend `.app` + `aside.rail` + `main.main` + `.content`.
     `contentStyle` pour un style inline sur `.content` ; `noContent` si la maquette n'a pas de `div.content` (enfants rendus directement dans `main`).
     Le rail actif = celui marqué `class="ri on"` dans la maquette.
   - En-têtes (`@/layouts/headers`) :
     `<StartupHeader startup={…} tab="brand|assets|apps|mkt" back={…} right={...} />` (startup courante + onglets ; en pratique, passez par `StartupPage`, qui charge la startup de l'URL),
     `<StudioHeader title="…" back={...}>{éléments entre le titre et .hr}</StudioHeader>` (« Hub M Studio », Activité),
     `<SettingsHeader tab="general|team|notif|connect" />` (Réglages).
   - Page de réglages : `<SettingsPage tab="…" maxWidth={760}>` (`@/layouts/SettingsPage`) ; sans `maxWidth`, les enfants sont posés directement dans `.content`.
   - Page d'une startup avec fil d'Ariane : `<StartupPage tab="…" back={…} crumbs={[…]}>` (`@/layouts/StartupPage`) ; le fil d'Ariane seul : `<Crumbs items={[…]} />` (`@/components/Crumbs`).
   - Écran en fenêtre modale (sans rail) : `<ModalScreen maxWidth={…}>` + `ModalHeading` / `ModalTitle` / `ModalActions` (`@/layouts/ModalScreen`).
   - Si l'en-tête d'un écran diffère vraiment de ces variantes, écrivez `<header className="hd">…</header>` à la main en réutilisant `HeaderRight`, `BackIcon`.
   - Avant d'écrire un écran, regardez s'il entre dans un gabarit de `src/templates/` : `AssetCategoryPage` (liste de sous-dossiers), `AssetFolderPage` (grille de versions),
     `AssetViewerPage` (visionneuse + téléchargement), `LogoDetailPage`, `TemplateGalleryPage` (modèles marketing), `AppDetailPage`.
3. **Liens** : `href="P2Xxx.dc.html"` → `<Link to={to('P2Xxx')}>` avec `const to = useTo()` (`@/lib/nav`) dans l'espace d'une startup, `pathTo('P2Xxx', { startup })` ailleurs, `paths.P2Xxx` pour une route sans paramètre. Jamais d'URL en dur.
   Ancre `href="#"` ou lien externe → `<a href="…">` normal.
4. **Logos d'outils** : les `<img src="/_blob/…">` deviennent `<ToolLogo tool="…" />` / `<ToolStack tools={[…]} />` / `<ToolIcon tool="…" size={26} />` (`@/components/ToolLogo`).
   Blobs : `e33007d8…` = drive, `26c18bb6…` = canva, `79ac9ab3…` = figma, `90d82047…` = claude, `a0f87834…` = illustrator.
   Tout autre `/_blob/…` (photo, etc.) : remplacer par un bloc de remplacement `<span className="ph" …/>` de même taille, et le signaler.
5. **Icônes** : SVG Phosphor (viewBox 0 0 256 256, fill) → `<Ph d="…" size={…} />` ; SVG à trait (viewBox 24, stroke) → `<Stroke d="…" size={…} />`
   ou `<ChevronRight/>` / `<ChevronLeft/>` (`@/components/Icon`). `PH.grid|history|gear|help|search|plusSquare` existent déjà. Les autres chemins vivent dans `ICONS` (`@/lib/icons`) : ajoutez-y un chemin nouveau au lieu de le déclarer dans l'écran.
   Copiez les chemins `d` exactement.
6. **Logique DC** (`<script type="text/x-dc">` avec `class Component extends DCLogic`) → composant fonction avec `useState`/`useMemo`.
   - `{{x}}` → valeur JS ; `<sc-if value="{{c}}">` → `{c && (…)}` ; `<sc-for list="{{l}}" as="o">` → `{l.map((o, i) => …)}` avec `key`.
   - `onClick="{{fn}}"` → `onClick={fn}` ; `onChange` sur `<select value>` → contrôlé.
   - Les attributs `hint-placeholder-*` sont à ignorer.
   - Garder l'interactivité (onglets, bascules grille/liste, menus, modales, interrupteurs…).
7. **Données** : le contenu de la maquette (listes, noms, chiffres, couleurs de la startup) va dans `src/mocks/seed/`, est servi par une route de `src/mocks/handlers.ts` et lu par un hook de `src/api/`. L'écran ne contient que ce qui relève de l'interface. Pas de `any`.
   Ce qui sert à plusieurs écrans vit dans les dossiers partagés, pas dans l'écran : composants dans `components/` (`FolderCard`, `VersionCard`, `TemplateCard`,
   `PageTitle`, `Choice`, `Detail`, `Toast`, `ViewControls`, `Rows`, `Switch`, `Stepper`, `StartupCard`, `AppCard`, `Device`, `WorkspaceMark`…), constantes d'interface dans `lib/` (`icons.ts`, `marketing.ts`).
   Un écran trop long pour rester lisible (brand book, configuration) se découpe dans `components/<écran>/` (`components/brand/`, `components/onboarding/`),
   ses données dans `lib/` ; l'écran ne garde que l'état et l'assemblage.
   Un composant local au fichier reste autorisé tant qu'il n'est utilisé que par cet écran ; dès qu'un second écran en a besoin, déplacez-le.
   N'ajoutez aucun fichier dans `screens/` qui ne soit pas un écran déclaré dans `lib/paths.ts`.
   Une variante de rendu propre à un écran se traduit par une prop du composant partagé, jamais par une copie.
8. `<button>` : toujours `type="button"`. `class` → `className`, `for` → `htmlFor`, `tabindex` → `tabIndex`, attributs SVG en camelCase (`stroke-width` → `strokeWidth`).
9. Ignorer `<helmet>` (polices déjà chargées dans `index.html`) et `support.js`.
10. Vérifier : `pnpm check` (typecheck + règles front) depuis la racine du dépôt doit passer.
