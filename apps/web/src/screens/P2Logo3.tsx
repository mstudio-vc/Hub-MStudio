import { LogoMark, LogoWordmark } from '@/components/LogoMark';
import { LogoDetailPage } from '@/templates/LogoDetailPage';

export default function P2Logo3() {
  return (
    <LogoDetailPage slug="logo-vertical" title="Logo vertical" versions={['Couleur', 'Blanc', 'Noir']}
      preview={(v) => (
        <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 18 }}>
          <LogoMark v={v} box={110} radius={30} font={62} />
          <LogoWordmark v={v} size={60} />
        </span>
      )} />
  );
}
