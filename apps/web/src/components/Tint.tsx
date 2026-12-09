import type { ReactNode } from 'react';
import type { Brand } from '@/api/types';

/** Couple (fond, premier plan) de rang `i` dans la palette de la marque, en boucle. */
export const tintOf = (brand: Brand, i: number) => brand.tints[i % brand.tints.length];

/** Aplat coloré qui remplit son cadre, avec une icône ou un contenu centré. */
export function Tint({ bg, fg, children }: { bg: string; fg: string; children?: ReactNode }) {
  return (
    <span style={{ width: '100%', height: '100%', background: bg, color: fg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {children}
    </span>
  );
}
