import { Link } from 'react-router-dom';
import { pathTo } from '@/lib/paths';
import { useStartupById } from '@/api/startups';
import { ICONS } from '@/lib/icons';
import { ChevronLeft, Ph } from '@/components/Icon';
import { ToolLogo } from '@/components/ToolLogo';
import { APP_SCREENS, AppPhone, DOT_GRID } from '@/components/Device';

/** Cet écran de référence montre l'application de la startup de démonstration ouverte dans Claude. */
const DEMO = 'tajiri';

export default function P2OpenClaude() {
  const { brand } = useStartupById(DEMO);
  const back = pathTo('P2App', { startup: DEMO });
  return (
    <div className="app" style={{ flexDirection: 'column', minHeight: '100vh', background: '#E9E9E7' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 8, padding: '10px 16px 0', background: '#D9D9D6' }}>
        <Link to={back} style={{ padding: '8px 16px', borderRadius: '10px 10px 0 0', fontSize: 13, color: '#4A4A48' }}>Hub M Studio</Link>
        <span style={{ padding: '8px 16px', borderRadius: '10px 10px 0 0', background: '#fff', fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8 }}>
          <ToolLogo tool="claude" />Application Tajiri · Claude
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '8px 16px', background: '#fff', borderBottom: '1px solid var(--line)' }}>
        <Link className="backic" to={back} aria-label="Retour au hub" title="Retour au hub"><ChevronLeft /></Link>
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
          <div style={{ flex: 1, ...DOT_GRID, padding: 40, display: 'flex', gap: 28, justifyContent: 'center', alignItems: 'flex-start', overflow: 'hidden' }}>
            {APP_SCREENS.map((s) => <AppPhone key={s.name} brand={brand} name={s.name} tall={s.tall} compact />)}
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
            <span className="btn btn-p" role="button" style={{ flex: '0 0 44px', width: 44, minHeight: 44, padding: 0, justifyContent: 'center' }}><Ph d={ICONS.send} size={16} /></span>
          </div>
        </aside>
      </main>
    </div>
  );
}
