import { ICONS } from '@/lib/icons';
import { KUMBH } from '@/lib/logo';
import type { BrandBook, Identity } from '@/api/types';
import { Ph, PH } from '@/components/Icon';
import { BrandMark } from '@/components/LogoMark';
import { Tile, lblDark, lblLight } from './Tile';

/* Tuiles du système graphique : icônes, motif, photo, usage du logo, codes, hiérarchie, composants, grille, mouvement. */

type Editorial = NonNullable<BrandBook['editorial']>;

export function IconsTile({ tiles }: { tiles: Editorial['iconTiles'] }) {
  return (
    <Tile col={4} row={4} style={{ background: '#fff' }}>
      <span className="lbl" style={lblDark}>Icônes pleines</span>
      <span style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, flex: 1 }}>
        {tiles.map((t, i) => (
          <span key={i}
            style={{ borderRadius: 14, background: t.bg, color: t.fg, display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'transform 200ms var(--ease)' }}
            onMouseOver={(e) => { e.currentTarget.style.transform = 'scale(1.08)'; }}
            onMouseOut={(e) => { e.currentTarget.style.transform = 'none'; }}>
            <Ph d={ICONS[t.icon]} size={28} />
          </span>
        ))}
      </span>
    </Tile>
  );
}

export function PatternTile() {
  return (
    <Tile col={3} row={4} style={{ background: '#0A46B0', color: '#fff', borderColor: '#0A46B0', position: 'relative' }}>
      <span className="lbl" style={lblLight}>Motif</span>
      <span style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(-35deg, transparent 0 14px, rgba(255,255,255,0.9) 14px 22px)', opacity: 0.22 }} />
      <span style={{ position: 'relative', marginTop: 'auto', fontSize: 13, lineHeight: 1.35 }}>Rayures diagonales : fonds, textiles, emballages.</span>
    </Tile>
  );
}

export function PhotosTile({ photos }: { photos: Editorial['photos'] }) {
  return (
    <Tile col={5} row={4} style={{ background: '#fff' }}>
      <span className="lbl" style={lblDark}>Direction photo · à fournir</span>
      <span style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, flex: 1 }}>
        {photos.map((p) => (
          <span key={p.name} style={{ border: '1.5px dashed #BDBDB8', borderRadius: 14, background: 'repeating-linear-gradient(135deg, #F7F7F6 0 12px, #EFEFEE 12px 24px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, color: '#6B6B68', fontSize: 12, textAlign: 'center' }}>
            <Ph d={ICONS.camera} size={22} />
            <strong style={{ color: '#0F0F0F' }}>{p.name}</strong>
            <span className="mono">{p.ratio}</span>
          </span>
        ))}
      </span>
    </Tile>
  );
}

export function LogoUsageTile({ s }: { s: Identity }) {
  return (
    <Tile col={4} row={4} style={{ background: '#fff' }}>
      <span className="lbl" style={lblDark}>Logo · usage</span>
      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1 }}>
        <span style={{ padding: 14, border: '1.5px dashed #9A9A96', borderRadius: 12, position: 'relative' }}>
          <BrandMark s={s} box={46} radius={11} font={28} />
        </span>
      </span>
      <span style={{ fontSize: 12, lineHeight: 1.4, color: 'rgba(0,0,0,0.65)' }}>Zone de protection : la moitié du logo. Taille minimale : 24 px. Ne pas déformer, ni changer les couleurs.</span>
    </Tile>
  );
}

export function CodesTile({ codes }: { codes: Editorial['codes'] }) {
  return (
    <Tile col={4} row={4} style={{ background: '#fff' }}>
      <span className="lbl" style={lblDark}>Couleurs · codes</span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1, justifyContent: 'center' }}>
        {codes.map((c) => (
          <span key={c.hex} style={{ display: 'grid', gridTemplateColumns: '22px 1fr 1fr', gap: 8, alignItems: 'center', fontSize: 12 }}>
            <span style={{ width: 22, height: 22, borderRadius: 6, background: c.hex, border: '1px solid #E8E1CF' }} />
            <span className="mono">{c.hex}</span>
            <span className="mono">{c.rgb}</span>
          </span>
        ))}
      </span>
      <span style={{ fontSize: 12, color: 'rgba(0,0,0,0.55)' }}>Pantone et CMJN : à renseigner.</span>
    </Tile>
  );
}

