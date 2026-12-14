import type { App, AssetCategory, AssetFolderDetail, AssetKind, BrandBook, NewApp, NewAsset, Startup } from '@/api/types';
import { CATEGORIES, addedFolder, genericAssets, tajiriAssets, type AssetTree } from './seed/assets';
import { STARTUPS, slug } from './seed/startups';
import { ACTIVITY, GENERAL, MEMBERS, NOTIFICATIONS, ONBOARDING, SOURCES, TEMPLATES, appsFor } from './seed/studio';
import { TAJIRI_BRAND_BOOK } from './seed/tajiriBrand';

/*
 * Base en mémoire du mock : construite à partir des données de `seed/`, modifiée par les écritures,
 * remise à zéro au rechargement de la page.
 */

const copy = <T>(value: T): T => structuredClone(value);

export const studio = {
  activity: ACTIVITY,
  general: copy(GENERAL),
  members: MEMBERS,
  notifications: copy(NOTIFICATIONS),
  sources: copy(SOURCES),
  onboarding: copy(ONBOARDING),
  templates: TEMPLATES,
};

export const startups = (): Startup[] => STARTUPS;
export const startup = (id: string): Startup | undefined => STARTUPS.find((s) => s.slug === id);

const trees = new Map<string, AssetTree>();
function tree(s: Startup): AssetTree {
  let t = trees.get(s.slug);
  if (!t) { t = s.slug === 'tajiri' ? tajiriAssets() : genericAssets(s.brand); trees.set(s.slug, t); }
  return t;
}

const isKind = (kind: string): kind is AssetKind => CATEGORIES.some((c) => c.kind === kind);

function category(s: Startup, kind: AssetKind): AssetCategory {
  const n = tree(s)[kind].length;
  return { ...CATEGORIES.find((c) => c.kind === kind)!, sub: `${n} sous-dossier${n > 1 ? 's' : ''}` };
}

export const categories = (s: Startup): AssetCategory[] => CATEGORIES.map((c) => category(s, c.kind));

export function categoryDetail(s: Startup, kind: string) {
  if (!isKind(kind)) return undefined;
  return { category: category(s, kind), folders: tree(s)[kind].map((f) => f.folder) };
}

export function folderDetail(s: Startup, kind: string, folder: string): AssetFolderDetail | undefined {
  if (!isKind(kind)) return undefined;
  const found = tree(s)[kind].find((f) => f.folder.slug === folder);
  return found && { category: category(s, kind), ...found };
}

export function addAsset(s: Startup, asset: NewAsset): boolean {
  if (!isKind(asset.kind) || !asset.name.trim()) return false;
  const list = tree(s)[asset.kind];
  const created = addedFolder(asset.kind, asset.name.trim(), s.brand);
  while (list.some((f) => f.folder.slug === created.folder.slug)) created.folder.slug += '-2';
  list.push(created);
  return true;
}

const appLists = new Map<string, App[]>();
export function apps(s: Startup): App[] {
  let list = appLists.get(s.slug);
  if (!list) { list = appsFor(s); appLists.set(s.slug, list); }
  return list;
}

const APP_TYPES: Record<string, Pick<App, 'kind' | 'meta' | 'title'>> = {
  'Application mobile': { kind: 'mobile', meta: 'Application mobile · 5 écrans', title: 'Application mobile' },
  'Interface web': { kind: 'back-office', meta: 'Interface web · 3 pages', title: 'Back-office' },
  'Site web': { kind: 'site-web', meta: 'Site web · 3 sections', title: 'Site web' },
  Prototype: { kind: 'mobile', meta: 'Prototype · 5 écrans', title: 'Prototype' },
};

export function addApp(s: Startup, app: NewApp): App | undefined {
  const type = APP_TYPES[app.type];
  const name = app.name.trim();
  if (!type || !name) return undefined;
  const list = apps(s);
  let id = slug(name) || 'application';
  while (list.some((a) => a.slug === id)) id += '-2';
  const created: App = { ...type, slug: id, name, title: name, claudeUrl: app.link.trim() || 'https://claude.ai/' };
  list.push(created);
  return created;
}

/** Brand book : celui de la maquette pour Tajiri, sinon les seules sections déductibles de la marque. */
export function brandBook(s: Startup): BrandBook {
  if (s.slug === 'tajiri') return TAJIRI_BRAND_BOOK;
  const b = s.brand;
  const bg = (name: string, c: string, fg: string, mkBg: string, mkFg: string, wm: string) => ({ name, c, bg: c, fg, mkBg, mkFg, mkSh: 'transparent', wm });
  return {
    hero: { headline: s.name },
    backgrounds: [
      bg('principal', b.primary, b.accent, b.accent, b.primary, b.accent),
      bg('blanc', '#FFFFFF', '#0F0F0F', b.primary, b.accent, b.primary),
      bg('noir', '#0F0F0F', '#fff', b.primary, b.accent, '#fff'),
    ],
    colors: [
      { n: 'Principale', h: b.primary, fg: b.accent },
      { n: 'Secondaire', h: b.accent, fg: b.primary },
    ],
    typography: { sample: s.name, weights: [{ label: 'Regular', w: 400 }, { label: 'SemiBold', w: 600 }, { label: 'ExtraBold', w: 800 }] },
  };
}
