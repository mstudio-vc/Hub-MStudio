import { paths } from '@/lib/paths';
import { VersionCard } from '@/components/VersionCard';
import { VersionGridPage } from '@/templates/VersionGridPage';

const VERSIONS: { name: string; meta: string }[] = [
  { name: 'Brand book · Complet', meta: 'PDF · 18 Mo' },
  { name: 'Brand book · Allégé', meta: 'PDF · 4,6 Mo' },
  { name: 'Brand book · Une page', meta: 'PDF · 900 Ko' },
];

function DocThumb() {
  return (
    <span style={{ width: '100%', height: '100%', background: '#F2F2F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <span style={{ width: 170, height: 220, background: '#fff', borderRadius: 8, boxShadow: '0 8px 20px rgba(0,0,0,0.12)', padding: 14, display: 'flex', flexDirection: 'column', gap: 8 }}>
        <span style={{ height: 52, borderRadius: 6, background: '#0A46B0' }} />
        <span style={{ height: 8, width: '80%', borderRadius: 4, background: '#E8E1CF' }} />
        <span style={{ height: 8, width: '60%', borderRadius: 4, background: '#E8E1CF' }} />
        <span style={{ height: 48, borderRadius: 6, background: '#FAF5EA' }} />
      </span>
    </span>
  );
}

export default function P2AssDocsD() {
  return (
    <VersionGridPage parent={{ label: 'Documents', to: paths.P2AssDocs }} title="Brand book" subtitle="3 versions · PDF">
      {VERSIONS.map((v, i) => (
        <VersionCard key={v.name} i={i} to={paths.P2AssDocsView} name={v.name} meta={v.meta}><DocThumb /></VersionCard>
      ))}
    </VersionGridPage>
  );
}
