import type { ReactNode } from 'react';

/** Aplat coloré qui remplit son cadre, avec une icône ou un contenu centré. */
export function Tint({ bg, fg, children }: { bg: string; fg: string; children?: ReactNode }) {
  return (
    <span style={{ width: '100%', height: '100%', background: bg, color: fg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {children}
    </span>
  );
}
