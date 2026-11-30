import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { Ph } from '@/components/Icon';
import { ToolLogo } from '@/components/ToolLogo';

const AD_ICON = 'M221.87,83.16A104.1,104.1,0,1,1,195.67,49l22.67-22.68a8,8,0,0,1,11.32,11.32L167.6,99.71h0l-37.71,37.71-23.95,23.95a40,40,0,0,0,62-35.67,8,8,0,1,1,16-.9,56,56,0,0,1-95.5,42.79h0a56,56,0,0,1,73.13-84.43L184.3,60.39a87.88,87.88,0,1,0,23.13,29.67,8,8,0,0,1,14.44-6.9Z';
const DOWNLOAD = 'M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z';

const TEMPLATES: { name: string; w: number; h: number }[] = [
  { name: 'Bannière 728×90', w: 250, h: 34 },
  { name: 'Rectangle 300×250', w: 150, h: 125 },
  { name: 'Annonce Meta', w: 150, h: 150 },
  { name: 'Annonce Story', w: 100, h: 178 },
];

export default function P2Mkt1() {
  return (
    <AppShell header={<StartupHeader tab="mkt" back={{ to: paths.P2Mkt, label: 'Marketing' }} />}>
      <Crumbs items={[{ label: 'Marketing', to: paths.P2Mkt }, { label: 'Publicité' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
        <span style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--soft-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ph d={AD_ICON} size={24} /></span>
        <div style={{ flex: '1 1 260px' }}>
          <h1 className="h1" style={{ fontSize: 28 }}>Publicité</h1>
          <p className="muted" style={{ margin: '2px 0 0' }}>Bannières web, annonces Meta et Google</p>
        </div>
      </div>
      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
        {TEMPLATES.map((t, i) => (
          <div key={t.name} className="card tcard rise" style={{ '--i': i + 1 }}>
            <span className="tp">
              <span style={{ width: t.w, height: t.h, maxWidth: '100%', background: '#0A46B0', color: '#fff', borderRadius: 8, padding: 10, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', overflow: 'hidden' }}>
                <span className="tj" style={{ width: 20, height: 20, borderRadius: 6, fontSize: 11 }}>T</span>
                <span className="kum" style={{ fontSize: 11, fontWeight: 800, lineHeight: 1.15 }}>Nous simplifions la gestion</span>
              </span>
            </span>
            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <strong style={{ fontSize: 14 }}>{t.name}</strong>
              <ToolLogo tool="canva" />
            </span>
            <span style={{ display: 'flex', gap: 8 }}>
              <span className="btn btn-p" role="button" style={{ flex: 1, minHeight: 38, padding: '0 10px', fontSize: 13 }}>Dupliquer dans Canva</span>
              <span className="btn btn-o" role="button" style={{ minHeight: 38, padding: '0 12px' }}><Ph d={DOWNLOAD} size={16} /></span>
            </span>
          </div>
        ))}
      </section>
      <p className="muted" style={{ margin: 0, fontSize: 14, maxWidth: 720 }}>« Dupliquer dans Canva » ouvre une copie du modèle dans votre compte Canva. « Télécharger » exporte en PNG ou PDF.</p>
    </AppShell>
  );
}
