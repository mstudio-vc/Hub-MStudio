import type { ReactNode } from 'react';
import { AppShell } from './AppShell';
import { StartupHeader, type BackTarget, type StartupTab } from './headers';
import { Crumbs, type Crumb } from '@/components/Crumbs';

/** Page d'une startup : coque + en-tête à onglets + fil d'Ariane optionnel. */
export function StartupPage({ tab, back, crumbs, children }: { tab: StartupTab; back: BackTarget; crumbs?: Crumb[]; children: ReactNode }) {
  return (
    <AppShell header={<StartupHeader tab={tab} back={back} />}>
      {crumbs && <Crumbs items={crumbs} />}
      {children}
    </AppShell>
  );
}
