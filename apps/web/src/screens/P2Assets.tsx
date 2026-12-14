import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTo } from '@/lib/nav';
import { ICONS } from '@/lib/icons';
import { useAssetCategories } from '@/api/startups';
import type { AssetKind } from '@/api/types';
import { StartupPage } from '@/layouts/StartupPage';
import { Ph, PH } from '@/components/Icon';
import { PageToolbar } from '@/components/PageTitle';
import { FolderCard } from '@/components/FolderCard';
import { FilterSelect, ViewToggle, type ViewMode } from '@/components/ViewControls';
import { ASSET_LIST } from '@/templates/assetKinds';

/** Icône de chaque catégorie sur sa carte. */
const KIND_ICONS: Record<AssetKind, string> = {
  logo: ICONS.star, photos: ICONS.image, illustrations: ICONS.shapes, patterns: ICONS.checkerboard,
  icones: PH.grid, typographies: ICONS.textAa, documents: ICONS.fileText, videos: ICONS.video,
};

type FilterKey = 'type' | 'format' | 'source';
const FILTERS: { key: FilterKey; label: string; options: string[] }[] = [
  { key: 'type', label: 'Type', options: ['Identité visuelle', 'Médias', 'Documents'] },
  { key: 'format', label: 'Format', options: ['AI', 'SVG', 'PNG', 'JPG', 'PDF', 'MP4', 'ZIP'] },
  { key: 'source', label: 'Source', options: ['Illustrator', 'Figma', 'Drive'] },
];

export default function P2Assets() {
  const to = useTo();
  const folders = useAssetCategories();
  const [view, setView] = useState<ViewMode>('grid');
  const [f, setF] = useState<Record<FilterKey, string>>({ type: '', format: '', source: '' });

  const visible = folders.map((a) => FILTERS.every(({ key }) => !f[key] || a[key].includes(f[key])));
  const empty = !visible.some(Boolean);

  return (
    <StartupPage tab="assets">
      <PageToolbar title="Assets" subtitle="Un dossier par type de fichier.">
        {FILTERS.map(({ key, label, options }) => (
          <FilterSelect key={key} label={label} options={options} value={f[key]} onChange={(v) => setF({ ...f, [key]: v })} />
        ))}
        <ViewToggle view={view} onChange={setView} />
        <Link className="btn btn-p" to={to('P2AddAsset')}><Ph d={PH.plusSquare} size={16} />Ajouter un asset</Link>
      </PageToolbar>
      <section className={view === 'grid' ? 'vgrid' : 'vlist'} style={{ paddingTop: 8 }} aria-label="Assets">
        {folders.map((a, i) => (
          <FolderCard key={a.kind} i={i} to={to(ASSET_LIST[a.kind])} name={a.name} sub={a.sub} frame="none" chevronSize={16} hidden={!visible[i]}
            preview={<Ph d={KIND_ICONS[a.kind]} size={34} />} />
        ))}
      </section>
      {empty && <p className="muted" role="status">Aucun résultat avec ces filtres.</p>}
    </StartupPage>
  );
}
