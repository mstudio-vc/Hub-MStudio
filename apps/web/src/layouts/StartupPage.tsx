import type { ReactNode } from 'react';
import { paths } from '@/lib/paths';
import { useStartup } from '@/api/startups';
import { AppShell } from './AppShell';
import { StartupHeader, type BackTarget, type StartupTab } from './headers';
import { Crumbs, type Crumb } from '@/components/Crumbs';

/** Retour par défaut d'une page de premier niveau : la liste des startups. */
const HOME: BackTarget = { to: paths.P2Home, label: 'Toutes les startups' };

/** Page de l'espace de la startup courante : coque + en-tête à onglets + fil d'Ariane optionnel. */
export function StartupPage({ tab, back = HOME, crumbs, children }: { tab: StartupTab; back?: BackTarget; crumbs?: Crumb[]; children: ReactNode }) {
  const startup = useStartup();
  return (
    <AppShell header={<StartupHeader startup={startup} tab={tab} back={back} />}>
      {crumbs && <Crumbs items={crumbs} />}
      {children}
    </AppShell>
  );
}
