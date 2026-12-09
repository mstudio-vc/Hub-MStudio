import { ICONS } from './icons';

/** Données de démonstration du brand book Tajiri (écran P2Brand). */

export type Bg = { name: string; c: string; bg: string; fg: string; mkBg: string; mkFg: string; mkSh: string; wm: string };
export const BG: Bg[] = [
  { name: 'bleu', c: '#0A46B0', bg: '#0A46B0', fg: '#fff', mkBg: '#FFC000', mkFg: '#0A46B0', mkSh: '#3F9AF2', wm: '#fff' },
  { name: 'jaune', c: '#FFC000', bg: '#FFC000', fg: '#0F0F0F', mkBg: '#0A46B0', mkFg: '#FFC000', mkSh: '#3F9AF2', wm: '#0A46B0' },
  { name: 'blanc', c: '#FFFFFF', bg: '#FFFFFF', fg: '#0F0F0F', mkBg: '#FFC000', mkFg: '#0A46B0', mkSh: '#3F9AF2', wm: '#0A46B0' },
  { name: 'noir', c: '#0F0F0F', bg: '#0F0F0F', fg: '#fff', mkBg: '#FFC000', mkFg: '#0A46B0', mkSh: '#3F9AF2', wm: '#fff' },
];

export const COLORS: { n: string; h: string; fg: string }[] = [
  { n: 'Bleu Tajiri', h: '#0A46B0', fg: '#fff' },
  { n: 'Jaune Tajiri', h: '#FFC000', fg: '#0F0F0F' },
  { n: 'Bleu ciel', h: '#3F9AF2', fg: '#fff' },
  { n: 'Bleu clair', h: '#8ED8EA', fg: '#0F0F0F' },
];

export const WEIGHTS: { label: string; w: number }[] = [
  { label: 'Regular', w: 400 },
  { label: 'SemiBold', w: 600 },
  { label: 'ExtraBold', w: 800 },
];

export const VOICE = [
  'La gestion de votre restaurant n’a jamais été aussi facile.',
  'Gérez vos commandes en un geste.',
  'Votre caisse, enfin claire.',
  'Structurer, moderniser, rendre plus rentable.',
];

export const VALUES: { d: string; label: string }[] = [
  { d: ICONS.bolt, label: 'Simplicité' },
  { d: ICONS.shield, label: 'Fiabilité' },
  { d: ICONS.chart, label: 'Rentabilité' },
];

export const MARQUEE = ['SIMPLIFIER', 'STRUCTURER', 'MODERNISER', 'RENTABILISER'];

export type Persona = { ini: string; bg: string; fg: string; title: string; role: string; quote: string; fr: string[]; bes: string[] };
export const PERSONAS: Persona[] = [
  { ini: 'D', bg: '#FFC000', fg: '#0A46B0', title: 'Daniel, 40 ans', role: 'Propriétaire de restaurant', quote: 'Mon restaurant doit être plus rentable.', fr: ['Stocks pas à jour', 'Chiffre d’affaires peu transparent', 'Perte de temps'], bes: ['Ventes en temps réel', 'Suivi des achats et fournisseurs', 'Anticiper l’approvisionnement'] },
  { ini: 'A', bg: '#0A46B0', fg: '#fff', title: 'Abraham, 34 ans', role: 'Gérant de restaurant', quote: 'Il faut que tout se déroule sans accroc.', fr: ['Manque de suivi du stock', 'Documents perdus entre services', 'Perte de temps'], bes: ['Noter les commandes vite', 'Fidéliser les clients', 'Voir la rentabilité des plats'] },
  { ini: 'C', bg: '#3F9AF2', fg: '#fff', title: 'Corinne, 35 ans', role: 'Cliente', quote: '[Citation à renseigner]', fr: ['Service souvent lent', 'Attente trop longue', 'Menu et prix introuvables'], bes: ['Payer par mobile money', 'Promos et réductions', 'Consulter le menu avant de venir'] },
];

/** Palettes des illustrations de plats : [riz, sauce, garniture]. */
export type Dish = [string, string, string];
export const DISH_A: Dish = ['#E8B04A', '#C0392B', '#3E8E41'];
export const DISH_B: Dish = ['#F4E4B8', '#9C3B1B', '#E58B2A'];
export const DISH_C: Dish = ['#D9A441', '#7B3F1D', '#5CA14B'];

export const MENU: { name: string; dish: Dish }[] = [
  { name: 'Poulet braisé', dish: DISH_A },
  { name: 'Attiéké', dish: DISH_B },
  { name: 'Riz sauce', dish: DISH_C },
  { name: 'Poisson', dish: DISH_A },
];

export const ORDER: { name: string; dish: Dish }[] = [
  { name: 'Poulet braisé', dish: DISH_A },
  { name: 'Attiéké poisson', dish: DISH_B },
  { name: 'Riz sauce arachide', dish: DISH_C },
  { name: 'Alloco', dish: DISH_A },
];

export const ICON_TILES: { d: string; bg: string; fg: string }[] = [
  { d: ICONS.forkKnife, bg: '#0A46B0', fg: '#fff' },
  { d: ICONS.receipt, bg: '#FFC000', fg: '#0A46B0' },
  { d: ICONS.store, bg: '#FAF5EA', fg: '#0A46B0' },
  { d: ICONS.chart, bg: '#0A46B0', fg: '#fff' },
  { d: ICONS.qr, bg: '#FFC000', fg: '#0A46B0' },
  { d: ICONS.phone, bg: '#FAF5EA', fg: '#0A46B0' },
  { d: ICONS.pot, bg: '#0A46B0', fg: '#fff' },
  { d: ICONS.bowl, bg: '#FFC000', fg: '#0A46B0' },
  { d: ICONS.card, bg: '#FAF5EA', fg: '#0A46B0' },
  { d: ICONS.bell, bg: '#0A46B0', fg: '#fff' },
  { d: ICONS.shield, bg: '#FFC000', fg: '#0A46B0' },
  { d: ICONS.bolt, bg: '#FAF5EA', fg: '#0A46B0' },
];

export const PHOTOS: { name: string; ratio: string }[] = [
  { name: 'Équipe en salle', ratio: '4 : 3' },
  { name: 'Cuisine en action', ratio: '4 : 3' },
  { name: 'Plats servis', ratio: '1 : 1' },
  { name: 'Client et téléphone', ratio: '3 : 4' },
];

export const CODES: { hex: string; rgb: string }[] = [
  { hex: '#0A46B0', rgb: 'RVB 10·70·176' },
  { hex: '#FFC000', rgb: 'RVB 255·192·0' },
  { hex: '#3F9AF2', rgb: 'RVB 63·154·242' },
  { hex: '#8ED8EA', rgb: 'RVB 142·216·234' },
  { hex: '#FAF5EA', rgb: 'RVB 250·245·234' },
];

export const IN_SITU: { d: string; bg: string; fg: string; name: string; desc: string }[] = [
  { d: ICONS.cap, bg: '#0A46B0', fg: '#FFC000', name: 'Casquette', desc: 'Logo jaune, fond bleu' },
  { d: ICONS.shirt, bg: '#FFC000', fg: '#0A46B0', name: 'T-shirt', desc: 'Rayures diagonales' },
  { d: ICONS.store, bg: '#0B2A6B', fg: '#FFC000', name: 'Enseigne', desc: 'Logo horizontal' },
  { d: ICONS.qr, bg: '#D3EEFC', fg: '#0B2A6B', name: 'Cartes QR', desc: 'Logo en pied' },
];
