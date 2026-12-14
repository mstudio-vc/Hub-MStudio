import { generatePath } from 'react-router-dom';

/**
 * Correspondance écran de maquette (fichier .dc.html) → route React.
 * Les segments `:startup`, `:folder`, `:item` et `:app?` sont des paramètres.
 * Dans les écrans, construisez toujours les liens avec `useTo()` (`@/lib/nav`) ou `pathTo`, jamais avec une URL en dur.
 */
export const paths = {
  // Démarrage
  P2Onboarding: '/configuration',
  P2Home: '/',
  P2Activity: '/activite',

  // Espace d'une startup (`:startup` = son identifiant, ex. tajiri)
  P2Brand: '/:startup/brand-book',
  P2Assets: '/:startup/assets',
  P2AddAsset: '/:startup/assets/ajouter',

  P2Logos: '/:startup/assets/logo',
  P2Logo1: '/:startup/assets/logo/principal',
  P2Logo2: '/:startup/assets/logo/horizontal',
  P2Logo3: '/:startup/assets/logo/vertical',
  P2Logo4: '/:startup/assets/logo/icone',

  P2AssPhotos: '/:startup/assets/photos',
  P2AssPhotosD: '/:startup/assets/photos/:folder',
  P2AssPhotoView: '/:startup/assets/photos/:folder/:item',

  P2AssIllus: '/:startup/assets/illustrations',
  P2AssIllusD: '/:startup/assets/illustrations/:folder',
  P2AssIllusView: '/:startup/assets/illustrations/:folder/:item',

  P2AssPatterns: '/:startup/assets/patterns',
  P2AssPatternsD: '/:startup/assets/patterns/:folder',
  P2AssPatternsView: '/:startup/assets/patterns/:folder/:item',

  P2AssIcons: '/:startup/assets/icones',
  P2AssIconsD: '/:startup/assets/icones/:folder',
  P2AssIconsView: '/:startup/assets/icones/:folder/:item',

  P2AssFonts: '/:startup/assets/typographies',
  P2AssFontsD: '/:startup/assets/typographies/:folder',
  P2AssFontsView: '/:startup/assets/typographies/:folder/:item',

  P2AssDocs: '/:startup/assets/documents',
  P2AssDocsD: '/:startup/assets/documents/:folder',
  P2AssDocsView: '/:startup/assets/documents/:folder/:item',

  P2AssVideos: '/:startup/assets/videos',
  P2AssVideosD: '/:startup/assets/videos/:folder',
  P2AssVideosView: '/:startup/assets/videos/:folder/:item',

  // Applications
  P2Apps: '/:startup/applications',
  P2App: '/:startup/applications/mobile/:app?',
  P2AppAdmin: '/:startup/applications/back-office/:app?',
  P2AppSite: '/:startup/applications/site-web/:app?',
  P2AddApp: '/:startup/applications/ajouter',
  P2Continue: '/:startup/applications/continuer-dans-claude',
  P2OpenClaude: '/reference/claude',

  // Marketing
  P2Mkt: '/:startup/marketing',
  P2Mkt1: '/:startup/marketing/publicite',
  P2Mkt2: '/:startup/marketing/emailing',
  P2Mkt3: '/:startup/marketing/video-et-motion',
  P2MktSocial: '/:startup/marketing/reseaux-sociaux',
  P2MktPrint: '/:startup/marketing/print',
  P2Mkt4: '/:startup/marketing/packaging-et-signaletique',
  P2Mkt5: '/:startup/marketing/evenementiel',
  P2Mkt6: '/:startup/marketing/presse-et-lancement',

  // Réglages
  P2SetGeneral: '/reglages',
  P2Settings: '/reglages/equipe',
  P2SetNotif: '/reglages/notifications',
  P2Connect: '/reglages/connexions',

  // Aide
  P2Help: '/aide',
} as const;

export type ScreenId = keyof typeof paths;

export type PathParams = { startup?: string; folder?: string; item?: string; app?: string };

/** URL d'un écran, paramètres remplis. Lève une erreur si un paramètre obligatoire manque. */
export const pathTo = (id: ScreenId, params: PathParams = {}): string => generatePath(paths[id], params);
