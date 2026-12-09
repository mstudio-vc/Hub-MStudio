import { useState } from 'react';
import { SettingsPage } from '@/layouts/SettingsPage';
import { PageHeading } from '@/components/PageTitle';
import { ListHead, RowLabel } from '@/components/Rows';
import { Switch } from '@/components/Switch';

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
    <SettingsPage tab="notif" maxWidth={760}>
      <div>
        <PageHeading title="Notifications" subtitle="Choisissez ce qui vous est envoyé." />
      </div>
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <ListHead>
          <span style={{ flex: 1 }}>Événement</span>
          <span style={headCell}>E-mail</span>
          <span style={headCell}>Dans le hub</span>
        </ListHead>
        {EVENTS.map((e) => {
          const [mailOn, appOn] = v[e.key];
          return (
            <div key={e.key} className="row" style={{ minHeight: 64 }}>
              <RowLabel title={e.label} meta={e.desc} />
              <span style={cell}>
                <Switch on={mailOn} label={`E-mail : ${e.label}`} onToggle={() => toggle(e.key, 0)} />
              </span>
              <span style={cell}>
                <Switch on={appOn} label={`Dans le hub : ${e.label}`} onToggle={() => toggle(e.key, 1)} />
              </span>
            </div>
          );
        })}
      </div>
    </SettingsPage>
  );
}
