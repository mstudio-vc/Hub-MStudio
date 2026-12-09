import type { ReactNode } from 'react';
import { paths } from '@/lib/paths';
import { StartupPage } from '@/layouts/StartupPage';
import { PageTitle } from '@/components/PageTitle';

/** Liste des sous-dossiers d'un type d'asset : fil d'Ariane, titre, grille de `FolderCard`. */
export function FolderListPage({ title, subtitle, ariaLabel = title, children }: { title: string; subtitle: string; ariaLabel?: string; children: ReactNode }) {
  return (
    <StartupPage
      tab="assets"
      back={{ to: paths.P2Assets, label: 'Assets' }}
      crumbs={[{ label: 'Assets', to: paths.P2Assets }, { label: title }]}
    >
      <PageTitle title={title} subtitle={subtitle} />
      <section className="vgrid" aria-label={ariaLabel} style={{ paddingTop: 8 }}>{children}</section>
    </StartupPage>
  );
}
