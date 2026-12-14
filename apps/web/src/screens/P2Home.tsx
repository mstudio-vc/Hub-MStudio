import { Link } from 'react-router-dom';
import { paths, pathTo } from '@/lib/paths';
import { useStartups } from '@/api/startups';
import { AppShell } from '@/layouts/AppShell';
import { StudioHeader } from '@/layouts/headers';
import { Ph, PH } from '@/components/Icon';
import { PageToolbar } from '@/components/PageTitle';
import { StartupCard } from '@/components/StartupCard';

export default function P2Home() {
  const startups = useStartups();
  return (
    <AppShell rail="startups" header={<StudioHeader />}>
      <PageToolbar title="Startups" subtitle={`${startups.length} startups du studio`} basis={320} align="flex-end" gap={16} size={32}>
        <Link className="btn btn-p" to={paths.P2Onboarding}><Ph d={PH.plusSquare} size={16} />Nouvelle startup</Link>
      </PageToolbar>
      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(210px, 1fr))', gap: 16 }} aria-label="Startups">
        {startups.map((s, i) => <StartupCard key={s.slug} s={s} i={i} to={pathTo('P2Brand', { startup: s.slug })} />)}
      </section>
    </AppShell>
  );
}
