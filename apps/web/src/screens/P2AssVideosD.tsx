import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { Ph } from '@/components/Icon';

const VIDEO = 'M192,72V184a16,16,0,0,1-16,16H32a16,16,0,0,1-16-16V72A16,16,0,0,1,32,56H176A16,16,0,0,1,192,72Zm58,.25a8.23,8.23,0,0,0-6.63,1.22L209.78,95.86A4,4,0,0,0,208,99.19v57.62a4,4,0,0,0,1.78,3.33l33.78,22.52a8,8,0,0,0,8.58.19,8.33,8.33,0,0,0,3.86-7.17V80A8,8,0,0,0,250,72.25Z';

type Video = { name: string; meta: string; bg: string; fg: string };

const VIDEOS: Video[] = [
  { name: 'Intro 16:9', meta: 'MP4 · 0:15 · 18 Mo', bg: '#0A46B0', fg: '#FFC000' },
  { name: 'Story 9:16', meta: 'MP4 · 0:08 · 14 Mo', bg: '#FFC000', fg: '#0A46B0' },
  { name: 'Carré 1:1', meta: 'MP4 · 0:10 · 12 Mo', bg: '#3F9AF2', fg: '#fff' },
  { name: 'Outro 16:9', meta: 'MP4 · 0:06 · 9 Mo', bg: '#173060', fg: '#FFC000' },
];

export default function P2AssVideosD() {
  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2AssVideos, label: 'Vidéos' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Vidéos', to: paths.P2AssVideos }, { label: 'Intros' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <h1 className="h1" style={{ fontSize: 28 }}>Intros</h1>
        <p className="muted" style={{ margin: 0 }}>4 vidéos · MP4, MOV</p>
      </div>
      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }} aria-label="Intros">
        {VIDEOS.map((v, i) => (
          <Link key={v.name} className="card rise" style={{ '--i': i, padding: 10, display: 'flex', flexDirection: 'column', gap: 10 }} to={paths.P2AssVideosView}>
            <span style={{ aspectRatio: '4 / 3', borderRadius: 12, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ width: '100%', height: '100%', background: v.bg, color: v.fg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Ph d={VIDEO} size={44} />
              </span>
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
