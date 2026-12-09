import { slugify } from '@/lib/format';
import type { AssetCategory, AssetFolder, AssetItem, AssetKind, Brand, IconKey, LogoLayout, ViewerConfig, Visual } from '@/api/types';
import { slug } from './startups';

/** Dossier d'assets tel que stocké par le mock : sa fiche, ses éléments et la configuration de sa visionneuse. */
export type FolderSeed = { folder: AssetFolder; items: AssetItem[]; viewer: ViewerConfig };
export type AssetTree = Record<AssetKind, FolderSeed[]>;

/** Les huit catégories du hub, communes à toutes les startups. */
export const CATEGORIES: Omit<AssetCategory, 'sub'>[] = [
  { kind: 'logo', name: 'Logo', type: ['Identité visuelle'], format: ['AI', 'PNG', 'PDF'], source: ['Illustrator'] },
  { kind: 'photos', name: 'Photos', type: ['Médias'], format: ['JPG', 'PNG'], source: ['Drive'] },
  { kind: 'illustrations', name: 'Illustrations', type: ['Identité visuelle'], format: ['AI', 'PNG', 'SVG'], source: ['Illustrator'] },
  { kind: 'patterns', name: 'Patterns', type: ['Identité visuelle'], format: ['AI', 'SVG', 'PNG'], source: ['Illustrator'] },
  { kind: 'icones', name: 'Icônes', type: ['Identité visuelle'], format: ['SVG'], source: ['Figma'] },
  { kind: 'typographies', name: 'Typographies', type: ['Documents'], format: ['ZIP', 'PDF'], source: ['Drive'] },
  { kind: 'documents', name: 'Documents', type: ['Documents'], format: ['PDF'], source: ['Drive'] },
  { kind: 'videos', name: 'Vidéos', type: ['Médias'], format: ['MP4'], source: ['Drive'] },
];

