import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';

const VERSIONS: { name: string; a: string; b: string }[] = [
  { name: 'Rayures · bleu', a: '#0A46B0', b: '#3F9AF2' },
  { name: 'Rayures · jaune', a: '#FFC000', b: '#FAF5EA' },
  { name: 'Rayures · blanc', a: '#FFFFFF', b: '#E6E6E4' },
];

export default function P2AssPatternsD() {
  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2AssPatterns, label: 'Patterns' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Patterns', to: paths.P2AssPatterns }, { label: 'Rayures diagonales' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <h1 className="h1" style={{ fontSize: 28 }}>Rayures diagonales</h1>
        <p className="muted" style={{ margin: 0 }}>3 versions · AI, SVG, PNG</p>
      </div>
      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }} aria-label="Rayures diagonales">
        {VERSIONS.map((v, i) => (
          <Link key={v.name} className="card rise" style={{ '--i': i, padding: 10, display: 'flex', flexDirection: 'column', gap: 10 }} to={paths.P2AssPatternsView}>
            <span style={{ aspectRatio: '4 / 3', borderRadius: 12, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ width: '100%', height: '100%', background: `repeating-linear-gradient(-35deg, ${v.a} 0 16px, ${v.b} 16px 30px)` }} />
            </span>
            <span style={{ padding: '0 4px 4px', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <strong style={{ fontSize: 14 }}>{v.name}</strong>
              <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>AI · SVG · PNG</span>
            </span>
          </Link>
        ))}
      </section>
    </AppShell>
  );
}
