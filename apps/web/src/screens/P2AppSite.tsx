import type { Brand } from '@/api/types';
import { Device } from '@/components/Device';
import { AppDetailPage } from '@/templates/AppDetailPage';

/** Sections du site et couleur de marque de leur bandeau. */
const SCREENS: { name: string; bg: 'primary' | 'soft' | 'accent' }[] = [
  { name: 'Accueil', bg: 'primary' },
  { name: 'Fonctionnalités', bg: 'soft' },
  { name: 'Contact', bg: 'accent' },
];

function Page({ brand, name, bg }: { brand: Brand; name: string; bg: string }) {
  return (
    <Device name={name} width={300} height={230} radius={8}>
      <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 22, padding: '0 12px', borderBottom: '1px solid #E8E1CF' }}>
        <span style={{ width: 40, height: 8, borderRadius: 4, background: brand.primary }} />
        <span style={{ width: 70, height: 8, borderRadius: 4, background: '#E8E1CF' }} />
      </span>
      <span style={{ flex: 1, background: bg, padding: 14, display: 'flex', flexDirection: 'column', gap: 8, justifyContent: 'center' }}>
        <span style={{ height: 16, width: '70%', borderRadius: 6, background: 'rgba(255,255,255,0.8)' }} />
        <span style={{ height: 10, width: '50%', borderRadius: 5, background: 'rgba(255,255,255,0.5)' }} />
        <span style={{ marginTop: 8, height: 22, width: 90, borderRadius: 11, background: brand.accent }} />
      </span>
    </Device>
  );
}

export default function P2AppSite() {
  return (
    <AppDetailPage kind="site-web">
      {(brand) => SCREENS.map((s) => <Page key={s.name} brand={brand} name={s.name} bg={brand[s.bg]} />)}
    </AppDetailPage>
  );
}
