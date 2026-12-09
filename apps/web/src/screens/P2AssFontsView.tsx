import { paths } from '@/lib/paths';
import { slugify } from '@/lib/format';
import { AssetViewerPage, type ViewerOption } from '@/templates/AssetViewerPage';

const NAMES = ['Regular', 'SemiBold', 'ExtraBold', 'Italique'];

const CONTENTS: ViewerOption[] = [
  { label: 'Complet', hint: 'Tous les formats', slug: 'complet' },
  { label: 'Web', hint: 'WOFF2 seulement', slug: 'web' },
  { label: 'Bureau', hint: 'TTF et OTF', slug: 'bureau' },
];

const META: [string, string][] = [
  ['Famille', 'Kumbh Sans'],
  ['Contenu', 'ZIP'],
  ['Formats', 'TTF · OTF · WOFF2'],
  ['Poids', '2,4 Mo'],
];

export default function P2AssFontsView() {
  return (
    <AssetViewerPage
      list={{ label: 'Typographies', to: paths.P2AssFonts }}
      folder={{ label: 'Kumbh Sans', to: paths.P2AssFontsD }}
      names={NAMES}
      preview={<span style={{ fontFamily: 'Kumbh Sans, sans-serif', fontWeight: 800, fontSize: 220, lineHeight: 1 }}>Aa</span>}
      meta={META}
      optionsLabel="Contenu du ZIP"
      options={CONTENTS}
      defaultOption="Complet"
      formats={['ZIP']}
      defaultFormat="ZIP"
      fileStem={(_, name) => `kumbh-sans-${slugify(name)}`}
    />
  );
}
