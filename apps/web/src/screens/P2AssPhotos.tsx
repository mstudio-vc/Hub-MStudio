import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { Ph, ChevronRight } from '@/components/Icon';

const CAMERA = 'M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm-44,76a36,36,0,1,1-36-36A36,36,0,0,1,164,132Z';

type Folder = { name: string; count: string; bg: string; fg: string; to?: string };

const FOLDERS: Folder[] = [
  { name: 'Équipe en salle', count: '3 versions', bg: '#0A46B0', fg: '#FFC000', to: paths.P2AssPhotosD },
  { name: 'Cuisine en action', count: '3 versions', bg: '#FFC000', fg: '#0A46B0' },
  { name: 'Plats servis', count: '3 versions', bg: '#3F9AF2', fg: '#fff' },
  { name: 'Clients', count: '3 versions', bg: '#173060', fg: '#FFC000' },
];

function FolderCard({ f, i }: { f: Folder; i: number }) {
  const inner: ReactNode = (
    <>
      <span className="prev" style={{ background: '#fff', border: '1px solid var(--line)', overflow: 'hidden' }}>
        <span style={{ width: '100%', height: '100%', background: f.bg, color: f.fg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Ph d={CAMERA} size={34} />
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

export default function P2AssPhotos() {
  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2Assets, label: 'Assets' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Photos' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <h1 className="h1" style={{ fontSize: 28 }}>Photos</h1>
        <p className="muted" style={{ margin: 0 }}>4 sous-dossiers</p>
      </div>
      <section className="vgrid" aria-label="Photos" style={{ paddingTop: 8 }}>
        {FOLDERS.map((f, i) => <FolderCard key={f.name} f={f} i={i} />)}
      </section>
    </AppShell>
  );
}
