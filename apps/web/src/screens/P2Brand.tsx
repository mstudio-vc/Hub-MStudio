import { useState, type CSSProperties, type ReactNode } from 'react';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader } from '@/components/Shell';
import { Ph, PH } from '@/components/Icon';

/* ------------------------------------------------------------------ */
/* Constantes                                                          */
/* ------------------------------------------------------------------ */

const kumbh = "'Kumbh Sans', sans-serif";

/** Keyframes propres à cet écran (absentes de hubv2.css). */
const LOCAL_CSS = '@keyframes stripes { from { background-position: 0 0; } to { background-position: 80px 0; } } @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }';

const I = {
  bolt: 'M213.85,125.46l-112,120a8,8,0,0,1-13.69-7l14.66-73.33L45.19,143.49a8,8,0,0,1-3-13l112-120a8,8,0,0,1,13.69,7L153.18,90.9l57.63,21.61a8,8,0,0,1,3,12.95Z',
  shield: 'M208,40H48A16,16,0,0,0,32,56v56c0,52.72,25.52,84.67,46.93,102.19,23.06,18.86,46,25.26,47,25.53a8,8,0,0,0,4.2,0c1-.27,23.91-6.67,47-25.53C198.48,196.67,224,164.72,224,112V56A16,16,0,0,0,208,40Zm-34.32,69.66-56,56a8,8,0,0,1-11.32,0l-24-24a8,8,0,0,1,11.32-11.32L112,148.69l50.34-50.35a8,8,0,0,1,11.32,11.32Z',
  chart: 'M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM200,192H56a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v76.69l34.34-34.35a8,8,0,0,1,11.32,0L128,132.69,172.69,88H144a8,8,0,0,1,0-16h48a8,8,0,0,1,8,8v48a8,8,0,0,1-16,0V99.31l-50.34,50.35a8,8,0,0,1-11.32,0L104,131.31l-40,40V176H200a8,8,0,0,1,0,16Z',
  arrowLeft: 'M224,128a8,8,0,0,1-8,8H120v64a8,8,0,0,1-13.66,5.66l-72-72a8,8,0,0,1,0-11.32l72-72A8,8,0,0,1,120,56v64h96A8,8,0,0,1,224,128Z',
  arrowRight: 'M221.66,133.66l-72,72A8,8,0,0,1,136,200V136H40a8,8,0,0,1,0-16h96V56a8,8,0,0,1,13.66-5.66l72,72A8,8,0,0,1,221.66,133.66Z',
  asterisk: 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm59.43,129.07a8,8,0,0,1-4,14.93,7.92,7.92,0,0,1-4-1.07L136,141.86V192a8,8,0,0,1-16,0V141.86L76.57,166.93A8,8,0,0,1,65.65,164a8,8,0,0,1,2.92-10.93L112,128,68.57,102.93a8,8,0,0,1,8-13.86L120,114.14V64a8,8,0,0,1,16,0v50.14l43.43-25.07a8,8,0,0,1,8,13.86L144,128Z',
  xSquare: 'M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z',
  checkSquare: 'M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z',
  receipt: 'M216,40H40A16,16,0,0,0,24,56V208a8,8,0,0,0,11.58,7.15L64,200.94l28.42,14.21a8,8,0,0,0,7.16,0L128,200.94l28.42,14.21a8,8,0,0,0,7.16,0L192,200.94l28.42,14.21A8,8,0,0,0,232,208V56A16,16,0,0,0,216,40ZM176,144H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Zm0-32H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Z',
  users: 'M164.47,195.63a8,8,0,0,1-6.7,12.37H10.23a8,8,0,0,1-6.7-12.37,95.83,95.83,0,0,1,47.22-37.71,60,60,0,1,1,66.5,0A95.83,95.83,0,0,1,164.47,195.63Zm87.91-.15a95.87,95.87,0,0,0-47.13-37.56A60,60,0,0,0,144.7,54.59a4,4,0,0,0-1.33,6A75.83,75.83,0,0,1,147,150.53a4,4,0,0,0,1.07,5.53,112.32,112.32,0,0,1,29.85,30.83,23.92,23.92,0,0,1,3.65,16.47,4,4,0,0,0,3.95,4.64h60.3a8,8,0,0,0,7.73-5.93A8.22,8.22,0,0,0,252.38,195.48Z',
  forkKnife: 'M216,40V224a8,8,0,0,1-16,0V176H152a8,8,0,0,1-8-8,268.75,268.75,0,0,1,7.22-56.88c9.78-40.49,28.32-67.63,53.63-78.47A8,8,0,0,1,216,40Zm-96.11-1.31a8,8,0,1,0-15.78,2.63L111.89,88H88V40a8,8,0,0,0-16,0V88H48.11l7.78-46.68a8,8,0,1,0-15.78-2.63l-8,48A8.17,8.17,0,0,0,32,88a48.07,48.07,0,0,0,40,47.32V224a8,8,0,0,0,16,0V135.32A48.07,48.07,0,0,0,128,88a8.17,8.17,0,0,0-.11-1.31Z',
  bowl: 'M224,104h-8.37a88,88,0,0,0-175.26,0H32a8,8,0,0,0-8,8,104.35,104.35,0,0,0,56,92.28V208a16,16,0,0,0,16,16h64a16,16,0,0,0,16-16v-3.72A104.35,104.35,0,0,0,232,112,8,8,0,0,0,224,104ZM173.48,56.23q2.75,2.25,5.27,4.75a87.92,87.92,0,0,0-49.15,43H100.1A72.26,72.26,0,0,1,168,56C169.83,56,171.66,56.09,173.48,56.23ZM148.12,104a71.84,71.84,0,0,1,41.27-29.57A71.45,71.45,0,0,1,199.54,104ZM128,40a71.87,71.87,0,0,1,19,2.57A88.36,88.36,0,0,0,83.33,104H56.46A72.08,72.08,0,0,1,128,40Z',
  pot: 'M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm94.4,35.2a8,8,0,0,0-11.2-1.6L224,104V80a8,8,0,0,0-8-8H40a8,8,0,0,0-8,8v24L12.8,89.6a8,8,0,0,0-9.6,12.8L32,124v60a32,32,0,0,0,32,32H192a32,32,0,0,0,32-32V124l28.8-21.6A8,8,0,0,0,254.4,91.2Z',
  card: 'M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48ZM136,176H120a8,8,0,0,1,0-16h16a8,8,0,0,1,0,16Zm64,0H168a8,8,0,0,1,0-16h32a8,8,0,0,1,0,16ZM32,88V64H224V88Z',
  phone: 'M176,16H80A24,24,0,0,0,56,40V216a24,24,0,0,0,24,24h96a24,24,0,0,0,24-24V40A24,24,0,0,0,176,16ZM80,32h96a8,8,0,0,1,8,8v8H72V40A8,8,0,0,1,80,32Zm96,192H80a8,8,0,0,1-8-8v-8H184v8A8,8,0,0,1,176,224Z',
  store: 'M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z',
  qr: 'M120,56v48a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40h48A16,16,0,0,1,120,56Zm-16,80H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm96-96H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40ZM144,184a8,8,0,0,0,8-8V144a8,8,0,0,0-16,0v32A8,8,0,0,0,144,184Zm64-32H184v-8a8,8,0,0,0-16,0v56H144a8,8,0,0,0,0,16h32a8,8,0,0,0,8-8V168h24a8,8,0,0,0,0-16Zm0,32a8,8,0,0,0-8,8v16a8,8,0,0,0,16,0V192A8,8,0,0,0,208,184Z',
  bell: 'M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216Z',
  camera: 'M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm-44,76a36,36,0,1,1-36-36A36,36,0,0,1,164,132Z',
  cap: 'M128,24A104.12,104.12,0,0,0,24,128v56a24,24,0,0,0,24,24,24.11,24.11,0,0,0,14.18-4.64C74.33,194.53,95.6,184,128,184s53.67,10.52,65.81,19.35A24,24,0,0,0,232,184V128A104.12,104.12,0,0,0,128,24ZM40,128A88.15,88.15,0,0,1,109.81,41.9a167,167,0,0,0-28.87,76.76A166,166,0,0,0,40,136.88Zm176,56a7.77,7.77,0,0,1-4.34,7.1,8,8,0,0,1-8.44-.69C189.16,180.2,164.7,168,128,168S66.84,180.2,52.78,190.42a8,8,0,0,1-8.44.69A7.77,7.77,0,0,1,40,184V156.07a150.62,150.62,0,0,1,49.93-23.28,7.06,7.06,0,0,0,1-.26,154.06,154.06,0,0,1,74.17,0,8.64,8.64,0,0,0,1,.27A150.49,150.49,0,0,1,216,156.07Zm0-47.13a166,166,0,0,0-40.94-18.22A167,167,0,0,0,146.19,41.9,88.15,88.15,0,0,1,216,128Z',
  shirt: 'M247.59,61.22,195.83,33A8,8,0,0,0,192,32H160a8,8,0,0,0-8,8,24,24,0,0,1-48,0,8,8,0,0,0-8-8H64a8,8,0,0,0-3.84,1L8.41,61.22A15.76,15.76,0,0,0,1.82,82.48l19.27,36.81A16.37,16.37,0,0,0,35.67,128H56v80a16,16,0,0,0,16,16H184a16,16,0,0,0,16-16V128h20.34a16.37,16.37,0,0,0,14.58-8.71l19.27-36.81A15.76,15.76,0,0,0,247.59,61.22ZM35.67,112a.62.62,0,0,1-.41-.13L16.09,75.26,56,53.48V112Zm185.07-.14a.55.55,0,0,1-.41.14H200V53.48l39.92,21.78Z',
  download: 'M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z',
} as const;

