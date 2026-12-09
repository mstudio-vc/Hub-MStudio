/** Sources connectables à la configuration du hub, avec le contenu de leur fenêtre d'autorisation. */

export type SourceKey = 'drive' | 'figma' | 'canva' | 'claude';

export type Consent = {
  name: string;
  desc: string;
  url: string;
  title: string;
  perms: string[];
  note: string;
  cta: string;
  isOauth: boolean;
  roots: string[];
};

export const SOURCE_ORDER: SourceKey[] = ['drive', 'figma', 'canva', 'claude'];

export const SOURCES: Record<SourceKey, Consent> = {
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
