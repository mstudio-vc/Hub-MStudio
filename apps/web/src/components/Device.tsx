import type { CSSProperties, ReactNode } from 'react';
import type { Brand } from '@/api/types';

/** Écran d'application miniature (`.dev`) surmonté de son nom. */
export function Device({ name, width, height, radius, children }: { name: string; width: number; height: number; radius: number; children: ReactNode }) {
  return (
    <span style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span style={{ fontSize: 12, fontWeight: 600, color: '#4A4A48' }}>{name}</span>
      <span className="dev" style={{ width, height, borderRadius: radius, boxShadow: '0 10px 26px rgba(0,0,0,0.1)' }}>
        {children}
      </span>
    </span>
  );
}

/** Fond pointillé de la toile sur laquelle sont posés les écrans d'une application. */
export const DOT_GRID = { backgroundColor: '#F2F2F0', backgroundImage: 'radial-gradient(#D2D2CE 1px, transparent 1px)', backgroundSize: '22px 22px' } as const;

/** Écrans d'une application mobile ; `tall` ajoute un bloc de contenu. */
export const APP_SCREENS: { name: string; tall: boolean }[] = [
  { name: 'Connexion', tall: false },
  { name: 'Accueil', tall: true },
  { name: 'Commandes', tall: false },
  { name: 'Stock', tall: true },
  { name: 'Profil', tall: false },
];

const BLOCK: CSSProperties = { borderRadius: 7, background: '#fff', border: '1px solid #E8E1CF', display: 'block' };

/** Cotes des deux tailles de téléphone de la maquette (détail d'application / vue Claude). */
const PHONE = {
  regular: { width: 168, height: 336, radius: 26, bar: 32, barRadius: '16px 16px 0 0', pad: 10, gap: 7, cta: 28, ctaRadius: 9, foot: 26 },
  compact: { width: 150, height: 300, radius: 24, bar: 30, barRadius: '14px 14px 0 0', pad: 9, gap: 6, cta: 24, ctaRadius: 8, foot: 22 },
} as const;

/** Écran de téléphone schématique, aux couleurs de la marque. */
export function AppPhone({ brand, name, tall, compact }: { brand: Brand; name: string; tall: boolean; compact?: boolean }) {
  const p = compact ? PHONE.compact : PHONE.regular;
  return (
    <Device name={name} width={p.width} height={p.height} radius={p.radius}>
      <span style={{ display: 'flex', alignItems: 'center', minHeight: p.bar, padding: '0 10px', background: brand.primary, color: brand.onPrimary, borderRadius: p.barRadius, fontSize: 11, fontWeight: 800 }}>{name}</span>
      <span style={{ flex: 1, padding: p.pad, display: 'flex', flexDirection: 'column', gap: p.gap, background: brand.soft }}>
        <span style={{ ...BLOCK, height: 44, width: '100%' }} />
        <span style={{ ...BLOCK, height: 12, width: '70%' }} />
        <span style={{ ...BLOCK, height: 12, width: '90%' }} />
        {tall && <span style={{ ...BLOCK, height: 52, width: '100%' }} />}
        <span style={{ marginTop: 'auto', minHeight: p.cta, borderRadius: p.ctaRadius, background: brand.accent, display: 'block' }} />
      </span>
      <span style={{ minHeight: p.foot, background: '#fff', borderTop: '1px solid #E8E1CF', display: 'block' }} />
    </Device>
  );
}