/** Raccourci pour une tuile du bento. */
function Tile({ col, row, style, children }: { col: number; row: number; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className="tile " style={{ gridColumn: `span ${col}`, gridRow: `span ${row}`, borderRadius: 28, ...style }}>
      {children}
    </div>
  );
}

const lblDark: CSSProperties = { color: 'rgba(0,0,0,0.5)' };
const lblLight: CSSProperties = { color: 'rgba(255,255,255,0.72)' };
const lblBlue: CSSProperties = { color: 'rgba(10,70,176,0.75)' };
const ghostTag: CSSProperties = { background: 'transparent', color: '#fff', borderColor: 'rgba(255,255,255,0.4)' };

/* ------------------------------------------------------------------ */
/* Données                                                             */
/* ------------------------------------------------------------------ */

type Bg = { name: string; c: string; bg: string; fg: string; mkBg: string; mkFg: string; mkSh: string; wm: string };
const BG: Bg[] = [
  { name: 'bleu', c: '#0A46B0', bg: '#0A46B0', fg: '#fff', mkBg: '#FFC000', mkFg: '#0A46B0', mkSh: '#3F9AF2', wm: '#fff' },
  { name: 'jaune', c: '#FFC000', bg: '#FFC000', fg: '#0F0F0F', mkBg: '#0A46B0', mkFg: '#FFC000', mkSh: '#3F9AF2', wm: '#0A46B0' },
  { name: 'blanc', c: '#FFFFFF', bg: '#FFFFFF', fg: '#0F0F0F', mkBg: '#FFC000', mkFg: '#0A46B0', mkSh: '#3F9AF2', wm: '#0A46B0' },
  { name: 'noir', c: '#0F0F0F', bg: '#0F0F0F', fg: '#fff', mkBg: '#FFC000', mkFg: '#0A46B0', mkSh: '#3F9AF2', wm: '#fff' },
];

const COLORS: { n: string; h: string; fg: string }[] = [
  { n: 'Bleu Tajiri', h: '#0A46B0', fg: '#fff' },
  { n: 'Jaune Tajiri', h: '#FFC000', fg: '#0F0F0F' },
  { n: 'Bleu ciel', h: '#3F9AF2', fg: '#fff' },
  { n: 'Bleu clair', h: '#8ED8EA', fg: '#0F0F0F' },
];

const WEIGHTS: { label: string; w: number }[] = [
  { label: 'Regular', w: 400 },
  { label: 'SemiBold', w: 600 },
  { label: 'ExtraBold', w: 800 },
];

const VOICE = [
  'La gestion de votre restaurant n’a jamais été aussi facile.',
  'Gérez vos commandes en un geste.',
  'Votre caisse, enfin claire.',
  'Structurer, moderniser, rendre plus rentable.',
];