const VIEWERS: Record<Exclude<AssetKind, 'logo'>, ViewerConfig> = {
  photos: {
    meta: [['Format', 'JPG'], ['Dimensions', '4365 × 2959 px'], ['Poids', '4,2 Mo'], ['Couleurs', 'RVB']],
    optionsLabel: 'Taille',
    options: [
      { label: 'Original', hint: '4365 × 2959 · 4,2 Mo', slug: 'original' },
      { label: 'Grand', hint: '1920 × 1302 · 1,1 Mo', slug: '1920x1302' },
      { label: 'Moyen', hint: '1280 × 868 · 620 Ko', slug: '1280x868' },
      { label: 'Petit', hint: '640 × 434 · 190 Ko', slug: '640x434' },
      { label: 'Carré réseaux sociaux', hint: '1080 × 1080 · 480 Ko', slug: '1080x1080' },
    ],
    defaultOption: 'Grand', formats: ['JPG', 'PNG'], defaultFormat: 'JPG',
  },
  illustrations: {
    meta: [['Format source', 'AI'], ['Formats', 'AI · SVG · PNG'], ['Poids', '1,2 Mo'], ['Couleurs', 'RVB']],
    optionsLabel: 'Taille (PNG)',
    options: [
      { label: 'Vectoriel', hint: 'SVG / AI', slug: 'vectoriel' },
      { label: 'Grand', hint: '2000 px', slug: '2000px' },
      { label: 'Moyen', hint: '1000 px', slug: '1000px' },
      { label: 'Petit', hint: '500 px', slug: '500px' },
    ],
    defaultOption: 'Vectoriel', formats: ['AI', 'SVG', 'PNG'], defaultFormat: 'SVG',
  },
  patterns: {
    meta: [['Format source', 'AI'], ['Formats', 'AI · SVG · PNG'], ['Poids', '420 Ko'], ['Motif', 'Répétable']],
    optionsLabel: 'Taille',
    options: [
      { label: 'Vectoriel', hint: 'SVG / AI', slug: 'vectoriel' },
      { label: 'Tuile', hint: '512 px', slug: '512px' },
      { label: 'Grande tuile', hint: '1024 px', slug: '1024px' },
      { label: 'Fond d’écran', hint: '1920 × 1080', slug: '1920x1080' },
    ],
    defaultOption: 'Vectoriel', formats: ['AI', 'SVG', 'PNG'], defaultFormat: 'SVG',
  },
  icones: {
    meta: [['Style', 'Pleine'], ['Formats', 'SVG · PNG'], ['Poids', '4 Ko'], ['Grille', '24 px']],
    optionsLabel: 'Taille',
    options: [
      { label: 'Petite', hint: '24 px', slug: '24px' },
      { label: 'Moyenne', hint: '48 px', slug: '48px' },
      { label: 'Grande', hint: '96 px', slug: '96px' },
      { label: 'Très grande', hint: '256 px', slug: '256px' },
    ],
    defaultOption: 'Moyenne', formats: ['SVG', 'PNG'], defaultFormat: 'SVG',
  },
  typographies: {
    meta: [['Famille', 'Kumbh Sans'], ['Contenu', 'ZIP'], ['Formats', 'TTF · OTF · WOFF2'], ['Poids', '2,4 Mo']],
    optionsLabel: 'Contenu du ZIP',
    options: [
      { label: 'Complet', hint: 'Tous les formats', slug: 'complet' },
      { label: 'Web', hint: 'WOFF2 seulement', slug: 'web' },
      { label: 'Bureau', hint: 'TTF et OTF', slug: 'bureau' },
    ],
    defaultOption: 'Complet', formats: ['ZIP'], defaultFormat: 'ZIP',
  },
  documents: {
    meta: [['Format', 'PDF'], ['Pages', '24'], ['Poids', '18 Mo'], ['Langue', 'Français']],
    optionsLabel: 'Version',
    options: [
      { label: 'Complet', hint: '24 pages · 18 Mo', slug: 'complet' },
      { label: 'Allégé', hint: '24 pages · 4,6 Mo', slug: 'allege' },
      { label: 'Une page', hint: '1 page · 900 Ko', slug: 'une-page' },
    ],
    defaultOption: 'Complet', formats: ['PDF'], defaultFormat: 'PDF',
  },
  videos: {
    meta: [['Format', 'MP4'], ['Durée', '0:15'], ['Poids', '18 Mo'], ['Image par seconde', '30']],
    optionsLabel: 'Résolution',
    options: [
      { label: 'Full HD', hint: '1920 × 1080', slug: '1080p' },
      { label: 'HD', hint: '1280 × 720', slug: '720p' },
      { label: 'Léger', hint: '854 × 480', slug: '480p' },
    ],
    defaultOption: 'Full HD', formats: ['MP4', 'MOV'], defaultFormat: 'MP4',
  },
};

const pad = (i: number) => String(i + 1).padStart(2, '0');
const versions = (n: number) => `${n} version${n > 1 ? 's' : ''}`;
const icon = (key: IconKey): Visual => ({ type: 'icon', icon: key });

type Options = { slug?: string; count?: string };
const seed = (kind: Exclude<AssetKind, 'logo'>, name: string, summary: string, visual: Visual, items: AssetItem[], o: Options = {}): FolderSeed => ({
  folder: { slug: o.slug ?? slug(name), name, count: o.count ?? versions(items.length), summary, visual },
  items,
  viewer: VIEWERS[kind],
});

/* --- Constructeurs de dossiers, un par catégorie --- */

export function photos(name: string, n: number, o?: Options): FolderSeed {
  const items = Array.from({ length: n }, (_, i): AssetItem => {
    const label = `${name} ${pad(i)}`;
    return { slug: slug(label), name: label, cardName: label, meta: 'JPG · 4365 × 2959 px · 4,2 Mo', file: `${slug(name)}-${pad(i)}`, visual: icon('camera') };
  });
  return seed('photos', name, `${n} photos · JPG · 4365 × 2959 px`, icon('camera'), items, o);
}

