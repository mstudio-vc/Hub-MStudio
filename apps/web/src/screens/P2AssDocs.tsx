import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { tint } from '@/lib/palette';
import { Ph } from '@/components/Icon';
import { FolderCard } from '@/components/FolderCard';
import { Tint } from '@/components/Tint';
import { FolderListPage } from '@/templates/FolderListPage';

const FOLDERS: { name: string; count: string; to?: string }[] = [
  { name: 'Brand book', count: '2 versions', to: paths.P2AssDocsD },
  { name: 'Charte graphique', count: '2 versions' },
  { name: 'Guides d’usage', count: '2 versions' },
  { name: 'Partenaires', count: '2 versions' },
];

export default function P2AssDocs() {
  return (
    <FolderListPage title="Documents" subtitle="4 sous-dossiers">
      {FOLDERS.map((f, i) => {
        const [bg, fg] = tint(i);
        return (
          <FolderCard key={f.name} i={i} to={f.to} name={f.name} sub={f.count}
            preview={<Tint bg={bg} fg={fg}><Ph d={ICONS.fileText} size={34} /></Tint>} />
        );
      })}
    </FolderListPage>
  );
}
