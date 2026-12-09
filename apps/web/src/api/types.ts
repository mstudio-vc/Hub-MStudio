import type { ICONS } from '@/lib/icons';
import type { PathParams, ScreenId } from '@/lib/paths';

/* Types du front : ce que l'interface connaît des données du hub. */

export type IconKey = keyof typeof ICONS;
export type ToolKey = 'drive' | 'canva' | 'figma' | 'claude' | 'illustrator';

/** Couleurs et typographie d'une startup, appliquées à ses aperçus. */
export type Brand = {
  primary: string;
  accent: string;
  /** Couleur du texte posé sur `primary`. */
  onPrimary: string;
  /** Ombre portée du monogramme. */
  shadow: string;
  deep: string;
  soft: string;
  /** Valeur CSS `font-family` de la marque. */
  font: string;
  fontName: string;
  /** Phrase courte affichée sur les modèles. */
  tagline: string;
  /** Couples (fond, premier plan) appliqués en boucle aux vignettes. */
  tints: [bg: string, fg: string][];
  /** Surcharge de la pastille `.tj` quand la marque n'utilise pas ses couleurs par défaut. */
  mark?: { background: string; color: string; fontFamily: string };
};

export type LogoVersionName = 'Couleur' | 'Blanc' | 'Noir' | 'Monochrome';
/** Déclinaison d'un logo : formats disponibles, poids, couleurs de la marque, du mot et du fond d'aperçu. */
export type LogoVersion = { fm: string[]; sz: string; mkBg: string; mkFg: string; mkSh: string; wm: string; pbg: string };

/** Logo affiché sur la carte d'une startup. */
export type LogoSpec =
  | { kind: 'lockup' }
  | { kind: 'word'; text: string; font: string; color: string; size?: number; weight?: number; icon?: IconKey }
  | { kind: 'monogram'; letter: string; color: string; tint: string };

/** Ce qu'il faut d'une startup pour dessiner sa marque. */
export type Identity = Pick<Startup, 'name' | 'initial' | 'brand'>;

export type Startup = {
  slug: string;
  name: string;
  initial: string;
  /** Fond de la carte sur l'accueil. */
  bg: string;
  meta: string;
  tools: ToolKey[];
  logo: LogoSpec;
  brand: Brand;
  logoVersions: Record<LogoVersionName, LogoVersion>;
};

/* --- Brand book --- */

export type BrandBackground = { name: string; c: string; bg: string; fg: string; mkBg: string; mkFg: string; mkSh: string; wm: string };
export type Persona = { ini: string; bg: string; fg: string; title: string; role: string; quote: string; fr: string[]; bes: string[] };
/** Palette d'une illustration de plat : [riz, sauce, garniture]. */
export type Dish = [string, string, string];

export type BrandBook = {
  hero: { headline: string; text?: string };
  backgrounds: BrandBackground[];
  colors: { n: string; h: string; fg: string }[];
  typography: { sample: string; weights: { label: string; w: number }[] };
  /** Sections rédigées à la main ; absentes tant que le brand book n'est pas complet. */
  editorial?: {
    values: { icon: IconKey; label: string }[];
    insights: { value: number; text: string; bg: string; fg: string; tone: 'light' | 'blue' }[];
    voice: string[];
    marquee: string[];
    personas: Persona[];
    menu: { name: string; dish: Dish }[];
    order: { name: string; dish: Dish }[];
    iconTiles: { icon: IconKey; bg: string; fg: string }[];
    photos: { name: string; ratio: string }[];
    codes: { hex: string; rgb: string }[];
    inSitu: { icon: IconKey; bg: string; fg: string; name: string; desc: string }[];
  };
};

/* --- Assets --- */

export type AssetKind = 'logo' | 'photos' | 'illustrations' | 'patterns' | 'icones' | 'typographies' | 'documents' | 'videos';
export type AssetCategory = { kind: AssetKind; name: string; sub: string; type: string[]; format: string[]; source: string[] };

/** Ce qu'une vignette montre. La taille et le cadre dépendent de l'écran, pas de la donnée. */
export type Visual =
  | { type: 'icon'; icon: IconKey }
  | { type: 'neutral'; icon: IconKey }
  | { type: 'css'; background: string; viewBackground: string }
  | { type: 'font'; family: string; weight: number; italic?: boolean }
  | { type: 'doc' }
  | { type: 'logo'; layout: LogoLayout };

export type LogoLayout = 'principal' | 'horizontal' | 'vertical' | 'icone';
export type AssetFolder = { slug: string; name: string; count: string; summary: string; visual: Visual };
export type AssetItem = { slug: string; name: string; cardName: string; meta: string; file: string; visual: Visual };
export type ViewerOption = { label: string; hint: string; slug: string };
export type ViewerConfig = {
  meta: [label: string, value: string][];
  optionsLabel: string;
  options: ViewerOption[];
  defaultOption: string;
  formats: string[];
  defaultFormat: string;
};
export type AssetCategoryDetail = { category: AssetCategory; folders: AssetFolder[] };
export type AssetFolderDetail = { category: AssetCategory; folder: AssetFolder; items: AssetItem[]; viewer: ViewerConfig };
export type NewAsset = { kind: AssetKind; name: string };

/* --- Applications --- */

export type AppKind = 'mobile' | 'back-office' | 'site-web';
export type App = { slug: string; kind: AppKind; name: string; meta: string; title: string; claudeUrl: string };
export type NewApp = { name: string; type: string; link: string };

/* --- Marketing --- */

export type Template = { name: string; w: number; h: number };

/* --- Studio --- */

export type ActivityEvent = { tool: ToolKey; title: string; meta: string; link: { screen: ScreenId; params: PathParams } };
export type GeneralSettings = { name: string; language: string; timezone: string; theme: string };
export type Member = { initial: string; bg: string; color: string; role: string; access: string };
export type NotificationPref = { key: string; label: string; desc: string; email: boolean; inApp: boolean };

export type SourceKey = 'drive' | 'canva' | 'figma' | 'claude';
export type SourceConfig = {
  name: string; st: string; mode: string; linkLabel: string; placeholder: string; help: string; col: string; note: string;
  options: string[];
  /** Valeur associée à chaque startup (nom → option). */
  assoc: Record<string, string>;
};
export type SourcesSettings = { startups: string[]; sources: Record<SourceKey, SourceConfig> };

export type OnboardingSource = {
  name: string; desc: string; url: string; title: string; perms: string[]; note: string; cta: string; isOauth: boolean; roots: string[];
  connected: boolean;
  root: string;
};
export type Onboarding = Record<SourceKey, OnboardingSource>;
