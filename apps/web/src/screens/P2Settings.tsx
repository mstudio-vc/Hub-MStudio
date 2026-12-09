import { useMembers } from '@/api/studio';
import { SettingsPage } from '@/layouts/SettingsPage';
import { Ph, PH } from '@/components/Icon';
import { PageHeading } from '@/components/PageTitle';
import { RowLabel } from '@/components/Rows';

const ADMIN = 'Admin';
const READ = 'Lecture et téléchargement';

const ROLES: { tag: string; desc: string }[] = [
  { tag: ADMIN, desc: 'Voit tout, connecte les sources, gère les accès.' },
  { tag: READ, desc: 'Voit son espace et télécharge. Ne modifie rien.' },
];

export default function P2Settings() {
  const members = useMembers();
  return (
    <SettingsPage tab="team" maxWidth={860}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12 }}>
        <div style={{ flex: 1 }}>
          <PageHeading title="Équipe et accès" subtitle="Une startup ne voit que son espace. Le studio administre toutes les startups." />
        </div>
        <span className="btn btn-p" role="button"><Ph d={PH.plusSquare} size={16} />Inviter</span>
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        {members.map((m) => (
          <div key={m.role} className="row">
            <span className="avatar" style={{ width: 34, height: 34, background: m.bg, color: m.color }}>{m.initial}</span>
            <RowLabel title="[Prénom Nom]" meta={m.role} />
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
    </SettingsPage>
  );
}
