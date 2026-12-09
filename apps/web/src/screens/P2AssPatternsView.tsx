import { paths } from '@/lib/paths';
import { slugify } from '@/lib/format';
import { AssetViewerPage, type ViewerOption } from '@/templates/AssetViewerPage';

const NAMES = ['Bleu', 'Jaune', 'Blanc'];

const SIZES: ViewerOption[] = [
  { label: 'Vectoriel', hint: 'SVG / AI', slug: 'vectoriel' },
  { label: 'Tuile', hint: '512 px', slug: '512px' },
  { label: 'Grande tuile', hint: '1024 px', slug: '1024px' },
  { label: 'Fond d’écran', hint: '1920 × 1080', slug: '1920x1080' },
];

const META: [string, string][] = [
  ['Format source', 'AI'],
  ['Formats', 'AI · SVG · PNG'],
  ['Poids', '420 Ko'],
  ['Motif', 'Répétable'],
];

export default function P2AssPatternsView() {
  return (
    <AssetViewerPage
      list={{ label: 'Patterns', to: paths.P2AssPatterns }}
      folder={{ label: 'Rayures diagonales', to: paths.P2AssPatternsD }}
      names={NAMES}
      preview={<span style={{ width: '100%', height: '100%', background: 'repeating-linear-gradient(-35deg, currentColor 0 28px, rgba(255,255,255,0.35) 28px 52px)', display: 'block' }} />}
      meta={META}
      optionsLabel="Taille"
      options={SIZES}
      defaultOption="Vectoriel"
      formats={['AI', 'SVG', 'PNG']}
      defaultFormat="SVG"
      fileStem={(_, name) => `rayures-${slugify(name)}`}
    />
  );
}
