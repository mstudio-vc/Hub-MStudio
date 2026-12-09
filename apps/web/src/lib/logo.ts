export type LogoVersionName = 'Couleur' | 'Blanc' | 'Noir' | 'Monochrome';

/** Déclinaison d'un logo : formats disponibles, poids, couleurs de la marque, du mot et du fond d'aperçu. */
export type LogoVersion = { fm: string[]; sz: string; mkBg: string; mkFg: string; mkSh: string; wm: string; pbg: string };

export const LOGO_VERSIONS: Record<LogoVersionName, LogoVersion> = {
  Couleur: { fm: ['AI', 'PNG', 'PDF'], sz: '1,8 Mo', mkBg: '#FFC000', mkFg: '#0A46B0', mkSh: '#3F9AF2', wm: '#0A46B0', pbg: '#FFFFFF' },
  Blanc: { fm: ['AI', 'PNG', 'PDF'], sz: '1,6 Mo', mkBg: '#FFFFFF', mkFg: '#0A46B0', mkSh: 'transparent', wm: '#FFFFFF', pbg: '#0A46B0' },
  Noir: { fm: ['AI', 'PNG', 'PDF'], sz: '1,5 Mo', mkBg: '#0F0F0F', mkFg: '#FFFFFF', mkSh: 'transparent', wm: '#0F0F0F', pbg: '#F2F2F0' },
  Monochrome: { fm: ['PNG', 'PDF'], sz: '320 Ko', mkBg: '#0A46B0', mkFg: '#FFFFFF', mkSh: 'transparent', wm: '#0A46B0', pbg: '#FFFFFF' },
};

export const KUMBH = "'Kumbh Sans', sans-serif";
