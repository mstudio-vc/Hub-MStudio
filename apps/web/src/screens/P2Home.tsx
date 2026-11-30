import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell, StudioHeader } from '@/components/Shell';
import { Ph, PH } from '@/components/Icon';
import { ToolStack, type Tool } from '@/components/ToolLogo';

type Startup = { name: string; bg: string; meta: string; tools: Tool[]; logo: ReactNode; to?: string };

const word = (text: string, font: string, color: string, size = 30, weight = 800): ReactNode => (
  <span style={{ fontFamily: font, fontWeight: weight, fontSize: size, letterSpacing: '-0.02em', color }}>{text}</span>
);
const monogram = (letter: string, color: string, tint: string): ReactNode => (
  <span style={{ width: 64, height: 64, borderRadius: 18, background: tint, color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 32 }}>{letter}</span>
);
const LIGHT = 'rgba(255,255,255,0.18)';
const DARK = 'rgba(0,0,0,0.12)';

const STARTUPS: Startup[] = [
  {
    name: 'Tajiri', bg: '#0A46B0', meta: '14 assets · 3 apps', tools: ['drive', 'illustrator', 'canva'], to: paths.P2Brand,
    logo: (
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
        <span style={{ width: 44, height: 44, borderRadius: 11, background: '#FFC000', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 18px rgba(0,0,0,0.18)' }}>
          <span style={{ fontFamily: "'Kumbh Sans', sans-serif", fontWeight: 800, fontStyle: 'italic', fontSize: 27, color: '#0A46B0', textShadow: '3px 3px 0 #3F9AF2', lineHeight: 1 }}>T</span>
        </span>
        <span style={{ fontFamily: "'Kumbh Sans', sans-serif", fontWeight: 800, fontSize: 31, color: '#fff', letterSpacing: '-0.02em' }}>Tajiri</span>
      </span>
    ),
  },
  { name: 'Waribei', bg: '#03293E', meta: '11 assets · 1 app', tools: ['drive', 'illustrator', 'claude'], logo: word('waribei', "'DM Sans'", '#fff', 30, 900) },
  { name: 'Revvo', bg: '#1BD3B1', meta: '9 assets', tools: ['drive', 'canva'], logo: word('revvo', "'Plus Jakarta Sans'", '#1A1A2E') },
  {
    name: 'Yelema', bg: '#6350E4', meta: '12 assets · 2 apps', tools: ['drive', 'claude', 'illustrator'],
    logo: (
      <span style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#fff' }}>
        <Ph size={32} d="M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm59.43,129.07a8,8,0,0,1-4,14.93,7.92,7.92,0,0,1-4-1.07L136,141.86V192a8,8,0,0,1-16,0V141.86L76.57,166.93A8,8,0,0,1,65.65,164a8,8,0,0,1,2.92-10.93L112,128,68.57,102.93a8,8,0,0,1,8-13.86L120,114.14V64a8,8,0,0,1,16,0v50.14l43.43-25.07a8,8,0,0,1,8,13.86L144,128Z" />
        {word('yelema', "'Space Grotesk'", '#fff', 30, 700)}
      </span>
    ),
  },
  { name: 'Flot', bg: '#0F172A', meta: '6 assets', tools: ['drive', 'canva'], logo: word('flot', "'Sora'", '#fff', 34) },
  { name: 'BaraPay', bg: '#B4552D', meta: '10 assets · 1 app', tools: ['drive', 'illustrator', 'claude'], logo: word('BaraPay', "'Inter'", '#fff') },
  { name: 'YL', bg: '#E6E6E4', meta: '4 assets', tools: ['drive'], logo: word('YL', "'Inter'", '#0F0F0F', 36) },
  { name: 'Kora', bg: '#F2B8A2', meta: '3 assets', tools: ['drive'], logo: word('kora', "'Sora'", '#5A1E0F') },
  { name: 'Sanko', bg: '#14532D', meta: '5 assets · 1 app', tools: ['drive', 'canva'], logo: monogram('S', '#fff', LIGHT) },
  { name: 'Dabali', bg: '#FFD166', meta: '7 assets', tools: ['drive', 'illustrator'], logo: word('dabali', "'Sora'", '#3A2A00') },
  { name: 'Nuru', bg: '#1E3A8A', meta: '2 assets', tools: ['drive', 'claude'], logo: monogram('N', '#FDE68A', DARK) },
  { name: 'Moya', bg: '#7C3AED', meta: '8 assets · 2 apps', tools: ['canva'], logo: word('moya', "'Sora'", '#fff') },
  { name: 'Zaka', bg: '#FCA5A5', meta: '4 assets', tools: ['drive'], logo: monogram('Z', '#7F1D1D', DARK) },
  { name: 'Tèrè', bg: '#065F46', meta: '3 assets', tools: ['drive'], logo: word('tèrè', "'Sora'", '#D1FAE5') },
  { name: 'Yako', bg: '#0EA5E9', meta: '5 assets · 1 app', tools: ['drive', 'canva'], logo: monogram('Y', '#fff', LIGHT) },
  { name: 'Ladji', bg: '#111827', meta: '7 assets', tools: ['drive', 'illustrator'], logo: word('ladji', "'Sora'", '#F9FAFB') },
  { name: 'Biyo', bg: '#F97316', meta: '2 assets', tools: ['drive', 'claude'], logo: monogram('B', '#fff', LIGHT) },
  { name: 'Sira', bg: '#E9D5FF', meta: '8 assets · 2 apps', tools: ['canva'], logo: word('sira', "'Sora'", '#4C1D95') },
  { name: 'Bolo', bg: '#A3E635', meta: '4 assets', tools: ['drive'], logo: monogram('B', '#1A2E05', DARK) },
  { name: 'Fanta', bg: '#F43F5E', meta: '3 assets', tools: ['drive'], logo: word('fanta', "'Sora'", '#fff') },
];

function StartupCard({ s, i }: { s: Startup; i: number }) {
  const style = { '--i': Math.min(i, 12), padding: 10, display: 'flex', flexDirection: 'column', gap: 10 } as const;
  const inner = (
    <>
      <span style={{ height: 132, borderRadius: 14, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.logo}</span>
      <span style={{ padding: '0 4px 2px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <strong style={{ fontSize: 15 }}>{s.name}</strong>
          <ToolStack tools={s.tools} />
        </span>
        <span className="muted" style={{ fontSize: 12 }}>{s.meta}</span>
      </span>
    </>
  );
  return s.to
    ? <Link className="card rise" style={style} to={s.to}>{inner}</Link>
    : <div className="card rise" style={style}>{inner}</div>;
}

export default function P2Home() {
  return (
    <AppShell rail="startups" header={<StudioHeader />}>
      <div className="rise" style={{ '--i': 0, display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 16 }}>
        <div style={{ flex: '1 1 320px' }}>
          <h1 className="h1" style={{ fontSize: 32 }}>Startups</h1>
          <p className="muted" style={{ margin: '4px 0 0' }}>20 startups du studio</p>
        </div>
        <Link className="btn btn-p" to={paths.P2Onboarding}><Ph d={PH.plusSquare} size={16} />Nouvelle startup</Link>
      </div>
      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 16 }} aria-label="Startups">
        {STARTUPS.map((s, i) => <StartupCard key={s.name} s={s} i={i} />)}
      </section>
    </AppShell>
  );
}
