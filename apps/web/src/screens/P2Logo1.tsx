import { LogoMark } from '@/components/LogoMark';
import { LogoDetailPage } from '@/templates/LogoDetailPage';

export default function P2Logo1() {
  return (
    <LogoDetailPage slug="logo-principal" title="Logo principal" versions={['Couleur', 'Blanc', 'Noir', 'Monochrome']}
      preview={(v) => <LogoMark v={v} box={150} radius={40} font={84} />} />
  );
}
