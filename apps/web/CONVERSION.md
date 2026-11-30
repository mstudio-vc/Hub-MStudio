# Conversion des écrans de maquette (.dc.html) → React + TypeScript

Source : artefact Claude `f041bcbb-f901-4bfb-9468-687b9a5a5a5c`, fichiers `project/P2*.dc.html` (Page 2 · V1.1).
Chaque écran devient `src/screens/<NomDuFichierSans.dc.html>.tsx` avec un `export default function <Nom>()`.
Le routeur charge automatiquement `src/screens/*.tsx` d'après `src/lib/paths.ts`.

Exemples de référence déjà convertis : `src/screens/P2Home.tsx`, `src/screens/P2Logos.tsx`.

## Règles

1. **Fidélité visuelle** : mêmes classes CSS (`src/styles/hubv2.css` = `hubv2.css` de la maquette), mêmes styles inline
   (convertis en objets React : `style="font-size: 28px"` → `style={{ fontSize: 28 }}`), mêmes textes (français, typographie conservée : ’ « » …), mêmes couleurs.
   Variables CSS : `style={{ '--i': 3 }}` (typé, autorisé).
2. **Coque** : n'écrivez pas le rail ni l'en-tête à la main, utilisez `@/components/Shell` :
   - `<AppShell rail="startups|activity|settings" header={...}>` — rend `.app` + `aside.rail` + `main.main` + `.content`.
     `contentStyle` pour un style inline sur `.content` ; `noContent` si la maquette n'a pas de `div.content` (enfants rendus directement dans `main`).
     Le rail actif = celui marqué `class="ri on"` dans la maquette.
   - En-tête startup (Tajiri + onglets) : `<StartupHeader tab="brand|assets|apps|mkt" back={{ to: paths.X, label: 'Assets' }} right={...} />`.
     `back` correspond au `a.backic` (retour), `right` = éléments ajoutés dans `.hr` avant la pile de logos.
   - En-tête studio (« Hub M Studio », Réglages, Activité) : `<StudioHeader title="…" back={...}>{éléments entre le titre et .hr}</StudioHeader>`.
   - Fil d'Ariane : `<Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Logo' }]} />`.
   - Si l'en-tête d'un écran diffère vraiment de ces variantes, écrivez `<header className="hd">…</header>` à la main en réutilisant `HeaderRight`, `BackIcon`.
3. **Liens** : `href="P2Xxx.dc.html"` → `<Link to={paths.P2Xxx}>` (`react-router-dom`, `paths` depuis `@/lib/paths`). Jamais d'URL en dur.
   Ancre `href="#"` ou lien externe → `<a href="…">` normal.
4. **Logos d'outils** : les `<img src="/_blob/…">` deviennent `<ToolLogo tool="…" />` / `<ToolStack tools={[…]} />` / `<ToolIcon tool="…" size={26} />` (`@/components/ToolLogo`).
   Blobs : `e33007d8…` = drive, `26c18bb6…` = canva, `79ac9ab3…` = figma, `90d82047…` = claude, `a0f87834…` = illustrator.
   Tout autre `/_blob/…` (photo, etc.) : remplacer par un bloc de remplacement `<span className="ph" …/>` de même taille, et le signaler.
5. **Icônes** : SVG Phosphor (viewBox 0 0 256 256, fill) → `<Ph d="…" size={…} />` ; SVG à trait (viewBox 24, stroke) → `<Stroke d="…" size={…} />`
   ou `<ChevronRight/>` / `<ChevronLeft/>` (`@/components/Icon`). `PH.grid|history|gear|help|search|plusSquare` existent déjà.
   Copiez les chemins `d` exactement.
6. **Logique DC** (`<script type="text/x-dc">` avec `class Component extends DCLogic`) → composant fonction avec `useState`/`useMemo`.
   - `{{x}}` → valeur JS ; `<sc-if value="{{c}}">` → `{c && (…)}` ; `<sc-for list="{{l}}" as="o">` → `{l.map((o, i) => …)}` avec `key`.
   - `onClick="{{fn}}"` → `onClick={fn}` ; `onChange` sur `<select value>` → contrôlé.
   - Les attributs `hint-placeholder-*` sont à ignorer.
   - Garder l'interactivité (onglets, bascules grille/liste, menus, modales, interrupteurs…).
7. **Données** : extraire les listes répétées dans des constantes typées en haut du fichier puis `.map()` (comme `P2Home.tsx`).
   Pas de `any`. Composants locaux au fichier autorisés. Ne modifiez **pas** les fichiers partagés (`components/`, `lib/`, `styles/`, `router.tsx`) : si un helper manque, définissez-le localement.
8. `<button>` : toujours `type="button"`. `class` → `className`, `for` → `htmlFor`, `tabindex` → `tabIndex`, attributs SVG en camelCase (`stroke-width` → `strokeWidth`).
9. Ignorer `<helmet>` (polices déjà chargées dans `index.html`) et `support.js`.
10. Vérifier : `npx tsc -p . --noEmit` depuis `apps/web` doit passer pour vos fichiers.