const VALUES: { d: string; label: string }[] = [
  { d: I.bolt, label: 'Simplicité' },
  { d: I.shield, label: 'Fiabilité' },
  { d: I.chart, label: 'Rentabilité' },
];

const MARQUEE = ['SIMPLIFIER', 'STRUCTURER', 'MODERNISER', 'RENTABILISER'];

type Persona = { ini: string; bg: string; fg: string; title: string; role: string; quote: string; fr: string[]; bes: string[] };
const PERSONAS: Persona[] = [
  { ini: 'D', bg: '#FFC000', fg: '#0A46B0', title: 'Daniel, 40 ans', role: 'Propriétaire de restaurant', quote: 'Mon restaurant doit être plus rentable.', fr: ['Stocks pas à jour', 'Chiffre d’affaires peu transparent', 'Perte de temps'], bes: ['Ventes en temps réel', 'Suivi des achats et fournisseurs', 'Anticiper l’approvisionnement'] },
  { ini: 'A', bg: '#0A46B0', fg: '#fff', title: 'Abraham, 34 ans', role: 'Gérant de restaurant', quote: 'Il faut que tout se déroule sans accroc.', fr: ['Manque de suivi du stock', 'Documents perdus entre services', 'Perte de temps'], bes: ['Noter les commandes vite', 'Fidéliser les clients', 'Voir la rentabilité des plats'] },
  { ini: 'C', bg: '#3F9AF2', fg: '#fff', title: 'Corinne, 35 ans', role: 'Cliente', quote: '[Citation à renseigner]', fr: ['Service souvent lent', 'Attente trop longue', 'Menu et prix introuvables'], bes: ['Payer par mobile money', 'Promos et réductions', 'Consulter le menu avant de venir'] },
];

/** Palettes des illustrations de plats : [riz, sauce, garniture]. */
type Dish = [string, string, string];
const DISH_A: Dish = ['#E8B04A', '#C0392B', '#3E8E41'];
const DISH_B: Dish = ['#F4E4B8', '#9C3B1B', '#E58B2A'];
const DISH_C: Dish = ['#D9A441', '#7B3F1D', '#5CA14B'];

const MENU: { name: string; dish: Dish }[] = [
  { name: 'Poulet braisé', dish: DISH_A },
  { name: 'Attiéké', dish: DISH_B },
  { name: 'Riz sauce', dish: DISH_C },
  { name: 'Poisson', dish: DISH_A },
];

const ORDER: { name: string; dish: Dish }[] = [
  { name: 'Poulet braisé', dish: DISH_A },
  { name: 'Attiéké poisson', dish: DISH_B },
  { name: 'Riz sauce arachide', dish: DISH_C },
  { name: 'Alloco', dish: DISH_A },
];

const ICON_TILES: { d: string; bg: string; fg: string }[] = [
  { d: I.forkKnife, bg: '#0A46B0', fg: '#fff' },
  { d: I.receipt, bg: '#FFC000', fg: '#0A46B0' },
  { d: I.store, bg: '#FAF5EA', fg: '#0A46B0' },
  { d: I.chart, bg: '#0A46B0', fg: '#fff' },
  { d: I.qr, bg: '#FFC000', fg: '#0A46B0' },
  { d: I.phone, bg: '#FAF5EA', fg: '#0A46B0' },
  { d: I.pot, bg: '#0A46B0', fg: '#fff' },
  { d: I.bowl, bg: '#FFC000', fg: '#0A46B0' },
  { d: I.card, bg: '#FAF5EA', fg: '#0A46B0' },
  { d: I.bell, bg: '#0A46B0', fg: '#fff' },
  { d: I.shield, bg: '#FFC000', fg: '#0A46B0' },
  { d: I.bolt, bg: '#FAF5EA', fg: '#0A46B0' },
];

const PHOTOS: { name: string; ratio: string }[] = [
  { name: 'Équipe en salle', ratio: '4 : 3' },
  { name: 'Cuisine en action', ratio: '4 : 3' },
  { name: 'Plats servis', ratio: '1 : 1' },
  { name: 'Client et téléphone', ratio: '3 : 4' },
];

const CODES: { hex: string; rgb: string }[] = [
  { hex: '#0A46B0', rgb: 'RVB 10·70·176' },
  { hex: '#FFC000', rgb: 'RVB 255·192·0' },
  { hex: '#3F9AF2', rgb: 'RVB 63·154·242' },
  { hex: '#8ED8EA', rgb: 'RVB 142·216·234' },
  { hex: '#FAF5EA', rgb: 'RVB 250·245·234' },
];

const IN_SITU: { d: string; bg: string; fg: string; name: string; desc: string }[] = [
  { d: I.cap, bg: '#0A46B0', fg: '#FFC000', name: 'Casquette', desc: 'Logo jaune, fond bleu' },
  { d: I.shirt, bg: '#FFC000', fg: '#0A46B0', name: 'T-shirt', desc: 'Rayures diagonales' },
  { d: I.store, bg: '#0B2A6B', fg: '#FFC000', name: 'Enseigne', desc: 'Logo horizontal' },
  { d: I.qr, bg: '#D3EEFC', fg: '#0B2A6B', name: 'Cartes QR', desc: 'Logo en pied' },
];

const KIT_ITEMS: { label: ReactNode; key: string }[] = [
  { key: 'zip', label: <strong>Tout (ZIP)</strong> },
  { key: 'logos', label: 'Logos · AI, PNG, PDF' },
  { key: 'fonts', label: 'Polices · Kumbh Sans' },
  { key: 'palette', label: 'Palette · codes couleur' },
  { key: 'pdf', label: 'Brand book · PDF' },
];

/* ------------------------------------------------------------------ */
/* Petits éléments réutilisés                                          */
/* ------------------------------------------------------------------ */

/** Monogramme « T » jaune sur carré. */
function Mark({ box, radius, font, shadow = true }: { box: number; radius: number; font: number; shadow?: boolean }) {
  return (
    <span style={{ width: box, height: box, borderRadius: radius, background: '#FFC000', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxShadow: shadow ? '0 6px 18px rgba(0,0,0,0.18)' : undefined }}>
      <span style={{ fontFamily: kumbh, fontWeight: 800, fontStyle: 'italic', fontSize: font, color: '#0A46B0', textShadow: '3px 3px 0 #3F9AF2', lineHeight: 1 }}>T</span>
    </span>
  );
}

