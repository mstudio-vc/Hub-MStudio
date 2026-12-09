import { paths } from '@/lib/paths';
import { VersionCard } from '@/components/VersionCard';
import { VersionGridPage } from '@/templates/VersionGridPage';

const VERSIONS: { name: string; a: string; b: string }[] = [
  { name: 'Rayures · bleu', a: '#0A46B0', b: '#3F9AF2' },
  { name: 'Rayures · jaune', a: '#FFC000', b: '#FAF5EA' },
  { name: 'Rayures · blanc', a: '#FFFFFF', b: '#E6E6E4' },
];

export default function P2AssPatternsD() {
  return (
    <VersionGridPage parent={{ label: 'Patterns', to: paths.P2AssPatterns }} title="Rayures diagonales" subtitle="3 versions · AI, SVG, PNG">
      {VERSIONS.map((v, i) => (
        <VersionCard key={v.name} i={i} to={paths.P2AssPatternsView} name={v.name} meta="AI · SVG · PNG">
          <span style={{ width: '100%', height: '100%', background: `repeating-linear-gradient(-35deg, ${v.a} 0 16px, ${v.b} 16px 30px)` }} />
        </VersionCard>
      ))}
    </VersionGridPage>
  );
}
