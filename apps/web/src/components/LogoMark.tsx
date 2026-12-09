import type { Identity, LogoLayout, LogoVersion } from '@/api/types';

/** Marque d'une startup (carré arrondi + initiale en italique) aux couleurs d'une déclinaison. */
export function LogoMark({ s, v, box, radius, font }: { s: Identity; v: LogoVersion; box: number; radius: number; font: number }) {
  return (
    <span style={{ width: box, height: box, borderRadius: radius, background: v.mkBg, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transition: 'background 250ms' }}>
      <span style={{ fontFamily: s.brand.font, fontWeight: 800, fontStyle: 'italic', fontSize: font, color: v.mkFg, textShadow: `4px 4px 0 ${v.mkSh}`, lineHeight: 1 }}>{s.initial}</span>
    </span>
  );
}

/** Nom de la startup aux couleurs d'une déclinaison. */
export function LogoWordmark({ s, v, size }: { s: Identity; v: LogoVersion; size: number }) {
  return <span style={{ fontFamily: s.brand.font, fontWeight: 800, fontSize: size, letterSpacing: '-0.02em', color: v.wm }}>{s.name}</span>;
}

/** Grand aperçu d'un logo, selon sa composition. */
export function LogoLarge({ s, v, layout }: { s: Identity; v: LogoVersion; layout: LogoLayout }) {
  switch (layout) {
    case 'horizontal':
      return (
        <span style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <LogoMark s={s} v={v} box={92} radius={26} font={52} />
          <LogoWordmark s={s} v={v} size={72} />
        </span>
      );
    case 'vertical':
      return (
        <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          <LogoMark s={s} v={v} box={110} radius={30} font={62} />
          <LogoWordmark s={s} v={v} size={60} />
        </span>
      );
    default:
      return <LogoMark s={s} v={v} box={150} radius={40} font={84} />;
  }
}

/** Vignette d'un logo sur sa carte de dossier. */
export function LogoThumb({ s, layout }: { s: Identity; layout: LogoLayout }) {
  const b = s.brand;
  const mark = (box: number, radius: number, font: number) => (
    <span style={{ width: box, height: box, borderRadius: radius, background: b.accent, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: b.font, fontWeight: 800, fontStyle: 'italic', fontSize: font, color: b.primary }}>{s.initial}</span>
  );
  const word = (size: number) => <span style={{ fontFamily: b.font, fontWeight: 800, fontSize: size, color: b.primary }}>{s.name}</span>;
  switch (layout) {
    case 'principal':
      return <span style={{ width: 64, height: 64, borderRadius: 18, background: b.accent, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: b.font, fontWeight: 800, fontStyle: 'italic', fontSize: 36, color: b.primary, textShadow: `3px 3px 0 ${b.shadow}` }}>{s.initial}</span>;
    case 'horizontal':
      return <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>{mark(40, 11, 22)}{word(30)}</span>;
    case 'vertical':
      return <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>{mark(44, 12, 24)}{word(22)}</span>;
    case 'icone':
      return <span style={{ width: 64, height: 64, borderRadius: 18, background: b.primary, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: b.font, fontWeight: 800, fontStyle: 'italic', fontSize: 36, color: b.accent }}>{s.initial}</span>;
  }
}

/** Monogramme de référence de la marque ; `colors` pour une autre déclinaison. */
export function BrandMark({ s, box, radius, font, shadow = true, colors }: {
  s: Identity; box: number; radius: number; font: number; shadow?: boolean; colors?: { bg: string; fg: string; sh: string };
}) {
  const c = colors ?? { bg: s.brand.accent, fg: s.brand.primary, sh: s.brand.shadow };
  return (
    <span style={{ width: box, height: box, borderRadius: radius, background: c.bg, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', boxShadow: shadow ? '0 6px 18px rgba(0,0,0,0.18)' : undefined }}>
      <span style={{ fontFamily: s.brand.font, fontWeight: 800, fontStyle: 'italic', fontSize: font, color: c.fg, textShadow: `3px 3px 0 ${c.sh}`, lineHeight: 1 }}>{s.initial}</span>
    </span>
  );
}

/** Logo complet sur fond de couleur principale : monogramme + nom. */
export function BrandLockup({ s, box, radius, font, word, gap }: { s: Identity; box: number; radius: number; font: number; word: number; gap: number }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap }}>
      <BrandMark s={s} box={box} radius={radius} font={font} />
      <span style={{ fontFamily: s.brand.font, fontWeight: 800, fontSize: word, color: s.brand.onPrimary, letterSpacing: '-0.02em' }}>{s.name}</span>
    </span>
  );
}
