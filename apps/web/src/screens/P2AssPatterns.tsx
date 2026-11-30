import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { ChevronRight } from '@/components/Icon';

type Folder = { name: string; count: string; bg: string; to?: string };

const FOLDERS: Folder[] = [
  { name: 'Rayures diagonales', count: '3 versions', bg: 'repeating-linear-gradient(-35deg, #0A46B0 0 12px, #3F9AF2 12px 22px)', to: paths.P2AssPatternsD },
  { name: 'Points', count: '3 versions', bg: 'radial-gradient(#FFC000 3px, transparent 3px) 0 0 / 18px 18px, #0A46B0' },
  { name: 'Bandes', count: '3 versions', bg: 'repeating-linear-gradient(90deg, #FFC000 0 14px, #FAF5EA 14px 28px)' },
];

function FolderCard({ f, i }: { f: Folder; i: number }) {
  const inner: ReactNode = (
    <>
      <span className="prev" style={{ background: '#fff', border: '1px solid var(--line)', overflow: 'hidden' }}>
        <span style={{ width: '100%', height: '100%', background: f.bg }} />
      </span>
      <span className="inf" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <strong style={{ fontSize: 15 }}>{f.name}</strong>
          <span className="muted" style={{ fontSize: 13 }}>{f.count}</span>
        </span>
        <span className="chev" style={{ marginLeft: 0 }}><ChevronRight size={18} /></span>
      </span>
    </>
  );
  const style: CSSProperties = f.to ? { '--i': i } : { '--i': i, opacity: 0.85 };
  return f.to
    ? <Link className="card it fo" style={style} to={f.to}>{inner}</Link>
    : <div className="card it fo" style={style}>{inner}</div>;
}

export default function P2AssPatterns() {
  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2Assets, label: 'Assets' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Patterns' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <h1 className="h1" style={{ fontSize: 28 }}>Patterns</h1>
        <p className="muted" style={{ margin: 0 }}>3 sous-dossiers</p>
      </div>
      <section className="vgrid" aria-label="Patterns" style={{ paddingTop: 8 }}>
        {FOLDERS.map((f, i) => <FolderCard key={f.name} f={f} i={i} />)}
      </section>
    </AppShell>
  );
}
