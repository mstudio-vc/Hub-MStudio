import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { AppShell } from '@/layouts/AppShell';
import { StudioHeader } from '@/layouts/headers';
import { Ph, PH } from '@/components/Icon';
import { PageToolbar } from '@/components/PageTitle';
import { BrandLockup } from '@/components/LogoMark';
import { Monogram, StartupCard, Wordmark, type Startup } from '@/components/StartupCard';

const word = (text: string, font: string, color: string, size?: number, weight?: number) => <Wordmark text={text} font={font} color={color} size={size} weight={weight} />;
const monogram = (letter: string, color: string, tint: string) => <Monogram letter={letter} color={color} tint={tint} />;

const LIGHT = 'rgba(255,255,255,0.18)';
const DARK = 'rgba(0,0,0,0.12)';

const STARTUPS: Startup[] = [
  {
    name: 'Tajiri', bg: '#0A46B0', meta: '14 assets · 3 apps', tools: ['drive', 'illustrator', 'canva'], to: paths.P2Brand,
    logo: <BrandLockup box={44} radius={11} font={27} word={31} gap={9} />,
  },
  { name: 'Waribei', bg: '#03293E', meta: '11 assets · 1 app', tools: ['drive', 'illustrator', 'claude'], logo: word('waribei', "'DM Sans'", '#fff', 30, 900) },
  { name: 'Revvo', bg: '#1BD3B1', meta: '9 assets', tools: ['drive', 'canva'], logo: word('revvo', "'Plus Jakarta Sans'", '#1A1A2E') },
  {
    name: 'Yelema', bg: '#6350E4', meta: '12 assets · 2 apps', tools: ['drive', 'claude', 'illustrator'],
    logo: (
      <span style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#fff' }}>
        <Ph size={32} d={ICONS.asterisk} />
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

export default function P2Home() {
  return (
    <AppShell rail="startups" header={<StudioHeader />}>
      <PageToolbar title="Startups" subtitle="20 startups du studio" basis={320} align="flex-end" gap={16} size={32}>
        <Link className="btn btn-p" to={paths.P2Onboarding}><Ph d={PH.plusSquare} size={16} />Nouvelle startup</Link>
      </PageToolbar>
      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 16 }} aria-label="Startups">
        {STARTUPS.map((s, i) => <StartupCard key={s.name} s={s} i={i} />)}
      </section>
    </AppShell>
  );
}
