import type { CSSProperties } from 'react';
import { BRAND_PATHS } from '@/lib/brandPaths';

export type Tool = 'drive' | 'canva' | 'figma' | 'claude' | 'illustrator';

export const TOOL_NAMES: Record<Tool, string> = {
  drive: 'Google Drive',
  canva: 'Canva',
  figma: 'Figma',
  claude: 'Claude',
  illustrator: 'Adobe Illustrator',
};

/**
 * Logo d'un outil, en SVG (remplace les images /_blob/… de la maquette).
 * Correspondance des blobs de la maquette :
 *   e33007d8… → drive · 26c18bb6… → canva · 79ac9ab3… → figma
 *   90d82047… → claude · a0f87834… → illustrator
 */
export function ToolIcon({ tool, size, style }: { tool: Tool; size?: number; style?: CSSProperties }) {
  const s = size ? { width: size, height: size, ...style } : style;
  switch (tool) {
    case 'drive':
      return <svg viewBox="0 0 24 24" style={s} role="img" aria-label={TOOL_NAMES.drive}><path fill="#1FA463" d={BRAND_PATHS.drive} /></svg>;
    case 'figma':
      return <svg viewBox="0 0 24 24" style={s} role="img" aria-label={TOOL_NAMES.figma}><path fill="#F24E1E" d={BRAND_PATHS.figma} /></svg>;
    case 'claude':
      return <svg viewBox="0 0 24 24" style={s} role="img" aria-label={TOOL_NAMES.claude}><path fill="#D97757" d={BRAND_PATHS.claude} /></svg>;
    case 'canva':
      return (
        <svg viewBox="0 0 24 24" style={s} role="img" aria-label={TOOL_NAMES.canva}>
          <defs><linearGradient id="cv-g" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#00C4CC" /><stop offset="1" stopColor="#7D2AE8" /></linearGradient></defs>
          <circle cx="12" cy="12" r="12" fill="url(#cv-g)" />
          <path d="M15.6 14.9c-.9 1.2-2.2 2-3.6 2-2.3 0-3.7-2-3.4-4.6.4-3.2 2.6-5.3 4.6-5.3 1.2 0 1.8.8 1.6 1.9-.1.7-.8 1.2-1.2 1.2-.3 0-.3-.2-.2-.6.2-.8 0-1.4-.5-1.4-1.1 0-2.6 2-2.9 4.1-.2 1.6.5 2.9 1.8 2.9 1 0 1.9-.6 2.9-1.6.4-.4.9.2.9.4z" fill="#fff" />
        </svg>
      );
    case 'illustrator':
      return (
        <svg viewBox="0 0 24 24" style={s} role="img" aria-label={TOOL_NAMES.illustrator}>
          <rect width="24" height="24" rx="5" fill="#330000" />
          <text x="12" y="16.5" textAnchor="middle" fontFamily="Inter, Arial, sans-serif" fontWeight="700" fontSize="11" fill="#FF9A00">Ai</text>
        </svg>
      );
  }
}

/** Pastille `.lgt` contenant le logo. */
export function ToolLogo({ tool, style, iconSize }: { tool: Tool; style?: CSSProperties; iconSize?: number }) {
  return (
    <span className="lgt" title={TOOL_NAMES[tool]} style={style}>
      <ToolIcon tool={tool} size={iconSize} />
    </span>
  );
}

/** Pile de logos `.stack`. */
export function ToolStack({ tools }: { tools: Tool[] }) {
  return (
    <span className="stack">
      {tools.map((t) => <ToolLogo key={t} tool={t} />)}
    </span>
  );
}