export function illustrations(name: string, cover: IconKey, list: [name: string, icon: IconKey][], o?: Options): FolderSeed {
  const items = list.map(([label, key]): AssetItem => (
    { slug: slug(label), name: label, cardName: `${name} · ${label}`, meta: 'AI · SVG · PNG', file: `${slug(name)}-${slugify(label)}`, visual: icon(key) }
  ));
  return seed('illustrations', name, `${list.length} illustrations · AI, SVG, PNG`, icon(cover), items, o);
}

type Motif = 'rayures' | 'points' | 'bandes';
const MOTIFS: Record<Motif, { cover: (a: string, b: string) => string; thumb: (a: string, b: string) => string; view: string }> = {
  rayures: {
    cover: (a, b) => `repeating-linear-gradient(-35deg, ${a} 0 12px, ${b} 12px 22px)`,
    thumb: (a, b) => `repeating-linear-gradient(-35deg, ${a} 0 16px, ${b} 16px 30px)`,
    view: 'repeating-linear-gradient(-35deg, currentColor 0 28px, rgba(255,255,255,0.35) 28px 52px)',
  },
  points: {
    cover: (a, b) => `radial-gradient(${b} 3px, transparent 3px) 0 0 / 18px 18px, ${a}`,
    thumb: (a, b) => `radial-gradient(${b} 4px, transparent 4px) 0 0 / 24px 24px, ${a}`,
    view: 'radial-gradient(currentColor 8px, transparent 8px) 0 0 / 44px 44px',
  },
  bandes: {
    cover: (a, b) => `repeating-linear-gradient(90deg, ${a} 0 14px, ${b} 14px 28px)`,
    thumb: (a, b) => `repeating-linear-gradient(90deg, ${a} 0 18px, ${b} 18px 36px)`,
    view: 'repeating-linear-gradient(90deg, currentColor 0 30px, rgba(255,255,255,0.35) 30px 60px)',
  },
};

export type Colorway = [name: string, a: string, b: string];
export function patterns(name: string, short: string, motif: Motif, cover: [a: string, b: string], colorways: Colorway[], o?: Options): FolderSeed {
  const m = MOTIFS[motif];
  const css = (background: string): Visual => ({ type: 'css', background, viewBackground: m.view });
  const items = colorways.map(([label, a, b]): AssetItem => (
    { slug: slug(label), name: label, cardName: `${short} · ${label.toLowerCase()}`, meta: 'AI · SVG · PNG', file: `${slug(short)}-${slugify(label)}`, visual: css(m.thumb(a, b)) }
  ));
  return seed('patterns', name, `${versions(items.length)} · AI, SVG, PNG`, css(m.cover(...cover)), items, o);
}

const ICON_NAMES: Partial<Record<IconKey, string>> = {
  forkKnife: 'Fork knife', receipt: 'Receipt', store: 'Storefront', chart: 'Chart line up', qr: 'Qr code', phone: 'Device mobile',
  pot: 'Cooking pot', bowl: 'Bowl food', card: 'Credit card', bell: 'Bell', shield: 'Shield check', bolt: 'Lightning',
};

export function icons(name: string, keys: IconKey[], o?: Options): FolderSeed {
  const items = keys.map((key): AssetItem => {
    const label = ICON_NAMES[key] ?? key;
    return { slug: slug(label), name: label, cardName: label, meta: 'SVG · PNG', file: `icone-${slugify(label)}`, visual: icon(key) };
  });
  return seed('icones', name, `${keys.length} icônes pleines · SVG, PNG`, icon(keys[0]), items, o);
}

const WEIGHTS: [name: string, weight: number, italic?: boolean][] = [['Regular', 400], ['SemiBold', 600], ['ExtraBold', 800], ['Italique', 800, true]];

export function fonts(fontName: string, o?: Options): FolderSeed {
  const family = `${fontName}, sans-serif`;
  const items = WEIGHTS.map(([label, weight, italic]): AssetItem => (
    { slug: slug(label), name: label, cardName: `${fontName} ${label}`, meta: 'ZIP · TTF, OTF, WOFF2', file: `${slug(fontName)}-${slugify(label)}`, visual: { type: 'font', family, weight, italic } }
  ));
  const s = seed('typographies', fontName, `${items.length} fichiers de police · ZIP`, { type: 'font', family, weight: 800 }, items, o);
  return { ...s, viewer: { ...s.viewer, meta: [['Famille', fontName], ...s.viewer.meta.slice(1)] } };
}

