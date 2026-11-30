import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { Ph, ChevronRight } from '@/components/Icon';

type Folder = { name: string; count: string; bg: string; fg: string; d: string; to?: string };

const FOLDERS: Folder[] = [
  {
    name: 'Alimentation', count: '3 versions', bg: '#0A46B0', fg: '#FFC000', to: paths.P2AssIconsD,
    d: 'M216,40V224a8,8,0,0,1-16,0V176H152a8,8,0,0,1-8-8,268.75,268.75,0,0,1,7.22-56.88c9.78-40.49,28.32-67.63,53.63-78.47A8,8,0,0,1,216,40Zm-96.11-1.31a8,8,0,1,0-15.78,2.63L111.89,88H88V40a8,8,0,0,0-16,0V88H48.11l7.78-46.68a8,8,0,1,0-15.78-2.63l-8,48A8.17,8.17,0,0,0,32,88a48.07,48.07,0,0,0,40,47.32V224a8,8,0,0,0,16,0V135.32A48.07,48.07,0,0,0,128,88a8.17,8.17,0,0,0-.11-1.31Z',
  },
  {
    name: 'Paiement', count: '3 versions', bg: '#FFC000', fg: '#0A46B0',
    d: 'M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48ZM136,176H120a8,8,0,0,1,0-16h16a8,8,0,0,1,0,16Zm64,0H168a8,8,0,0,1,0-16h32a8,8,0,0,1,0,16ZM32,88V64H224V88Z',
  },
  {
    name: 'Interface', count: '3 versions', bg: '#3F9AF2', fg: '#fff',
    d: 'M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216Z',
  },
  {
    name: 'Statistiques', count: '3 versions', bg: '#173060', fg: '#FFC000',
    d: 'M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM200,192H56a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v76.69l34.34-34.35a8,8,0,0,1,11.32,0L128,132.69,172.69,88H144a8,8,0,0,1,0-16h48a8,8,0,0,1,8,8v48a8,8,0,0,1-16,0V99.31l-50.34,50.35a8,8,0,0,1-11.32,0L104,131.31l-40,40V176H200a8,8,0,0,1,0,16Z',
  },
];

function FolderCard({ f, i }: { f: Folder; i: number }) {
  const inner: ReactNode = (
    <>
      <span className="prev" style={{ background: '#fff', border: '1px solid var(--line)', overflow: 'hidden' }}>
        <span style={{ width: '100%', height: '100%', background: f.bg, color: f.fg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Ph d={f.d} size={34} />
        </span>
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

export default function P2AssIcons() {
  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2Assets, label: 'Assets' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Icônes' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <h1 className="h1" style={{ fontSize: 28 }}>Icônes</h1>
        <p className="muted" style={{ margin: 0 }}>4 sous-dossiers</p>
      </div>
      <section className="vgrid" aria-label="Icônes" style={{ paddingTop: 8 }}>
        {FOLDERS.map((f, i) => <FolderCard key={f.name} f={f} i={i} />)}
      </section>
    </AppShell>
  );
}
