import { useState, type CSSProperties, type ReactNode } from 'react';
import { useTo } from '@/lib/nav';
import { useApp, useStartup } from '@/api/startups';
import type { AppKind, Brand } from '@/api/types';
import { ICONS } from '@/lib/icons';
import { StartupPage } from '@/layouts/StartupPage';
import { Ph } from '@/components/Icon';
import { ToolLogo } from '@/components/ToolLogo';
import { Toast } from '@/components/Toast';
import { DOT_GRID } from '@/components/Device';

/** Toile pointillée sur laquelle sont posés les écrans de l'application. */
const CANVAS: CSSProperties = { height: 520, position: 'relative', ...DOT_GRID, padding: '34px 40px', display: 'flex', gap: 32, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' };

/**
 * Page de détail d'une application : titre, menu Télécharger, lien Claude, aperçu des écrans.
 * `kind` désigne l'application par défaut de ce type ; `children` dessine ses écrans aux couleurs de la marque.
 */
export function AppDetailPage({ kind, children }: { kind: AppKind; children: (brand: Brand) => ReactNode }) {
  const to = useTo();
  const { brand } = useStartup();
  const { title, claudeUrl } = useApp(kind);
  const [toast, setToast] = useState('');
  const [menuDl, setMenuDl] = useState(false);
  const pick = (m: string) => { setToast(m); setMenuDl(false); };
  return (
    <StartupPage
      tab="apps"
      back={{ to: to('P2Apps'), label: 'Applications' }}
      crumbs={[{ label: 'Applications', to: to('P2Apps') }, { label: title }]}
    >
      <div className="rise" style={{ '--i': 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 6 }}>
          <h1 className="h1" style={{ fontSize: 24 }}>{title}</h1>
          <ToolLogo tool="claude" />
        </span>
        <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ position: 'relative' }}>
            <button type="button" className="btn btn-o" aria-expanded={menuDl} onClick={() => setMenuDl(!menuDl)}><Ph d={ICONS.download} size={16} />Télécharger</button>
            {menuDl && (
              <div className="dd" role="menu">
                <button type="button" onClick={() => pick('Téléchargement du code source lancé.')}>Code source (zip)</button>
                <button type="button" onClick={() => pick('Téléchargement de tous les écrans lancé.')}>Tous les écrans (PNG)</button>
              </div>
            )}
          </span>
          <a className="btn btn-p" href={claudeUrl} target="_blank" rel="noopener" title="S’ouvre dans un nouvel onglet, chez Claude"><Ph d={ICONS.external} size={16} />Ouvrir dans Claude</a>
        </span>
      </div>
      <Toast bordered>{toast}</Toast>
      <section className="rise" style={{ '--i': 1 }} aria-label="Aperçu de l’artefact">
        <div className="frame" style={{ boxShadow: '0 16px 48px rgba(0,0,0,0.1)' }}>
          <div style={CANVAS}>{children(brand)}</div>
        </div>
      </section>
    </StartupPage>
  );
}
