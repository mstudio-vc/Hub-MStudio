import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { tint } from '@/lib/palette';
import { Ph } from '@/components/Icon';
import { Tint } from '@/components/Tint';
import { VersionCard } from '@/components/VersionCard';
import { VersionGridPage } from '@/templates/VersionGridPage';

const ICON_ASSETS: { name: string; d: string }[] = [
  { name: 'Fork knife', d: ICONS.forkKnife },
  { name: 'Receipt', d: ICONS.receipt },
  { name: 'Storefront', d: ICONS.store },
  { name: 'Chart line up', d: ICONS.chart },
  { name: 'Qr code', d: ICONS.qr },
  { name: 'Device mobile', d: ICONS.phone },
  { name: 'Cooking pot', d: ICONS.pot },
  { name: 'Bowl food', d: ICONS.bowl },
  { name: 'Credit card', d: ICONS.card },
  { name: 'Bell', d: ICONS.bell },
  { name: 'Shield check', d: ICONS.shield },
  { name: 'Lightning', d: ICONS.bolt },
];

export default function P2AssIconsD() {
  return (
    <VersionGridPage parent={{ label: 'Icônes', to: paths.P2AssIcons }} title="Alimentation" subtitle="12 icônes pleines · SVG, PNG" minCol={170}>
      {ICON_ASSETS.map((ic, i) => {
        const [bg, fg] = tint(i);
        return (
          <VersionCard key={ic.name} i={i} to={paths.P2AssIconsView} name={ic.name} meta="SVG · PNG" aspect="1 / 1">
            <Tint bg={bg} fg={fg}><Ph d={ic.d} size={44} /></Tint>
          </VersionCard>
        );
      })}
    </VersionGridPage>
  );
}