export function HierarchyTile() {
  return (
    <Tile col={4} row={4} style={{ background: '#0A46B0', color: '#fff', borderColor: '#0A46B0' }}>
      <span className="lbl" style={lblLight}>Hiérarchie</span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: 1, justifyContent: 'center' }}>
        <span style={{ fontFamily: KUMBH, fontSize: 38, fontWeight: 800, lineHeight: 1 }}>Titre 1</span>
        <span style={{ fontFamily: KUMBH, fontSize: 24, fontWeight: 800 }}>Titre 2</span>
        <span style={{ fontFamily: KUMBH, fontSize: 14 }}>Texte courant, simple et direct.</span>
      </span>
    </Tile>
  );
}

export function ComponentsTile() {
  return (
    <Tile col={6} row={3} style={{ background: '#FAF5EA', borderColor: '#E8E1CF' }}>
      <span className="lbl" style={lblDark}>Composants</span>
      <span style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', flex: 1 }}>
        <span style={{ minHeight: 44, padding: '0 22px', borderRadius: 14, background: '#FFC000', color: '#0A46B0', fontWeight: 800, display: 'inline-flex', alignItems: 'center', fontFamily: KUMBH }}>Commander</span>
        <span style={{ minHeight: 44, padding: '0 22px', borderRadius: 14, border: '2px solid #0A46B0', color: '#0A46B0', fontWeight: 800, display: 'inline-flex', alignItems: 'center', fontFamily: KUMBH }}>Voir le menu</span>
        <span style={{ minHeight: 44, padding: '0 16px', borderRadius: 14, background: '#EEF3FB', color: '#0A46B0', display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 14 }}>
          <Ph d={PH.search} size={16} />Rechercher un plat
        </span>
        <span style={{ padding: '4px 12px', borderRadius: 999, background: '#D3EEFC', color: '#0B2A6B', fontSize: 12, fontWeight: 700 }}>Servi</span>
      </span>
    </Tile>
  );
}

export function GridTile() {
  return (
    <Tile col={3} row={3} style={{ background: '#fff' }}>
      <span className="lbl" style={lblDark}>Grille · espacement</span>
      <span style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 4, flex: 1 }}>
        {[0, 1, 2, 3, 4, 5].map((i) => <span key={i} style={{ background: '#D3EEFC', borderRadius: 4 }} />)}
      </span>
      <span style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
        <span style={{ width: 24, height: 24, borderRadius: 6, background: '#0A46B0' }} />
        <span style={{ width: 24, height: 24, borderRadius: 12, background: '#0A46B0', opacity: 0.7 }} />
        <span style={{ width: 24, height: 24, borderRadius: 18, background: '#0A46B0', opacity: 0.45 }} />
        <span style={{ fontSize: 12, color: 'rgba(0,0,0,0.6)' }}>Rayons 6 · 12 · 18</span>
      </span>
    </Tile>
  );
}

export function MotionTile() {
  return (
    <Tile col={3} row={3} style={{ background: '#0B2A6B', color: '#fff', borderColor: '#0B2A6B' }}>
      <span className="lbl" style={lblLight}>Mouvement</span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 14, lineHeight: 1.4, marginTop: 'auto' }}>
        {['Durées de 200 à 300 ms', 'Entrées en fondu et glissé', 'Pas de mouvement inutile'].map((t) => (
          <span key={t} style={{ display: 'flex', gap: 8 }}><Ph d={ICONS.checkSquare} size={16} />{t}</span>
        ))}
      </span>
    </Tile>
  );
}
