import type { Brand, LogoSpec, LogoVersion, LogoVersionName, Startup, ToolKey } from '@/api/types';

/** Identifiant d'URL : minuscules, sans accent, mots séparés par des tirets. */
export const slug = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const FORMATS = { all: ['AI', 'PNG', 'PDF'], light: ['PNG', 'PDF'] };

const TAJIRI_BRAND: Brand = {
  primary: '#0A46B0', accent: '#FFC000', onPrimary: '#fff', shadow: '#3F9AF2', deep: '#173060', soft: '#FAF5EA',
  font: "'Kumbh Sans', sans-serif", fontName: 'Kumbh Sans', tagline: 'Nous simplifions la gestion',
  tints: [['#0A46B0', '#FFC000'], ['#FFC000', '#0A46B0'], ['#3F9AF2', '#fff'], ['#173060', '#FFC000'], ['#8ED8EA', '#173060'], ['#FAF5EA', '#0A46B0']],
};

const TAJIRI_LOGOS: Record<LogoVersionName, LogoVersion> = {
  Couleur: { fm: FORMATS.all, sz: '1,8 Mo', mkBg: '#FFC000', mkFg: '#0A46B0', mkSh: '#3F9AF2', wm: '#0A46B0', pbg: '#FFFFFF' },
  Blanc: { fm: FORMATS.all, sz: '1,6 Mo', mkBg: '#FFFFFF', mkFg: '#0A46B0', mkSh: 'transparent', wm: '#FFFFFF', pbg: '#0A46B0' },
  Noir: { fm: FORMATS.all, sz: '1,5 Mo', mkBg: '#0F0F0F', mkFg: '#FFFFFF', mkSh: 'transparent', wm: '#0F0F0F', pbg: '#F2F2F0' },
  Monochrome: { fm: FORMATS.light, sz: '320 Ko', mkBg: '#0A46B0', mkFg: '#FFFFFF', mkSh: 'transparent', wm: '#0A46B0', pbg: '#FFFFFF' },
};

