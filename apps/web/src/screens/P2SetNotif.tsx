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

type EventKey = 'a1' | 'a2' | 'a3' | 'a4' | 'a5';

const EVENTS: { key: EventKey; label: string; desc: string }[] = [
  { key: 'a1', label: 'Nouvel asset ajouté', desc: 'Un fichier arrive dans une startup.' },
  { key: 'a2', label: 'Nouvelle version d’une application', desc: 'Une planche Claude est mise à jour.' },
  { key: 'a3', label: 'Connexion expirée', desc: 'Une source (Drive, Canva, Figma) doit être reconnectée.' },
  { key: 'a4', label: 'Demande d’accès', desc: 'Un fondateur demande l’accès à une startup.' },
  { key: 'a5', label: 'Résumé hebdomadaire', desc: 'L’activité de la semaine.' },
];

const INITIAL: Record<EventKey, [boolean, boolean]> = {
  a1: [true, true], a2: [false, true], a3: [true, true], a4: [true, false], a5: [false, true],
};

const headCell = { width: 90, textAlign: 'center' } as const;
const cell = { width: 90, display: 'flex', justifyContent: 'center' } as const;

export default function P2SetNotif() {
  const [v, setV] = useState(INITIAL);
  const toggle = (k: EventKey, i: 0 | 1) => {
    const cur = v[k];
    const next: [boolean, boolean] = i === 0 ? [!cur[0], cur[1]] : [cur[0], !cur[1]];
    setV({ ...v, [k]: next });
  };

  return (
    <AppShell rail="settings" header={<SettingsHeader tab="notif" />}>
      <div className="rise" style={{ '--i': 0, maxWidth: 760, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div>
          <h1 className="h1" style={{ fontSize: 28 }}>Notifications</h1>
          <p className="muted" style={{ margin: '4px 0 0' }}>Choisissez ce qui vous est envoyé.</p>
        </div>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="row mono" style={{ borderTop: 0, background: 'var(--soft)', minHeight: 40, fontSize: 11, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-3)' }}>
            <span style={{ flex: 1 }}>Événement</span>
            <span style={headCell}>E-mail</span>
            <span style={headCell}>Dans le hub</span>
          </div>
          {EVENTS.map((e) => {
            const [mailOn, appOn] = v[e.key];
            return (
              <div key={e.key} className="row" style={{ minHeight: 64 }}>
                <span style={{ flex: 1 }}>
                  <strong>{e.label}</strong><br />
                  <span className="muted" style={{ fontSize: 13 }}>{e.desc}</span>
                </span>
                <span style={cell}>
                  <button type="button" role="switch" aria-checked={mailOn} aria-label={`E-mail : ${e.label}`} className={mailOn ? 'sw on' : 'sw'} onClick={() => toggle(e.key, 0)} />
                </span>
                <span style={cell}>
                  <button type="button" role="switch" aria-checked={appOn} aria-label={`Dans le hub : ${e.label}`} className={appOn ? 'sw on' : 'sw'} onClick={() => toggle(e.key, 1)} />
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
