import type { ReactNode } from 'react';
import { paths } from '@/lib/paths';
import { StartupPage } from '@/layouts/StartupPage';
import { PageTitle } from '@/components/PageTitle';

/** Contenu d'un sous-dossier d'assets : fil d'Ariane, titre, grille de `VersionCard`. */
export function VersionGridPage({ parent, title, subtitle, ariaLabel = title, minCol = 240, children }: {
  /** Liste de dossiers parente (bouton retour et fil d'Ariane). */
  parent: { label: string; to: string };
  title: string;
  subtitle: string;
  ariaLabel?: string;
  /** Largeur minimale d'une colonne, en px. */
  minCol?: number;
  children: ReactNode;
}) {
  return (
    <StartupPage
      tab="assets"
      back={parent}
      crumbs={[{ label: 'Assets', to: paths.P2Assets }, parent, { label: title }]}
    >
      <PageTitle title={title} subtitle={subtitle} />
      <section className="grid" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${minCol}px, 1fr))` }} aria-label={ariaLabel}>
        {children}
      </section>
    </StartupPage>
  );
}
