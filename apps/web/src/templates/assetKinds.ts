import type { AppKind, AssetKind, LogoLayout } from '@/api/types';
import type { ScreenId } from '@/lib/paths';

/** Présentation d'une catégorie d'assets : ses trois écrans et les cotes propres à la maquette. */
export type AssetKindView = {
  list: ScreenId;
  folder: ScreenId;
  item: ScreenId;
  /** Taille de l'icône dans la grille du dossier, puis dans la visionneuse. */
  gridIcon: number;
  viewIcon: number;
  /** La vignette porte elle-même l'aplat de couleur (photos). */
  flat?: boolean;
  gridAspect?: string;
  minCol?: number;
  /** `aria-label` de la grille quand il diffère du nom du dossier. */
  gridLabel?: string;
  viewAspect?: string;
  /** false : l'aperçu de la visionneuse n'est pas rogné. */
  clip?: boolean;
  navLabels?: [prev: string, next: string];
  wrapFormats?: boolean;
};

export const ASSET_KINDS: Record<Exclude<AssetKind, 'logo'>, AssetKindView> = {
  photos: { list: 'P2AssPhotos', folder: 'P2AssPhotosD', item: 'P2AssPhotoView', gridIcon: 34, viewIcon: 80, flat: true, gridLabel: 'Photos', clip: false, navLabels: ['Photo précédente', 'Photo suivante'], wrapFormats: false },
  illustrations: { list: 'P2AssIllus', folder: 'P2AssIllusD', item: 'P2AssIllusView', gridIcon: 60, viewIcon: 140 },
  patterns: { list: 'P2AssPatterns', folder: 'P2AssPatternsD', item: 'P2AssPatternsView', gridIcon: 44, viewIcon: 90 },
  icones: { list: 'P2AssIcons', folder: 'P2AssIconsD', item: 'P2AssIconsView', gridIcon: 44, viewIcon: 160, gridAspect: '1 / 1', minCol: 170 },
  typographies: { list: 'P2AssFonts', folder: 'P2AssFontsD', item: 'P2AssFontsView', gridIcon: 44, viewIcon: 90 },
  documents: { list: 'P2AssDocs', folder: 'P2AssDocsD', item: 'P2AssDocsView', gridIcon: 44, viewIcon: 90 },
  videos: { list: 'P2AssVideos', folder: 'P2AssVideosD', item: 'P2AssVideosView', gridIcon: 44, viewIcon: 90, viewAspect: '16 / 9' },
};

/** Écran de liste de chaque catégorie, logo compris. */
export const ASSET_LIST: Record<AssetKind, ScreenId> = {
  logo: 'P2Logos', photos: 'P2AssPhotos', illustrations: 'P2AssIllus', patterns: 'P2AssPatterns',
  icones: 'P2AssIcons', typographies: 'P2AssFonts', documents: 'P2AssDocs', videos: 'P2AssVideos',
};

/** Écran de détail de chaque composition de logo. */
export const LOGO_SCREENS: Record<LogoLayout, ScreenId> = { principal: 'P2Logo1', horizontal: 'P2Logo2', vertical: 'P2Logo3', icone: 'P2Logo4' };

/** Écran de détail de chaque type d'application. */
export const APP_SCREENS: Record<AppKind, ScreenId> = { mobile: 'P2App', 'back-office': 'P2AppAdmin', 'site-web': 'P2AppSite' };
