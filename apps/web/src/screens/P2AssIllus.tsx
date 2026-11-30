import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { Ph, ChevronRight } from '@/components/Icon';

type Folder = { name: string; count: string; bg: string; fg: string; d: string; to?: string };

const FOLDERS: Folder[] = [
  {
    name: 'Cuisine', count: '2 versions', bg: '#0A46B0', fg: '#FFC000', to: paths.P2AssIllusD,
    d: 'M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm94.4,35.2a8,8,0,0,0-11.2-1.6L224,104V80a8,8,0,0,0-8-8H40a8,8,0,0,0-8,8v24L12.8,89.6a8,8,0,0,0-9.6,12.8L32,124v60a32,32,0,0,0,32,32H192a32,32,0,0,0,32-32V124l28.8-21.6A8,8,0,0,0,254.4,91.2Z',
  },
  {
    name: 'Salle', count: '2 versions', bg: '#FFC000', fg: '#0A46B0',
    d: 'M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z',
  },
  {
    name: 'Paiement', count: '2 versions', bg: '#3F9AF2', fg: '#fff',
    d: 'M224,48H32A16,16,0,0,0,16,64V192a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V64A16,16,0,0,0,224,48ZM136,176H120a8,8,0,0,1,0-16h16a8,8,0,0,1,0,16Zm64,0H168a8,8,0,0,1,0-16h32a8,8,0,0,1,0,16ZM32,88V64H224V88Z',
  },
  {
    name: 'Rapports', count: '2 versions', bg: '#173060', fg: '#FFC000',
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
  return f.to
    ? <Link className="card it fo" style={{ '--i': i }} to={f.to}>{inner}</Link>
    : <div className="card it fo" style={{ '--i': i, opacity: 0.85 }}>{inner}</div>;
}

export default function P2AssIllus() {
  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2Assets, label: 'Assets' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Illustrations' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <h1 className="h1" style={{ fontSize: 28 }}>Illustrations</h1>
        <p className="muted" style={{ margin: 0 }}>4 sous-dossiers</p>
      </div>
      <section className="vgrid" aria-label="Illustrations" style={{ paddingTop: 8 }}>
        {FOLDERS.map((f, i) => <FolderCard key={f.name} f={f} i={i} />)}
      </section>
    </AppShell>
  );
}
