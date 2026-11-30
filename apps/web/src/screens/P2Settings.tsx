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

type Member = { initial: string; bg: string; color: string; role: string; access: string };

const ADMIN = 'Admin';
const READ = 'Lecture et téléchargement';

const MEMBERS: Member[] = [
  { initial: 'D', bg: '#0F0F0F', color: '#fff', role: 'Studio · Design', access: ADMIN },
  { initial: 'S', bg: '#0F0F0F', color: '#fff', role: 'Studio · Produit', access: ADMIN },
  { initial: 'F', bg: '#FCC000', color: '#0048A8', role: 'Fondateur · Tajiri', access: READ },
  { initial: 'E', bg: '#E6E6E4', color: '#0F0F0F', role: 'Équipe · Tajiri', access: READ },
  { initial: 'F', bg: '#03293E', color: '#fff', role: 'Fondateur · Waribei', access: READ },
];

const ROLES: { tag: string; desc: string }[] = [
  { tag: ADMIN, desc: 'Voit tout, connecte les sources, gère les accès.' },
  { tag: READ, desc: 'Voit son espace et télécharge. Ne modifie rien.' },
];

export default function P2Settings() {
  return (
    <AppShell rail="settings" header={<SettingsHeader tab="team" />}>
      <div className="rise" style={{ '--i': 0, maxWidth: 860, display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12 }}>
          <div style={{ flex: 1 }}>
            <h1 className="h1" style={{ fontSize: 28 }}>Équipe et accès</h1>
            <p className="muted" style={{ margin: '4px 0 0' }}>Une startup ne voit que son espace. Le studio administre toutes les startups.</p>
          </div>
          <span className="btn btn-p" role="button"><Ph d={PH.plusSquare} size={16} />Inviter</span>
        </div>
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {MEMBERS.map((m) => (
            <div key={m.role} className="row">
              <span className="avatar" style={{ width: 34, height: 34, background: m.bg, color: m.color }}>{m.initial}</span>
              <span style={{ flex: 1 }}>
                <strong>[Prénom Nom]</strong><br />
                <span className="muted" style={{ fontSize: 13 }}>{m.role}</span>
              </span>
              <span className="tag">{m.access}</span>
            </div>
          ))}
        </div>
        <div className="card" style={{ padding: '22px 24px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <h2 className="h2">Rôles</h2>
          {ROLES.map((r) => (
            <span key={r.tag} style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span className="tag">{r.tag}</span>
              <span className="muted">{r.desc}</span>
            </span>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
