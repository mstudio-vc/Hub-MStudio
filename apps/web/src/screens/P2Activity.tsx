import { Link } from 'react-router-dom';
import { pathTo } from '@/lib/paths';
import { useActivity } from '@/api/studio';
import { AppShell } from '@/layouts/AppShell';
import { StudioHeader } from '@/layouts/headers';
import { Stroke } from '@/components/Icon';
import { ToolLogo } from '@/components/ToolLogo';
import { PageHeading } from '@/components/PageTitle';
import { RowLabel } from '@/components/Rows';

export default function P2Activity() {
  const events = useActivity();
  return (
    <AppShell rail="activity" header={<StudioHeader />}>
      <div className="rise" style={{ '--i': 0 }}>
        <PageHeading title="Activité" subtitle="Ce qui a changé dans toutes les startups." />
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden', width: '100%' }}>
        {events.map((e) => (
          <Link key={e.title} className="row" to={pathTo(e.link.screen, e.link.params)} style={{ minHeight: 64 }}>
            <ToolLogo tool={e.tool} />
            <RowLabel title={e.title} meta={e.meta} />
            <Stroke d="m9 5 7 7-7 7" size={18} style={{ color: 'var(--ink-3)' }} />
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
