import type { OnboardingSource, SourceKey } from '@/api/types';
import { ToolIcon, type Tool } from '@/components/ToolLogo';

/** Carte d'une source à connecter ; une fois connectée, elle affiche le compte, le dossier racine et « Reconnecter ». */
export function SourceCard({ k, source: s, done: isDone, root, onRoot, onOpen }: {
  k: SourceKey; source: OnboardingSource; done: boolean; root: string; onRoot: (value: string) => void; onOpen: () => void;
}) {
  const label = isDone ? 'Reconnecter' : (k === 'claude' ? 'Ajouter un lien' : 'Connecter');
  return (
    <div className="card" style={{ padding: '18px 22px', display: 'grid', gridTemplateColumns: '46px 1fr 150px', columnGap: 16, rowGap: 12, alignItems: 'center' }}>
      <span className="lgt" style={{ width: 46, height: 46, borderRadius: 13 }}><ToolIcon tool={k as Tool} size={26} /></span>
      <span style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <span style={{ display: 'flex', alignItems: 'center', gap: 10, minHeight: 24 }}>
          <strong style={{ lineHeight: 1 }}>{s.name}</strong>
          {isDone && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minHeight: 22, padding: '0 10px', borderRadius: 999, background: '#E3F4F2', color: '#1B746B', fontSize: 12, fontWeight: 600, lineHeight: 1 }}>
              <span className="dot" style={{ width: 6, height: 6, flexBasis: 6, background: '#1B746B' }} />Connecté
            </span>
          )}
        </span>
        <span className="muted" style={{ fontSize: 14 }}>{s.desc}</span>
      </span>
      {!isDone && (
        <button type="button" className="btn btn-p" onClick={onOpen} style={{ width: 150, justifyContent: 'center' }}>{label}</button>
      )}
      {isDone && (
        <span style={{ gridColumn: '2 / span 2', display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 13, color: 'var(--ink-3)', whiteSpace: 'nowrap' }}>{k === 'claude' ? '' : 'compte@mstudio.africa'}</span>
          <select className="input sm" aria-label={`Dossier racine : ${s.name}`} value={root} onChange={(e) => onRoot(e.target.value)} style={{ minWidth: 260 }}>
            {s.roots.map((v) => <option key={v} value={v}>{v}</option>)}
          </select>
          <button type="button" className="btn btn-o" onClick={onOpen} title="Changer de compte ou de Drive" style={{ minHeight: 40, padding: '0 18px', borderColor: 'var(--ink)' }}>Reconnecter</button>
        </span>
      )}
    </div>
  );
}
