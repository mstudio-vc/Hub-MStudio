/**
 * Correspondance écran de maquette (fichier .dc.html) → route React.
 * Dans les écrans, utilisez toujours `paths.P2Xxx` plutôt qu'une URL en dur.
 */
export const paths = {
  // Démarrage
  P2Onboarding: '/configuration',
  P2Home: '/',
  P2Activity: '/activite',

  // Startup Tajiri
  P2Brand: '/tajiri/brand-book',
  P2Assets: '/tajiri/assets',
  P2AddAsset: '/tajiri/assets/ajouter',

  P2Logos: '/tajiri/assets/logo',
  P2Logo1: '/tajiri/assets/logo/principal',
  P2Logo2: '/tajiri/assets/logo/horizontal',
  P2Logo3: '/tajiri/assets/logo/vertical',
  P2Logo4: '/tajiri/assets/logo/icone',

  P2AssPhotos: '/tajiri/assets/photos',
  P2AssPhotosD: '/tajiri/assets/photos/equipe-en-salle',
  P2AssPhotoView: '/tajiri/assets/photos/equipe-en-salle/photo',

  P2AssIllus: '/tajiri/assets/illustrations',
  P2AssIllusD: '/tajiri/assets/illustrations/cuisine',
  P2AssIllusView: '/tajiri/assets/illustrations/cuisine/illustration',

  P2AssPatterns: '/tajiri/assets/patterns',
  P2AssPatternsD: '/tajiri/assets/patterns/rayures',
  P2AssPatternsView: '/tajiri/assets/patterns/rayures/pattern',

  P2AssIcons: '/tajiri/assets/icones',
  P2AssIconsD: '/tajiri/assets/icones/alimentation',
  P2AssIconsView: '/tajiri/assets/icones/alimentation/icone',

  P2AssFonts: '/tajiri/assets/typographies',
  P2AssFontsD: '/tajiri/assets/typographies/kumbh-sans',
  P2AssFontsView: '/tajiri/assets/typographies/kumbh-sans/police',

  P2AssDocs: '/tajiri/assets/documents',
  P2AssDocsD: '/tajiri/assets/documents/brand-book',
  P2AssDocsView: '/tajiri/assets/documents/brand-book/document',

  P2AssVideos: '/tajiri/assets/videos',
  P2AssVideosD: '/tajiri/assets/videos/intros',
  P2AssVideosView: '/tajiri/assets/videos/intros/video',

  // Applications
  P2Apps: '/tajiri/applications',
  P2App: '/tajiri/applications/mobile',
  P2AppAdmin: '/tajiri/applications/back-office',
  P2AppSite: '/tajiri/applications/site-web',
  P2AddApp: '/tajiri/applications/ajouter',
  P2Continue: '/tajiri/applications/continuer-dans-claude',
  P2OpenClaude: '/reference/claude',

  // Marketing
  P2Mkt: '/tajiri/marketing',
  P2Mkt1: '/tajiri/marketing/publicite',
  P2Mkt2: '/tajiri/marketing/emailing',
  P2Mkt3: '/tajiri/marketing/video-et-motion',
  P2MktSocial: '/tajiri/marketing/reseaux-sociaux',
  P2MktPrint: '/tajiri/marketing/print',
  P2Mkt4: '/tajiri/marketing/packaging-et-signaletique',
  P2Mkt5: '/tajiri/marketing/evenementiel',
  P2Mkt6: '/tajiri/marketing/presse-et-lancement',

  // Réglages
  P2SetGeneral: '/reglages',
  P2Settings: '/reglages/equipe',
  P2SetNotif: '/reglages/notifications',
  P2Connect: '/reglages/connexions',
} as const;

export type ScreenId = keyof typeof paths;
