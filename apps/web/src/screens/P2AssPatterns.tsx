import { paths } from '@/lib/paths';
import { FolderCard } from '@/components/FolderCard';
import { FolderListPage } from '@/templates/FolderListPage';

const FOLDERS: { name: string; count: string; bg: string; to?: string }[] = [
  { name: 'Rayures diagonales', count: '3 versions', bg: 'repeating-linear-gradient(-35deg, #0A46B0 0 12px, #3F9AF2 12px 22px)', to: paths.P2AssPatternsD },
  { name: 'Points', count: '3 versions', bg: 'radial-gradient(#FFC000 3px, transparent 3px) 0 0 / 18px 18px, #0A46B0' },
  { name: 'Bandes', count: '3 versions', bg: 'repeating-linear-gradient(90deg, #FFC000 0 14px, #FAF5EA 14px 28px)' },
];

export default function P2AssPatterns() {
  return (
    <FolderListPage title="Patterns" subtitle="3 sous-dossiers">
      {FOLDERS.map((f, i) => (
        <FolderCard key={f.name} i={i} to={f.to} name={f.name} sub={f.count}
          preview={<span style={{ width: '100%', height: '100%', background: f.bg }} />} />
      ))}
    </FolderListPage>
  );
}
