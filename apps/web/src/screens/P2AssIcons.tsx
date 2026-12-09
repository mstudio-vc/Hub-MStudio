import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { tint } from '@/lib/palette';
import { Ph } from '@/components/Icon';
import { FolderCard } from '@/components/FolderCard';
import { Tint } from '@/components/Tint';
import { FolderListPage } from '@/templates/FolderListPage';

const FOLDERS: { name: string; count: string; d: string; to?: string }[] = [
  {
    name: 'Alimentation', count: '3 versions', to: paths.P2AssIconsD,
    d: ICONS.forkKnife,
  },
  {
    name: 'Paiement', count: '3 versions',
    d: ICONS.card,
  },
  {
    name: 'Interface', count: '3 versions',
    d: ICONS.bell,
  },
  {
    name: 'Statistiques', count: '3 versions',
    d: ICONS.chart,
  },
];

export default function P2AssIcons() {
  return (
    <FolderListPage title="Icônes" subtitle="4 sous-dossiers">
      {FOLDERS.map((f, i) => {
        const [bg, fg] = tint(i);
        return (
          <FolderCard key={f.name} i={i} to={f.to} name={f.name} sub={f.count}
            preview={<Tint bg={bg} fg={fg}><Ph d={f.d} size={34} /></Tint>} />
        );
      })}
    </FolderListPage>
  );
}
