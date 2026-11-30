import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';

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
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2AssDocs, label: 'Documents' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Documents', to: paths.P2AssDocs }, { label: 'Brand book' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <h1 className="h1" style={{ fontSize: 28 }}>Brand book</h1>
        <p className="muted" style={{ margin: 0 }}>3 versions · PDF</p>
      </div>
      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }} aria-label="Brand book">
        {VERSIONS.map((v, i) => (
          <Link key={v.name} className="card rise" style={{ '--i': i, padding: 10, display: 'flex', flexDirection: 'column', gap: 10 }} to={paths.P2AssDocsView}>
            <span style={{ aspectRatio: '4 / 3', borderRadius: 12, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <DocThumb />
            </span>
            <span style={{ padding: '0 4px 4px', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <strong style={{ fontSize: 14 }}>{v.name}</strong>
              <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{v.meta}</span>
            </span>
          </Link>
        ))}
      </section>
    </AppShell>
  );
}
