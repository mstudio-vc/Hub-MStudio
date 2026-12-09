import type { ActivityEvent, App, GeneralSettings, Member, NotificationPref, Onboarding, OnboardingSource, SourceConfig, SourceKey, SourcesSettings, Startup, Template } from '@/api/types';
import { appCount } from './startups';

/** Modèles marketing par famille : les mêmes gabarits pour toutes les startups, habillés à leurs couleurs par l'interface. */
export const TEMPLATES: Record<string, Template[]> = {
  'publicite': [
    { name: 'Bannière 728×90', w: 250, h: 34 },
    { name: 'Rectangle 300×250', w: 150, h: 125 },
    { name: 'Annonce Meta', w: 150, h: 150 },
    { name: 'Annonce Story', w: 100, h: 178 },
  ],
  'emailing': [
    { name: 'Newsletter', w: 130, h: 170 },
    { name: 'E-mail de bienvenue', w: 130, h: 170 },
    { name: 'Signature', w: 250, h: 56 },
  ],
  'video-et-motion': [
    { name: 'Intro 16:9', w: 250, h: 141 },
    { name: 'Story animée', w: 100, h: 178 },
    { name: 'Sous-titres', w: 250, h: 56 },
  ],
  'reseaux-sociaux': [
    { name: 'Post carré', w: 150, h: 150 },
    { name: 'Story', w: 100, h: 178 },
    { name: 'Carrousel', w: 120, h: 150 },
    { name: 'Couverture LinkedIn', w: 250, h: 62 },
    { name: 'Avatar', w: 110, h: 110 },
  ],
  'print': [
    { name: 'Flyer A5', w: 120, h: 170 },
    { name: 'Affiche A3', w: 120, h: 170 },
    { name: 'Kakemono 85×200', w: 70, h: 165 },
    { name: 'Brochure', w: 120, h: 160 },
    { name: 'Carte de visite', w: 200, h: 115 },
  ],
  'packaging-et-signaletique': [
    { name: 'Étiquette', w: 160, h: 110 },
    { name: 'Sac kraft', w: 130, h: 150 },
    { name: 'Enseigne', w: 250, h: 62 },
    { name: 'PLV comptoir', w: 120, h: 150 },
  ],
  'evenementiel': [
    { name: 'Badge', w: 110, h: 150 },
    { name: 'Invitation', w: 130, h: 170 },
    { name: 'Roll-up', w: 70, h: 165 },
    { name: 'T-shirt', w: 150, h: 150 },
    { name: 'Casquette', w: 150, h: 110 },
  ],
  'presse-et-lancement': [
    { name: 'Communiqué', w: 120, h: 160 },
    { name: 'Dossier de presse', w: 120, h: 160 },
    { name: 'Pitch deck', w: 250, h: 141 },
    { name: 'Kit de lancement', w: 150, h: 150 },
  ],
};

const TAJIRI_APPS: App[] = [
  { slug: 'mobile', kind: 'mobile', name: 'Application Tajiri', meta: 'Application mobile · 5 écrans', title: 'Application mobile', claudeUrl: 'https://claude.ai/artifact/4yMDFghy76v9AQsKKdWByM' },
  { slug: 'back-office', kind: 'back-office', name: 'Back-office Tajiri', meta: 'Interface web · 3 pages', title: 'Back-office', claudeUrl: 'https://claude.ai/artifact/U7EzYRBNCBVuJC9Cs244Cz' },
  { slug: 'site-web', kind: 'site-web', name: 'Site Tajiri', meta: 'Site web · 3 sections', title: 'Site web', claudeUrl: 'https://claude.ai/artifact/GgrtgTLXm7R7aL2rWS7VqU' },
];

/** Applications d'une startup : celles de la maquette pour Tajiri, sinon autant que sa carte d'accueil en annonce. */
export function appsFor(s: Startup): App[] {
  if (s.slug === 'tajiri') return TAJIRI_APPS.map((a) => ({ ...a }));
  const url = (kind: string) => `https://claude.ai/artifact/${s.slug}-${kind}`;
  const all: App[] = [
    { slug: 'mobile', kind: 'mobile', name: `Application ${s.name}`, meta: 'Application mobile · 5 écrans', title: 'Application mobile', claudeUrl: url('mobile') },
    { slug: 'site-web', kind: 'site-web', name: `Site ${s.name}`, meta: 'Site web · 3 sections', title: 'Site web', claudeUrl: url('site-web') },
    { slug: 'back-office', kind: 'back-office', name: `Back-office ${s.name}`, meta: 'Interface web · 3 pages', title: 'Back-office', claudeUrl: url('back-office') },
  ];
  return all.slice(0, appCount(s));
}

