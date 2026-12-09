import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTo } from '@/lib/nav';
import { useStartup } from '@/api/startups';
import { ModalActions, ModalHeading, ModalScreen } from '@/layouts/ModalScreen';
import { OptionCardGroup } from '@/components/Choice';
import { Toast } from '@/components/Toast';

type Method = 'copy' | 'mcp';

const OPTIONS: { value: Method; label: string; desc: string }[] = [
  { value: 'copy', label: 'Copier le contexte', desc: 'Un message prêt à coller dans une nouvelle conversation Claude.' },
  { value: 'mcp', label: 'Connecter le hub à mon Claude', desc: 'Claude lit lui-même l’application et la charte, sans copier-coller.' },
];

const boxStyle = { margin: 0, borderRadius: 12, background: 'var(--soft)', border: '1px solid var(--line)', fontSize: 13 } as const;

export default function P2Continue() {
  const to = useTo();
  const app = `Application ${useStartup().name}`;
  const [o, setO] = useState<Method>('copy');
  const [msg, setMsg] = useState('');

  return (
    <ModalScreen maxWidth={660}>
      <ModalHeading eyebrow={app} title="Continuer dans mon Claude">
        <p className="muted" style={{ margin: 0 }}>Reprenez l’application dans votre propre compte Claude, avec son contexte.</p>
      </ModalHeading>
      <OptionCardGroup label="Méthode" options={OPTIONS} value={o} onChange={(v) => { setO(v); setMsg(''); }} />
      {o === 'copy' && (
        <p className="mono" style={{ ...boxStyle, padding: '14px 16px', lineHeight: 1.6 }}>
          Reprends l’{app} (5 écrans). Voici son code, la charte graphique et l’historique des demandes. Ne change rien sans me le dire. Ma demande : [À COMPLÉTER]
        </p>
      )}
      {o === 'mcp' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <p className="mono" style={{ ...boxStyle, padding: '12px 14px' }}>https://[adresse-du-hub]/mcp</p>
          <ol style={{ margin: 0, paddingLeft: 20, fontSize: 14, color: 'var(--ink-2)', display: 'flex', flexDirection: 'column', gap: 4 }}>
            <li>Dans Claude, ajoutez un connecteur personnalisé avec cette adresse.</li>
            <li>Demandez : « Reprends l’{app} ».</li>
            <li>Claude lit l’application et la charte directement dans le hub.</li>
          </ol>
        </div>
      )}
      <Toast>{msg}</Toast>
      <ModalActions>
        <Link className="btn btn-g" to={to('P2App')}>Fermer</Link>
        <button type="button" className="btn btn-p" onClick={() => setMsg(o === 'copy' ? 'Contexte copié. Collez-le dans Claude.' : 'Adresse copiée.')}>
          {o === 'copy' ? 'Copier' : 'Copier l’adresse'}
        </button>
      </ModalActions>
    </ModalScreen>
  );
}
