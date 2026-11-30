import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell, StartupHeader, Crumbs } from '@/components/Shell';
import { ChevronRight, Ph } from '@/components/Icon';

const FILE_TEXT = 'M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,176H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm-8-56V44l44,44Z';

const prevStyle = { background: '#fff', border: '1px solid var(--line)', overflow: 'hidden' } as const;
const infStyle = { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 } as const;

function Info({ name, count }: { name: string; count: string }) {
  return (
    <span className="inf" style={infStyle}>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <strong style={{ fontSize: 15 }}>{name}</strong>
        <span className="muted" style={{ fontSize: 13 }}>{count}</span>
      </span>
      <span className="chev" style={{ marginLeft: 0 }}><ChevronRight size={18} /></span>
    </span>
  );
}

export default function P2AssFonts() {
  return (
    <AppShell header={<StartupHeader tab="assets" back={{ to: paths.P2Assets, label: 'Assets' }} />}>
      <Crumbs items={[{ label: 'Assets', to: paths.P2Assets }, { label: 'Typographies' }]} />
      <div className="rise" style={{ '--i': 0, display: 'flex', flexDirection: 'column', gap: 4 }}>
        <h1 className="h1" style={{ fontSize: 28 }}>Typographies</h1>
        <p className="muted" style={{ margin: 0 }}>2 sous-dossiers</p>
      </div>
      <section className="vgrid" aria-label="Typographies" style={{ paddingTop: 8 }}>
        <Link className="card it fo" style={{ '--i': 0 }} to={paths.P2AssFontsD}>
          <span className="prev" style={prevStyle}>
            <span style={{ fontFamily: 'Kumbh Sans, sans-serif', fontWeight: 800, fontSize: 44, color: '#0A46B0' }}>Aa</span>
          </span>
          <Info name="Kumbh Sans" count="3 versions" />
        </Link>
        <div className="card it fo" style={{ '--i': 1, opacity: 0.85 }}>
          <span className="prev" style={prevStyle}>
            <span style={{ width: '100%', height: '100%', background: '#F2F2F0', color: '#0F0F0F', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Ph d={FILE_TEXT} size={34} />
            </span>
          </span>
          <Info name="Licences" count="2 versions" />
        </div>
      </section>
    </AppShell>
  );
}
