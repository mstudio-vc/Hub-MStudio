import { useState } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { saveOnboardingSource, useOnboarding } from '@/api/studio';
import type { SourceKey } from '@/api/types';
import { ChevronRight } from '@/components/Icon';
import type { Tool } from '@/components/ToolLogo';
import { WorkspaceMark } from '@/components/WorkspaceMark';
import { Stepper } from '@/components/Stepper';
import { SourceCard } from '@/components/onboarding/SourceCard';
import { ConsentDialog } from '@/components/onboarding/ConsentDialog';

const SOURCE_ORDER: SourceKey[] = ['drive', 'figma', 'canva', 'claude'];
const STEPS = ['Connecter les sources', 'Associer les startups', 'Terminer'];

export default function P2Onboarding() {
  const [open, setOpen] = useState<SourceKey | ''>('');
  /* L'état local suit le clic ; chaque changement est aussi envoyé à l'API. */
  const SOURCES = useOnboarding();
  const [done, setDone] = useState(() => Object.fromEntries(SOURCE_ORDER.map((k) => [k, SOURCES[k].connected])) as Record<SourceKey, boolean>);
  const [root, setRoot] = useState(() => Object.fromEntries(SOURCE_ORDER.map((k) => [k, SOURCES[k].root])) as Record<SourceKey, string>);

  const count = SOURCE_ORDER.filter((k) => done[k]).length;

  const deny = () => setOpen('');
  const allow = () => {
    if (open) {
      setDone({ ...done, [open]: true });
      void saveOnboardingSource(open, { connected: true });
    }
    setOpen('');
  };

  return (
    <div className="app" style={{ minHeight: '100vh', justifyContent: 'center', position: 'relative', background: 'var(--soft)' }}>
      <main className="main" style={{ maxWidth: 780, gap: 0, padding: '40px 24px 0', justifyContent: 'flex-start' }}>
        <div className="rise" style={{ '--i': 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 28 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <WorkspaceMark size={38} radius={11} font={18} />
            <span><strong>Configuration du hub</strong><br /><span className="muted" style={{ fontSize: 13 }}>Une seule fois, pour tout le studio</span></span>
          </span>
        </div>
        <Stepper steps={STEPS} current={0} index={1} />
        <div className="rise" style={{ '--i': 2, display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 20 }}>
          <h1 className="h1" style={{ fontSize: 32 }}>Connectez vos outils</h1>
          <p className="muted" style={{ margin: 0, fontSize: 16 }}>Le hub lit vos fichiers en lecture seule. Il ne modifie ni ne supprime rien.</p>
        </div>
        <section className="rise" style={{ '--i': 3, display: 'flex', flexDirection: 'column', gap: 12 }} aria-label="Sources">
          {SOURCE_ORDER.map((k) => (
            <SourceCard key={k} k={k} source={SOURCES[k]} done={done[k]} root={root[k]} onRoot={(v) => { setRoot({ ...root, [k]: v }); void saveOnboardingSource(k, { root: v }); }} onOpen={() => setOpen(k)} />
          ))}
        </section>
        <div style={{ position: 'sticky', bottom: 0, padding: '18px 0 24px', background: 'var(--soft)', borderTop: '1px solid var(--line-2)', display: 'flex', alignItems: 'center', gap: 14, marginTop: 32 }}>
          <Link className="btn btn-g" to={paths.P2Home}>Passer cette étape</Link>
          <span className="hsep" />
          <span className="muted" style={{ fontSize: 14 }}>{count} source(s) connectée(s)</span>
          <Link className="btn btn-p" to={paths.P2Home} style={{ marginLeft: 'auto' }}>Continuer <ChevronRight /></Link>
        </div>
      </main>
      {open && <ConsentDialog tool={open as Tool} consent={SOURCES[open]} onDeny={deny} onAllow={allow} />}
    </div>
  );
}
