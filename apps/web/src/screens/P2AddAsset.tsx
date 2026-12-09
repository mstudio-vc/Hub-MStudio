import { useState } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { ModalActions, ModalHeading, ModalScreen } from '@/layouts/ModalScreen';
import { OptionCardGroup } from '@/components/Choice';
import { Toast } from '@/components/Toast';
import { Ph } from '@/components/Icon';
import { ToolLogo } from '@/components/ToolLogo';

type Origin = 'tool' | 'upload' | 'link';

const OPTIONS: { value: Origin; label: string; desc: string }[] = [
  { value: 'tool', label: 'Depuis un outil connecté', desc: 'Drive, Figma ou Canva : le fichier reste dans son outil.' },
  { value: 'upload', label: 'Téléverser des fichiers', desc: 'Les fichiers sont stockés dans le hub.' },
  { value: 'link', label: 'Coller un lien', desc: 'Pour tout autre fichier accessible par lien.' },
];

export default function P2AddAsset() {
  const [o, setO] = useState<Origin>('tool');
  const [msg, setMsg] = useState('');

  return (
    <ModalScreen maxWidth={680}>
      <ModalHeading eyebrow="Assets · Tajiri" title="Ajouter un asset" />
      <OptionCardGroup label="Origine" options={OPTIONS} value={o} onChange={(v) => { setO(v); setMsg(''); }} />
      {o === 'upload' && (
        <div className="drop">
          <Ph d={ICONS.upload} size={28} />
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
      <Toast>{msg}</Toast>
      <ModalActions>
        <Link className="btn btn-g" to={paths.P2Assets}>Annuler</Link>
        <button type="button" className="btn btn-p" onClick={() => setMsg('Asset ajouté au dossier (simulation).')}>Ajouter</button>
      </ModalActions>
    </ModalScreen>
  );
}
