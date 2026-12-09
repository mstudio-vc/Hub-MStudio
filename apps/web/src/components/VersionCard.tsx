import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

/**
 * Carte d'une version d'asset : vignette, nom, ligne technique.
 * Par défaut la vignette est un cadre rogné dont `children` remplit la surface.
 * Avec `flat`, le cadre porte lui-même l'aplat (fond, couleur) et `children` y est centré.
 */
export function VersionCard({ i, to, name, meta, aspect = '4 / 3', flat, children }: {
  /** Rang dans la grille (délai d'animation `--i`). */
  i: number;
  to: string;
  name: ReactNode;
  meta: ReactNode;
  aspect?: string;
  flat?: { bg: string; fg: string };
  children?: ReactNode;
}) {
  const center = { display: 'flex', alignItems: 'center', justifyContent: 'center' } as const;
  return (
    <Link className="card rise" style={{ '--i': i, padding: 10, display: 'flex', flexDirection: 'column', gap: 10 }} to={to}>
      {flat
        ? <span style={{ aspectRatio: aspect, borderRadius: 12, background: flat.bg, color: flat.fg, ...center }}>{children}</span>
        : <span style={{ aspectRatio: aspect, borderRadius: 12, overflow: 'hidden', ...center }}>{children}</span>}
      <span style={{ padding: '0 4px 4px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        <strong style={{ fontSize: 14 }}>{name}</strong>
        <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{meta}</span>
      </span>
    </Link>
  );
}
