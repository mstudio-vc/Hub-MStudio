import { useState } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { HELP_CONTACT, HELP_FAQ, HELP_GUIDES } from '@/lib/help';
import { AppShell } from '@/layouts/AppShell';
import { StudioHeader } from '@/layouts/headers';
import { Ph, PH, Stroke } from '@/components/Icon';
import { PageHeading } from '@/components/PageTitle';
import { RowLabel } from '@/components/Rows';

export default function P2Help() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <AppShell rail="help" header={<StudioHeader />} contentStyle={{ maxWidth: 960 }}>
      <div className="rise" style={{ '--i': 0 }}>
        <PageHeading title="Aide" subtitle="Les réponses aux questions courantes sur le hub." />
      </div>

      <section className="rise" style={{ '--i': 1, display: 'flex', flexDirection: 'column', gap: 12 }} aria-label="Tâches courantes">
        <span className="lbl">Tâches courantes</span>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 12 }}>
          {HELP_GUIDES.map((g) => (
            <Link key={g.screen} className="card" to={paths[g.screen]} style={{ padding: 18, display: 'flex', gap: 14, alignItems: 'flex-start' }}>
              <span style={{ width: 40, height: 40, flex: 'none', borderRadius: 10, background: 'var(--soft-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Ph d={g.icon} size={20} />
              </span>
              <RowLabel title={g.title} meta={g.desc} />
            </Link>
          ))}
        </div>
      </section>

      <section className="rise" style={{ '--i': 2, display: 'flex', flexDirection: 'column', gap: 12 }} aria-label="Questions fréquentes">
        <span className="lbl">Questions fréquentes</span>
        <div className="card" style={{ padding: 0, overflow: 'hidden', width: '100%' }}>
          {HELP_FAQ.map((f, i) => {
            const isOpen = open === i;
            const id = `faq-${i}`;
            return (
              <div key={f.q} style={{ borderTop: i ? '1px solid var(--line)' : 0 }}>
                <button
                  type="button"
                  className="row"
                  aria-expanded={isOpen}
                  aria-controls={id}
                  onClick={() => setOpen(isOpen ? null : i)}
                  style={{ width: '100%', border: 0, textAlign: 'left', background: 'none', cursor: 'pointer', minHeight: 60 }}
                >
                  <strong style={{ flex: 1 }}>{f.q}</strong>
                  <Stroke d="m6 9 6 6 6-6" size={18} style={{ color: 'var(--ink-3)', transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 160ms var(--ease)' }} />
                </button>
                {isOpen && (
                  <p id={id} className="muted" style={{ margin: 0, padding: '0 16px 18px', fontSize: 14, lineHeight: 1.6, maxWidth: 720 }}>{f.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="card rise" style={{ '--i': 3, padding: 20, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 16 }} aria-label="Contact">
        <span style={{ width: 40, height: 40, flex: 'none', borderRadius: 10, background: 'var(--soft-2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Ph d={PH.help} size={20} />
        </span>
        <span style={{ flex: '1 1 260px' }}>
          <strong>Vous ne trouvez pas votre réponse ?</strong><br />
          <span className="muted" style={{ fontSize: 13 }}>L’équipe du M Studio vous répond.</span>
        </span>
        <Link className="btn btn-o" to={paths[HELP_CONTACT.screen]}>{HELP_CONTACT.label}</Link>
      </section>
    </AppShell>
  );
}
