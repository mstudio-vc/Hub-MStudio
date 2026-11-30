import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { Ph, ChevronRight } from '@/components/Icon';

const VIDEO = 'M192,72V184a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V72A16,16,0,0,1,32,56H176A16,16,0,0,1,192,72Zm58,.25a8.23,8.23,0,0,0-6.63,1.22L209.78,95.86A4,4,0,0,0,208,99.19v57.62a4,4,0,0,0,1.78,3.33l33.78,22.52a8,8,0,0,0,8.58.19,8.33,8.33,0,0,0,3.86-7.17V80A8,8,0,0,0,250,72.25Z';

type Folder = { name: string; count: string; bg: string; fg: string; to?: string };

const FOLDERS: Folder[] = [
  { name: 'Intros', count: '3 versions', bg: '#0A46B0', fg: '#FFC000', to: paths.P2AssVideosD },
  { name: 'Stories animées', count: '3 versions', bg: '#FFC000', fg: '#0A46B0' },
];

export default function P2AssVideos() {
  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2Assets, label: 'Assets' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Vidéos' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <h1 className="h1" style={{ fontSize: 28 }}>Vidéos</h1>
        <p className="muted" style={{ margin: 0 }}>2 sous-dossiers</p>
      </div>
      <section className="vgrid" aria-label="Vidéos" style={{ paddingTop: 8 }}>
        {FOLDERS.map((f, i) => {
          const inner: ReactNode = (
            <>
              <span className="prev" style={{ background: '#fff', border: '1px solid var(--line)', overflow: 'hidden' }}>
                <span style={{ width: '100%', height: '100%', background: f.bg, color: f.fg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Ph d={VIDEO} size={34} />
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
            ? <Link key={f.name} className="card it fo" style={{ '--i': i }} to={f.to}>{inner}</Link>
            : <div key={f.name} className="card it fo" style={{ '--i': i, opacity: 0.85 }}>{inner}</div>;
        })}
      </section>
    </AppShell>
  );
}
