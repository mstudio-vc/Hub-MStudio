import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';

type Weight = { name: string; weight: number; italic?: boolean };

const WEIGHTS: Weight[] = [
  { name: 'Kumbh Sans Regular', weight: 400 },
  { name: 'Kumbh Sans SemiBold', weight: 600 },
  { name: 'Kumbh Sans ExtraBold', weight: 800 },
  { name: 'Kumbh Sans Italique', weight: 800, italic: true },
];

export default function P2AssFontsD() {
  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2AssFonts, label: 'Typographies' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Typographies', to: paths.P2AssFonts }, { label: 'Kumbh Sans' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <h1 className="h1" style={{ fontSize: 28 }}>Kumbh Sans</h1>
        <p className="muted" style={{ margin: 0 }}>4 fichiers de police · ZIP</p>
      </div>
      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }} aria-label="Kumbh Sans">
        {WEIGHTS.map((w, i) => (
          <Link key={w.name} className="card rise" style={{ '--i': i, padding: 10, display: 'flex', flexDirection: 'column', gap: 10 }} to={paths.P2AssFontsView}>
            <span style={{ aspectRatio: '4 / 3', borderRadius: 12, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ width: '100%', height: '100%', background: '#FAF5EA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Kumbh Sans, sans-serif', fontWeight: w.weight, fontStyle: w.italic ? 'italic' : 'normal', fontSize: 64, color: '#0A46B0' }}>Aa</span>
            </span>
            <span style={{ padding: '0 4px 4px', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <strong style={{ fontSize: 14 }}>{w.name}</strong>
              <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>ZIP · TTF, OTF, WOFF2</span>
            </span>
          </Link>
        ))}
      </section>
    </AppShell>
  );
}
