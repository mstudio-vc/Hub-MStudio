import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { useTo } from '@/lib/nav';
import type { Startup } from '@/api/types';
import { Ph, PH, ChevronLeft } from '@/components/Icon';
import { ToolStack } from '@/components/ToolLogo';

export type BackTarget = { to: string; label: string };

/** Champ de recherche de l'en-tête (`.kbar`). */
export function SearchBar() {
  return (
    <span className="kbar" style={{ minWidth: 220 }}>
      <Ph d={PH.search} size={16} />
      <span>Rechercher</span>
      <span className="kbd">⌘K</span>
    </span>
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
      <SearchBar />
    </div>
  );
}

/** Bouton retour carré (`a.backic`). */
export function BackIcon({ to, label }: BackTarget) {
  const title = label === 'Toutes les startups' ? label : `Retour : ${label}`;
  return (
    <Link className="backic" to={to} title={title} aria-label={title}>
      <ChevronLeft />
    </Link>
  );
}

function Back({ back }: { back?: BackTarget }) {
  if (!back) return null;
  return (<><BackIcon to={back.to} label={back.label} /><span className="hsep" /></>);
}

/** Onglets d'en-tête (`nav.tabs`). */
function HeaderTabs<K extends string>({ label, active, tabs }: { label: string; active?: K; tabs: { key: K; to: string; label: string }[] }) {
  return (
    <nav className="tabs" aria-label={label}>
      {tabs.map((t) => <Link key={t.key} className={`tab${active === t.key ? ' on' : ''}`} to={t.to}>{t.label}</Link>)}
    </nav>
  );
}

export type StartupTab = 'brand' | 'assets' | 'apps' | 'mkt';

/** En-tête de l'espace d'une startup : son nom, ses onglets. */
export function StartupHeader({ startup, tab, back, right }: { startup: Startup; tab?: StartupTab; back?: BackTarget; right?: ReactNode }) {
  const to = useTo();
  const tabs: { key: StartupTab; to: string; label: string }[] = [
    { key: 'brand', to: to('P2Brand'), label: 'Brand book' },
    { key: 'assets', to: to('P2Assets'), label: 'Assets' },
    { key: 'apps', to: to('P2Apps'), label: 'Applications' },
    { key: 'mkt', to: to('P2Mkt'), label: 'Marketing' },
  ];
  return (
    <header className="hd">
      <Back back={back} />
      <span className="name">
        <span className="tj" style={{ width: 36, height: 36, borderRadius: 10, fontSize: 19, ...startup.brand.mark }}>{startup.initial}</span>{startup.name}
      </span>
      <HeaderTabs label="Sections" active={tab} tabs={tabs} />
      <HeaderRight>{right}</HeaderRight>
    </header>
  );
}

/** En-tête simple (niveau studio) : titre + partie droite. */
export function StudioHeader({ title = 'Hub M Studio', back, children }: { title?: ReactNode; back?: BackTarget; children?: ReactNode }) {
  return (
    <header className="hd">
      <Back back={back} />
      <span className="name">{title}</span>
      {children}
      <HeaderRight />
    </header>
  );
}

export type SettingsTab = 'general' | 'team' | 'notif' | 'connect';

const SETTINGS_TABS: { key: SettingsTab; to: string; label: string }[] = [
  { key: 'general', to: paths.P2SetGeneral, label: 'Général' },
  { key: 'team', to: paths.P2Settings, label: 'Équipe et accès' },
  { key: 'notif', to: paths.P2SetNotif, label: 'Notifications' },
  { key: 'connect', to: paths.P2Connect, label: 'Connexions' },
];

/** En-tête des réglages : onglets, recherche seule à droite (pas de pile de sources). */
export function SettingsHeader({ tab }: { tab: SettingsTab }) {
  return (
    <header className="hd">
      <span className="name">Réglages</span>
      <HeaderTabs label="Réglages" active={tab} tabs={SETTINGS_TABS} />
      <div className="hr"><SearchBar /></div>
    </header>
  );
}
