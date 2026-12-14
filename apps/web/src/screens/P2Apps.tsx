import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTo } from '@/lib/nav';
import { useApps, useStartup } from '@/api/startups';
import type { AppKind, Brand } from '@/api/types';
import { StartupPage } from '@/layouts/StartupPage';
import { Ph, PH } from '@/components/Icon';
import { PageToolbar } from '@/components/PageTitle';
import { AppCard } from '@/components/AppCard';
import { APP_SCREENS } from '@/templates/assetKinds';

/** Aperçu miniature d'une application selon son type, aux couleurs de la marque. */
const PREVIEWS: Record<AppKind, (b: Brand) => ReactNode> = {
  mobile: (b) => (
    <>
      <span className="dev" style={{ width: 62, height: 120, borderRadius: 12, borderWidth: 2 }}><span style={{ height: 16, background: b.primary }} /></span>
      <span className="dev" style={{ width: 62, height: 140, borderRadius: 12, borderWidth: 2 }}><span style={{ height: 16, background: b.primary }} /></span>
    </>
  ),
  'back-office': (b) => (
    <span className="dev" style={{ width: 190, height: 120, borderRadius: 8, borderWidth: 2, flexDirection: 'row' }}>
      <span style={{ width: 36, background: b.deep }} />
      <span style={{ flex: 1, background: b.soft }} />
    </span>
  ),
  'site-web': (b) => (
    <span className="dev" style={{ width: 190, height: 130, borderRadius: 8, borderWidth: 2 }}>
      <span style={{ height: 14, borderBottom: '1px solid #E8E1CF' }} />
      <span style={{ flex: 1, background: b.primary }} />
    </span>
  ),
};

export default function P2Apps() {
  const to = useTo();
  const { brand } = useStartup();
  const apps = useApps();
  return (
    <StartupPage tab="apps">
      <PageToolbar title="Applications" subtitle="Les interfaces créées dans Claude." basis={300}>
        <Link className="btn btn-p" to={to('P2AddApp')}><Ph d={PH.plusSquare} size={16} />Ajouter une application</Link>
      </PageToolbar>
      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }} aria-label="Applications">
        {apps.map((a, i) => (
          <AppCard key={a.slug} to={to(APP_SCREENS[a.kind], { app: a.slug === a.kind ? undefined : a.slug })} name={a.name} meta={a.meta} preview={PREVIEWS[a.kind](brand)} index={i + 1} />
        ))}
      </section>
    </StartupPage>
  );
}
