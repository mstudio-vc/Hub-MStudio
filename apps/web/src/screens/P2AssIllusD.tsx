import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { tint } from '@/lib/palette';
import { Ph } from '@/components/Icon';
import { Tint } from '@/components/Tint';
import { VersionCard } from '@/components/VersionCard';
import { VersionGridPage } from '@/templates/VersionGridPage';

const ILLUS: { name: string; d: string }[] = [
  {
    name: 'Cuisine · Marmite',
    d: ICONS.pot,
  },
  {
    name: 'Cuisine · Couvert',
    d: ICONS.forkKnife,
  },
  {
    name: 'Cuisine · Bol',
    d: ICONS.bowl,
  },
  {
    name: 'Cuisine · Boutique',
    d: ICONS.store,
  },
  {
    name: 'Cuisine · Ticket',
    d: ICONS.receipt,
  },
  {
    name: 'Cuisine · Courbe',
    d: ICONS.chart,
  },
];

export default function P2AssIllusD() {
  return (
    <VersionGridPage parent={{ label: 'Illustrations', to: paths.P2AssIllus }} title="Cuisine" subtitle="6 illustrations · AI, SVG, PNG">
      {ILLUS.map((it, i) => {
        const [bg, fg] = tint(i);
        return (
          <VersionCard key={it.name} i={i} to={paths.P2AssIllusView} name={it.name} meta="AI · SVG · PNG">
            <Tint bg={bg} fg={fg}><Ph d={it.d} size={60} /></Tint>
          </VersionCard>
        );
      })}
    </VersionGridPage>
  );
}
