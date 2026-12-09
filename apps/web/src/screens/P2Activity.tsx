import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell } from '@/layouts/AppShell';
import { StudioHeader } from '@/layouts/headers';
import { Stroke } from '@/components/Icon';
import { ToolLogo, type Tool } from '@/components/ToolLogo';
import { PageHeading } from '@/components/PageTitle';
import { RowLabel } from '@/components/Rows';

type Event = { to: string; tool: Tool; title: string; meta: string };

const EVENTS: Event[] = [
  { to: paths.P2App, tool: 'claude', title: 'Nouvelle version v6 de « Application Tajiri »', meta: 'Tajiri · il y a 2 h' },
  { to: paths.P2Logo2, tool: 'figma', title: 'Logo horizontal mis à jour', meta: 'Tajiri · hier' },
  { to: paths.P2AssPhotos, tool: 'drive', title: '3 photos ajoutées dans « Photos »', meta: 'Revvo · hier' },
  { to: paths.P2MktPrint, tool: 'canva', title: 'Modèle « Affiche A3 » ajouté', meta: 'Yelema · lundi' },
  { to: paths.P2Connect, tool: 'drive', title: 'Connexion Drive à reconnecter', meta: 'Studio · lundi' },
  { to: paths.P2Apps, tool: 'claude', title: 'Application « Waribei » ajoutée par lien', meta: 'Waribei · semaine dernière' },
];

export default function P2Activity() {
  return (
    <AppShell rail="activity" header={<StudioHeader />}>
      <div className="rise" style={{ '--i': 0 }}>
        <PageHeading title="Activité" subtitle="Ce qui a changé dans toutes les startups." />
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden', width: '100%' }}>
        {EVENTS.map((e) => (
          <Link key={e.title} className="row" to={e.to} style={{ minHeight: 64 }}>
            <ToolLogo tool={e.tool} />
            <RowLabel title={e.title} meta={e.meta} />
            <Stroke d="m9 5 7 7-7 7" size={18} style={{ color: 'var(--ink-3)' }} />
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
