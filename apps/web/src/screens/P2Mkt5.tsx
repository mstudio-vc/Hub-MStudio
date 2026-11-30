import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { Ph } from '@/components/Icon';
import { ToolLogo } from '@/components/ToolLogo';

type Template = { name: string; w: number; h: number };

const ICON = 'M232,104a8,8,0,0,0,8-8V64a16,16,0,0,0-16-16H32A16,16,0,0,0,16,64V96a8,8,0,0,0,8,8,24,24,0,0,1,0,48,8,8,0,0,0-8,8v32a16,16,0,0,0,16,16H224a16,16,0,0,0,16-16V160a8,8,0,0,0-8-8,24,24,0,0,1,0-48ZM32,167.2a40,40,0,0,0,0-78.4V64H88V192H32Z';
const DOWNLOAD = 'M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0Zm-101.66,5.66a8,8,0,0,0,11.32,0l40-40A8,8,0,0,0,168,96H136V32a8,8,0,0,0-16,0V96H88a8,8,0,0,0-5.66,13.66Z';

const TEMPLATES: Template[] = [
  { name: 'Badge', w: 110, h: 150 },
  { name: 'Invitation', w: 130, h: 170 },
  { name: 'Roll-up', w: 70, h: 165 },
  { name: 'T-shirt', w: 150, h: 150 },
  { name: 'Casquette', w: 150, h: 110 },
];

function TemplateCard({ t, i }: { t: Template; i: number }) {
  return (
    <div className="card tcard rise" style={{ '--i': i + 1 }}>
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
        <span className="btn btn-o" role="button" title="Télécharger" aria-label="Télécharger" style={{ minHeight: 38, padding: '0 12px' }}><Ph d={DOWNLOAD} size={16} /></span>
      </span>
    </div>
  );
}

export default function P2Mkt5() {
  return (
    <AppShell header={<StartupHeader tab="mkt" back={{ to: paths.P2Mkt, label: 'Marketing' }} />}>
      <Crumbs items={[{ label: 'Marketing', to: paths.P2Mkt }, { label: 'Événementiel' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
        <span style={{ width: 44, height: 44, borderRadius: 12, background: 'var(--soft-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Ph d={ICON} size={24} /></span>
        <div style={{ flex: '1 1 260px' }}>
          <h1 className="h1" style={{ fontSize: 28 }}>Événementiel</h1>
          <p className="muted" style={{ margin: '2px 0 0' }}>Stands, badges, invitations, goodies, textile</p>
        </div>
      </div>
      <section className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
        {TEMPLATES.map((t, i) => <TemplateCard key={t.name} t={t} i={i} />)}
      </section>
      <p className="muted" style={{ margin: 0, fontSize: 14, maxWidth: 720 }}>« Dupliquer dans Canva » ouvre une copie du modèle dans votre compte Canva. « Télécharger » exporte en PNG ou PDF.</p>
    </AppShell>
  );
}
