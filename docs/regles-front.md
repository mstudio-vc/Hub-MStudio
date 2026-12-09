# Règles front — Hub M Studio

Ces règles s'appliquent à tout ce qui entre dans `apps/web`. Elles s'adressent aux développeurs et aux designers qui contribuent au hub, qu'ils soient du studio ou d'une startup.

Chaque règle porte un identifiant (`A3`, `S2`…) : citez-le en revue. La colonne « Contrôle » des tableaux dit si la règle est vérifiée par `pnpm check` (**auto**) ou en revue de code (**revue**).

## 1. Qui décide

Le hub est un produit du M Studio. Il sert toutes les startups du studio ; aucune n'en est propriétaire.

| Id | Règle | Contrôle |
| --- | --- | --- |
| G1 | Le M Studio arbitre : en cas de désaccord sur le design ou l'architecture, c'est le studio qui tranche, pas l'auteur de la contribution. | revue |
| G2 | La maquette validée par le studio est la source de vérité du rendu. Le code la reproduit ; il ne l'améliore pas de sa propre initiative. Un écart constaté se signale, il ne se corrige pas en silence. | revue |
| G3 | Toute modification des fondations demande l'accord du studio avant d'être codée : `styles/`, `layouts/`, `lib/paths.ts`, `router.tsx`, et ce document. | revue |
| G4 | Rien ne part sur `main` sans revue. | revue |

## 2. Principes

1. **Le hub est noir et blanc, les startups apportent la couleur.** Les couleurs, noms et logos d'une startup sont des données, jamais des choix d'interface.
2. **Un besoin, un seul endroit.** Avant d'écrire un composant, on cherche celui qui existe. Une variante est une prop, pas une copie.
3. **Le partagé se mérite.** Un élément naît dans l'écran qui en a besoin ; il monte dans un dossier partagé quand un deuxième écran s'en sert.
4. **Un écran assemble, il ne construit pas.** Il contient ses données et l'agencement des briques, pas de la mise en page réinventée.
5. **Pas d'architecture d'avance.** On n'ajoute ni couche, ni bibliothèque, ni abstraction pour un besoin qui n'existe pas encore.

## 3. Pour les designers

| Id | Règle | Contrôle |
| --- | --- | --- |
| M1 | Tout changement visuel passe d'abord par la maquette, validée par le studio, puis par le code. Jamais l'inverse. | revue |
| M2 | L'interface du hub n'utilise que les jetons de `hubv2.css` (`--bg`, `--soft`, `--soft-2`, `--line`, `--line-2`, `--ink`, `--ink-2`, `--ink-3`, `--r`, `--ease`). Un nouveau jeton se demande au studio. | revue |
| M3 | Avant de dessiner un nouvel élément, vérifier qu'une classe ou un composant existant ne couvre pas le besoin (cartes, lignes, boutons `btn`, puces `chip`, étiquettes `tag`, champs `input`…). | revue |
| M4 | Un nouvel écran entre dans un gabarit existant chaque fois que c'est possible (liste de dossiers, grille de versions, visionneuse, galerie de modèles, détail d'application, page de réglages, fenêtre modale). Un nouveau gabarit se justifie auprès du studio. | revue |
| M5 | Chaque écran qui affichera des données réelles est dessiné avec ses états : chargement, vide, erreur, accès refusé. | revue |
| M6 | Les contenus d'une startup (couleurs, logo, textes) sont livrés comme contenu de démonstration, séparés de l'interface du hub. | revue |

## 4. Architecture

### Où ranger quoi

| Dossier (`apps/web/src`) | Contenu | Ce qui n'y va pas |
| --- | --- | --- |
| `screens/` | Un fichier par écran déclaré dans `lib/paths.ts` : état de l'écran et assemblage. | Tout fichier qui n'est pas un écran ; des données de démonstration. |
| `templates/` | Gabarit de page commun à une famille d'écrans ; il lit ses données dans `api/`. | Un gabarit utilisé par un seul écran. |
| `layouts/` | Coque de l'application : rail, en-têtes, pages types, fenêtre modale. | Du contenu d'écran. |
| `components/` | Composants réutilisables. Sous-dossier `components/<écran>/` pour les morceaux d'un écran trop long (`brand/`, `onboarding/`). | Des données, des appels réseau. |
| `lib/` | Constantes de l'interface et fonctions pures (`paths`, `nav`, `icons`, `marketing`, `format`). | Du JSX, des composants, des données d'une startup. |
| `styles/` | `hubv2.css` (feuille de la maquette) et `global.css` (remise à zéro). | Toute autre feuille de style. |
| `api/` | Seul accès aux données : client HTTP (`http.ts`), lecture avec cache (`resource.ts`), fonctions et hooks par domaine (`startups.ts`, `studio.ts`), types du front (`types.ts`). | De l'affichage. |
| `mocks/` | Simulation du backend avec MSW : routes interceptées (`handlers.ts`), base en mémoire (`db.ts`), données de démonstration (`seed/`). | Tout code dont l'interface dépend : rien n'importe `mocks/`, sauf `main.tsx`. |

