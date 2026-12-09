import { useState } from 'react';
import { ICONS } from '@/lib/icons';
import { SettingsPage } from '@/layouts/SettingsPage';
import { Ph } from '@/components/Icon';
import { PageHeading } from '@/components/PageTitle';
import { WorkspaceMark } from '@/components/WorkspaceMark';

const THEMES = ['Clair', 'Sombre', 'Automatique'] as const;

export default function P2SetGeneral() {
  const [theme, setTheme] = useState<(typeof THEMES)[number]>('Clair');
  return (
    <SettingsPage tab="general" maxWidth={760}>
      <div>
        <PageHeading title="Général" subtitle="L’identité du hub pour tout le studio." />
      </div>
      <div className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <label className="field" htmlFor="nom">Nom de l’espace<input id="nom" className="input" type="text" defaultValue="M Studio" /></label>
        <div className="field">Logo du studio
          <span className="drop" style={{ flexDirection: 'row', justifyContent: 'flex-start', padding: 16 }}>
            <WorkspaceMark size={44} radius={12} font={20} />
            <span style={{ flex: 1, textAlign: 'left' }}>Logo actuel</span>
            <span className="btn btn-o" role="button"><Ph d={ICONS.upload} size={16} />Remplacer</span>
          </span>
        </div>
        <label className="field" htmlFor="lang">Langue<select id="lang" className="input"><option>Français</option><option>English</option></select></label>
        <label className="field" htmlFor="tz">Fuseau horaire<select id="tz" className="input"><option>Abidjan (GMT)</option></select></label>
      </div>
      <div className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <h2 className="h2">Apparence</h2>
        <span style={{ display: 'flex', gap: 10 }}>
          {THEMES.map((t) => (
            <span key={t} className={`chip${theme === t ? ' on' : ''}`} role="button" tabIndex={0} onClick={() => setTheme(t)}>{t}</span>
          ))}
        </span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
        <span className="btn btn-g" role="button">Annuler</span>
        <span className="btn btn-p" role="button">Enregistrer</span>
      </div>
    </SettingsPage>
  );
}
