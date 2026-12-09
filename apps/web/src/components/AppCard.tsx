import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ToolLogo } from './ToolLogo';

/** Carte d'une application : aperçu miniature (`preview`), nom, précision et logo Claude. */
export function AppCard({ to, name, meta, preview, index }: { to: string; name: string; meta: string; preview: ReactNode; index: number }) {
  return (
    <Link className="card rise" style={{ '--i': index, padding: 14, display: 'flex', flexDirection: 'column', gap: 14 }} to={to}>
      <span className="fprev" style={{ height: 190, background: '#FAF5EA', gap: 8, overflow: 'hidden' }}>{preview}</span>
      <span style={{ padding: '0 6px 6px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span>
          <strong style={{ fontSize: 16 }}>{name}</strong><br />
          <span className="muted" style={{ fontSize: 13 }}>{meta}</span>
        </span>
        <ToolLogo tool="claude" />
      </span>
    </Link>
  );
}
