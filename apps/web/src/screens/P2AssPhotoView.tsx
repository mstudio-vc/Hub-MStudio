import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { Ph } from '@/components/Icon';
import { AssetViewerPage, type ViewerOption } from '@/templates/AssetViewerPage';

const pad = (i: number) => String(i + 1).padStart(2, '0');
const NAMES = Array.from({ length: 8 }, (_, i) => `Équipe en salle ${pad(i)}`);

const SIZES: ViewerOption[] = [
  { label: 'Original', hint: '4365 × 2959 · 4,2 Mo', slug: 'original' },
  { label: 'Grand', hint: '1920 × 1302 · 1,1 Mo', slug: '1920x1302' },
  { label: 'Moyen', hint: '1280 × 868 · 620 Ko', slug: '1280x868' },
  { label: 'Petit', hint: '640 × 434 · 190 Ko', slug: '640x434' },
  { label: 'Carré réseaux sociaux', hint: '1080 × 1080 · 480 Ko', slug: '1080x1080' },
];

const META: [string, string][] = [
  ['Format', 'JPG'],
  ['Dimensions', '4365 × 2959 px'],
  ['Poids', '4,2 Mo'],
  ['Couleurs', 'RVB'],
];

export default function P2AssPhotoView() {
  return (
    <AssetViewerPage
      list={{ label: 'Photos', to: paths.P2AssPhotos }}
      folder={{ label: 'Équipe en salle', to: paths.P2AssPhotosD }}
      names={NAMES}
      preview={<Ph d={ICONS.camera} size={80} />}
      clip={false}
      navLabels={['Photo précédente', 'Photo suivante']}
      meta={META}
      optionsLabel="Taille"
      options={SIZES}
      defaultOption="Grand"
      formats={['JPG', 'PNG']}
      defaultFormat="JPG"
      wrapFormats={false}
      fileStem={(i) => `equipe-en-salle-${pad(i)}`}
    />
  );
}
