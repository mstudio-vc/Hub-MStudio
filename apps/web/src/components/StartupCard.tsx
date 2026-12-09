import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ToolStack, type Tool } from './ToolLogo';

export type Startup = { name: string; bg: string; meta: string; tools: Tool[]; logo: ReactNode; to?: string };

/** Logo de remplacement : nom de la startup composé dans une police. */
export function Wordmark({ text, font, color, size = 30, weight = 800 }: { text: string; font: string; color: string; size?: number; weight?: number }) {
  return <span style={{ fontFamily: font, fontWeight: weight, fontSize: size, letterSpacing: '-0.02em', color }}>{text}</span>;
}

/** Logo de remplacement : initiale dans un carré teinté. */
export function Monogram({ letter, color, tint }: { letter: string; color: string; tint: string }) {
  return <span style={{ width: 64, height: 64, borderRadius: 18, background: tint, color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Sora', sans-serif", fontWeight: 800, fontSize: 32 }}>{letter}</span>;
}

/** Carte d'une startup sur l'accueil du studio. Sans `to`, la carte n'est pas cliquable. */
export function StartupCard({ s, i }: { s: Startup; i: number }) {
  const style = { '--i': Math.min(i, 12), padding: 10, display: 'flex', flexDirection: 'column', gap: 10 } as const;
  const inner = (
    <>
      <span style={{ height: 132, borderRadius: 14, background: s.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{s.logo}</span>
      <span style={{ padding: '0 4px 2px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <strong style={{ fontSize: 15 }}>{s.name}</strong>
          <ToolStack tools={s.tools} />
        </span>
        <span className="muted" style={{ fontSize: 12 }}>{s.meta}</span>
      </span>
    </>
  );
  return s.to
    ? <Link className="card rise" style={style} to={s.to}>{inner}</Link>
    : <div className="card rise" style={style}>{inner}</div>;
}
