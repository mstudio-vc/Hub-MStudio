import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { Ph } from '@/components/Icon';

type Illus = { name: string; bg: string; fg: string; d: string };

const ILLUS: Illus[] = [
  {
    name: 'Cuisine · Marmite', bg: '#0A46B0', fg: '#FFC000',
    d: 'M88,48V16a8,8,0,0,1,16,0V48a8,8,0,0,1-16,0Zm40,8a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,128,56Zm32,0a8,8,0,0,0,8-8V16a8,8,0,0,0-16,0V48A8,8,0,0,0,160,56Zm94.4,35.2a8,8,0,0,0-11.2-1.6L224,104V80a8,8,0,0,0-8-8H40a8,8,0,0,0-8,8v24L12.8,89.6a8,8,0,0,0-9.6,12.8L32,124v60a32,32,0,0,0,32,32H192a32,32,0,0,0,32-32V124l28.8-21.6A8,8,0,0,0,254.4,91.2Z',
  },
  {
    name: 'Cuisine · Couvert', bg: '#FFC000', fg: '#0A46B0',
    d: 'M216,40V224a8,8,0,0,1-16,0V176H152a8,8,0,0,1-8-8,268.75,268.75,0,0,1,7.22-56.88c9.78-40.49,28.32-67.63,53.63-78.47A8,8,0,0,1,216,40Zm-96.11-1.31a8,8,0,1,0-15.78,2.63L111.89,88H88V40a8,8,0,0,0-16,0V88H48.11l7.78-46.68a8,8,0,1,0-15.78-2.63l-8,48A8.17,8.17,0,0,0,32,88a48.07,48.07,0,0,0,40,47.32V224a8,8,0,0,0,16,0V135.32A48.07,48.07,0,0,0,128,88a8.17,8.17,0,0,0-.11-1.31Z',
  },
  {
    name: 'Cuisine · Bol', bg: '#3F9AF2', fg: '#fff',
    d: 'M224,104h-8.37a88,88,0,0,0-175.26,0H32a8,8,0,0,0-8,8,104.35,104.35,0,0,0,56,92.28V208a16,16,0,0,0,16,16h64a16,16,0,0,0,16-16v-3.72A104.35,104.35,0,0,0,232,112,8,8,0,0,0,224,104ZM173.48,56.23q2.75,2.25,5.27,4.75a87.92,87.92,0,0,0-49.15,43H100.1A72.26,72.26,0,0,1,168,56C169.83,56,171.66,56.09,173.48,56.23ZM148.12,104a71.84,71.84,0,0,1,41.27-29.57A71.45,71.45,0,0,1,199.54,104ZM128,40a71.87,71.87,0,0,1,19,2.57A88.36,88.36,0,0,0,83.33,104H56.46A72.08,72.08,0,0,1,128,40Z',
  },
  {
    name: 'Cuisine · Boutique', bg: '#173060', fg: '#FFC000',
    d: 'M231.69,93.81,217.35,43.6A16.07,16.07,0,0,0,202,32H54A16.07,16.07,0,0,0,38.65,43.6L24.31,93.81A7.94,7.94,0,0,0,24,96v16a40,40,0,0,0,16,32v72a8,8,0,0,0,8,8H208a8,8,0,0,0,8-8V144a40,40,0,0,0,16-32V96A7.94,7.94,0,0,0,231.69,93.81ZM88,112a24,24,0,0,1-35.12,21.26,7.88,7.88,0,0,0-1.82-1.06A24,24,0,0,1,40,112v-8H88Zm64,0a24,24,0,0,1-48,0v-8h48Zm64,0a24,24,0,0,1-11.07,20.2,8.08,8.08,0,0,0-1.8,1.05A24,24,0,0,1,168,112v-8h48Z',
  },
  {
    name: 'Cuisine · Ticket', bg: '#8ED8EA', fg: '#173060',
    d: 'M216,40H40A16,16,0,0,0,24,56V208a8,8,0,0,0,11.58,7.15L64,200.94l28.42,14.21a8,8,0,0,0,7.16,0L128,200.94l28.42,14.21a8,8,0,0,0,7.16,0L192,200.94l28.42,14.21A8,8,0,0,0,232,208V56A16,16,0,0,0,216,40ZM176,144H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Zm0-32H80a8,8,0,0,1,0-16h96a8,8,0,0,1,0,16Z',
  },
  {
    name: 'Cuisine · Courbe', bg: '#FAF5EA', fg: '#0A46B0',
    d: 'M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM200,192H56a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v76.69l34.34-34.35a8,8,0,0,1,11.32,0L128,132.69,172.69,88H144a8,8,0,0,1,0-16h48a8,8,0,0,1,8,8v48a8,8,0,0,1-16,0V99.31l-50.34,50.35a8,8,0,0,1-11.32,0L104,131.31l-40,40V176H200a8,8,0,0,1,0,16Z',
  },
];

export default function P2AssIllusD() {
  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2AssIllus, label: 'Illustrations' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Illustrations', to: paths.P2AssIllus }, { label: 'Cuisine' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <h1 className="h1" style={{ fontSize: 28 }}>Cuisine</h1>
        <p className="muted" style={{ margin: 0 }}>6 illustrations · AI, SVG, PNG</p>
      </div>
      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))' }} aria-label="Cuisine">
        {ILLUS.map((it, i) => (
          <Link key={it.name} className="card rise" style={{ '--i': i, padding: 10, display: 'flex', flexDirection: 'column', gap: 10 }} to={paths.P2AssIllusView}>
            <span style={{ aspectRatio: '4 / 3', borderRadius: 12, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ width: '100%', height: '100%', background: it.bg, color: it.fg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Ph d={it.d} size={60} />
              </span>
            </span>
            <span style={{ padding: '0 4px 4px', display: 'flex', flexDirection: 'column', gap: 2 }}>
              <strong style={{ fontSize: 14 }}>{it.name}</strong>
              <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>AI · SVG · PNG</span>
            </span>
          </Link>
        ))}
      </section>
    </AppShell>
  );
}
