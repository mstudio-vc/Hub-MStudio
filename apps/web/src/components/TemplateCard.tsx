import { ICONS } from '@/lib/icons';
import type { Identity, Template } from '@/api/types';
import { Ph } from './Icon';
import { ToolLogo } from './ToolLogo';

/** Carte d'un modèle Canva (`.card.tcard`) : vignette au format du modèle et aux couleurs de la startup, nom, actions. */
export function TemplateCard({ s, t, i, downloadLabelled }: {
  s: Identity;
  t: Template;
  /** Rang dans la grille (délai d'animation `--i`). */
  i: number;
  /** Ajoute `title` / `aria-label` « Télécharger » au bouton icône. */
  downloadLabelled?: boolean;
}) {
  const label = downloadLabelled ? { title: 'Télécharger', 'aria-label': 'Télécharger' } : {};
  return (
    <div className="card tcard rise" style={{ '--i': i }}>
      <span className="tp">
        <span style={{ width: t.w, height: t.h, maxWidth: '100%', background: s.brand.primary, color: s.brand.onPrimary, borderRadius: 8, padding: 10, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', overflow: 'hidden' }}>
          <span className="tj" style={{ width: 20, height: 20, borderRadius: 6, fontSize: 11, ...s.brand.mark }}>{s.initial}</span>
          <span className="kum" style={{ fontSize: 11, fontWeight: 800, lineHeight: 1.15 }}>{s.brand.tagline}</span>
        </span>
      </span>
      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <strong style={{ fontSize: 14 }}>{t.name}</strong>
        <ToolLogo tool="canva" />
      </span>
      <span style={{ display: 'flex', gap: 8 }}>
        <span className="btn btn-p" role="button" style={{ flex: 1, minHeight: 38, padding: '0 10px', fontSize: 13 }}>Dupliquer dans Canva</span>
        <span className="btn btn-o" role="button" {...label} style={{ minHeight: 38, padding: '0 12px' }}><Ph d={ICONS.download} size={16} /></span>
      </span>
    </div>
  );
}