### Règles

| Id | Règle | Contrôle |
| --- | --- | --- |
| A1 | Chaque fichier va dans le dossier du tableau ci-dessus. Pas de nouveau dossier à la racine de `src/` sans accord du studio. | revue |
| A2 | `screens/` ne contient que des écrans déclarés dans `lib/paths.ts`, et chaque écran déclaré a son fichier. | auto |
| A3 | Sens des dépendances : `screens` → `templates` → `layouts` → `components` → `api` → `lib`. Un fichier n'importe jamais une couche placée avant la sienne dans cette chaîne, et un écran n'importe jamais un autre écran. | auto |
| A4 | Un écran fait 150 lignes au plus, tout autre fichier 300 au plus. Au-delà, on découpe. | auto |
| A5 | Règle de promotion : un composant local reste dans son écran tant qu'il ne sert qu'à lui ; au deuxième usage, il déménage dans `components/` (ou ses données dans `lib/`). On ne copie jamais. | revue |
| A6 | Une différence de rendu entre deux écrans se traduit par une prop du composant partagé, avec une valeur par défaut égale au cas le plus courant. | revue |
| A7 | Les imports entre dossiers passent par l'alias `@/` ; les imports relatifs sont réservés aux fichiers d'un même dossier. | revue |

Le hub reste une application unique, organisée par dossiers. On n'introduit pas de couches « domaine / application / infrastructure », de monorepo de bibliothèques ni de micro-frontends : la taille du produit ne le justifie pas. Cette décision se réexamine avec le studio si le hub change d'échelle.

## 5. Navigation

| Id | Règle | Contrôle |
| --- | --- | --- |
| N1 | Aucune URL interne en dur. Dans l'espace d'une startup, un lien se construit avec `useTo()` (`@/lib/nav`), qui reprend les paramètres de la page courante : `to('P2Assets')`, `to('P2AssPhotosD', { folder })`. Hors de cet espace, avec `pathTo('P2Brand', { startup })`. `paths.X` ne sert directement que pour les routes sans paramètre. | auto |
| N2 | Ajouter un écran = une ligne dans `lib/paths.ts` + un fichier `screens/<Id>.tsx`. Le routeur ne se modifie pas. Les paramètres d'URL admis sont `:startup`, `:folder`, `:item` et `:app?`. | revue |
| N3 | Une URL publiée ne change pas sans accord du studio (G3) : des liens existent déjà dans des messages et des documents. | revue |
| N4 | Un nouvel écran est atteignable depuis l'interface. Un écran sans lien entrant se signale dans la demande de fusion. | revue |

## 6. Composants et style

| Id | Règle | Contrôle |
| --- | --- | --- |
| C1 | Un composant par responsabilité, nommé en PascalCase d'après ce qu'il est (`FolderCard`), pas d'après l'écran qui l'utilise. Son fichier porte une phrase de commentaire qui dit à quoi il sert. | revue |
| C2 | Pas de coque écrite à la main : rail, en-tête, fil d'Ariane et fenêtre modale viennent de `layouts/`. | revue |
| S1 | Aucune nouvelle feuille de style, aucune bibliothèque de style (CSS-in-JS, utilitaires, kit de composants). | auto |
| S2 | `hubv2.css` suit la maquette : on n'y ajoute une classe que si la maquette l'introduit (M1, G3). | revue |
| S3 | L'interface du hub prend ses couleurs dans les jetons (`var(--ink)`…). Une couleur en dur n'est admise que pour le contenu d'une startup ou une illustration. | revue |
| S4 | Les styles en ligne reproduisent la maquette. Dans un composant partagé, une valeur qui varie d'un écran à l'autre arrive par prop, pas par un `style` passé de l'extérieur. | revue |
| I1 | Les chemins d'icônes vivent dans `lib/icons.ts` (`ICONS`) ou `components/Icon.tsx` (`PH`). On n'en déclare pas dans un écran. | auto |
| I2 | Les logos d'outils passent par `ToolLogo` / `ToolIcon` / `ToolStack`. | revue |

## 7. Données et état

Il n'y a pas encore de backend. L'interface appelle une vraie API HTTP (`/api/…`) et MSW y répond dans le navigateur à partir de `mocks/`. Le jour où le backend existe, on retire la simulation (`VITE_API_MOCK=off`) sans toucher aux écrans. Les écritures simulées vivent en mémoire et sont remises à zéro au rechargement de la page.