/** Luminosité perçue d'une couleur `#rgb` ou `#rrggbb`, de 0 (noir) à 1 (blanc). */
function lightness(hex: string): number {
  const h = hex.slice(1);
  const [r, g, b] = (h.length === 3 ? [...h].map((c) => c + c) : [h.slice(0, 2), h.slice(2, 4), h.slice(4, 6)]).map((c) => parseInt(c, 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Marque déduite de la carte d'accueil d'une startup : fond, couleur et police de son logo.
 * La plus sombre des deux couleurs devient la principale, pour rester lisible sur fond blanc.
 */
function brandFrom(name: string, bg: string, fg: string, font: string): Brand {
  const [primary, accent] = lightness(bg) <= lightness(fg) ? [bg, fg] : [fg, bg];
  const family = `${font}, sans-serif`;
  return {
    primary, accent, onPrimary: accent, shadow: 'transparent', deep: primary, soft: '#F7F7F6',
    font: family, fontName: font.replace(/'/g, ''), tagline: name,
    tints: [[primary, accent], [accent, primary], ['#F2F2F0', '#0F0F0F']],
    mark: { background: primary, color: accent, fontFamily: family },
  };
}

function logosFrom(b: Brand): Record<LogoVersionName, LogoVersion> {
  return {
    Couleur: { fm: FORMATS.all, sz: '1,8 Mo', mkBg: b.primary, mkFg: b.accent, mkSh: 'transparent', wm: b.primary, pbg: '#FFFFFF' },
    Blanc: { fm: FORMATS.all, sz: '1,6 Mo', mkBg: '#FFFFFF', mkFg: b.primary, mkSh: 'transparent', wm: '#FFFFFF', pbg: b.primary },
    Noir: { fm: FORMATS.all, sz: '1,5 Mo', mkBg: '#0F0F0F', mkFg: '#FFFFFF', mkSh: 'transparent', wm: '#0F0F0F', pbg: '#F2F2F0' },
    Monochrome: { fm: FORMATS.light, sz: '320 Ko', mkBg: b.primary, mkFg: '#FFFFFF', mkSh: 'transparent', wm: b.primary, pbg: '#FFFFFF' },
  };
}

const LIGHT = 'rgba(255,255,255,0.18)';
const DARK = 'rgba(0,0,0,0.12)';

type Row = [name: string, bg: string, meta: string, tools: ToolKey[], logo: LogoSpec];
const word = (text: string, font: string, color: string, size?: number, weight?: number): Extract<LogoSpec, { kind: 'word' }> => ({ kind: 'word', text, font, color, size, weight });
const monogram = (letter: string, color: string, tint: string): LogoSpec => ({ kind: 'monogram', letter, color, tint });

/** Les startups du studio, dans l'ordre de l'accueil. */
const ROWS: Row[] = [
  ['Tajiri', '#0A46B0', '14 assets · 3 apps', ['drive', 'illustrator', 'canva'], { kind: 'lockup' }],
  ['Waribei', '#03293E', '11 assets · 1 app', ['drive', 'illustrator', 'claude'], word('waribei', "'DM Sans'", '#fff', 30, 900)],
  ['Revvo', '#1BD3B1', '9 assets', ['drive', 'canva'], word('revvo', "'Plus Jakarta Sans'", '#1A1A2E')],
  ['Yelema', '#6350E4', '12 assets · 2 apps', ['drive', 'claude', 'illustrator'], { ...word('yelema', "'Space Grotesk'", '#fff', 30, 700), icon: 'asterisk' }],
  ['Flot', '#0F172A', '6 assets', ['drive', 'canva'], word('flot', "'Sora'", '#fff', 34)],
  ['BaraPay', '#B4552D', '10 assets · 1 app', ['drive', 'illustrator', 'claude'], word('BaraPay', "'Inter'", '#fff')],
  ['YL', '#E6E6E4', '4 assets', ['drive'], word('YL', "'Inter'", '#0F0F0F', 36)],
  ['Kora', '#F2B8A2', '3 assets', ['drive'], word('kora', "'Sora'", '#5A1E0F')],
  ['Sanko', '#14532D', '5 assets · 1 app', ['drive', 'canva'], monogram('S', '#fff', LIGHT)],
  ['Dabali', '#FFD166', '7 assets', ['drive', 'illustrator'], word('dabali', "'Sora'", '#3A2A00')],
  ['Nuru', '#1E3A8A', '2 assets', ['drive', 'claude'], monogram('N', '#FDE68A', DARK)],
  ['Moya', '#7C3AED', '8 assets · 2 apps', ['canva'], word('moya', "'Sora'", '#fff')],
  ['Zaka', '#FCA5A5', '4 assets', ['drive'], monogram('Z', '#7F1D1D', DARK)],
  ['Tèrè', '#065F46', '3 assets', ['drive'], word('tèrè', "'Sora'", '#D1FAE5')],
  ['Yako', '#0EA5E9', '5 assets · 1 app', ['drive', 'canva'], monogram('Y', '#fff', LIGHT)],
  ['Ladji', '#111827', '7 assets', ['drive', 'illustrator'], word('ladji', "'Sora'", '#F9FAFB')],
  ['Biyo', '#F97316', '2 assets', ['drive', 'claude'], monogram('B', '#fff', LIGHT)],
  ['Sira', '#E9D5FF', '8 assets · 2 apps', ['canva'], word('sira', "'Sora'", '#4C1D95')],
  ['Bolo', '#A3E635', '4 assets', ['drive'], monogram('B', '#1A2E05', DARK)],
  ['Fanta', '#F43F5E', '3 assets', ['drive'], word('fanta', "'Sora'", '#fff')],
];

export const STARTUPS: Startup[] = ROWS.map(([name, bg, meta, tools, logo]) => {
  const tajiri = name === 'Tajiri';
  const brand = tajiri ? TAJIRI_BRAND : brandFrom(name, bg, logo.kind === 'lockup' ? '#fff' : logo.color, logo.kind === 'word' ? logo.font : "'Sora'");
  return { slug: slug(name), name, initial: name[0], bg, meta, tools, logo, brand, logoVersions: tajiri ? TAJIRI_LOGOS : logosFrom(brand) };
});

/** Nombre d'applications annoncé sur la carte d'accueil (« · 2 apps »). */
export const appCount = (s: Startup) => Number(/· (\d+) apps?/.exec(s.meta)?.[1] ?? 0);
