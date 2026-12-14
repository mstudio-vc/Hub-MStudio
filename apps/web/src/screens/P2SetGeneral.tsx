import { useState } from 'react';
import { ICONS } from '@/lib/icons';
import { saveGeneralSettings, useGeneralSettings } from '@/api/studio';
import { SettingsPage } from '@/layouts/SettingsPage';
import { Ph } from '@/components/Icon';
import { PageHeading } from '@/components/PageTitle';
import { WorkspaceMark } from '@/components/WorkspaceMark';

const THEMES = ['Clair', 'Sombre', 'Automatique'];
const LANGUAGES = ['Français', 'English'];
const TIMEZONES = ['Abidjan (GMT)'];

export default function P2SetGeneral() {
  const saved = useGeneralSettings();
  const [form, setForm] = useState(saved);
  const set = (change: Partial<typeof form>) => setForm({ ...form, ...change });
  return (
    <SettingsPage tab="general" maxWidth={760}>
      <div>
        <PageHeading title="Général" subtitle="L’identité du hub pour tout le studio." />
      </div>
      <div className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
        <label className="field" htmlFor="nom">Nom de l’espace<input id="nom" className="input" type="text" value={form.name} onChange={(e) => set({ name: e.target.value })} /></label>
        <div className="field">Logo du studio
          <span className="drop" style={{ flexDirection: 'row', justifyContent: 'flex-start', padding: 16 }}>
            <WorkspaceMark size={44} radius={12} font={20} />
            <span style={{ flex: 1, textAlign: 'left' }}>Logo actuel</span>
            <span className="btn btn-o" role="button"><Ph d={ICONS.upload} size={16} />Remplacer</span>
          </span>
        </div>
        <label className="field" htmlFor="lang">Langue<select id="lang" className="input" value={form.language} onChange={(e) => set({ language: e.target.value })}>{LANGUAGES.map((l) => <option key={l}>{l}</option>)}</select></label>
        <label className="field" htmlFor="tz">Fuseau horaire<select id="tz" className="input" value={form.timezone} onChange={(e) => set({ timezone: e.target.value })}>{TIMEZONES.map((t) => <option key={t}>{t}</option>)}</select></label>
      </div>
      <div className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 14 }}>
        <h2 className="h2">Apparence</h2>
        <span style={{ display: 'flex', gap: 10 }}>
          {THEMES.map((t) => (
            <span key={t} className={`chip${form.theme === t ? ' on' : ''}`} role="button" tabIndex={0} onClick={() => set({ theme: t })}>{t}</span>
          ))}
        </span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
        <span className="btn btn-g" role="button" onClick={() => setForm(saved)}>Annuler</span>
        <span className="btn btn-p" role="button" onClick={() => saveGeneralSettings(form)}>Enregistrer</span>
      </div>
    </SettingsPage>
  );
}
