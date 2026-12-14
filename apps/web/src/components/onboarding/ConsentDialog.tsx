import { ICONS } from '@/lib/icons';
import type { OnboardingSource } from '@/api/types';
import { Ph } from '@/components/Icon';
import { ToolIcon, type Tool } from '@/components/ToolLogo';
import { WorkspaceMark } from '@/components/WorkspaceMark';

/** Fenêtre d'autorisation simulée d'une source (OAuth, ou saisie d'un lien pour Claude). */
export function ConsentDialog({ tool, consent: c, onDeny, onAllow }: { tool: Tool; consent: OnboardingSource; onDeny: () => void; onAllow: () => void }) {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(15,15,15,0.5)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '56px 32px 32px', zIndex: 50 }}>
      <div className="pop" role="dialog" aria-label="Fenêtre d’autorisation" style={{ width: '100%', maxWidth: 460, maxHeight: 'calc(100vh - 88px)', overflow: 'auto', background: '#fff', borderRadius: 16, boxShadow: '0 24px 64px rgba(0,0,0,0.3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 44, padding: '0 14px', background: 'var(--soft)', borderBottom: '1px solid var(--line)' }}>
          <Ph d={ICONS.lock} size={14} />
          <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{c.url}</span>
        </div>
        <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <ToolIcon tool={tool} size={32} />
            <WorkspaceMark size={32} radius={9} font={15} />
          </span>
          <strong style={{ fontSize: 20, lineHeight: 1.25 }}>{c.title}</strong>
          {c.isOauth && (
            <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {c.perms.map((t) => (
                <li key={t} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14 }}>
                  <span style={{ marginTop: 1 }}><Ph d={ICONS.checkSquare} size={16} /></span>{t}
                </li>
              ))}
            </ul>
          )}
          {!c.isOauth && (
            <label className="field" htmlFor="lk">Lien d’un artefact Claude ou adresse MCP<input id="lk" className="input" type="text" placeholder="https://claude.ai/…" /></label>
          )}
          <p className="muted" style={{ margin: 0, fontSize: 13 }}>{c.note}</p>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
            <button type="button" className="btn btn-g" onClick={onDeny}>Annuler</button>
            <button type="button" className="btn btn-p" onClick={onAllow}>{c.cta}</button>
          </div>
        </div>
      </div>
    </div>
  );
}
