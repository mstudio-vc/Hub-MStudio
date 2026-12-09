import { paths } from '@/lib/paths';
import { slugify } from '@/lib/format';
import { AssetViewerPage, type ViewerOption } from '@/templates/AssetViewerPage';

const NAMES = ['Brand book · Complet', 'Brand book · Allégé', 'Brand book · Une page'];

const VERSIONS: ViewerOption[] = [
  { label: 'Complet', hint: '24 pages · 18 Mo', slug: 'complet' },
  { label: 'Allégé', hint: '24 pages · 4,6 Mo', slug: 'allege' },
  { label: 'Une page', hint: '1 page · 900 Ko', slug: 'une-page' },
];

const META: [string, string][] = [
  ['Format', 'PDF'],
  ['Pages', '24'],
  ['Poids', '18 Mo'],
  ['Langue', 'Français'],
];

function DocPreview() {
  return (
    <span style={{ width: 260, height: 340, background: '#fff', borderRadius: 10, boxShadow: '0 16px 40px rgba(0,0,0,0.14)', padding: 24, display: 'flex', flexDirection: 'column', gap: 10 }}>
      <span style={{ height: 80, borderRadius: 8, background: '#0A46B0' }} />
      <span style={{ height: 10, width: '80%', borderRadius: 5, background: '#E8E1CF' }} />
      <span style={{ height: 10, width: '60%', borderRadius: 5, background: '#E8E1CF' }} />
      <span style={{ height: 70, borderRadius: 8, background: '#FAF5EA' }} />
    </span>
  );
}

export default function P2AssDocsView() {
  return (
    <AssetViewerPage
      list={{ label: 'Documents', to: paths.P2AssDocs }}
      folder={{ label: 'Brand book', to: paths.P2AssDocsD }}
      names={NAMES}
      preview={<DocPreview />}
      meta={META}
      optionsLabel="Version"
      options={VERSIONS}
      defaultOption="Complet"
      formats={['PDF']}
      defaultFormat="PDF"
      fileStem={(_, name) => `brand-book-${slugify(name)}`}
    />
  );
}
