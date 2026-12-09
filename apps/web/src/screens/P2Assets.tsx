import { useState } from 'react';
import { Link } from 'react-router-dom';
import { paths } from '@/lib/paths';
import { ICONS } from '@/lib/icons';
import { StartupPage } from '@/layouts/StartupPage';
import { Ph, PH } from '@/components/Icon';
import { PageToolbar } from '@/components/PageTitle';
import { FolderCard } from '@/components/FolderCard';
import { FilterSelect, ViewToggle, type ViewMode } from '@/components/ViewControls';

type Folder = { name: string; sub: string; to: string; icon: string; type: string[]; format: string[]; source: string[] };

const FOLDERS: Folder[] = [
  { name: 'Logo', sub: '4 sous-dossiers', to: paths.P2Logos, type: ['Identité visuelle'], format: ['AI', 'PNG', 'PDF'], source: ['Illustrator'],
    icon: ICONS.star },
  { name: 'Photos', sub: '4 sous-dossiers', to: paths.P2AssPhotos, type: ['Médias'], format: ['JPG', 'PNG'], source: ['Drive'],
    icon: ICONS.image },
  { name: 'Illustrations', sub: '4 sous-dossiers', to: paths.P2AssIllus, type: ['Identité visuelle'], format: ['AI', 'PNG', 'SVG'], source: ['Illustrator'],
    icon: ICONS.shapes },
  { name: 'Patterns', sub: '3 sous-dossiers', to: paths.P2AssPatterns, type: ['Identité visuelle'], format: ['AI', 'SVG', 'PNG'], source: ['Illustrator'],
    icon: ICONS.checkerboard },
  { name: 'Icônes', sub: '4 sous-dossiers', to: paths.P2AssIcons, type: ['Identité visuelle'], format: ['SVG'], source: ['Figma'], icon: PH.grid },
  { name: 'Typographies', sub: '2 sous-dossiers', to: paths.P2AssFonts, type: ['Documents'], format: ['ZIP', 'PDF'], source: ['Drive'],
    icon: ICONS.textAa },
  { name: 'Documents', sub: '4 sous-dossiers', to: paths.P2AssDocs, type: ['Documents'], format: ['PDF'], source: ['Drive'],
    icon: ICONS.fileText },
  { name: 'Vidéos', sub: '2 sous-dossiers', to: paths.P2AssVideos, type: ['Médias'], format: ['MP4'], source: ['Drive'],
    icon: ICONS.video },
];

type FilterKey = 'type' | 'format' | 'source';
const FILTERS: { key: FilterKey; label: string; options: string[] }[] = [
  { key: 'type', label: 'Type', options: ['Identité visuelle', 'Médias', 'Documents'] },
  { key: 'format', label: 'Format', options: ['AI', 'SVG', 'PNG', 'JPG', 'PDF', 'MP4', 'ZIP'] },
  { key: 'source', label: 'Source', options: ['Illustrator', 'Figma', 'Drive'] },
];

export default function P2Assets() {
  const [view, setView] = useState<ViewMode>('grid');
  const [f, setF] = useState<Record<FilterKey, string>>({ type: '', format: '', source: '' });

  const visible = FOLDERS.map((a) => FILTERS.every(({ key }) => !f[key] || a[key].includes(f[key])));
  const empty = !visible.some(Boolean);

  return (
    <StartupPage tab="assets" back={{ to: paths.P2Home, label: 'Toutes les startups' }}>
      <PageToolbar title="Assets" subtitle="Un dossier par type de fichier.">
        {FILTERS.map(({ key, label, options }) => (
          <FilterSelect key={key} label={label} options={options} value={f[key]} onChange={(v) => setF({ ...f, [key]: v })} />
        ))}
        <ViewToggle view={view} onChange={setView} />
        <Link className="btn btn-p" to={paths.P2AddAsset}><Ph d={PH.plusSquare} size={16} />Ajouter un asset</Link>
      </PageToolbar>
      <section className={view === 'grid' ? 'vgrid' : 'vlist'} style={{ paddingTop: 8 }} aria-label="Assets">
        {FOLDERS.map((a, i) => (
          <FolderCard key={a.name} i={i} to={a.to} name={a.name} sub={a.sub} frame="none" chevronSize={16} hidden={!visible[i]}
            preview={<Ph d={a.icon} size={34} />} />
        ))}
      </section>
      {empty && <p className="muted" role="status">Aucun résultat avec ces filtres.</p>}
    </StartupPage>
  );
}
