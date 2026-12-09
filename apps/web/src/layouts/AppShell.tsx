import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { Ph, PH } from '@/components/Icon';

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

/** Coque complète : `.app` + rail + `main.main` + `.content`. */
export function AppShell({ rail = 'startups', header, children, contentStyle, noContent }: {
  rail?: RailItem;
  header: ReactNode;
  children: ReactNode;
  contentStyle?: CSSProperties;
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
