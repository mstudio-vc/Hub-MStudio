import { useState } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { AppShell } from '@/components/Shell';
import { Ph, PH } from '@/components/Icon';

type SettingsTab = 'general' | 'team' | 'notif' | 'connect';

function SettingsHeader({ tab }: { tab: SettingsTab }) {
  const t = (key: SettingsTab, to: string, label: string) => (
    <Link className={`tab${tab === key ? ' on' : ''}`} to={to}>{label}</Link>
  );
  return (
    <header className="hd">
      <span className="name">Réglages</span>
      <nav className="tabs" aria-label="Réglages">
        {t('general', paths.P2SetGeneral, 'Général')}
        {t('team', paths.P2Settings, 'Équipe et accès')}
        {t('notif', paths.P2SetNotif, 'Notifications')}
        {t('connect', paths.P2Connect, 'Connexions')}
      </nav>
      <div className="hr">
        <span className="kbar" style={{ minWidth: 220 }}>
          <Ph d={PH.search} size={16} />
          <span>Rechercher</span>
          <span className="kbd">⌘K</span>
        </span>
      </div>
    </header>
  );
}

const UPLOAD = 'M224,144v64a8,8,0,0,1-8,8H40a8,8,0,0,1-8-8V144a8,8,0,0,1,16,0v56H208V144a8,8,0,0,1,16,0ZM88,80h32v64a8,8,0,0,0,16,0V80h32a8,8,0,0,0,5.66-13.66l-40-40a8,8,0,0,0-11.32,0l-40,40A8,8,0,0,0,88,80Z';
const THEMES = ['Clair', 'Sombre', 'Automatique'] as const;

export default function P2SetGeneral() {
  const [theme, setTheme] = useState<(typeof THEMES)[number]>('Clair');
  return (
    <AppShell rail="settings" header={<SettingsHeader tab="general" />}>
      <div className="rise" style={{ '--i': 0, maxWidth: 760, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div>
          <h1 className="h1" style={{ fontSize: 28 }}>Général</h1>
          <p className="muted" style={{ margin: '4px 0 0' }}>L’identité du hub pour tout le studio.</p>
        </div>
        <div className="card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <label className="field" htmlFor="nom">Nom de l’espace<input id="nom" className="input" type="text" defaultValue="M Studio" /></label>
          <div className="field">Logo du studio
            <span className="drop" style={{ flexDirection: 'row', justifyContent: 'flex-start', padding: 16 }}>
              <span className="wsm" style={{ width: 44, height: 44, borderRadius: 12, fontSize: 20 }}>M</span>
              <span style={{ flex: 1, textAlign: 'left' }}>Logo actuel</span>
              <span className="btn btn-o" role="button"><Ph d={UPLOAD} size={16} />Remplacer</span>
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
      </div>
    </AppShell>
  );
}
