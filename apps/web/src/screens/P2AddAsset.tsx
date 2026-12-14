import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTo } from '@/lib/nav';
import { addAsset, useStartup } from '@/api/startups';
import type { AssetKind } from '@/api/types';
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

/** Dossiers proposés par la maquette pour ranger le nouvel asset. */
const FOLDERS: { kind: AssetKind; label: string }[] = [
  { kind: 'logo', label: 'Logo' },
  { kind: 'photos', label: 'Photos' },
  { kind: 'patterns', label: 'Patterns' },
];

export default function P2AddAsset() {
  const to = useTo();
  const startup = useStartup();
  const [o, setO] = useState<Origin>('tool');
  const [kind, setKind] = useState<AssetKind>('logo');
  const [name, setName] = useState('Nouveau fichier');
  const [msg, setMsg] = useState('');

  const add = async () => {
    try {
      await addAsset(startup.slug, { kind, name });
      setMsg('Asset ajouté au dossier (simulation).');
    } catch {
      setMsg('L’asset n’a pas pu être ajouté.');
    }
  };

  return (
    <ModalScreen maxWidth={680}>
      <ModalHeading eyebrow={`Assets · ${startup.name}`} title="Ajouter un asset" />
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
          <select id="dos" className="input" value={kind} onChange={(e) => setKind(e.target.value as AssetKind)}>
            {FOLDERS.map((f) => <option key={f.kind} value={f.kind}>{f.label}</option>)}
          </select>
        </label>
        <label className="field" htmlFor="nm">Nom<input id="nm" className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} /></label>
      </div>
      <Toast>{msg}</Toast>
      <ModalActions>
        <Link className="btn btn-g" to={to('P2Assets')}>Annuler</Link>
        <button type="button" className="btn btn-p" onClick={add}>Ajouter</button>
      </ModalActions>
    </ModalScreen>
  );
}
