import type { ReactNode } from 'react';
import { Ph } from './Icon';

/** Titre de page compact : `h1` + sous-titre, empilés. */
export function PageTitle({ title, subtitle }: { title: ReactNode; subtitle: ReactNode }) {
  return (
    <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
      <h1 className="h1" style={{ fontSize: 28 }}>{title}</h1>
      <p className="muted" style={{ margin: 0 }}>{subtitle}</p>
    </div>
  );
}

/** `h1` + sous-titre, sans conteneur : à poser dans la mise en page de l'écran. */
export function PageHeading({ title, subtitle, size = 28 }: { title: ReactNode; subtitle: ReactNode; size?: number }) {
  return (
    <>
      <h1 className="h1" style={{ fontSize: size }}>{title}</h1>
      <p className="muted" style={{ margin: '4px 0 0' }}>{subtitle}</p>
    </>
  );
}

/** Titre de page suivi d'actions sur la même ligne (filtres, bascule, bouton). */
export function PageToolbar({ title, subtitle, basis = 260, align = 'center', gap = 12, size = 28, children }: {
  title: ReactNode; subtitle: ReactNode; basis?: number; align?: 'center' | 'flex-end'; gap?: number; size?: number; children?: ReactNode;
}) {
  return (
    <div className="rise" style={{ '--i': 0, display: 'flex', flexWrap: 'wrap', alignItems: align, gap }}>
      <div style={{ flex: `1 1 ${basis}px` }}>
        <PageHeading title={title} subtitle={subtitle} size={size} />
      </div>
      {children}
    </div>
  );
}

/** Titre de page précédé d'une icône dans un carré. */
export function IconPageTitle({ icon, title, subtitle }: { icon: string; title: ReactNode; subtitle: ReactNode }) {
  return (
    <div className="rise" style={{ '--i': 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
      <span style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--soft-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ph d={icon} size={24} /></span>
      <div style={{ flex: '1 1 260px' }}>
        <h1 className="h1" style={{ fontSize: 28 }}>{title}</h1>
        <p className="muted" style={{ margin: '2px 0 0' }}>{subtitle}</p>
      </div>
    </div>
  );
}
