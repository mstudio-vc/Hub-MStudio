import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { ChevronRight } from '@/components/Icon';
import type { ReactNode } from 'react';

const kumbh = "'Kumbh Sans', sans-serif";

const types: { to: string; name: string; count: string; preview: ReactNode }[] = [
  {
    to: paths.P2Logo1, name: 'Logo principal', count: '4 versions',
    preview: <span style={{ width: 64, height: 64, borderRadius: 18, background: '#FFC000', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: kumbh, fontWeight: 800, fontStyle: 'italic', fontSize: 36, color: '#0A46B0', textShadow: '3px 3px 0 #3F9AF2' }}>T</span>,
  },
  {
    to: paths.P2Logo2, name: 'Logo horizontal', count: '4 versions',
    preview: (
      <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ width: 40, height: 40, borderRadius: 11, background: '#FFC000', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: kumbh, fontWeight: 800, fontStyle: 'italic', fontSize: 22, color: '#0A46B0' }}>T</span>
        <span style={{ fontFamily: kumbh, fontWeight: 800, fontSize: 30, color: '#0A46B0' }}>Tajiri</span>
      </span>
    ),
  },
  {
    to: paths.P2Logo3, name: 'Logo vertical', count: '3 versions',
    preview: (
      <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <span style={{ width: 44, height: 44, borderRadius: 12, background: '#FFC000', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: kumbh, fontWeight: 800, fontStyle: 'italic', fontSize: 24, color: '#0A46B0' }}>T</span>
        <span style={{ fontFamily: kumbh, fontWeight: 800, fontSize: 22, color: '#0A46B0' }}>Tajiri</span>
      </span>
    ),
  },
  {
    to: paths.P2Logo4, name: 'Logo icône', count: '3 versions',
    preview: <span style={{ width: 64, height: 64, borderRadius: 18, background: '#0A46B0', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: kumbh, fontWeight: 800, fontStyle: 'italic', fontSize: 36, color: '#FFC000' }}>T</span>,
  },
];

export default function P2Logos() {
  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2Assets, label: 'Assets' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Logo' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <h1 className="h1" style={{ fontSize: 28 }}>Logo</h1>
        <p className="muted" style={{ margin: 0 }}>4 types de logo</p>
      </div>
      <section className="vgrid" aria-label="Types de logo" style={{ paddingTop: 8 }}>
        {types.map((t, i) => (
          <Link key={t.to} className="card it fo" style={{ '--i': i }} to={t.to}>
            <span className="prev" style={{ background: '#fff', border: '1px solid var(--line)' }}>{t.preview}</span>
            <span className="inf" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <strong style={{ fontSize: 15 }}>{t.name}</strong>
                <span className="muted" style={{ fontSize: 13 }}>{t.count}</span>
              </span>
              <span className="chev" style={{ marginLeft: 0 }}><ChevronRight size={18} /></span>
            </span>
          </Link>
        ))}
      </section>
    </AppShell>
  );
}
