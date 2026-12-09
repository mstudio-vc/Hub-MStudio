import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { tint } from '@/lib/palette';
import { Ph } from '@/components/Icon';
import { FolderCard } from '@/components/FolderCard';
import { Tint } from '@/components/Tint';
import { FolderListPage } from '@/templates/FolderListPage';

const FOLDERS: { name: string; count: string; to?: string }[] = [
  { name: 'Intros', count: '3 versions', to: paths.P2AssVideosD },
  { name: 'Stories animées', count: '3 versions' },
];

export default function P2AssVideos() {
  return (
    <FolderListPage title="Vidéos" subtitle="2 sous-dossiers">
      {FOLDERS.map((f, i) => {
        const [bg, fg] = tint(i);
        return (
          <FolderCard key={f.name} i={i} to={f.to} name={f.name} sub={f.count}
            preview={<Tint bg={bg} fg={fg}><Ph d={ICONS.video} size={34} /></Tint>} />
        );
      })}
    </FolderListPage>
  );
}