export const ACTIVITY: ActivityEvent[] = [
  { tool: 'claude', title: 'Nouvelle version v6 de « Application Tajiri »', meta: 'Tajiri · il y a 2 h', link: { screen: 'P2App', params: { startup: 'tajiri' } } },
  { tool: 'figma', title: 'Logo horizontal mis à jour', meta: 'Tajiri · hier', link: { screen: 'P2Logo2', params: { startup: 'tajiri' } } },
  { tool: 'drive', title: '3 photos ajoutées dans « Photos »', meta: 'Revvo · hier', link: { screen: 'P2AssPhotos', params: { startup: 'revvo' } } },
  { tool: 'canva', title: 'Modèle « Affiche A3 » ajouté', meta: 'Yelema · lundi', link: { screen: 'P2MktPrint', params: { startup: 'yelema' } } },
  { tool: 'drive', title: 'Connexion Drive à reconnecter', meta: 'Studio · lundi', link: { screen: 'P2Connect', params: {} } },
  { tool: 'claude', title: 'Application « Waribei » ajoutée par lien', meta: 'Waribei · semaine dernière', link: { screen: 'P2Apps', params: { startup: 'waribei' } } },
];

export const GENERAL: GeneralSettings = { name: 'M Studio', language: 'Français', timezone: 'Abidjan (GMT)', theme: 'Clair' };

const ADMIN = 'Admin';
const READ = 'Lecture et téléchargement';
export const MEMBERS: Member[] = [
  { initial: 'D', bg: '#0F0F0F', color: '#fff', role: 'Studio · Design', access: ADMIN },
  { initial: 'S', bg: '#0F0F0F', color: '#fff', role: 'Studio · Produit', access: ADMIN },
  { initial: 'F', bg: '#FCC000', color: '#0048A8', role: 'Fondateur · Tajiri', access: READ },
  { initial: 'E', bg: '#E6E6E4', color: '#0F0F0F', role: 'Équipe · Tajiri', access: READ },
  { initial: 'F', bg: '#03293E', color: '#fff', role: 'Fondateur · Waribei', access: READ },
];

export const NOTIFICATIONS: NotificationPref[] = [
  { key: 'a1', label: 'Nouvel asset ajouté', desc: 'Un fichier arrive dans une startup.', email: true, inApp: true },
  { key: 'a2', label: 'Nouvelle version d’une application', desc: 'Une planche Claude est mise à jour.', email: false, inApp: true },
  { key: 'a3', label: 'Connexion expirée', desc: 'Une source (Drive, Canva, Figma) doit être reconnectée.', email: true, inApp: true },
  { key: 'a4', label: 'Demande d’accès', desc: 'Un fondateur demande l’accès à une startup.', email: true, inApp: false },
  { key: 'a5', label: 'Résumé hebdomadaire', desc: 'L’activité de la semaine.', email: false, inApp: true },
];

/** Startups proposées dans l'association des sources. */
const LINKED = ['Tajiri', 'Waribei', 'Revvo', 'Yelema', 'Flot'];
const source = (cfg: Omit<SourceConfig, 'assoc'>, assoc: (name: string, k: number) => string): SourceConfig => (
  { ...cfg, assoc: Object.fromEntries(LINKED.map((name, k) => [name, assoc(name, k)])) }
);
const byRank = (options: string[]) => (_: string, k: number) => options[k];
const drive = LINKED.map((s) => 'Studio / Startups / ' + s);
const canva = LINKED.map((s) => 'Startups / ' + s);
const figma = LINKED.map((s) => 'Projet « ' + s + ' »');
const claude = ['Application Tajiri', 'Application Waribei'];