| Id | Règle | Contrôle |
| --- | --- | --- |
| D1 | Aucun appel réseau hors de `src/api/`. Un écran, un gabarit ou un layout lit ses données avec un hook de `api/` (`useStartup()`, `useAssetFolder(kind)`…) et écrit avec une fonction de `api/` (`addAsset`, `saveGeneralSettings`…). | auto |
| D2 | Rien n'importe `mocks/`, sauf `main.tsx` qui démarre la simulation. Une donnée de démonstration s'ajoute dans `mocks/seed/` et se sert par une route de `mocks/handlers.ts`, jamais dans un écran. | auto |
| D3 | Un composant de `components/` ne lit pas l'API : il reçoit ses données par props et n'importe de `api/` que des types (`import type`). | auto |
| D5 | Les types de `api/types.ts` sont ceux du front. Si le backend répond dans un autre format, la conversion se fait dans `api/`, et l'interface ne connaît que le type du front. | revue |
| D6 | Une route ajoutée à l'API se déclare aux deux endroits dans la même demande de fusion : la fonction ou le hook dans `api/`, la réponse simulée dans `mocks/handlers.ts`. | revue |
| D7 | Après une écriture, la fonction de `api/` invalide les lectures concernées (`invalidate(prefix)`) ; l'écran ne recharge rien à la main. | revue |
| D8 | Pendant un chargement, la page précédente reste affichée ; une ressource introuvable ramène à l'accueil. Les états vide, erreur et accès refusé restent à dessiner (M5) avant d'être codés. | revue |
| D4 | Les couleurs, le nom et la typographie d'une startup viennent de l'API (`startup.brand`) et descendent par props. Aucune couleur de startup en dur dans un composant, un gabarit ou un écran. Seules exceptions : les sections rédigées du brand book de Tajiri (`components/brand/`) et l'écran de référence `P2OpenClaude`. | revue |
| E1 | L'état local d'un écran reste dans l'écran (`useState`). Ce qui se partage par lien va dans l'URL : la startup, le dossier et l'élément affichés sont des paramètres de route, pas de l'état. | revue |
| E2 | Pas de store global ni de bibliothèque d'état sans décision du studio : les données serveur passent par `useResource` (`api/resource.ts`). | revue |

## 8. Code

| Id | Règle | Contrôle |
| --- | --- | --- |
| T1 | TypeScript strict, pas de `any`. | auto |
| T2 | `pnpm typecheck` et `pnpm build` passent ; aucun import ni variable inutilisé. | auto |
| T3 | Aucune dépendance ajoutée à `package.json` sans accord du studio. | revue |
| X1 | Accessibilité : `<button type="button">`, un `aria-label` sur tout contrôle sans texte, un `aria-label` sur les régions (`section`, `nav`), navigation possible au clavier. | revue |
| X2 | Les textes de l'interface sont en français, avec la typographie de la maquette (’ « » …). Les commentaires et messages de commit aussi. | revue |

La conversion d'un écran de maquette en React suit en plus la procédure de `apps/web/CONVERSION.md`.

## 9. Contribuer

| Id | Règle | Contrôle |
| --- | --- | --- |
| P1 | Une branche par sujet, nommée `type/sujet-court` (`feat/`, `fix/`, `refactor/`, `docs/`). Jamais de commit direct sur `main`. | revue |
| P2 | Une demande de fusion fait une seule chose : un refactor ne change pas le rendu, une évolution visuelle ne réorganise pas le code. | revue |
| P3 | Un refactor prouve qu'il n'a rien changé à l'écran (comparaison du DOM avant/après sur les écrans touchés, ou captures). | revue |
| P4 | Une évolution visuelle renvoie à la maquette validée dont elle provient. | revue |
| P5 | Avant de demander une revue : `pnpm check` et `pnpm build` passent. | auto |

### Avant de demander une revue

- [ ] `pnpm check` (typecheck + règles) et `pnpm build` passent.
- [ ] J'ai cherché un composant, un gabarit ou une classe existants avant d'en créer.
- [ ] Rien n'est copié-collé d'un autre écran.
- [ ] Les liens utilisent `paths`, les icônes `ICONS`, les couleurs d'interface les jetons.
- [ ] Le rendu correspond à la maquette validée ; les écarts sont listés dans la demande.
- [ ] Si j'ai touché aux fondations (G3), le studio a donné son accord avant.

## 10. Contrôle automatique

`pnpm check` lance le typecheck puis `apps/web/scripts/check-rules.mjs`, qui vérifie A2, A3, A4, I1, N1, S1, D1, D2, D3 et T1. Une erreur fait échouer la commande.

Quand une règle « revue » revient souvent en défaut, on l'automatise dans ce script plutôt que de la rappeler.

## 11. Dette connue

À résorber, sans la reproduire :

- Classes utilisées dans le code mais absentes de `hubv2.css` : `frame`, `frame-url`, `badge`, `dot`.
- Écrans sans lien entrant : `P2Continue`, `P2OpenClaude` (N4).
- Les startups autres que Tajiri n'ont pas de contenu dans la maquette : leurs assets, applications et brand book sont générés par `mocks/seed/` à partir de leur carte d'accueil.
- Un logo ajouté par « Ajouter un asset » ouvre la fiche du logo principal : la maquette ne prévoit pas de fiche pour un logo supplémentaire.
