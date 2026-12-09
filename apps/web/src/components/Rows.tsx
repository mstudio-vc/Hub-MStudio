import type { ReactNode } from 'react';

/** Ligne d'en-tête d'un tableau en `.row` (petites capitales sur fond doux). */
export function ListHead({ children }: { children: ReactNode }) {
  return (
    <div className="row mono" style={{ borderTop: 0, background: 'var(--soft)', minHeight: 40, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)' }}>
      {children}
    </div>
  );
}

/** Libellé d'une ligne `.row` : titre en gras et précision en dessous. */
export function RowLabel({ title, meta }: { title: ReactNode; meta: ReactNode }) {
  return (
    <span style={{ flex: 1 }}>
      <strong>{title}</strong><br />
      <span className="muted" style={{ fontSize: 13 }}>{meta}</span>
    </span>
  );
}
