import type { CSSProperties, ReactNode } from 'react';

/** Tuile du bento du brand book : `col` × `row` cases de la grille. */
export function Tile({ col, row, style, children }: { col: number; row: number; style?: CSSProperties; children: ReactNode }) {
  return (
    <div className="tile " style={{ gridColumn: `span ${col}`, gridRow: `span ${row}`, borderRadius: 28, ...style }}>
      {children}
    </div>
  );
}

export const lblDark: CSSProperties = { color: 'rgba(0,0,0,0.5)' };
export const lblLight: CSSProperties = { color: 'rgba(255,255,255,0.72)' };
export const lblBlue: CSSProperties = { color: 'rgba(10,70,176,0.75)' };
export const ghostTag: CSSProperties = { background: 'transparent', color: '#fff', borderColor: 'rgba(255,255,255,0.4)' };

/** Keyframes propres au brand book (absentes de hubv2.css). */
export const BRAND_KEYFRAMES = '@keyframes stripes { from { background-position: 0 0; } to { background-position: 80px 0; } } @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }';
