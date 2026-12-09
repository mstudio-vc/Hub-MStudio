import { useState, type ReactNode } from 'react';
import { ICONS } from '@/lib/icons';
import type { BrandBook } from '@/api/types';
import { Ph } from '@/components/Icon';
import { Tile, lblDark } from './Tile';

/* Tuiles d'usage : la marque en situation, messages clés, kit à télécharger. */

const KIT_ITEMS: { label: ReactNode; key: string }[] = [
  { key: 'zip', label: <strong>Tout (ZIP)</strong> },
  { key: 'logos', label: 'Logos · AI, PNG, PDF' },
  { key: 'fonts', label: 'Polices · Kumbh Sans' },
  { key: 'palette', label: 'Palette · codes couleur' },
  { key: 'pdf', label: 'Brand book · PDF' },
];

export function InSituTile({ items }: { items: NonNullable<BrandBook['editorial']>['inSitu'] }) {
  return (
    <Tile col={8} row={4} style={{ background: '#fff' }}>
      <span className="lbl" style={lblDark}>La marque en situation</span>
      <span style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, flex: 1 }}>
        {items.map((s) => (
          <span key={s.name} style={{ borderRadius: 16, background: s.bg, color: s.fg, padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <Ph d={ICONS[s.icon]} size={30} />
            <span>
              <strong style={{ fontSize: 14 }}>{s.name}</strong><br />
              <span style={{ fontSize: 12, opacity: 0.85 }}>{s.desc}</span>
            </span>
          </span>
        ))}
      </span>
    </Tile>
  );
}

export function MessagesTile() {
  return (
    <Tile col={4} row={4} style={{ background: '#FAF5EA', borderColor: '#E8E1CF' }}>
      <span className="lbl" style={lblDark}>Messages clés</span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 15, lineHeight: 1.35, flex: 1, justifyContent: 'center', fontWeight: 600 }}>
        <span>Nous simplifions la gestion de votre restaurant.</span>
        <span>Structurer, moderniser, rendre plus rentable.</span>
        <span>Votre caisse, enfin claire.</span>
      </span>
    </Tile>
  );
}

export function KitTile({ onDownload }: { onDownload: () => void }) {
  const [open, setOpen] = useState(false);
  const pick = () => { setOpen(false); onDownload(); };
  return (
    <Tile col={12} row={2} style={{ background: '#0F0F0F', color: '#fff', borderColor: '#0F0F0F', justifyContent: 'center', overflow: 'visible' }}>
      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
        <span>
          <strong style={{ fontSize: 18 }}>Kit de marque</strong><br />
          <span style={{ fontSize: 13, opacity: 0.75 }}>Les fichiers sources de la marque, regroupés en un seul téléchargement.</span>
        </span>
        <span style={{ position: 'relative' }}>
          <button type="button" className="btn btn-w" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
            <Ph d={ICONS.download} size={16} />Télécharger le kit
          </button>
          {open && (
            <div className="dd" role="menu" style={{ bottom: 'calc(100% + 8px)', top: 'auto', minWidth: 300, color: '#0F0F0F' }}>
              {KIT_ITEMS.map((k) => <button key={k.key} type="button" onClick={pick}>{k.label}</button>)}
            </div>
          )}
        </span>
      </span>
    </Tile>
  );
}
