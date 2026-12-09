import { useTo } from '@/lib/nav';
import { useAssetCategory, useStartup } from '@/api/startups';
import type { AssetFolder, AssetKind } from '@/api/types';
import { StartupPage } from '@/layouts/StartupPage';
import { PageTitle } from '@/components/PageTitle';
import { FolderCard } from '@/components/FolderCard';
import { FolderCover } from '@/components/AssetVisual';
import { tintOf } from '@/components/Tint';
import { ASSET_KINDS, LOGO_SCREENS } from './assetKinds';

/** Liste des sous-dossiers d'une catégorie d'assets : fil d'Ariane, titre, grille de `FolderCard`. */
export function AssetCategoryPage({ kind }: { kind: AssetKind }) {
  const to = useTo();
  const startup = useStartup();
  const { category, folders } = useAssetCategory(kind);
  const isLogo = kind === 'logo';
  const n = folders.length;

  const link = (f: AssetFolder) => (
    f.visual.type === 'logo' ? to(LOGO_SCREENS[f.visual.layout]) : to(ASSET_KINDS[kind as Exclude<AssetKind, 'logo'>].folder, { folder: f.slug })
  );

  return (
    <StartupPage
      tab="assets"
      back={{ to: to('P2Assets'), label: 'Assets' }}
      crumbs={[{ label: 'Assets', to: to('P2Assets') }, { label: category.name }]}
    >
      <PageTitle title={category.name} subtitle={isLogo ? `${n} type${n > 1 ? 's' : ''} de logo` : category.sub} />
      <section className="vgrid" aria-label={isLogo ? 'Types de logo' : category.name} style={{ paddingTop: 8 }}>
        {folders.map((f, i) => (
          <FolderCard key={f.slug} i={i} to={link(f)} name={f.name} sub={f.count} frame={isLogo ? 'open' : 'clip'}
            preview={<FolderCover s={startup} visual={f.visual} tint={tintOf(startup.brand, i)} />} />
        ))}
      </section>
    </StartupPage>
  );
}
