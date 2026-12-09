import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { slugify } from '@/lib/format';
import { Ph } from '@/components/Icon';
import { AssetViewerPage, type ViewerOption } from '@/templates/AssetViewerPage';

const NAMES = ['Intro 16:9', 'Story 9:16', 'Carré 1:1', 'Outro 16:9'];

const RESOLUTIONS: ViewerOption[] = [
  { label: 'Full HD', hint: '1920 × 1080', slug: '1080p' },
  { label: 'HD', hint: '1280 × 720', slug: '720p' },
  { label: 'Léger', hint: '854 × 480', slug: '480p' },
];

const META: [string, string][] = [
  ['Format', 'MP4'],
  ['Durée', '0:15'],
  ['Poids', '18 Mo'],
  ['Image par seconde', '30'],
];

export default function P2AssVideosView() {
  return (
    <AssetViewerPage
      list={{ label: 'Vidéos', to: paths.P2AssVideos }}
      folder={{ label: 'Intros', to: paths.P2AssVideosD }}
      names={NAMES}
      preview={<Ph d={ICONS.video} size={90} />}
      aspect="16 / 9"
      meta={META}
      optionsLabel="Résolution"
      options={RESOLUTIONS}
      defaultOption="Full HD"
      formats={['MP4', 'MOV']}
      defaultFormat="MP4"
      fileStem={(_, name) => `intro-${slugify(name)}`}
    />
  );
}
