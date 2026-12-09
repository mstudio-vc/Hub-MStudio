import { Device } from '@/components/Device';
import { AppDetailPage } from '@/templates/AppDetailPage';

const SCREENS = ['Tableau de bord', 'Commandes', 'Rapports'];
const NAV_ITEMS = 5;

function Desktop({ name, active }: { name: string; active: number }) {
  return (
    <Device name={name} width={330} height={236} radius={10}>
      <span style={{ display: 'flex', flex: 1, borderRadius: 6, overflow: 'hidden' }}>
        <span style={{ width: 70, background: '#173060', display: 'flex', flexDirection: 'column', gap: 8, padding: '12px 8px' }}>
          {Array.from({ length: NAV_ITEMS }, (_, k) => (
            <span key={k} style={{ height: 10, borderRadius: 5, background: k === active ? 'rgba(255,255,255,0.8)' : 'rgba(255,255,255,0.25)' }} />
          ))}
        </span>
        <span style={{ flex: 1, padding: 14, display: 'flex', flexDirection: 'column', gap: 10, background: '#FAF5EA' }}>
          <span style={{ display: 'flex', gap: 8 }}>
            <span style={{ flex: 1, height: 54, borderRadius: 10, background: '#FFC000' }} />
            <span style={{ flex: 1, height: 54, borderRadius: 10, background: '#fff' }} />
            <span style={{ flex: 1, height: 54, borderRadius: 10, background: '#fff' }} />
          </span>
          <span style={{ height: 110, borderRadius: 10, background: '#fff', border: '1px solid #E8E1CF' }} />
          <span style={{ height: 12, width: '60%', borderRadius: 6, background: '#E8E1CF' }} />
        </span>
      </span>
    </Device>
  );
}

export default function P2AppAdmin() {
  return (
    <AppDetailPage title="Back-office" claudeUrl="https://claude.ai/artifact/U7EzYRBNCBVuJC9Cs244Cz">
      {SCREENS.map((s, i) => <Desktop key={s} name={s} active={i} />)}
    </AppDetailPage>
  );
}
