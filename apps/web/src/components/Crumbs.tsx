import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from './Icon';

export type Crumb = { label: ReactNode; to?: string };

/** Fil d'Ariane `.crumbs`. Le dernier élément (sans `to`) est la page courante. */
export function Crumbs({ items, style }: { items: Crumb[]; style?: CSSProperties }) {
  return (
    <nav className="crumbs" aria-label="Fil d’Ariane" style={{ marginBottom: -8, ...style }}>
      {items.map((c, i) => (
        <span key={i} style={{ display: 'contents' }}>
          {i > 0 && <ChevronRight size={14} />}
          {c.to ? <Link to={c.to}>{c.label}</Link> : <span className="cur">{c.label}</span>}
        </span>
      ))}
    </nav>
  );
}
