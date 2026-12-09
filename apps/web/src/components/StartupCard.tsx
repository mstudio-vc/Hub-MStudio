import { Link } from 'react-router-dom';
import { ICONS } from '@/lib/icons';
import type { LogoSpec, Startup } from '@/api/types';
import { Ph } from './Icon';
import { BrandLockup } from './LogoMark';
import { ToolStack } from './ToolLogo';

type Word = Extract<LogoSpec, { kind: 'word' }>;

/** Logo de remplacement : nom de la startup composé dans une police. */
function Wordmark({ text, font, color, size = 30, weight = 800 }: Word) {
  return <span style={{ fontFamily: font, fontWeight: weight, fontSize: size, letterSpacing: '-0.02em', color }}>{text}</span>;
}

/** Logo d'une startup sur sa carte : logo complet, nom composé (avec ou sans icône) ou initiale. */
function StartupLogo({ s }: { s: Startup }) {
  const logo = s.logo;
  switch (logo.kind) {
    case 'lockup':
      return <BrandLockup s={s} box={44} radius={11} font={27} word={31} gap={9} />;
    case 'monogram':
      return <span style={{ width: 64, height: 64, borderRadius: 18, background: logo.tint, color: logo.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 32 }}>{logo.letter}</span>;
    case 'word':
      if (!logo.icon) return <Wordmark {...logo} />;
      return (
        <span style={{ display: 'flex', alignItems: 'center', gap: 8, color: logo.color }}>
          <Ph size={32} d={ICONS[logo.icon]} />
          <Wordmark {...logo} />
        </span>
      );
  }
}

/** Carte d'une startup sur l'accueil du studio. */
export function StartupCard({ s, i, to }: { s: Startup; i: number; to: string }) {
  return (
    <Link className="card rise" style={{ '--i': Math.min(i, 12), padding: 10, display: 'flex', flexDirection: 'column', gap: 10 }} to={to}>
      <span style={{ height: 132, borderRadius: 14, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <StartupLogo s={s} />
      </span>
      <span style={{ padding: '0 4px 2px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <strong style={{ fontSize: 15 }}>{s.name}</strong>
          <ToolStack tools={s.tools} />
        </span>
        <span className="muted" style={{ fontSize: 12 }}>{s.meta}</span>
      </span>
    </Link>
  );
}