/** Illustration de plat (assiette vue de dessus). `s` = 1 pour 100×62, 0.5 pour 34×34. */
function DishArt({ dish, small }: { dish: Dish; small?: boolean }) {
  const [rice, sauce, garnish] = dish;
  if (small) {
    return (
      <svg viewBox="0 0 34 34" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
        <rect width="34" height="34" fill="#F7F1E4" />
        <circle cx="17" cy="17" r="13" fill="#EDEDEA" />
        <circle cx="17" cy="17" r="10.66" fill="#fff" />
        <ellipse cx="14.66" cy="17.65" rx="5.46" ry="4.42" fill={rice} />
        <ellipse cx="20.64" cy="15.7" rx="3.9" ry="3.38" fill={sauce} />
        <circle cx="18.3" cy="21.42" r="1.56" fill={garnish} />
        <circle cx="11.8" cy="13.1" r="1.3" fill={garnish} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 100 62" preserveAspectRatio="xMidYMid slice" style={{ width: '100%', height: '100%', display: 'block' }} aria-hidden="true">
      <rect width="100" height="62" fill="#F7F1E4" />
      <circle cx="50" cy="31" r="26" fill="#EDEDEA" />
      <circle cx="50" cy="31" r="21.32" fill="#fff" />
      <ellipse cx="45.32" cy="32.3" rx="10.92" ry="8.84" fill={rice} />
      <ellipse cx="57.28" cy="28.4" rx="7.8" ry="6.76" fill={sauce} />
      <circle cx="52.6" cy="39.84" r="3.12" fill={garnish} />
      <circle cx="39.6" cy="23.2" r="2.6" fill={garnish} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Sections                                                            */
/* ------------------------------------------------------------------ */

function HeroTile() {
  return (
    <Tile col={8} row={5} style={{ background: '#0A46B0', color: '#fff', borderColor: '#0A46B0', position: 'relative', padding: 28 }}>
      <span style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(-35deg, transparent 0 18px, rgba(255,255,255,0.12) 18px 28px)', backgroundSize: '200% 200%', animation: 'stripes 9s linear infinite' }} />
      <span style={{ position: 'absolute', right: -50, bottom: -150, fontFamily: kumbh, fontWeight: 800, fontStyle: 'italic', fontSize: 560, lineHeight: 1, color: '#FFC000', textShadow: '14px 14px 0 #3F9AF2' }}>T</span>
      <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Mark box={40} radius={10} font={24} />
            <span style={{ fontFamily: kumbh, fontWeight: 800, fontSize: 28, color: '#fff', letterSpacing: '-0.02em' }}>Tajiri</span>
          </span>
          <span className="tag" style={ghostTag}>Brand book · v1.0</span>
        </div>
        <div style={{ fontFamily: kumbh, fontSize: 72, fontWeight: 800, lineHeight: 1.02, letterSpacing: '-0.03em', maxWidth: 620 }}>
          Nous simplifions la gestion de votre restaurant.
          <span style={{ display: 'block', marginTop: 18, fontSize: 17, fontWeight: 600, lineHeight: 1.4, maxWidth: 440, opacity: 0.9 }}>Tajiri est une application SaaS qui structure et facilite la gestion des restaurants, pour les moderniser et les rendre plus rentables.</span>
        </div>
      </div>
    </Tile>
  );
}

function LogoBgTile() {
  const [bg, setBg] = useState(0);
  const lg = BG[bg];
  return (
    <Tile col={4} row={3} style={{ background: lg.bg, color: lg.fg, transition: 'background 300ms', borderColor: 'var(--line)' }}>
      <span className="lbl" style={{ color: 'inherit' }}>Logo · fond</span>
      <span style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {BG.map((b, i) => (
          <button key={b.name} type="button" aria-pressed={bg === i} aria-label={`Fond ${b.name}`} onClick={() => setBg(i)}
            style={{ width: 26, height: 26, borderRadius: '50%', border: `2px solid ${bg === i ? '#3F9AF2' : 'rgba(128,128,128,0.4)'}`, background: b.c, padding: 0 }} />
        ))}
      </span>
      <span style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
        <span style={{ width: 52, height: 52, borderRadius: 14, background: lg.mkBg, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontFamily: kumbh, fontWeight: 800, fontStyle: 'italic', fontSize: 32, color: lg.mkFg, textShadow: `3px 3px 0 ${lg.mkSh}`, lineHeight: 1 }}>T</span>
        </span>
        <span style={{ fontFamily: kumbh, fontWeight: 800, fontSize: 36, color: lg.wm }}>Tajiri</span>
      </span>
    </Tile>
  );
}

function ColorsTile({ toast, onCopy }: { toast: string; onCopy: (hex: string) => void }) {
  return (
    <Tile col={4} row={2} style={{ background: '#fff', position: 'relative', padding: 18 }}>
      <span className="lbl" style={lblDark}>Couleurs · cliquer pour copier</span>
      <span style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, flex: 1 }}>
        {COLORS.map((c) => (
          <button key={c.h} type="button" onClick={() => onCopy(c.h)}
            style={{ border: 0, borderRadius: 12, background: c.h, color: c.fg, fontSize: 11, fontWeight: 700, display: 'flex', alignItems: 'flex-end', padding: 8, textAlign: 'left', lineHeight: 1.2 }}>
            {c.n}<br />
            <span className="mono" style={{ fontWeight: 400 }}>{c.h}</span>
          </button>
        ))}
      </span>
      {toast !== '' && (
        <span className="pop" role="status" style={{ position: 'absolute', left: 12, right: 12, bottom: 12, background: '#0F0F0F', color: '#fff', borderRadius: 10, padding: '8px 10px', fontSize: 12 }}>{toast}</span>
      )}
    </Tile>
  );
}

function TypeTile() {
  const [txt, setTxt] = useState('Nous simplifions');
  const [wt, setWt] = useState(800);
  return (
    <Tile col={5} row={5} style={{ background: '#FAF5EA', borderColor: '#E8E1CF' }}>
      <span className="lbl" style={lblDark}>Typographie · Kumbh Sans</span>
      <input className="input" type="text" aria-label="Texte à tester" value={txt} onChange={(e) => setTxt(e.target.value)} style={{ minHeight: 40 }} />
      <span style={{ display: 'flex', gap: 6 }}>
        {WEIGHTS.map((w) => (
          <button key={w.w} type="button" className={wt === w.w ? 'chip on' : 'chip'} onClick={() => setWt(w.w)} style={{ minHeight: 30, padding: '0 10px' }}>{w.label}</button>
        ))}
      </span>
      <span style={{ fontFamily: kumbh, fontSize: 46, lineHeight: 1.05, letterSpacing: '-0.02em', color: '#0A46B0', fontWeight: wt, flex: 1, display: 'flex', alignItems: 'center', wordBreak: 'break-word' }}>{txt}</span>
      <span style={{ fontFamily: kumbh, fontSize: 13, color: 'rgba(0,0,0,0.55)' }}>ABCDEFGHIJKLM · abcdefghijklm · 0123456789</span>
    </Tile>
  );
}

function ValuesTile() {
  return (
    <Tile col={3} row={3} style={{ background: '#FFC000', color: '#0A46B0', borderColor: '#FFC000', justifyContent: 'space-between' }}>
      <span className="lbl" style={lblBlue}>Valeurs</span>
      {VALUES.map((v) => (
        <span key={v.label} style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 800, fontSize: 17, fontFamily: kumbh }}>
          <Ph d={v.d} size={26} />{v.label}
        </span>
      ))}
    </Tile>
  );
}

