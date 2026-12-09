import type { ReactNode } from 'react';
import { ICONS } from '@/lib/icons';
import { Ph } from './Icon';
import { Toast } from './Toast';

/** Mise en page d'un détail : aperçu à gauche, panneau de téléchargement à droite. */
export function DetailColumns({ children }: { children: ReactNode }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 40, alignItems: 'flex-start' }}>{children}</div>;
}

/** Panneau latéral d'un détail : titre, sous-titre puis les blocs de choix. */
export function DetailAside({ title, subtitle, children }: { title: ReactNode; subtitle: ReactNode; children: ReactNode }) {
  return (
    <aside className="rise" style={{ '--i': 1, flex: '1 1 360px', maxWidth: 460, display: 'flex', flexDirection: 'column', gap: 22 }}>
      <div>
        <h1 className="h1" style={{ fontSize: 28 }}>{title}</h1>
        <p className="muted" style={{ margin: '4px 0 0' }}>{subtitle}</p>
      </div>
      {children}
    </aside>
  );
}

/** Nom du fichier qui sera téléchargé. */
export function FileName({ children }: { children: ReactNode }) {
  return <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>{children}</span>;
}

/** Bouton « Télécharger », nom de fichier optionnel et message de confirmation. */
export function DownloadBlock({ file, showFile, message, onDownload }: { file: string; showFile?: boolean; message: string; onDownload: () => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      <button type="button" className="btn btn-p block" onClick={onDownload}><Ph d={ICONS.download} size={18} />Télécharger</button>
      {showFile && <FileName>{file}</FileName>}
      <Toast>{message}</Toast>
    </div>
  );
}

/** Fiche technique (`dl`) : une ligne par couple libellé / valeur. */
export function MetaList({ rows }: { rows: [label: string, value: string][] }) {
  return (
    <dl style={{ margin: 0, border: '1px solid var(--line)', borderRadius: 16, overflow: 'hidden' }}>
      {rows.map(([k, v], j) => (
        <div key={k} className="row" style={{ justifyContent: 'space-between', ...(j === 0 ? { borderTop: 0 } : {}) }}>
          <dt className="muted">{k}</dt>
          <dd style={{ margin: 0 }} className="mono">{v}</dd>
        </div>
      ))}
    </dl>
  );
}
