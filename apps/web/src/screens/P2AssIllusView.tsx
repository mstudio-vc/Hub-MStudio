import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { slugify } from '@/lib/format';
import { Ph } from '@/components/Icon';
import { AssetViewerPage, type ViewerOption } from '@/templates/AssetViewerPage';

const NAMES = ['Marmite', 'Couvert', 'Bol', 'Boutique', 'Ticket', 'Courbe'];

const SIZES: ViewerOption[] = [
  { label: 'Vectoriel', hint: 'SVG / AI', slug: 'vectoriel' },
  { label: 'Grand', hint: '2000 px', slug: '2000px' },
  { label: 'Moyen', hint: '1000 px', slug: '1000px' },
  { label: 'Petit', hint: '500 px', slug: '500px' },
];

const META: [string, string][] = [
  ['Format source', 'AI'],
  ['Formats', 'AI · SVG · PNG'],
  ['Poids', '1,2 Mo'],
  ['Couleurs', 'RVB'],
];

export default function P2AssIllusView() {
  return (
    <AssetViewerPage
      list={{ label: 'Illustrations', to: paths.P2AssIllus }}
      folder={{ label: 'Cuisine', to: paths.P2AssIllusD }}
      names={NAMES}
      // La maquette affiche toujours l'icône « Marmite », quelle que soit l'illustration.
      preview={<Ph d={ICONS.pot} size={140} />}
      meta={META}
      optionsLabel="Taille (PNG)"
      options={SIZES}
      defaultOption="Vectoriel"
      formats={['AI', 'SVG', 'PNG']}
      defaultFormat="SVG"
      fileStem={(_, name) => `cuisine-${slugify(name)}`}
    />
  );
}