function InsightTile({ value, text, bg, fg, lbl }: { value: number; text: string; bg: string; fg: string; lbl: CSSProperties }) {
  return (
    <Tile col={2} row={3} style={{ background: bg, color: fg, borderColor: bg, justifyContent: 'space-between' }}>
      <span className="lbl" style={lbl}>Insight</span>
      <span style={{ fontFamily: kumbh, fontSize: 56, fontWeight: 800, lineHeight: 1 }}>{value}<span style={{ fontSize: 28 }}>%</span></span>
      <span style={{ fontSize: 12, lineHeight: 1.35 }}>{text}</span>
    </Tile>
  );
}

function VoiceTile() {
  const [voice, setVoice] = useState(0);
  const n = VOICE.length;
  return (
    <Tile col={7} row={2} style={{ background: '#0F0F0F', color: '#fff', borderColor: '#0F0F0F' }}>
      <span className="lbl" style={lblLight}>Ton de voix</span>
      <span style={{ fontFamily: kumbh, fontSize: 26, fontWeight: 800, lineHeight: 1.2, flex: 1, display: 'flex', alignItems: 'center' }}>« {VOICE[voice]} »</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <button type="button" className="btn btn-w" aria-label="Phrase précédente" style={{ minHeight: 32, padding: '0 10px' }} onClick={() => setVoice((v) => (v + n - 1) % n)}>
          <Ph d={I.arrowLeft} size={16} />
        </button>
        <button type="button" className="btn btn-w" aria-label="Phrase suivante" style={{ minHeight: 32, padding: '0 10px' }} onClick={() => setVoice((v) => (v + 1) % n)}>
          <Ph d={I.arrowRight} size={16} />
        </button>
        {['Simple', 'Chaleureux', 'Direct'].map((t) => <span key={t} className="tag" style={ghostTag}>{t}</span>)}
      </span>
    </Tile>
  );
}

function MarqueeTile() {
  // Les 4 mots sont répétés 4 fois (16 éléments), comme dans la maquette.
  const words = [...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE];
  return (
    <Tile col={12} row={1} style={{ background: '#FFC000', borderColor: '#FFC000', padding: '0 28px', overflow: 'hidden', justifyContent: 'center' }}>
      <span style={{ display: 'flex', whiteSpace: 'nowrap', width: 'max-content', animation: 'marquee 22s linear infinite', alignItems: 'center', gap: 28, fontFamily: kumbh, fontSize: 46, fontWeight: 800, color: '#0A46B0', letterSpacing: '-0.02em', height: '100%' }}>
        {words.map((w, i) => (
          <span key={i} style={{ display: 'contents' }}>
            <span>{w}</span>
            <Ph d={I.asterisk} size={34} />
          </span>
        ))}
      </span>
    </Tile>
  );
}

function PersonaList({ title, items, color, d }: { title: string; items: string[]; color: string; d: string }) {
  return (
    <span style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span className="lbl">{title}</span>
      {items.map((t) => (
        <span key={t} style={{ display: 'flex', gap: 8, fontSize: 14, lineHeight: 1.35 }}>
          <span style={{ color, marginTop: 2 }}><Ph d={d} size={15} /></span>{t}
        </span>
      ))}
    </span>
  );
}

function PersonasTile() {
  return (
    <Tile col={12} row={6} style={{ background: '#FAF5EA', borderColor: '#E8E1CF', padding: 24 }}>
      <span className="lbl" style={lblDark}>Personas</span>
      <span style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, flex: 1, alignItems: 'stretch' }}>
        {PERSONAS.map((p) => (
          <span key={p.ini} style={{ display: 'flex', flexDirection: 'column', gap: 14, padding: 22, borderRadius: 22, background: '#fff', border: '1px solid #ECE5D4' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <span style={{ width: 56, height: 56, borderRadius: '50%', background: p.bg, color: p.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Kumbh Sans, sans-serif', fontWeight: 800, fontSize: 24, flex: '0 0 56px' }}>{p.ini}</span>
              <span>
                <strong style={{ fontSize: 18 }}>{p.title}</strong><br />
                <span className="muted">{p.role}</span>
              </span>
            </span>
            <span style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.3 }}>« {p.quote} »</span>
            <PersonaList title="Frustrations" items={p.fr} color="#B42318" d={I.xSquare} />
            <PersonaList title="Besoins" items={p.bes} color="#1B746B" d={I.checkSquare} />
          </span>
        ))}
      </span>
    </Tile>
  );
}

/* --- Fonctionnalités : 4 maquettes de téléphone ------------------- */

