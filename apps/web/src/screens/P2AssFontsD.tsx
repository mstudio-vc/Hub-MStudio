import { paths } from '@/lib/paths';
import { VersionCard } from '@/components/VersionCard';
import { VersionGridPage } from '@/templates/VersionGridPage';

const WEIGHTS: { name: string; weight: number; italic?: boolean }[] = [
  { name: 'Kumbh Sans Regular', weight: 400 },
  { name: 'Kumbh Sans SemiBold', weight: 600 },
  { name: 'Kumbh Sans ExtraBold', weight: 800 },
  { name: 'Kumbh Sans Italique', weight: 800, italic: true },
];

export default function P2AssFontsD() {
  return (
    <VersionGridPage parent={{ label: 'Typographies', to: paths.P2AssFonts }} title="Kumbh Sans" subtitle="4 fichiers de police · ZIP">
      {WEIGHTS.map((w, i) => (
        <VersionCard key={w.name} i={i} to={paths.P2AssFontsView} name={w.name} meta="ZIP · TTF, OTF, WOFF2">
          <span style={{ width: '100%', height: '100%', background: '#FAF5EA', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Kumbh Sans, sans-serif', fontWeight: w.weight, fontStyle: w.italic ? 'italic' : 'normal', fontSize: 64, color: '#0A46B0' }}>Aa</span>
        </VersionCard>
      ))}
    </VersionGridPage>
  );
}
