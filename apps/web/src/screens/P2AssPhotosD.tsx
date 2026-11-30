import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { Ph } from '@/components/Icon';

const CAMERA = 'M208,56H180.28L166.65,35.56A8,8,0,0,0,160,32H96a8,8,0,0,0-6.65,3.56L75.71,56H48A24,24,0,0,0,24,80V192a24,24,0,0,0,24,24H208a24,24,0,0,0,24-24V80A24,24,0,0,0,208,56Zm-44,76a36,36,0,1,1-36-36A36,36,0,0,1,164,132Z';

const TINTS: [string, string][] = [
  ['#0A46B0', '#FFC000'],
  ['#FFC000', '#0A46B0'],
  ['#3F9AF2', '#fff'],
  ['#173060', '#FFC000'],
  ['#8ED8EA', '#173060'],
  ['#FAF5EA', '#0A46B0'],
  ['#0A46B0', '#FFC000'],
  ['#FFC000', '#0A46B0'],
];

const PHOTOS = TINTS.map(([bg, fg], i) => ({ name: `Équipe en salle ${String(i + 1).padStart(2, '0')}`, bg, fg }));

export default function P2AssPhotosD() {
  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2AssPhotos, label: 'Photos' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Photos', to: paths.P2AssPhotos }, { label: 'Équipe en salle' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <h1 className="h1" style={{ fontSize: 28 }}>Équipe en salle</h1>
        <p className="muted" style={{ margin: 0 }}>8 photos · JPG · 4365 × 2959 px</p>
      </div>
      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }} aria-label="Photos">
        {PHOTOS.map((p, i) => (
          <Link key={p.name} className="card rise" style={{ '--i': i, padding: 10, display: 'flex', flexDirection: 'column', gap: 10 }} to={paths.P2AssPhotoView}>
            <span style={{ aspectRatio: '4 / 3', borderRadius: 12, background: p.bg, color: p.fg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Ph d={CAMERA} size={34} />
            </span>
            <span style={{ padding: '0 4px 4px', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <strong style={{ fontSize: 14 }}>{p.name}</strong>
              <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>JPG · 4365 × 2959 px · 4,2 Mo</span>
            </span>
          </Link>
        ))}
      </section>
    </AppShell>
  );
}
