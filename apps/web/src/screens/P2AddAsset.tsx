import { useState } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { Ph } from '@/components/Icon';
import { ToolLogo } from '@/components/ToolLogo';

type Origin = 'tool' | 'upload' | 'link';

const OPTIONS: { key: Origin; label: string; desc: string }[] = [
  { key: 'tool', label: 'Depuis un outil connecté', desc: 'Drive, Figma ou Canva : le fichier reste dans son outil.' },
  { key: 'upload', label: 'Téléverser des fichiers', desc: 'Les fichiers sont stockés dans le hub.' },
  { key: 'link', label: 'Coller un lien', desc: 'Pour tout autre fichier accessible par lien.' },
];

const UPLOAD = 'M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0ZM88,80h32v64a8,8,0,0,0,16,0V80h32a8,8,0,0,0,5.66-13.66l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,88,80Z';

export default function P2AddAsset() {
  const [o, setO] = useState<Origin>('tool');
  const [msg, setMsg] = useState('');

  return (
    <div className="app" style={{ minHeight: 900 }}>
      <div className="scrim" style={{ minHeight: 900 }}>
        <div className="modal" role="dialog" aria-labelledby="t" style={{ maxWidth: 680 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <span className="lbl">Assets · Tajiri</span>
            <h1 className="h1" id="t" style={{ fontSize: 26 }}>Ajouter un asset</h1>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }} role="radiogroup" aria-label="Origine">
            {OPTIONS.map((x) => (
              <button key={x.key} type="button" role="radio" aria-checked={o === x.key} className={o === x.key ? 'opt on' : 'opt'}
                onClick={() => { setO(x.key); setMsg(''); }} style={{ alignItems: 'center' }}>
                <span className="radio" style={{ marginTop: 0 }} />
                <span style={{ flex: 1 }}>
                  <strong>{x.label}</strong><br />
                  <span className="muted" style={{ fontWeight: 400, fontSize: 13 }}>{x.desc}</span>
                </span>
              </button>
            ))}
          </div>
          {o === 'upload' && (
            <div className="drop">
              <Ph d={UPLOAD} size={28} />
              <strong>Déposez vos fichiers ici</strong>
              <span style={{ fontSize: 13 }}>SVG, PNG, JPG, PDF, MP4 — ou cliquez pour parcourir</span>
            </div>
          )}
          {o === 'tool' && (
            <div style={{ display: 'flex', gap: 10 }}>
              <ToolLogo tool="drive" />
              <ToolLogo tool="figma" />
              <ToolLogo tool="canva" />
              <span className="muted" style={{ alignSelf: 'center', fontSize: 14 }}>Choisissez le fichier dans l’outil connecté.</span>
            </div>
          )}
          {o === 'link' && (
            <label className="field" htmlFor="lien">Lien du fichier<input id="lien" className="input" type="text" placeholder="https://" /></label>
          )}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <label className="field" htmlFor="dos">Dossier
              <select id="dos" className="input"><option>Logo</option><option>Photos</option><option>Patterns</option></select>
            </label>
            <label className="field" htmlFor="nm">Nom<input id="nm" className="input" type="text" defaultValue="Nouveau fichier" /></label>
          </div>
          {msg !== '' && (
            <p className="pop" role="status" style={{ margin: 0, padding: '12px 14px', borderRadius: 12, background: 'var(--soft)', fontSize: 14 }}>{msg}</p>
          )}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
            <Link className="btn btn-g" to={paths.P2Assets}>Annuler</Link>
            <button type="button" className="btn btn-p" onClick={() => setMsg('Asset ajouté au dossier (simulation).')}>Ajouter</button>
          </div>
        </div>
      </div>
    </div>
  );
}