export function licences(n: number): FolderSeed {
  const visual: Visual = { type: 'neutral', icon: 'fileText' };
  const items = Array.from({ length: n }, (_, i): AssetItem => {
    const label = `Licence ${pad(i)}`;
    return { slug: slug(label), name: label, cardName: label, meta: 'PDF · 120 Ko', file: slug(label), visual };
  });
  return { ...seed('documents', 'Licences', `${versions(n)} · PDF`, visual, items), viewer: { ...VIEWERS.documents, options: VIEWERS.documents.options.slice(0, 1) } };
}

export function documents(name: string, variants: [label: string, meta: string][], o?: Options): FolderSeed {
  const items = variants.map(([label, meta]): AssetItem => {
    const full = `${name} · ${label}`;
    return { slug: slug(full), name: full, cardName: full, meta, file: `${slug(name)}-${slugify(full)}`, visual: { type: 'doc' } };
  });
  return seed('documents', name, `${versions(items.length)} · PDF`, icon('fileText'), items, o);
}

export function videos(name: string, stem: string, list: [name: string, meta: string][], o?: Options): FolderSeed {
  const items = list.map(([label, meta]): AssetItem => (
    { slug: slug(label), name: label, cardName: label, meta, file: `${stem}-${slugify(label)}`, visual: icon('video') }
  ));
  return seed('videos', name, `${items.length} vidéos · MP4, MOV`, icon('video'), items, o);
}

export function logo(layout: LogoLayout, name: string, n: number, slugOverride?: string): FolderSeed {
  return { folder: { slug: slugOverride ?? layout, name, count: versions(n), summary: '', visual: { type: 'logo', layout } }, items: [], viewer: VIEWERS.documents };
}

const LOGOS = (): FolderSeed[] => [logo('principal', 'Logo principal', 4), logo('horizontal', 'Logo horizontal', 4), logo('vertical', 'Logo vertical', 3), logo('icone', 'Logo icône', 3)];
const DOC_PAIR: [string, string][] = [['Complet', 'PDF · 18 Mo'], ['Allégé', 'PDF · 4,6 Mo']];
const VIDEO_STORIES: [string, string][] = [['Story animée 01', 'MP4 · 0:08 · 14 Mo'], ['Story animée 02', 'MP4 · 0:08 · 14 Mo'], ['Story animée 03', 'MP4 · 0:08 · 14 Mo']];
const pair = (name: string, key: IconKey): [string, IconKey][] => [[`${name} 01`, key], [`${name} 02`, key]];