const phoneFrame = (height: number): CSSProperties => ({ width: 250, height, borderRadius: 34, background: '#fff', border: '8px solid #101012', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 18px 40px rgba(0,0,0,0.16)' });
const roundIcon = (active: boolean): CSSProperties => ({ width: 34, height: 34, borderRadius: '50%', background: active ? '#0A46B0' : '#EEF3FB', color: active ? '#fff' : '#6B6B68', display: 'flex', alignItems: 'center', justifyContent: 'center' });
const payIcon = (bg: string, fg: string): CSSProperties => ({ aspectRatio: 1, borderRadius: 12, background: bg, color: fg, display: 'flex', alignItems: 'center', justifyContent: 'center' });

function FeatureCaption({ d, title, text }: { d: string; title: string; text: string }) {
  return (
    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: 6, maxWidth: 250 }}>
      <span style={{ width: 40, height: 40, borderRadius: 12, background: '#0A46B0', color: '#FFC000', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Ph d={d} size={22} />
      </span>
      <strong style={{ fontFamily: kumbh, fontSize: 16, lineHeight: 1.2 }}>{title}</strong>
      <span style={{ fontSize: 13, color: 'rgba(0,0,0,0.65)', lineHeight: 1.4 }}>{text}</span>
    </span>
  );
}

function Feature({ phone, caption }: { phone: ReactNode; caption: ReactNode }) {
  return (
    <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', gap: 16 }}>
      {phone}
      {caption}
    </span>
  );
}

function PhoneDashboard() {
  return (
    <div style={phoneFrame(420)}>
      <div style={{ display: 'flex', gap: 4, padding: '14px 12px 8px', fontSize: 10, fontWeight: 700 }}>
        <span style={{ flex: 1, textAlign: 'center', background: '#fff', borderRadius: 8, padding: 5 }}>Jour</span>
        <span style={{ flex: 1, textAlign: 'center', color: '#8A8A86', padding: 5 }}>Semaine</span>
        <span style={{ flex: 1, textAlign: 'center', color: '#8A8A86', padding: 5 }}>Mois</span>
      </div>
      <div style={{ padding: '0 12px' }}>
        <svg viewBox="0 0 240 90" preserveAspectRatio="none" style={{ width: '100%', height: 90, display: 'block' }} aria-hidden="true">
          <path d="M0 70 L30 60 L60 64 L90 46 L120 52 L150 30 L180 34 L210 14 L240 8 L240 90 L0 90Z" fill="#CFE3FB" />
          <path d="M0 70 L30 60 L60 64 L90 46 L120 52 L150 30 L180 34 L210 14 L240 8" fill="none" stroke="#3F9AF2" strokeWidth={3} />
        </svg>
      </div>
      <div style={{ margin: '10px 12px', borderRadius: 16, background: '#FFC000', padding: 12 }}>
        <span style={{ fontSize: 10 }}>Ventes du jour</span><br />
        <strong style={{ fontFamily: kumbh, fontSize: 26 }}>1 243 800</strong>
        <span style={{ fontSize: 10 }}> FCFA</span>
        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
          <span style={{ flex: 1, background: 'rgba(255,255,255,0.55)', borderRadius: 10, padding: 6, fontSize: 10 }}>Espèces<br /><strong>830 000</strong></span>
          <span style={{ flex: 1, background: 'rgba(255,255,255,0.55)', borderRadius: 10, padding: 6, fontSize: 10 }}>Mobile<br /><strong>413 800</strong></span>
        </div>
      </div>
      <div style={{ marginTop: 'auto', display: 'flex', justifyContent: 'space-around', padding: '10px 0', borderTop: '1px solid #EEE', color: '#8A8A86' }}>
        <Ph d={PH.grid} size={20} />
        <Ph d={I.receipt} size={20} />
        <Ph d={I.users} size={20} />
      </div>
    </div>
  );
}

function PhoneMenu() {
  return (
    <div style={phoneFrame(420)}>
      <div style={{ padding: '14px 12px 6px' }}>
        <div style={{ background: '#EEF3FB', borderRadius: 10, padding: '8px 10px', fontSize: 10, color: '#8A8A86', display: 'flex', gap: 6, alignItems: 'center' }}>
          <Ph d={PH.search} size={12} />Rechercher un plat
        </div>
      </div>
      <div style={{ display: 'flex', gap: 8, padding: '6px 12px' }}>
        {[I.forkKnife, I.bowl, I.pot, I.receipt].map((d, i) => (
          <span key={i} style={roundIcon(i === 0)}><Ph d={d} size={16} /></span>
        ))}
      </div>
      <div style={{ padding: '4px 12px', fontSize: 11, fontWeight: 800 }}>Tous les plats</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: '6px 12px' }}>
        {MENU.map((m) => (
          <div key={m.name} style={{ borderRadius: 14, overflow: 'hidden', background: '#fff', border: '1px solid #EEE' }}>
            <div style={{ height: 62 }}><DishArt dish={m.dish} /></div>
            <div style={{ padding: 6 }}>
              <span style={{ display: 'block', fontSize: 10, fontWeight: 700 }}>{m.name}</span>
              <span style={{ display: 'block', marginTop: 4, borderRadius: 6, background: '#FFC000', textAlign: 'center', fontSize: 9, fontWeight: 700, padding: 3 }}>Ajouter</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PhoneOrder() {
  return (
    <div style={phoneFrame(360)}>
      <div style={{ padding: '14px 14px 6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong style={{ fontFamily: kumbh, fontSize: 20 }}>12 380</strong>
        <span style={{ background: '#0A46B0', color: '#fff', borderRadius: 12, padding: '5px 10px', fontSize: 10, fontWeight: 700 }}>Table 4</span>
      </div>
      {ORDER.map((o) => (
        <div key={o.name} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderTop: '1px solid #F0F0F0' }}>
          <span style={{ width: 34, height: 34, borderRadius: 9, overflow: 'hidden' }}><DishArt dish={o.dish} small /></span>
          <span style={{ flex: 1, fontSize: 11, fontWeight: 700 }}>{o.name}</span>
          <span style={{ fontSize: 11, fontWeight: 700, background: '#EEF3FB', borderRadius: 8, padding: '3px 8px' }}>− 2 +</span>
        </div>
      ))}
    </div>
  );
}

function PhonePayment() {
  return (
    <div style={phoneFrame(360)}>
      <div style={{ padding: 14, fontWeight: 800, fontFamily: kumbh, fontSize: 16 }}>Paiement</div>
      <div style={{ margin: '0 14px', background: '#EEF3FB', borderRadius: 14, padding: 12, fontSize: 11 }}>
        <strong>Table 4 · 3 plats</strong><br />
        <span className="muted">Total : 12 380 FCFA</span>
      </div>
      <div style={{ padding: 14, fontSize: 11, color: '#6B6B68' }}>Choisissez le mode de paiement</div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, padding: '0 14px' }}>
        <span style={payIcon('#FFC000', '#0A46B0')}><Ph d={I.card} size={20} /></span>
        <span style={payIcon('#0F0F0F', '#fff')}><Ph d={I.phone} size={20} /></span>
        <span style={payIcon('#3F9AF2', '#fff')}><Ph d={I.receipt} size={20} /></span>
        <span style={payIcon('#2E7D4F', '#fff')}><Ph d={I.checkSquare} size={20} /></span>
      </div>
    </div>
  );
}

function FeaturesTile() {
  const storeTag: CSSProperties = { background: '#0F0F0F', color: '#fff', borderColor: '#0F0F0F' };
  return (
    <Tile col={12} row={8} style={{ background: '#FFC000', borderColor: '#FFC000', padding: '28px 32px' }}>
      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <span style={{ fontFamily: kumbh, fontSize: 30, fontWeight: 800 }}>Fonctionnalités</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className="tag" style={storeTag}>App Store</span>
          <span className="tag" style={storeTag}>Google Play</span>
        </span>
      </span>
      <span style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 20, flex: 1, alignItems: 'end' }}>
        <Feature phone={<PhoneDashboard />} caption={<FeatureCaption d={I.chart} title="Rapports en un clic" text="Des décisions basées sur des données." />} />
        <Feature phone={<PhoneMenu />} caption={<FeatureCaption d={I.bowl} title="Menu clair" text="Tous les plats, un bouton pour ajouter." />} />
        <Feature phone={<PhoneOrder />} caption={<FeatureCaption d={I.receipt} title="Prise de commande simple" text="Rapide, directement sur le téléphone." />} />
        <Feature phone={<PhonePayment />} caption={<FeatureCaption d={I.card} title="Paiements locaux" text="Adaptés aux réalités africaines." />} />
      </span>
    </Tile>
  );
}

/* --- Système graphique -------------------------------------------- */

function IconsTile() {
  return (
    <Tile col={4} row={4} style={{ background: '#fff' }}>
      <span className="lbl" style={lblDark}>Icônes pleines</span>
      <span style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, flex: 1 }}>
        {ICON_TILES.map((t, i) => (
          <span key={i}
            style={{ borderRadius: 14, background: t.bg, color: t.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 200ms var(--ease)' }}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.08)'; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; }}>
            <Ph d={t.d} size={28} />
          </span>
        ))}
      </span>
    </Tile>
  );
}