export const SOURCES: SourcesSettings = {
  startups: LINKED,
  sources: {
    drive: source({ name: 'Google Drive', st: 'Connecté', mode: 'API', linkLabel: 'Lien du dossier Drive ou adresse MCP', placeholder: 'https://drive.google.com/drive/folders/…', help: 'Collez un lien : le hub détecte les dossiers, puis vous choisissez celui de chaque startup.', col: 'Dossier Drive', options: drive, note: 'Une startup ne voit que son dossier.' }, byRank(drive)),
    canva: source({ name: 'Canva', st: 'Connecté', mode: 'API', linkLabel: 'Lien du dossier ou de l’équipe Canva', placeholder: 'https://www.canva.com/folder/…', help: 'Collez un lien : le hub détecte les dossiers Canva disponibles.', col: 'Dossier Canva', options: canva, note: 'Les modèles marketing viennent de ce dossier.' }, byRank(canva)),
    figma: source({ name: 'Figma', st: 'Connecté', mode: 'API', linkLabel: 'Lien de l’équipe ou du projet Figma', placeholder: 'https://www.figma.com/files/team/…', help: 'Collez un lien : le hub détecte les projets Figma.', col: 'Projet Figma', options: figma, note: 'Les logos et chartes viennent de ce projet.' }, byRank(figma)),
    claude: source({ name: 'Claude', st: 'Par lien', mode: 'Lien · MCP', linkLabel: 'Lien d’un artefact ou adresse MCP', placeholder: 'https://claude.ai/…', help: 'À valider avec la tech : on ajoute chaque application par son lien publié.', col: 'Application', options: claude, note: 'Chaque application apparaît dans le menu Applications de sa startup.' }, (_, k) => claude[k] ?? ''),
  },
};

const CONSENTS: Record<SourceKey, Omit<OnboardingSource, 'connected' | 'root'>> = {
  drive: {
    name: 'Google Drive', desc: 'Logos, photos et documents de chaque startup.',
    url: 'accounts.google.com', title: 'M Studio Hub souhaite accéder à votre Google Drive',
    perms: ['Voir les fichiers et dossiers partagés', 'Lire les noms, aperçus et dates de modification', 'Aucun droit d’écriture : rien n’est modifié ni supprimé'],
    note: 'Vous pouvez retirer cet accès à tout moment depuis votre compte Google.', cta: 'Autoriser', isOauth: true,
    roots: ['Dossier partagé « Startups »', 'Dossier partagé « Administration »', 'Mon Drive personnel'],
  },
  figma: {
    name: 'Figma', desc: 'Chartes et maquettes.',
    url: 'figma.com/oauth', title: 'M Studio Hub souhaite accéder à votre équipe Figma',
    perms: ['Voir les projets et fichiers de l’équipe', 'Lire les vignettes et les versions', 'Aucun droit d’écriture'],
    note: 'Seul un administrateur de l’équipe peut autoriser cet accès.', cta: 'Autoriser', isOauth: true,
    roots: ['Équipe M Studio', 'Brouillons'],
  },
  canva: {
    name: 'Canva', desc: 'Modèles marketing et réseaux sociaux.',
    url: 'canva.com/oauth', title: 'M Studio Hub souhaite accéder à votre équipe Canva',
    perms: ['Voir les designs et dossiers de l’équipe', 'Lire les aperçus', 'Exporter un design en PNG ou PDF'],
    note: 'Votre administrateur Canva doit avoir autorisé l’intégration.', cta: 'Autoriser', isOauth: true,
    roots: ['Startups', 'Marque M Studio'],
  },
  claude: {
    name: 'Claude', desc: 'Applications créées dans Claude, ajoutées par lien.',
    url: 'claude.ai', title: 'Ajouter une application Claude', perms: [],
    note: 'Claude ne propose pas de connexion de compte : on ajoute chaque application par son lien publié.', cta: 'Ajouter', isOauth: false,
    roots: ['Aucun'],
  },
};

const ROOTS: Record<SourceKey, string> = { drive: 'Dossier partagé « Startups »', figma: 'Équipe M Studio', canva: 'Startups', claude: '' };

export const ONBOARDING = Object.fromEntries(
  (Object.keys(CONSENTS) as SourceKey[]).map((k) => [k, { ...CONSENTS[k], connected: false, root: ROOTS[k] }]),
) as Onboarding;
