import { useState, type CSSProperties, type ReactNode } from 'react';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { Ph } from '@/components/Icon';
import { ToolLogo } from '@/components/ToolLogo';

const DL = 'M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z';
const EXT = 'M192,136v72a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V80A16,16,0,0,1,48,64h72a8,8,0,0,1,0,16H48V208H176V136a8,8,0,0,1,16,0Zm32-96a8,8,0,0,0-8-8H152a8,8,0,0,0-5.66,13.66L172.69,72l-42.35,42.34a8,8,0,0,0,11.32,11.32L184,83.31l26.34,26.35A8,8,0,0,0,224,104Z';

const CANVAS: CSSProperties = { height: 520, position: 'relative', backgroundColor: '#F2F2F0', backgroundImage: 'radial-gradient(#D2D2CE 1px, transparent 1px)', backgroundSize: '22px 22px', padding: '34px 40px', display: 'flex', gap: 32, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' };
const LABEL: CSSProperties = { fontSize: 12, fontWeight: 600, color: '#4A4A48' };

/** Page de détail d'une application (en-tête, menu Télécharger, toast, aperçu). */
function AppDetail({ title, claudeUrl, children }: { title: string; claudeUrl: string; children: ReactNode }) {
  const [toast, setToast] = useState('');
  const [menuDl, setMenuDl] = useState(false);
  const pick = (m: string) => { setToast(m); setMenuDl(false); };
  return (
    <AppShell header={<StartupHeader tab="apps" back={{ to: paths.P2Apps, label: 'Applications' }} />}>
      <Crumbs items={[{ label: 'Applications', to: paths.P2Apps }, { label: title }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 10, marginLeft: 6 }}>
          <h1 className="h1" style={{ fontSize: 24 }}>{title}</h1>
          <ToolLogo tool="claude" />
        </span>
        <span style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ position: 'relative' }}>
            <button type="button" className="btn btn-o" aria-expanded={menuDl} onClick={() => setMenuDl(!menuDl)}><Ph d={DL} size={16} />Télécharger</button>
            {menuDl && (
              <div className="dd" role="menu">
                <button type="button" onClick={() => pick('Téléchargement du code source lancé.')}>Code source (zip)</button>
                <button type="button" onClick={() => pick('Téléchargement de tous les écrans lancé.')}>Tous les écrans (PNG)</button>
              </div>
            )}
          </span>
          <a className="btn btn-p" href={claudeUrl} target="_blank" rel="noopener" title="S’ouvre dans un nouvel onglet, chez Claude"><Ph d={EXT} size={16} />Ouvrir dans Claude</a>
        </span>
      </div>
      {toast !== '' && (
        <p className="pop" role="status" style={{ margin: 0, padding: '12px 16px', borderRadius: 12, background: 'var(--soft)', border: '1px solid var(--line-2)' }}>{toast}</p>
      )}
      <section className="rise" style={{ '--i': 1 }} aria-label="Aperçu de l’artefact">
        <div className="frame" style={{ boxShadow: '0 16px 48px rgba(0,0,0,0.1)' }}>
          <div style={CANVAS}>{children}</div>
        </div>
      </section>
    </AppShell>
  );
}

const SCREENS: { name: string; bg: string }[] = [
  { name: 'Accueil', bg: '#0A46B0' },
  { name: 'Fonctionnalités', bg: '#FAF5EA' },
  { name: 'Contact', bg: '#FFC000' },
];

function Page({ name, bg }: { name: string; bg: string }) {
  return (
    <span style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span style={LABEL}>{name}</span>
      <span className="dev" style={{ width: 300, height: 230, borderRadius: 8, boxShadow: '0 10px 26px rgba(0,0,0,0.1)' }}>
        <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 22, padding: '0 12px', borderBottom: '1px solid #E8E1CF' }}>
          <span style={{ width: 40, height: 8, borderRadius: 4, background: '#0A46B0' }} />
          <span style={{ width: 70, height: 8, borderRadius: 4, background: '#E8E1CF' }} />
        </span>
        <span style={{ flex: 1, background: bg, padding: 14, display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'center' }}>
          <span style={{ height: 16, width: '70%', borderRadius: 6, background: 'rgba(255,255,255,0.8)' }} />
          <span style={{ height: 10, width: '50%', borderRadius: 5, background: 'rgba(255,255,255,0.5)' }} />
          <span style={{ marginTop: 8, height: 22, width: 90, borderRadius: 11, background: '#FFC000' }} />
        </span>
      </span>
    </span>
  );
}

export default function P2AppSite() {
  return (
    <AppDetail title="Site web" claudeUrl="https://claude.ai/artifact/GgrtgTLXm7R7aL2rWS7VqU">
      {SCREENS.map((s) => <Page key={s.name} name={s.name} bg={s.bg} />)}
    </AppDetail>
  );
}
