import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from './Icon';

/**
 * Cadre de l'aperçu (`.prev`) :
 * - `clip` : cadre blanc bordé, contenu rogné (aplat qui remplit le cadre) ;
 * - `open` : cadre blanc bordé, contenu non rogné ;
 * - `none` : fond par défaut de la feuille de style.
 */
export type FolderFrame = 'clip' | 'open' | 'none';

const FRAMES: Record<FolderFrame, CSSProperties | undefined> = {
  clip: { background: '#fff', border: '1px solid var(--line)', overflow: 'hidden' },
  open: { background: '#fff', border: '1px solid var(--line)' },
  none: undefined,
};

/**
 * Carte de dossier (`.card.it.fo`) : aperçu, nom, sous-titre et chevron.
 * Sans `to`, la carte est un `div` estompé (dossier non navigable dans la maquette).
 */
export function FolderCard({ i, to, name, sub, preview, frame = 'clip', chevronSize = 18, hidden }: {
  /** Rang dans la grille (délai d'animation `--i`). */
  i: number;
  to?: string;
  name: ReactNode;
  sub: ReactNode;
  preview: ReactNode;
  frame?: FolderFrame;
  chevronSize?: number;
  /** Carte masquée par un filtre (reste dans le DOM pour garder son rang). */
  hidden?: boolean;
}) {
  const inner = (
    <>
      <span className="prev" style={FRAMES[frame]}>{preview}</span>
      <span className="inf" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <strong style={{ fontSize: 15 }}>{name}</strong>
          <span className="muted" style={{ fontSize: 13 }}>{sub}</span>
        </span>
        <span className="chev" style={{ marginLeft: 0 }}><ChevronRight size={chevronSize} /></span>
      </span>
    </>
  );
  const hide = hidden ? { display: 'none' } : {};
  return to
    ? <Link className="card it fo" style={{ '--i': i, ...hide }} to={to}>{inner}</Link>
    : <div className="card it fo" style={{ '--i': i, opacity: 0.85, ...hide }}>{inner}</div>;
}
