import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { Ph } from '@/components/Icon';
import { ToolLogo } from '@/components/ToolLogo';

const SOCIAL_ICON = 'M240,102c0,70-103.79,126.66-108.21,129a8,8,0,0,1-7.58,0C119.79,228.66,16,172,16,102A62.07,62.07,0,0,1,78,40c20.65,0,38.73,8.88,50,23.89C139.27,48.88,157.35,40,178,40A62.07,62.07,0,0,1,240,102Z';
const DOWNLOAD = 'M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z';

const TEMPLATES: { name: string; w: number; h: number }[] = [
  { name: 'Post carré', w: 150, h: 150 },
  { name: 'Story', w: 100, h: 178 },
  { name: 'Carrousel', w: 120, h: 150 },
  { name: 'Couverture LinkedIn', w: 250, h: 62 },
  { name: 'Avatar', w: 110, h: 110 },
];

export default function P2MktSocial() {
  return (
    <AppShell header={<StartupHeader tab="mkt" back={{ to: paths.P2Mkt, label: 'Marketing' }} />}>
      <Crumbs items={[{ label: 'Marketing', to: paths.P2Mkt }, { label: 'Réseaux sociaux' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
        <span style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--soft-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ph d={SOCIAL_ICON} size={24} /></span>
        <div style={{ flex: '1 1 260px' }}>
          <h1 className="h1" style={{ fontSize: 28 }}>Réseaux sociaux</h1>
          <p className="muted" style={{ margin: '2px 0 0' }}>Posts, stories, carrousels, couvertures</p>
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
