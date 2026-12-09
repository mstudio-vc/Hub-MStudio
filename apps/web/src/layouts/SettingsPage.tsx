import type { ReactNode } from 'react';
import { AppShell } from './AppShell';
import { SettingsHeader, type SettingsTab } from './headers';

/** Page de réglages : coque + onglets. `maxWidth` empile le contenu dans une colonne de cette largeur. */
export function SettingsPage({ tab, maxWidth, children }: { tab: SettingsTab; maxWidth?: number; children: ReactNode }) {
  return (
    <AppShell rail="settings" header={<SettingsHeader tab={tab} />}>
      {maxWidth === undefined ? children : (
        <div className="rise" style={{ '--i': 0, maxWidth, display: 'flex', flexDirection: 'column', gap: 24 }}>{children}</div>
      )}
    </AppShell>
  );
}