/** Assets de Tajiri : le premier dossier de chaque catégorie reprend la maquette, les autres sont remplis au nombre annoncé. */
export function tajiriAssets(): AssetTree {
  const ways: Colorway[] = [['Bleu', '#0A46B0', '#3F9AF2'], ['Jaune', '#FFC000', '#FAF5EA'], ['Blanc', '#FFFFFF', '#E6E6E4']];
  return {
    logo: LOGOS(),
    photos: [photos('Équipe en salle', 8, { count: '3 versions' }), photos('Cuisine en action', 3), photos('Plats servis', 3), photos('Clients', 3)],
    illustrations: [
      illustrations('Cuisine', 'pot', [['Marmite', 'pot'], ['Couvert', 'forkKnife'], ['Bol', 'bowl'], ['Boutique', 'store'], ['Ticket', 'receipt'], ['Courbe', 'chart']], { count: '2 versions' }),
      illustrations('Salle', 'store', pair('Salle', 'store')),
      illustrations('Paiement', 'card', pair('Paiement', 'card')),
      illustrations('Rapports', 'chart', pair('Rapports', 'chart')),
    ],
    patterns: [
      patterns('Rayures diagonales', 'Rayures', 'rayures', ['#0A46B0', '#3F9AF2'], ways, { slug: 'rayures' }),
      patterns('Points', 'Points', 'points', ['#0A46B0', '#FFC000'], ways),
      patterns('Bandes', 'Bandes', 'bandes', ['#FFC000', '#FAF5EA'], ways),
    ],
    icones: [
      icons('Alimentation', ['forkKnife', 'receipt', 'store', 'chart', 'qr', 'phone', 'pot', 'bowl', 'card', 'bell', 'shield', 'bolt'], { count: '3 versions' }),
      icons('Paiement', ['card', 'receipt', 'qr']),
      icons('Interface', ['bell', 'phone', 'shield']),
      icons('Statistiques', ['chart', 'bolt', 'store']),
    ],
    typographies: [fonts('Kumbh Sans', { count: '3 versions' }), licences(2)],
    documents: [
      documents('Brand book', [['Complet', 'PDF · 18 Mo'], ['Allégé', 'PDF · 4,6 Mo'], ['Une page', 'PDF · 900 Ko']], { count: '2 versions' }),
      documents('Charte graphique', DOC_PAIR),
      documents('Guides d’usage', DOC_PAIR),
      documents('Partenaires', DOC_PAIR),
    ],
    videos: [
      videos('Intros', 'intro', [['Intro 16:9', 'MP4 · 0:15 · 18 Mo'], ['Story 9:16', 'MP4 · 0:08 · 14 Mo'], ['Carré 1:1', 'MP4 · 0:10 · 12 Mo'], ['Outro 16:9', 'MP4 · 0:06 · 9 Mo']], { count: '3 versions' }),
      videos('Stories animées', 'story', VIDEO_STORIES),
    ],
  };
}

/** Assets d'une startup sans contenu dans la maquette : un jeu générique, aux couleurs de sa marque. */
export function genericAssets(b: Brand): AssetTree {
  const ways: Colorway[] = [['Principal', b.primary, b.accent], ['Inversé', b.accent, b.primary], ['Clair', '#FFFFFF', '#E6E6E4']];
  return {
    logo: LOGOS(),
    photos: [photos('Équipe', 3), photos('Produit', 3), photos('Événements', 3)],
    illustrations: [illustrations('Produit', 'store', pair('Produit', 'store')), illustrations('Interface', 'phone', pair('Interface', 'phone'))],
    patterns: [
      patterns('Rayures diagonales', 'Rayures', 'rayures', [b.primary, b.accent], ways, { slug: 'rayures' }),
      patterns('Points', 'Points', 'points', [b.primary, b.accent], ways),
    ],
    icones: [icons('Interface', ['bell', 'phone', 'shield']), icons('Paiement', ['card', 'receipt', 'qr'])],
    typographies: [fonts(b.fontName), licences(2)],
    documents: [documents('Brand book', DOC_PAIR), documents('Charte graphique', DOC_PAIR)],
    videos: [videos('Intros', 'intro', [['Intro 16:9', 'MP4 · 0:15 · 18 Mo'], ['Story 9:16', 'MP4 · 0:08 · 14 Mo']])],
  };
}

/** Dossier créé par « Ajouter un asset » : un seul élément, au nom saisi. */
export function addedFolder(kind: AssetKind, name: string, b: Brand): FolderSeed {
  switch (kind) {
    case 'logo': return logo('principal', name, 1, slug(name));
    case 'photos': return photos(name, 1);
    case 'illustrations': return illustrations(name, 'shapes', [[name, 'shapes']]);
    case 'patterns': return patterns(name, name, 'rayures', [b.primary, b.accent], [['Principal', b.primary, b.accent]]);
    case 'icones': return icons(name, ['star']);
    case 'typographies': return fonts(name);
    case 'documents': return documents(name, [['Complet', 'PDF · 18 Mo']]);
    case 'videos': return videos(name, slug(name), [[name, 'MP4 · 0:15 · 18 Mo']]);
  }
}
