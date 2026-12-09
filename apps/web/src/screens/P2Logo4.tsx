import { LogoMark } from '@/components/LogoMark';
import { LogoDetailPage } from '@/templates/LogoDetailPage';

export default function P2Logo4() {
  return (
    <LogoDetailPage slug="logo-icone" title="Logo icône" versions={['Couleur', 'Blanc', 'Noir']}
      preview={(v) => <LogoMark v={v} box={150} radius={40} font={84} />} />
  );
}
