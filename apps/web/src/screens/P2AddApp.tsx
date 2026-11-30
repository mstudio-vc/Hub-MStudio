import { useState } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { ToolLogo } from '@/components/ToolLogo';

const TITLES = ['Coller le lien de l’artefact', 'Détails de l’application', 'Application ajoutée'];
const TYPES = ['Application mobile', 'Interface web', 'Site web', 'Prototype'];
const STARTUPS = ['Tajiri', 'Waribei', 'Revvo', 'Yelema'];

const Sep = () => <span style={{ width: 36, height: 2, background: 'var(--line-2)' }} />;

export default function P2AddApp() {
  const [step, setStep] = useState(1);
  const [link, setLink] = useState('');
  const [name, setName] = useState('Nouvelle application');
  const [type, setType] = useState(TYPES[0]);
  const [startup, setStartup] = useState(STARTUPS[0]);

  return (
    <div className="app" style={{ minHeight: 900 }}>
      <div className="scrim" style={{ minHeight: 900 }}>
        <div className="modal" role="dialog" aria-labelledby="t" style={{ maxWidth: 640 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <span className="step on"><b>1</b>Lien</span>
            <Sep />
            <span className={step >= 2 ? 'step on' : 'step'}><b>2</b>Détails</span>
            <Sep />
            <span className={step >= 3 ? 'step on' : 'step'}><b>3</b>Ajoutée</span>
          </div>
          <h1 className="h1" id="t" style={{ fontSize: 26 }}>{TITLES[step - 1]}</h1>

          {step === 1 && (
            <>
              <label className="field" htmlFor="lk">Lien de l’artefact Claude
                <input id="lk" className="input" type="text" placeholder="https://claude.ai/artifact/…" value={link} onChange={(e) => setLink(e.target.value)} />
              </label>
              <p className="muted" style={{ margin: 0, fontSize: 14 }}>Dans Claude, publiez l’artefact puis copiez son lien. Vous pouvez aussi coller l’adresse MCP.</p>
            </>
          )}

          {step === 2 && (
            <>
              <div className="card" style={{ padding: 14, display: 'flex', alignItems: 'center', gap: 12, background: 'var(--soft)' }}>
                <ToolLogo tool="claude" />
                <span style={{ flex: 1 }}>
                  <strong>Artefact détecté</strong><br />
                  <span className="muted" style={{ fontSize: 13 }}>5 écrans · mis à jour par le studio</span>
                </span>
                <span className="badge" style={{ background: '#E3F4F2', color: '#1B746B', minHeight: 24, padding: '0 10px', borderRadius: 999, fontSize: 12, fontWeight: 600, display: 'inline-flex', alignItems: 'center' }}>Accessible</span>
              </div>
              <label className="field" htmlFor="nm">Nom de l’application
                <input id="nm" className="input" type="text" value={name} onChange={(e) => setName(e.target.value)} />
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <label className="field" htmlFor="ty">Type
                  <select id="ty" className="input" value={type} onChange={(e) => setType(e.target.value)}>
                    {TYPES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </label>
                <label className="field" htmlFor="su">Startup
                  <select id="su" className="input" value={startup} onChange={(e) => setStartup(e.target.value)}>
                    {STARTUPS.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </label>
              </div>
            </>
          )}

          {step === 3 && (
            <div className="pop" role="status" style={{ padding: '18px 20px', borderRadius: 14, background: '#E3F4F2', color: '#1B746B' }}>
              <strong>« {name} » est ajoutée</strong><br />Elle apparaît dans le menu Applications de la startup, avec son aperçu.
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 12 }}>
            {step === 2 && <button type="button" className="btn btn-g" onClick={() => setStep(1)}>Retour</button>}
            <Link className="btn btn-g" to={paths.P2Apps}>{step === 3 ? 'Voir les applications' : 'Annuler'}</Link>
            {step < 3 && <button type="button" className="btn btn-p" onClick={() => setStep(step + 1)}>{step === 1 ? 'Détecter' : 'Ajouter'}</button>}
          </div>
        </div>
      </div>
    </div>
  );
}
