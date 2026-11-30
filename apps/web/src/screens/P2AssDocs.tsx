import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { ChevronRight, Ph } from '@/components/Icon';

const FILE_TEXT = 'M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,176H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm-8-56V44l44,44Z';

type Folder = { name: string; count: string; bg: string; fg: string; to?: string };

const FOLDERS: Folder[] = [
  { name: 'Brand book', count: '2 versions', bg: '#0A46B0', fg: '#FFC000', to: paths.P2AssDocsD },
  { name: 'Charte graphique', count: '2 versions', bg: '#FFC000', fg: '#0A46B0' },
  { name: 'Guides d’usage', count: '2 versions', bg: '#3F9AF2', fg: '#fff' },
  { name: 'Partenaires', count: '2 versions', bg: '#173060', fg: '#FFC000' },
];

function FolderCard({ f, i }: { f: Folder; i: number }) {
  const inner: ReactNode = (
    <>
      <span className="prev" style={{ background: '#fff', border: '1px solid var(--line)', overflow: 'hidden' }}>
        <span style={{ width: '100%', height: '100%', background: f.bg, color: f.fg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Ph d={FILE_TEXT} size={34} />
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

export default function P2AssDocs() {
  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2Assets, label: 'Assets' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Documents' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <h1 className="h1" style={{ fontSize: 28 }}>Documents</h1>
        <p className="muted" style={{ margin: 0 }}>4 sous-dossiers</p>
      </div>
      <section className="vgrid" aria-label="Documents" style={{ paddingTop: 8 }}>
        {FOLDERS.map((f, i) => <FolderCard key={f.name} f={f} i={i} />)}
      </section>
    </AppShell>
  );
}
