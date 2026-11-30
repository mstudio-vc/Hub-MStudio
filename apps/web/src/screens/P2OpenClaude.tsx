import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { ChevronLeft, Ph } from '@/components/Icon';
import { ToolLogo } from '@/components/ToolLogo';

const SEND = 'M231.4,44.34s0,.1,0,.15l-58.2,191.94a15.88,15.88,0,0,1-14,11.51q-.69.06-1.38.06a15.86,15.86,0,0,1-14.42-9.15L107,164.15a4,4,0,0,1,.77-4.58l57.92-57.92a8,8,0,0,0-11.31-11.31L96.43,148.26a4,4,0,0,1-4.58.77L17.08,112.64a16,16,0,0,1,2.49-29.8l191.94-58.2.15,0A16,16,0,0,1,231.4,44.34Z';

const SCREENS: { name: string; tall: boolean }[] = [
  { name: 'Connexion', tall: false },
  { name: 'Accueil', tall: true },
  { name: 'Commandes', tall: false },
  { name: 'Stock', tall: true },
  { name: 'Profil', tall: false },
];

const BLOCK: CSSProperties = { borderRadius: 7, background: '#fff', border: '1px solid #E8E1CF', display: 'block' };

function Phone({ name, tall }: { name: string; tall: boolean }) {
  return (
    <span style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span style={{ fontSize: 12, fontWeight: 600, color: '#4A4A48' }}>{name}</span>
      <span className="dev" style={{ width: 150, height: 300, borderRadius: 24, boxShadow: '0 10px 26px rgba(0,0,0,0.1)' }}>
        <span style={{ display: 'flex', alignItems: 'center', minHeight: 30, padding: '0 10px', background: '#0A46B0', color: '#fff', borderRadius: '14px 14px 0 0', fontSize: 11, fontWeight: 800 }}>{name}</span>
        <span style={{ flex: 1, padding: 9, display: 'flex', flexDirection: 'column', gap: 6, background: '#FAF5EA' }}>
          <span style={{ ...BLOCK, height: 44, width: '100%' }} />
          <span style={{ ...BLOCK, height: 12, width: '70%' }} />
          <span style={{ ...BLOCK, height: 12, width: '90%' }} />
          {tall && <span style={{ ...BLOCK, height: 52, width: '100%' }} />}
          <span style={{ marginTop: 'auto', minHeight: 24, borderRadius: 8, background: '#FFC000', display: 'block' }} />
        </span>
        <span style={{ minHeight: 22, background: '#fff', borderTop: '1px solid #E8E1CF', display: 'block' }} />
      </span>
    </span>
  );
}

export default function P2OpenClaude() {
  return (
    <div className="app" style={{ flexDirection: 'column', minHeight: '100vh', background: '#E9E9E7' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, padding: '10px 16px 0', background: '#D9D9D6' }}>
        <Link to={paths.P2App} style={{ padding: '8px 16px', borderRadius: '10px 10px 0 0', fontSize: 13, color: '#4A4A48' }}>Hub M Studio</Link>
        <span style={{ padding: '8px 16px', borderRadius: '10px 10px 0 0', background: '#fff', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
          <ToolLogo tool="claude" />Application Tajiri · Claude
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 16px', background: '#fff', borderBottom: '1px solid var(--line)' }}>
        <Link className="backic" to={paths.P2App} aria-label="Retour au hub" title="Retour au hub"><ChevronLeft /></Link>
        <span className="frame-url" style={{ maxWidth: 560 }}>claude.ai/artifact/application-tajiri</span>
      </div>
      <main style={{ flex: 1, display: 'flex', minHeight: 0, background: '#fff' }}>
        <section style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 56, padding: '0 24px', borderBottom: '1px solid var(--line)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <strong style={{ fontSize: 17 }}>Application Tajiri</strong><span className="tag">v5</span>
            </span>
            <span style={{ display: 'flex', gap: 8 }}>
              <span className="btn btn-o" role="button" style={{ minHeight: 36 }}>Commenter</span>
              <span className="btn btn-o" role="button" style={{ minHeight: 36 }}>Partager</span>
            </span>
          </div>
          <div style={{ flex: 1, backgroundColor: '#F2F2F0', backgroundImage: 'radial-gradient(#D2D2CE 1px, transparent 1px)', backgroundSize: '22px 22px', padding: 40, display: 'flex', gap: 28, justifyContent: 'center', alignItems: 'flex-start', overflow: 'hidden' }}>
            {SCREENS.map((s) => <Phone key={s.name} name={s.name} tall={s.tall} />)}
          </div>
        </section>
        <aside style={{ flex: '0 0 360px', borderLeft: '1px solid var(--line)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 56, padding: '0 20px', borderBottom: '1px solid var(--line)' }}>
            <ToolLogo tool="claude" /><strong>Claude</strong>
          </div>
          <div style={{ flex: 1, padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span style={{ alignSelf: 'flex-start', maxWidth: '92%', background: 'var(--soft)', borderRadius: 14, padding: '12px 14px', fontSize: 14, lineHeight: 1.5 }}>
              Bonjour. Je peux modifier l’application, ajouter des écrans ou répondre à vos commentaires. Que souhaitez-vous faire ?
            </span>
          </div>
          <div style={{ padding: '14px 20px 20px', display: 'flex', alignItems: 'center', gap: 8, borderTop: '1px solid var(--line)' }}>
            <span className="input" style={{ flex: '1 1 auto', minWidth: 0, display: 'flex', alignItems: 'center', color: 'var(--ink-3)', whiteSpace: 'nowrap', overflow: 'hidden' }}>Demandez une modification…</span>
            <span className="btn btn-p" role="button" style={{ flex: '0 0 44px', width: 44, minHeight: 44, padding: 0, justifyContent: 'center' }}><Ph d={SEND} size={16} /></span>
          </div>
        </aside>
      </main>
    </div>
  );
}
