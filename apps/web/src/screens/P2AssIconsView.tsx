import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { slugify } from '@/lib/format';
import { Ph } from '@/components/Icon';
import { AssetViewerPage, type ViewerOption } from '@/templates/AssetViewerPage';

const NAMES = ['Fork knife', 'Receipt', 'Storefront', 'Chart line up', 'Qr code', 'Device mobile', 'Cooking pot', 'Bowl food', 'Credit card', 'Bell', 'Shield check', 'Lightning'];

const SIZES: ViewerOption[] = [
  { label: 'Petite', hint: '24 px', slug: '24px' },
  { label: 'Moyenne', hint: '48 px', slug: '48px' },
  { label: 'Grande', hint: '96 px', slug: '96px' },
  { label: 'Très grande', hint: '256 px', slug: '256px' },
];

const META: [string, string][] = [
  ['Style', 'Pleine'],
  ['Formats', 'SVG · PNG'],
  ['Poids', '4 Ko'],
  ['Grille', '24 px'],
];

export default function P2AssIconsView() {
  return (
    <AssetViewerPage
      list={{ label: 'Icônes', to: paths.P2AssIcons }}
      folder={{ label: 'Alimentation', to: paths.P2AssIconsD }}
      names={NAMES}
      // La maquette montre toujours « Fork knife » dans l'aperçu.
      preview={<Ph d={ICONS.forkKnife} size={160} />}
      meta={META}
      optionsLabel="Taille"
      options={SIZES}
      defaultOption="Moyenne"
      formats={['SVG', 'PNG']}
      defaultFormat="SVG"
      fileStem={(_, name) => `icone-${slugify(name)}`}
    />
  );
}
