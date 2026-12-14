import type { BrandBook, Dish } from '@/api/types';

const DISH_A: Dish = ['#E8B04A', '#C0392B', '#3E8E41'];
const DISH_B: Dish = ['#F4E4B8', '#9C3B1B', '#E58B2A'];
const DISH_C: Dish = ['#D9A441', '#7B3F1D', '#5CA14B'];

/** Brand book de Tajiri, tel que rédigé dans la maquette. */
export const TAJIRI_BRAND_BOOK: BrandBook = {
  hero: {
    headline: 'Nous simplifions la gestion de votre restaurant.',
    text: 'Tajiri est une application SaaS qui structure et facilite la gestion des restaurants, pour les moderniser et les rendre plus rentables.',
  },
  backgrounds: [
  { name: 'bleu', c: '#0A46B0', bg: '#0A46B0', fg: '#fff', mkBg: '#FFC000', mkFg: '#0A46B0', mkSh: '#3F9AF2', wm: '#fff' },
  { name: 'jaune', c: '#FFC000', bg: '#FFC000', fg: '#0F0F0F', mkBg: '#0A46B0', mkFg: '#FFC000', mkSh: '#3F9AF2', wm: '#0A46B0' },
  { name: 'blanc', c: '#FFFFFF', bg: '#FFFFFF', fg: '#0F0F0F', mkBg: '#FFC000', mkFg: '#0A46B0', mkSh: '#3F9AF2', wm: '#0A46B0' },
  { name: 'noir', c: '#0F0F0F', bg: '#0F0F0F', fg: '#fff', mkBg: '#FFC000', mkFg: '#0A46B0', mkSh: '#3F9AF2', wm: '#fff' },
],
  colors: [
  { n: 'Bleu Tajiri', h: '#0A46B0', fg: '#fff' },
  { n: 'Jaune Tajiri', h: '#FFC000', fg: '#0F0F0F' },
  { n: 'Bleu ciel', h: '#3F9AF2', fg: '#fff' },
  { n: 'Bleu clair', h: '#8ED8EA', fg: '#0F0F0F' },
],
  typography: { sample: 'Nous simplifions', weights: [
  { label: 'Regular', w: 400 },
  { label: 'SemiBold', w: 600 },
  { label: 'ExtraBold', w: 800 },
] },
  editorial: {
    values: [
  { icon: 'bolt', label: 'Simplicité' },
  { icon: 'shield', label: 'Fiabilité' },
  { icon: 'chart', label: 'Rentabilité' },
],
    insights: [
      { value: 85, text: 'ne font pas d’inventaire', bg: '#0B2A6B', fg: '#fff', tone: 'light' },
      { value: 92, text: 'notent tout dans un cahier', bg: '#8ED8EA', fg: '#0B2A6B', tone: 'blue' },
    ],
    voice: [
  'La gestion de votre restaurant n’a jamais été aussi facile.',
  'Gérez vos commandes en un geste.',
  'Votre caisse, enfin claire.',
  'Structurer, moderniser, rendre plus rentable.',
],
    marquee: ['SIMPLIFIER', 'STRUCTURER', 'MODERNISER', 'RENTABILISER'],
    personas: [
  { ini: 'D', bg: '#FFC000', fg: '#0A46B0', title: 'Daniel, 40 ans', role: 'Propriétaire de restaurant', quote: 'Mon restaurant doit être plus rentable.', fr: ['Stocks pas à jour', 'Chiffre d’affaires peu transparent', 'Perte de temps'], bes: ['Ventes en temps réel', 'Suivi des achats et fournisseurs', 'Anticiper l’approvisionnement'] },
  { ini: 'A', bg: '#0A46B0', fg: '#fff', title: 'Abraham, 34 ans', role: 'Gérant de restaurant', quote: 'Il faut que tout se déroule sans accroc.', fr: ['Manque de suivi du stock', 'Documents perdus entre services', 'Perte de temps'], bes: ['Noter les commandes vite', 'Fidéliser les clients', 'Voir la rentabilité des plats'] },
  { ini: 'C', bg: '#3F9AF2', fg: '#fff', title: 'Corinne, 35 ans', role: 'Cliente', quote: '[Citation à renseigner]', fr: ['Service souvent lent', 'Attente trop longue', 'Menu et prix introuvables'], bes: ['Payer par mobile money', 'Promos et réductions', 'Consulter le menu avant de venir'] },
],
    menu: [
  { name: 'Poulet braisé', dish: DISH_A },
  { name: 'Attiéké', dish: DISH_B },
  { name: 'Riz sauce', dish: DISH_C },
  { name: 'Poisson', dish: DISH_A },
],
    order: [
  { name: 'Poulet braisé', dish: DISH_A },
  { name: 'Attiéké poisson', dish: DISH_B },
  { name: 'Riz sauce arachide', dish: DISH_C },
  { name: 'Alloco', dish: DISH_A },
],
    iconTiles: [
  { icon: 'forkKnife', bg: '#0A46B0', fg: '#fff' },
  { icon: 'receipt', bg: '#FFC000', fg: '#0A46B0' },
  { icon: 'store', bg: '#FAF5EA', fg: '#0A46B0' },
  { icon: 'chart', bg: '#0A46B0', fg: '#fff' },
  { icon: 'qr', bg: '#FFC000', fg: '#0A46B0' },
  { icon: 'phone', bg: '#FAF5EA', fg: '#0A46B0' },
  { icon: 'pot', bg: '#0A46B0', fg: '#fff' },
  { icon: 'bowl', bg: '#FFC000', fg: '#0A46B0' },
  { icon: 'card', bg: '#FAF5EA', fg: '#0A46B0' },
  { icon: 'bell', bg: '#0A46B0', fg: '#fff' },
  { icon: 'shield', bg: '#FFC000', fg: '#0A46B0' },
  { icon: 'bolt', bg: '#FAF5EA', fg: '#0A46B0' },
],
    photos: [
  { name: 'Équipe en salle', ratio: '4 : 3' },
  { name: 'Cuisine en action', ratio: '4 : 3' },
  { name: 'Plats servis', ratio: '1 : 1' },
  { name: 'Client et téléphone', ratio: '3 : 4' },
],
    codes: [
  { hex: '#0A46B0', rgb: 'RVB 10·70·176' },
  { hex: '#FFC000', rgb: 'RVB 255·192·0' },
  { hex: '#3F9AF2', rgb: 'RVB 63·154·242' },
  { hex: '#8ED8EA', rgb: 'RVB 142·216·234' },
  { hex: '#FAF5EA', rgb: 'RVB 250·245·234' },
],
    inSitu: [
  { icon: 'cap', bg: '#0A46B0', fg: '#FFC000', name: 'Casquette', desc: 'Logo jaune, fond bleu' },
  { icon: 'shirt', bg: '#FFC000', fg: '#0A46B0', name: 'T-shirt', desc: 'Rayures diagonales' },
  { icon: 'store', bg: '#0B2A6B', fg: '#FFC000', name: 'Enseigne', desc: 'Logo horizontal' },
  { icon: 'qr', bg: '#D3EEFC', fg: '#0B2A6B', name: 'Cartes QR', desc: 'Logo en pied' },
],
  },
};