function PatternTile() {
  return (
    <Tile col={3} row={4} style={{ background: '#0A46B0', color: '#fff', borderColor: '#0A46B0', position: 'relative' }}>
      <span className="lbl" style={lblLight}>Motif</span>
      <span style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(-35deg, transparent 0 14px, rgba(255,255,255,0.9) 14px 22px)', opacity: 0.22 }} />
      <span style={{ position: 'relative', marginTop: 'auto', fontSize: 13, lineHeight: 1.35 }}>Rayures diagonales : fonds, textiles, emballages.</span>
    </Tile>
  );
}

function PhotosTile() {
  return (
    <Tile col={5} row={4} style={{ background: '#fff' }}>
      <span className="lbl" style={lblDark}>Direction photo · à fournir</span>
      <span style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, flex: 1 }}>
        {PHOTOS.map((p) => (
          <span key={p.name} style={{ border: '1.5px dashed #BDBDB8', borderRadius: 14, background: 'repeating-linear-gradient(135deg, #F7F7F6 0 12px, #EFEFEE 12px 24px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, color: '#6B6B68', fontSize: 12, textAlign: 'center' }}>
            <Ph d={I.camera} size={22} />
            <strong style={{ color: '#0F0F0F' }}>{p.name}</strong>
            <span className="mono">{p.ratio}</span>
          </span>
        ))}
      </span>
    </Tile>
  );
}

function LogoUsageTile() {
  return (
    <Tile col={4} row={4} style={{ background: '#fff' }}>
      <span className="lbl" style={lblDark}>Logo · usage</span>
      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
        <span style={{ padding: 14, border: '1.5px dashed #9A9A96', borderRadius: 12, position: 'relative' }}>
          <Mark box={46} radius={11} font={28} />
        </span>
      </span>
      <span style={{ fontSize: 12, lineHeight: 1.4, color: 'rgba(0,0,0,0.65)' }}>Zone de protection : la moitié du logo. Taille minimale : 24 px. Ne pas déformer, ni changer les couleurs.</span>
    </Tile>
  );
}

function CodesTile() {
  return (
    <Tile col={4} row={4} style={{ background: '#fff' }}>
      <span className="lbl" style={lblDark}>Couleurs · codes</span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, justifyContent: 'center' }}>
        {CODES.map((c) => (
          <span key={c.hex} style={{ display: 'grid', gridTemplateColumns: '22px 1fr 1fr', gap: 8, alignItems: 'center', fontSize: 12 }}>
            <span style={{ width: 22, height: 22, borderRadius: 6, background: c.hex, border: '1px solid #E8E1CF' }} />
            <span className="mono">{c.hex}</span>
            <span className="mono">{c.rgb}</span>
          </span>
        ))}
      </span>
      <span style={{ fontSize: 12, color: 'rgba(0,0,0,0.55)' }}>Pantone et CMJN : à renseigner.</span>
    </Tile>
  );
}

function HierarchyTile() {
  return (
    <Tile col={4} row={4} style={{ background: '#0A46B0', color: '#fff', borderColor: '#0A46B0' }}>
      <span className="lbl" style={lblLight}>Hiérarchie</span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, justifyContent: 'center' }}>
        <span style={{ fontFamily: kumbh, fontSize: 38, fontWeight: 800, lineHeight: 1 }}>Titre 1</span>
        <span style={{ fontFamily: kumbh, fontSize: 24, fontWeight: 800 }}>Titre 2</span>
        <span style={{ fontFamily: kumbh, fontSize: 14 }}>Texte courant, simple et direct.</span>
      </span>
    </Tile>
  );
}

