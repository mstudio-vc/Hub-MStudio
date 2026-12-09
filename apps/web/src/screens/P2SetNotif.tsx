import { useState } from 'react';
import { saveNotificationPref, useNotificationPrefs } from '@/api/studio';
import { SettingsPage } from '@/layouts/SettingsPage';
import { PageHeading } from '@/components/PageTitle';
import { ListHead, RowLabel } from '@/components/Rows';
import { Switch } from '@/components/Switch';

const headCell = { width: 90, textAlign: 'center' } as const;
const cell = { width: 90, display: 'flex', justifyContent: 'center' } as const;

export default function P2SetNotif() {
  /* Affichage immédiat : l'état local suit le clic, l'API est mise à jour en arrière-plan. */
  const [prefs, setPrefs] = useState(useNotificationPrefs());
  const toggle = (key: string, channel: 'email' | 'inApp') => {
    const next = prefs.map((p) => (p.key === key ? { ...p, [channel]: !p[channel] } : p));
    setPrefs(next);
    const { email, inApp } = next.find((p) => p.key === key)!;
    void saveNotificationPref(key, { email, inApp });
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
        {prefs.map((e) => {
          const { email: mailOn, inApp: appOn } = e;
          return (
            <div key={e.key} className="row" style={{ minHeight: 64 }}>
              <RowLabel title={e.label} meta={e.desc} />
              <span style={cell}>
                <Switch on={mailOn} label={`E-mail : ${e.label}`} onToggle={() => toggle(e.key, 'email')} />
              </span>
              <span style={cell}>
                <Switch on={appOn} label={`Dans le hub : ${e.label}`} onToggle={() => toggle(e.key, 'inApp')} />
              </span>
            </div>
          );
        })}
      </div>
    </SettingsPage>
  );
}
