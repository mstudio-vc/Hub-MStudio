import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { tint } from '@/lib/palette';
import { Ph } from '@/components/Icon';
import { FolderCard } from '@/components/FolderCard';
import { Tint } from '@/components/Tint';
import { FolderListPage } from '@/templates/FolderListPage';

const FOLDERS: { name: string; count: string; to?: string }[] = [
  { name: 'Équipe en salle', count: '3 versions', to: paths.P2AssPhotosD },
  { name: 'Cuisine en action', count: '3 versions' },
  { name: 'Plats servis', count: '3 versions' },
  { name: 'Clients', count: '3 versions' },
];

export default function P2AssPhotos() {
  return (
    <FolderListPage title="Photos" subtitle="4 sous-dossiers">
      {FOLDERS.map((f, i) => {
        const [bg, fg] = tint(i);
        return (
          <FolderCard key={f.name} i={i} to={f.to} name={f.name} sub={f.count}
            preview={<Tint bg={bg} fg={fg}><Ph d={ICONS.camera} size={34} /></Tint>} />
        );
      })}
    </FolderListPage>
  );
}
