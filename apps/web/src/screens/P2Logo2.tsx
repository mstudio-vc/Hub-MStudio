import { LogoMark, LogoWordmark } from '@/components/LogoMark';
import { LogoDetailPage } from '@/templates/LogoDetailPage';

export default function P2Logo2() {
  return (
    <LogoDetailPage slug="logo-horizontal" title="Logo horizontal" versions={['Couleur', 'Blanc', 'Noir', 'Monochrome']}
      preview={(v) => (
        <span style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
          <LogoMark v={v} box={92} radius={26} font={52} />
          <LogoWordmark v={v} size={72} />
        </span>
      )} />
  );
}
