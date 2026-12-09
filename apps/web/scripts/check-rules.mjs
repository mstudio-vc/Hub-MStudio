#!/usr/bin/env node
// Contrôle automatique des règles front (docs/regles-front.md). Sans dépendance : `pnpm check:rules`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const SRC = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src');
const rel = (f) => path.relative(SRC, f).split(path.sep).join('/');
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(dir, e.name);
  return e.isDirectory() ? walk(p) : [p];
});

const files = walk(SRC);
const code = files.filter((f) => /\.tsx?$/.test(f));
const errors = [];
const warnings = [];
const err = (rule, file, msg) => errors.push(`[${rule}] ${file} — ${msg}`);
const warn = (rule, file, msg) => warnings.push(`[${rule}] ${file} — ${msg}`);

/** Couches, de la plus basse à la plus haute : un fichier n'importe que sa couche ou une couche plus basse. */
const LAYERS = ['lib', 'api', 'components', 'layouts', 'templates', 'screens'];
const layerOf = (r) => LAYERS.indexOf(r.split('/')[0]);
/** Longueurs maximales (lignes). */
const MAX_LINES = { screens: 150, default: 300 };
/** Fichiers où les chemins d'icônes et de logos sont déclarés. */
const ICON_FILES = ['lib/icons.ts', 'lib/brandPaths.ts', 'components/Icon.tsx', 'components/ToolLogo.tsx'];

// A2 — screens/ ne contient que les écrans déclarés dans lib/paths.ts, et tous y sont.
const paths = fs.readFileSync(path.join(SRC, 'lib/paths.ts'), 'utf8');
const ids = [...paths.matchAll(/^\s{2}(\w+):\s*'/gm)].map((m) => m[1]);
const PARAM_ROUTES = new Set([...paths.matchAll(/^\s{2}(\w+):\s*'[^']*:[^']*'/gm)].map((m) => m[1]));
const screenFiles = fs.readdirSync(path.join(SRC, 'screens'));
for (const f of screenFiles) {
  if (!ids.includes(f.replace(/\.tsx$/, ''))) err('A2', `screens/${f}`, 'n’est pas un écran déclaré dans lib/paths.ts');
}
for (const id of ids) {
  if (!screenFiles.includes(`${id}.tsx`)) err('A2', 'lib/paths.ts', `l’écran ${id} n’a pas de fichier screens/${id}.tsx`);
}

for (const f of code) {
  const r = rel(f);
  const text = fs.readFileSync(f, 'utf8');
  const lines = text.split('\n');
  const layer = layerOf(r);

  // A3 — sens des dépendances.
  for (const m of text.matchAll(/from\s+'([^']+)'/g)) {
    const spec = m[1];
    let target = null;
    if (spec.startsWith('@/')) target = spec.slice(2);
    else if (spec.startsWith('.')) target = rel(path.resolve(path.dirname(f), spec));
    if (target === null) continue;
    // D2 — la simulation n'est branchée qu'au démarrage ; D3 — un composant ne connaît de l'API que ses types.
    if (target.startsWith('mocks/') && !r.startsWith('mocks/') && r !== 'main.tsx') err('D2', r, `importe ${target} : seul main.tsx démarre la simulation`);
    if (r.startsWith('components/') && target.startsWith('api/') && !new RegExp(`import type [^;]*'${spec.replace(/[/.]/g, '\\$&')}'`).test(text)) err('D3', r, `importe ${target} autrement qu'en \`import type\``);
    if (/\.css$/.test(spec) && r !== 'main.tsx') err('S1', r, `importe une feuille de style (${spec}) : seul main.tsx le fait`);
    const tl = layerOf(target);
    if (layer === -1 || tl === -1) continue;
    if (tl > layer) err('A3', r, `importe ${target} : « ${LAYERS[layer]} » ne dépend pas de « ${LAYERS[tl]} »`);
    if (layer === LAYERS.indexOf('screens') && tl === layer) err('A3', r, `importe un autre écran (${target})`);
  }

  // A4 — taille des fichiers.
  const max = r.startsWith('screens/') ? MAX_LINES.screens : MAX_LINES.default;
  if (!ICON_FILES.includes(r) && lines.length > max) err('A4', r, `${lines.length} lignes (maximum ${max}) : à découper`);

  lines.forEach((line, i) => {
    const at = `${r}:${i + 1}`;
    // N1 — pas d'URL interne en dur.
    if (/\b(to|href)=(\{?["'`])\/(?!\/)/.test(line)) err('N1', at, 'URL interne en dur : utiliser paths.X');
    // N1 — une route à paramètres se construit avec useTo() ou pathTo().
    for (const m of line.matchAll(/\bpaths\.(P2\w+)/g)) if (PARAM_ROUTES.has(m[1])) err('N1', at, `paths.${m[1]} contient des paramètres : utiliser useTo() ou pathTo()`);
    // T1 — pas de any.
    if (/(:\s*any\b|\bas\s+any\b|<any>)/.test(line)) err('T1', at, '`any` interdit');
    // D1 — pas d'appel réseau hors de src/api/.
    if (!r.startsWith('api/') && /\b(fetch|axios)\s*\(|new\s+XMLHttpRequest/.test(line)) err('D1', at, 'appel réseau hors de src/api/');
    // I1 — chemins d'icônes centralisés.
    if (!ICON_FILES.includes(r) && /['"]M-?\d[\d.,A-Za-z\s-]{80,}['"]/.test(line)) err('I1', at, 'chemin d’icône en dur : à déplacer dans lib/icons.ts');
  });
}

// S1 — pas de feuille de style en dehors des deux fichiers de styles/.
const STYLES = ['styles/hubv2.css', 'styles/global.css'];
for (const f of files.filter((x) => /\.(css|scss|less)$/.test(x))) {
  if (!STYLES.includes(rel(f))) err('S1', rel(f), `feuille de style supplémentaire : seules ${STYLES.join(' et ')} existent`);
}

for (const w of warnings) console.log(`avertissement ${w}`);
for (const e of errors) console.error(`erreur ${e}`);
console.log(`\nRègles front : ${errors.length} erreur(s), ${warnings.length} avertissement(s) sur ${code.length} fichiers.`);
process.exit(errors.length ? 1 : 0);
