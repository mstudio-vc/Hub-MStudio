import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell } from '@/layouts/AppShell';
import { StartupHeader } from '@/layouts/headers';
import { Ph, PH } from '@/components/Icon';
import { PageToolbar } from '@/components/PageTitle';
import { AppCard } from '@/components/AppCard';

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

export default function P2Apps() {
  return (
    <AppShell header={<StartupHeader tab="apps" back={{ to: paths.P2Home, label: 'Toutes les startups' }} />}>
      <PageToolbar title="Applications" subtitle="Les interfaces créées dans Claude." basis={300}>
        <Link className="btn btn-p" to={paths.P2AddApp}><Ph d={PH.plusSquare} size={16} />Ajouter une application</Link>
      </PageToolbar>
      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }} aria-label="Applications">
        {APPS.map((a, i) => <AppCard key={a.to} to={a.to} name={a.name} meta={a.meta} preview={a.preview} index={i + 1} />)}
      </section>
    </AppShell>
  );
}
