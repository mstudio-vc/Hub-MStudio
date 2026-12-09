import { ICONS } from '@/lib/icons';
import type { Brand, Identity, Visual } from '@/api/types';
import { Ph } from './Icon';
import { LogoThumb } from './LogoMark';
import { Tint } from './Tint';

const NEUTRAL = { bg: '#F2F2F0', fg: '#0F0F0F' };
const fill = { width: '100%', height: '100%' } as const;

/** Page de document schématique, aux couleurs de la marque (`large` : dans la visionneuse). */
function DocPage({ brand, large }: { brand: Brand; large?: boolean }) {
  const d = large
    ? { w: 260, h: 340, r: 10, shadow: '0 16px 40px rgba(0,0,0,0.14)', pad: 24, gap: 10, head: 80, block: 8, line: 10, lineR: 5, foot: 70 }
    : { w: 170, h: 220, r: 8, shadow: '0 8px 20px rgba(0,0,0,0.12)', pad: 14, gap: 8, head: 52, block: 6, line: 8, lineR: 4, foot: 48 };
  return (
    <span style={{ width: d.w, height: d.h, background: '#fff', borderRadius: d.r, boxShadow: d.shadow, padding: d.pad, display: 'flex', flexDirection: 'column', gap: d.gap }}>
      <span style={{ height: d.head, borderRadius: d.block, background: brand.primary }} />
      <span style={{ height: d.line, width: '80%', borderRadius: d.lineR, background: '#E8E1CF' }} />
      <span style={{ height: d.line, width: '60%', borderRadius: d.lineR, background: '#E8E1CF' }} />
      <span style={{ height: d.foot, borderRadius: d.block, background: brand.soft }} />
    </span>
  );
}

/** Aperçu d'un dossier sur sa carte (`FolderCard`). `tint` = couple (fond, premier plan) de son rang. */
export function FolderCover({ s, visual, tint: [bg, fg] }: { s: Identity; visual: Visual; tint: [string, string] }) {
  switch (visual.type) {
    case 'icon': return <Tint bg={bg} fg={fg}><Ph d={ICONS[visual.icon]} size={34} /></Tint>;
    case 'neutral': return <Tint bg={NEUTRAL.bg} fg={NEUTRAL.fg}><Ph d={ICONS[visual.icon]} size={34} /></Tint>;
    case 'css': return <span style={{ ...fill, background: visual.background }} />;
    case 'font': return <span style={{ fontFamily: visual.family, fontWeight: 800, fontSize: 44, color: s.brand.primary }}>Aa</span>;
    case 'doc': return <Tint bg={bg} fg={fg}><Ph d={ICONS.fileText} size={34} /></Tint>;
    case 'logo': return <LogoThumb s={s} layout={visual.layout} />;
  }
}

/** Vignette d'un élément dans la grille de son dossier (contenu d'une `VersionCard` non aplatie). */
export function ItemThumb({ s, visual, tint: [bg, fg], icon }: { s: Identity; visual: Visual; tint: [string, string]; icon: number }) {
  switch (visual.type) {
    case 'icon': return <Tint bg={bg} fg={fg}><Ph d={ICONS[visual.icon]} size={icon} /></Tint>;
    case 'neutral': return <Tint bg={NEUTRAL.bg} fg={NEUTRAL.fg}><Ph d={ICONS[visual.icon]} size={icon} /></Tint>;
    case 'css': return <span style={{ ...fill, background: visual.background }} />;
    case 'font':
      return <span style={{ ...fill, background: s.brand.soft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: visual.family, fontWeight: visual.weight, fontStyle: visual.italic ? 'italic' : 'normal', fontSize: 64, color: s.brand.primary }}>Aa</span>;
    case 'doc':
      return <span style={{ ...fill, background: NEUTRAL.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><DocPage brand={s.brand} /></span>;
    case 'logo': return <LogoThumb s={s} layout={visual.layout} />;
  }
}

/** Grand aperçu d'un élément dans la visionneuse, posé sur l'aplat de couleur de son rang. */
export function ItemPreview({ s, visual, icon }: { s: Identity; visual: Visual; icon: number }) {
  switch (visual.type) {
    case 'icon':
    case 'neutral': return <Ph d={ICONS[visual.icon]} size={icon} />;
    case 'css': return <span style={{ ...fill, background: visual.viewBackground, display: 'block' }} />;
    case 'font': return <span style={{ fontFamily: visual.family, fontWeight: 800, fontSize: 220, lineHeight: 1 }}>Aa</span>;
    case 'doc': return <DocPage brand={s.brand} large />;
    case 'logo': return <LogoThumb s={s} layout={visual.layout} />;
  }
}
