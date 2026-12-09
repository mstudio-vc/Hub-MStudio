import { KUMBH, type LogoVersion } from '@/lib/logo';

/** Marque Tajiri (carré arrondi + « T » italique) aux couleurs d'une déclinaison. */
export function LogoMark({ v, box, radius, font }: { v: LogoVersion; box: number; radius: number; font: number }) {
  return (
    <span style={{ width: box, height: box, borderRadius: radius, background: v.mkBg, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transition: 'background 250ms' }}>
      <span style={{ fontFamily: KUMBH, fontWeight: 800, fontStyle: 'italic', fontSize: font, color: v.mkFg, textShadow: `4px 4px 0 ${v.mkSh}`, lineHeight: 1 }}>T</span>
    </span>
  );
}

/** Mot « Tajiri » aux couleurs d'une déclinaison. */
export function LogoWordmark({ v, size }: { v: LogoVersion; size: number }) {
  return <span style={{ fontFamily: KUMBH, fontWeight: 800, fontSize: size, letterSpacing: '-0.02em', color: v.wm }}>Tajiri</span>;
}

/** Monogramme Tajiri de référence (« T » jaune, ombre bleu ciel) ; `bg`/`fg`/`sh` pour une autre déclinaison. */
export function BrandMark({ box, radius, font, shadow = true, bg = '#FFC000', fg = '#0A46B0', sh = '#3F9AF2' }: {
  box: number; radius: number; font: number; shadow?: boolean; bg?: string; fg?: string; sh?: string;
}) {
  return (
    <span style={{ width: box, height: box, borderRadius: radius, background: bg, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxShadow: shadow ? '0 6px 18px rgba(0,0,0,0.18)' : undefined }}>
      <span style={{ fontFamily: KUMBH, fontWeight: 800, fontStyle: 'italic', fontSize: font, color: fg, textShadow: `3px 3px 0 ${sh}`, lineHeight: 1 }}>T</span>
    </span>
  );
}

/** Logo Tajiri complet sur fond de couleur : monogramme + mot en blanc. */
export function BrandLockup({ box, radius, font, word, gap }: { box: number; radius: number; font: number; word: number; gap: number }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap }}>
      <BrandMark box={box} radius={radius} font={font} />
      <span style={{ fontFamily: KUMBH, fontWeight: 800, fontSize: word, color: '#fff', letterSpacing: '-0.02em' }}>Tajiri</span>
    </span>
  );
}
