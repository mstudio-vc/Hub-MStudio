import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { Ph, PH, ChevronLeft, ChevronRight } from './Icon';
import { ToolStack } from './ToolLogo';

export type RailItem = 'startups' | 'activity' | 'settings';

/** Rail de navigation gauche (`aside.rail`). */
export function Rail({ active = 'startups' }: { active?: RailItem }) {
  const item = (key: RailItem, to: string, d: string, label: string) => (
    <Link className={`ri${active === key ? ' on' : ''}`} to={to}>
      <Ph d={d} size={22} />
      <span>{label}</span>
    </Link>
  );
  return (
    <aside className="rail" aria-label="Navigation">
      <Link className="wsm" to={paths.P2Home} aria-label="M Studio, toutes les startups">M</Link>
      {item('startups', paths.P2Home, PH.grid, 'Startups')}
      {item('activity', paths.P2Activity, PH.history, 'Activité')}
      {item('settings', paths.P2SetGeneral, PH.gear, 'Réglages')}
      <span style={{ flex: 1 }} />
      <span className="ri" title="Aide"><Ph d={PH.help} size={22} /><span>Aide</span></span>
      <span className="avatar" role="img" aria-label="Profil">MS</span>
    </aside>
  );
}

/** Partie droite de l'en-tête : sources connectées + recherche. */
export function HeaderRight({ children }: { children?: ReactNode }) {
  return (
    <div className="hr">
      {children}
      <Link to={paths.P2Connect} title="Sources connectées">
        <ToolStack tools={['drive', 'canva', 'figma', 'claude']} />
      </Link>
      <span className="kbar" style={{ minWidth: 220 }}>
        <Ph d={PH.search} size={16} />
        <span>Rechercher</span>
        <span className="kbd">⌘K</span>
      </span>
    </div>
  );
}

/** Bouton retour carré (`a.backic`). */
export function BackIcon({ to, label }: { to: string; label: string }) {
  return (
    <Link className="backic" to={to} title={label === 'Toutes les startups' ? label : `Retour : ${label}`} aria-label={label === 'Toutes les startups' ? label : `Retour : ${label}`}>
      <ChevronLeft />
    </Link>
  );
}

export type StartupTab = 'brand' | 'assets' | 'apps' | 'mkt';

/** En-tête d'une startup (Tajiri) avec onglets. */
export function StartupHeader({ tab, back, right }: { tab?: StartupTab; back?: { to: string; label: string }; right?: ReactNode }) {
  const t = (key: StartupTab, to: string, label: string) => (
    <Link className={`tab${tab === key ? ' on' : ''}`} to={to}>{label}</Link>
  );
  return (
    <header className="hd">
      {back && (<><BackIcon to={back.to} label={back.label} /><span className="hsep" /></>)}
      <span className="name">
        <span className="tj" style={{ width: 36, height: 36, borderRadius: 10, fontSize: 19 }}>T</span>Tajiri
      </span>
      <nav className="tabs" aria-label="Sections">
        {t('brand', paths.P2Brand, 'Brand book')}
        {t('assets', paths.P2Assets, 'Assets')}
        {t('apps', paths.P2Apps, 'Applications')}
        {t('mkt', paths.P2Mkt, 'Marketing')}
      </nav>
      <HeaderRight>{right}</HeaderRight>
    </header>
  );
}

/** En-tête simple (niveau studio) : titre + partie droite. */
export function StudioHeader({ title = 'Hub M Studio', back, children }: { title?: ReactNode; back?: { to: string; label: string }; children?: ReactNode }) {
  return (
    <header className="hd">
      {back && (<><BackIcon to={back.to} label={back.label} /><span className="hsep" /></>)}
      <span className="name">{title}</span>
      {children}
      <HeaderRight />
    </header>
  );
}

/** Fil d'Ariane `.crumbs`. Le dernier élément (sans `to`) est la page courante. */
export function Crumbs({ items, style }: { items: { label: ReactNode; to?: string }[]; style?: React.CSSProperties }) {
  return (
    <nav className="crumbs" aria-label="Fil d’Ariane" style={{ marginBottom: -8, ...style }}>
      {items.map((c, i) => (
        <span key={i} style={{ display: 'contents' }}>
          {i > 0 && <ChevronRight size={14} />}
          {c.to ? <Link to={c.to}>{c.label}</Link> : <span className="cur">{c.label}</span>}
        </span>
      ))}
    </nav>
  );
}

/** Coque complète : `.app` + rail + `main.main`. */
export function AppShell({ rail = 'startups', header, children, contentStyle, noContent }: {
  rail?: RailItem;
  header: ReactNode;
  children: ReactNode;
  contentStyle?: React.CSSProperties;
  /** true : les enfants sont rendus directement dans <main>, sans `.content`. */
  noContent?: boolean;
}) {
  return (
    <div className="app">
      <Rail active={rail} />
      <main className="main">
        {header}
        {noContent ? children : <div className="content" style={contentStyle}>{children}</div>}
      </main>
    </div>
  );
}
