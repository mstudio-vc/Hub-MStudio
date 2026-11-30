import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell, HeaderRight } from '@/components/Shell';
import { Ph, PH, ChevronLeft } from '@/components/Icon';
import { ToolLogo } from '@/components/ToolLogo';

type App = { to: string; name: string; meta: string; preview: ReactNode };

const APPS: App[] = [
  {
    to: paths.P2App, name: 'Application Tajiri', meta: 'Application mobile · 5 écrans',
    preview: (
      <>
        <span className="dev" style={{ width: 62, height: 120, borderRadius: 12, borderWidth: 2 }}><span style={{ height: 16, background: '#0A46B0' }} /></span>
        <span className="dev" style={{ width: 62, height: 140, borderRadius: 12, borderWidth: 2 }}><span style={{ height: 16, background: '#0A46B0' }} /></span>
      </>
    ),
  },
  {
    to: paths.P2AppAdmin, name: 'Back-office Tajiri', meta: 'Interface web · 3 pages',
    preview: (
      <span className="dev" style={{ width: 190, height: 120, borderRadius: 8, borderWidth: 2, flexDirection: 'row' }}>
        <span style={{ width: 36, background: '#173060' }} />
        <span style={{ flex: 1, background: '#FAF5EA' }} />
      </span>
    ),
  },
  {
    to: paths.P2AppSite, name: 'Site Tajiri', meta: 'Site web · 3 sections',
    preview: (
      <span className="dev" style={{ width: 190, height: 130, borderRadius: 8, borderWidth: 2 }}>
        <span style={{ height: 14, borderBottom: '1px solid #E8E1CF' }} />
        <span style={{ flex: 1, background: '#0A46B0' }} />
      </span>
    ),
  },
];

/** En-tête Tajiri : le bouton retour de la maquette porte le titre « Toutes les startups ». */
function Header() {
  return (
    <header className="hd">
      <Link className="backic" to={paths.P2Home} title="Toutes les startups" aria-label="Toutes les startups"><ChevronLeft /></Link>
      <span className="hsep" />
      <span className="name"><span className="tj" style={{ width: 36, height: 36, borderRadius: 10, fontSize: 19 }}>T</span>Tajiri</span>
      <nav className="tabs" aria-label="Sections">
        <Link className="tab" to={paths.P2Brand}>Brand book</Link>
        <Link className="tab" to={paths.P2Assets}>Assets</Link>
        <Link className="tab on" to={paths.P2Apps}>Applications</Link>
        <Link className="tab" to={paths.P2Mkt}>Marketing</Link>
      </nav>
      <HeaderRight />
    </header>
  );
}

export default function P2Apps() {
  return (
    <AppShell header={<Header />}>
      <div className="rise" style={{ '--i': 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
        <div style={{ flex: '1 1 300px' }}>
          <h1 className="h1" style={{ fontSize: 28 }}>Applications</h1>
          <p className="muted" style={{ margin: '4px 0 0' }}>Les interfaces créées dans Claude.</p>
        </div>
        <Link className="btn btn-p" to={paths.P2AddApp}><Ph d={PH.plusSquare} size={16} />Ajouter une application</Link>
      </div>
      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }} aria-label="Applications">
        {APPS.map((a, i) => (
          <Link key={a.to} className="card rise" style={{ '--i': i + 1, padding: 14, display: 'flex', flexDirection: 'column', gap: 14 }} to={a.to}>
            <span className="fprev" style={{ height: 190, background: '#FAF5EA', gap: 8, overflow: 'hidden' }}>{a.preview}</span>
            <span style={{ padding: '0 6px 6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span>
                <strong style={{ fontSize: 16 }}>{a.name}</strong><br />
                <span className="muted" style={{ fontSize: 13 }}>{a.meta}</span>
              </span>
              <ToolLogo tool="claude" />
            </span>
          </Link>
        ))}
      </section>
    </AppShell>
  );
}