function ComponentsTile() {
  return (
    <Tile col={6} row={3} style={{ background: '#FAF5EA', borderColor: '#E8E1CF' }}>
      <span className="lbl" style={lblDark}>Composants</span>
      <span style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', flex: 1 }}>
        <span style={{ minHeight: 44, padding: '0 22px', borderRadius: 14, background: '#FFC000', color: '#0A46B0', fontWeight: 800, display: 'inline-flex', alignItems: 'center', fontFamily: kumbh }}>Commander</span>
        <span style={{ minHeight: 44, padding: '0 22px', borderRadius: 14, border: '2px solid #0A46B0', color: '#0A46B0', fontWeight: 800, display: 'inline-flex', alignItems: 'center', fontFamily: kumbh }}>Voir le menu</span>
        <span style={{ minHeight: 44, padding: '0 16px', borderRadius: 14, background: '#EEF3FB', color: '#0A46B0', display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14 }}>
          <Ph d={PH.search} size={16} />Rechercher un plat
        </span>
        <span style={{ padding: '4px 12px', borderRadius: 999, background: '#D3EEFC', color: '#0B2A6B', fontSize: 12, fontWeight: 700 }}>Servi</span>
      </span>
    </Tile>
  );
}

function GridTile() {
  return (
    <Tile col={3} row={3} style={{ background: '#fff' }}>
      <span className="lbl" style={lblDark}>Grille · espacement</span>
      <span style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4, flex: 1 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} style={{ background: '#D3EEFC', borderRadius: 4 }} />)}
      </span>
      <span style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
        <span style={{ width: 24, height: 24, borderRadius: 6, background: '#0A46B0' }} />
        <span style={{ width: 24, height: 24, borderRadius: 12, background: '#0A46B0', opacity: 0.7 }} />
        <span style={{ width: 24, height: 24, borderRadius: 18, background: '#0A46B0', opacity: 0.45 }} />
        <span style={{ fontSize: 12, color: 'rgba(0,0,0,0.6)' }}>Rayons 6 · 12 · 18</span>
      </span>
    </Tile>
  );
}

function MotionTile() {
  return (
    <Tile col={3} row={3} style={{ background: '#0B2A6B', color: '#fff', borderColor: '#0B2A6B' }}>
      <span className="lbl" style={lblLight}>Mouvement</span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14, lineHeight: 1.4, marginTop: 'auto' }}>
        {['Durées de 200 à 300 ms', 'Entrées en fondu et glissé', 'Pas de mouvement inutile'].map((t) => (
          <span key={t} style={{ display: 'flex', gap: 8 }}><Ph d={I.checkSquare} size={16} />{t}</span>
        ))}
      </span>
    </Tile>
  );
}

function InSituTile() {
  return (
    <Tile col={8} row={4} style={{ background: '#fff' }}>
      <span className="lbl" style={lblDark}>La marque en situation</span>
      <span style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, flex: 1 }}>
        {IN_SITU.map((s) => (
          <span key={s.name} style={{ borderRadius: 16, background: s.bg, color: s.fg, padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <Ph d={s.d} size={30} />
            <span>
              <strong style={{ fontSize: 14 }}>{s.name}</strong><br />
              <span style={{ fontSize: 12, opacity: 0.85 }}>{s.desc}</span>
            </span>
          </span>
        ))}
      </span>
    </Tile>
  );
}

function MessagesTile() {
  return (
    <Tile col={4} row={4} style={{ background: '#FAF5EA', borderColor: '#E8E1CF' }}>
      <span className="lbl" style={lblDark}>Messages clés</span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 15, lineHeight: 1.35, flex: 1, justifyContent: 'center', fontWeight: 600 }}>
        <span>Nous simplifions la gestion de votre restaurant.</span>
        <span>Structurer, moderniser, rendre plus rentable.</span>
        <span>Votre caisse, enfin claire.</span>
      </span>
    </Tile>
  );
}

function KitTile({ onDownload }: { onDownload: () => void }) {
  const [open, setOpen] = useState(false);
  const pick = () => { setOpen(false); onDownload(); };
  return (
    <Tile col={12} row={2} style={{ background: '#0F0F0F', color: '#fff', borderColor: '#0F0F0F', justifyContent: 'center', overflow: 'visible' }}>
      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <span>
          <strong style={{ fontSize: 18 }}>Kit de marque</strong><br />
          <span style={{ fontSize: 13, opacity: 0.75 }}>Les fichiers sources de la marque, regroupés en un seul téléchargement.</span>
        </span>
        <span style={{ position: 'relative' }}>
          <button type="button" className="btn btn-w" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            <Ph d={I.download} size={16} />Télécharger le kit
          </button>
          {open && (
            <div className="dd" role="menu" style={{ bottom: 'calc(100% + 8px)', top: 'auto', minWidth: 300, color: '#0F0F0F' }}>
              {KIT_ITEMS.map((k) => <button key={k.key} type="button" onClick={pick}>{k.label}</button>)}
            </div>
          )}
        </span>
      </span>
    </Tile>
  );
}

/* ------------------------------------------------------------------ */
/* Écran                                                               */
/* ------------------------------------------------------------------ */

export default function P2Brand() {
  const [toast, setToast] = useState('');
  return (
    <AppShell header={<StartupHeader tab="brand" back={{ to: paths.P2Home, label: 'Toutes les startups' }} />}>
      <style>{LOCAL_CSS}</style>
      <div style={{ background: '#FAF5EA', borderRadius: 36, padding: 18 }}>
        <section className="bento" style={{ gridAutoRows: '92px', gap: 14, gridAutoFlow: 'row dense' }} aria-label="Brand book de Tajiri">
          <HeroTile />
          <LogoBgTile />
          <ColorsTile toast={toast} onCopy={(h) => setToast(`${h} copié`)} />
          <TypeTile />
          <ValuesTile />
          <InsightTile value={85} text="ne font pas d’inventaire" bg="#0B2A6B" fg="#fff" lbl={lblLight} />
          <InsightTile value={92} text="notent tout dans un cahier" bg="#8ED8EA" fg="#0B2A6B" lbl={lblBlue} />
          <VoiceTile />
          <MarqueeTile />
          <PersonasTile />
          <FeaturesTile />
          <IconsTile />
          <PatternTile />
          <PhotosTile />
          <LogoUsageTile />
          <CodesTile />
          <HierarchyTile />
          <ComponentsTile />
          <GridTile />
          <MotionTile />
          <InSituTile />
          <MessagesTile />
          <KitTile onDownload={() => setToast('Téléchargement du kit lancé')} />
        </section>
      </div>
    </AppShell>
  );
}
