import { useState } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';

type Method = 'copy' | 'mcp';

const OPTIONS: { id: Method; label: string; desc: string }[] = [
  { id: 'copy', label: 'Copier le contexte', desc: 'Un message prêt à coller dans une nouvelle conversation Claude.' },
  { id: 'mcp', label: 'Connecter le hub à mon Claude', desc: 'Claude lit lui-même l’application et la charte, sans copier-coller.' },
];

const boxStyle = { margin: 0, borderRadius: 12, background: 'var(--soft)', border: '1px solid var(--line)', fontSize: 13 } as const;

export default function P2Continue() {
  const [o, setO] = useState<Method>('copy');
  const [msg, setMsg] = useState('');

  return (
    <div className="app" style={{ minHeight: 900 }}>
      <div className="scrim" style={{ minHeight: 900 }}>
        <div className="modal" role="dialog" aria-labelledby="t" style={{ maxWidth: 660 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span className="lbl">Application Tajiri</span>
            <h1 className="h1" id="t" style={{ fontSize: 26 }}>Continuer dans mon Claude</h1>
            <p className="muted" style={{ margin: 0 }}>Reprenez l’application dans votre propre compte Claude, avec son contexte.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }} role="radiogroup" aria-label="Méthode">
            {OPTIONS.map((x) => (
              <button key={x.id} type="button" role="radio" aria-checked={o === x.id} className={o === x.id ? 'opt on' : 'opt'} onClick={() => { setO(x.id); setMsg(''); }} style={{ alignItems: 'center' }}>
                <span className="radio" style={{ marginTop: 0 }} />
                <span style={{ flex: 1 }}>
                  <strong>{x.label}</strong><br />
                  <span className="muted" style={{ fontWeight: 400, fontSize: 13 }}>{x.desc}</span>
                </span>
              </button>
            ))}
          </div>
          {o === 'copy' && (
            <p className="mono" style={{ ...boxStyle, padding: '14px 16px', lineHeight: 1.6 }}>
              Reprends l’Application Tajiri (5 écrans). Voici son code, la charte graphique et l’historique des demandes. Ne change rien sans me le dire. Ma demande : [À COMPLÉTER]
            </p>
          )}
          {o === 'mcp' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <p className="mono" style={{ ...boxStyle, padding: '12px 14px' }}>https://[adresse-du-hub]/mcp</p>
              <ol style={{ margin: 0, paddingLeft: 20, fontSize: 14, color: 'var(--ink-2)', display: 'flex', flexDirection: 'column', gap: 4 }}>
                <li>Dans Claude, ajoutez un connecteur personnalisé avec cette adresse.</li>
                <li>Demandez : « Reprends l’Application Tajiri ».</li>
                <li>Claude lit l’application et la charte directement dans le hub.</li>
              </ol>
            </div>
          )}
          {msg !== '' && (
            <p className="pop" role="status" style={{ margin: 0, padding: '12px 14px', borderRadius: 12, background: 'var(--soft)', fontSize: 14 }}>{msg}</p>
          )}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
            <Link className="btn btn-g" to={paths.P2App}>Fermer</Link>
            <button type="button" className="btn btn-p" onClick={() => setMsg(o === 'copy' ? 'Contexte copié. Collez-le dans Claude.' : 'Adresse copiée.')}>
              {o === 'copy' ? 'Copier' : 'Copier l’adresse'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
