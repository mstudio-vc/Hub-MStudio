import { useTo } from '@/lib/nav';
import { ICONS } from '@/lib/icons';
import { useAssetFolder, useStartup } from '@/api/startups';
import type { AssetKind } from '@/api/types';
import { StartupPage } from '@/layouts/StartupPage';
import { Ph } from '@/components/Icon';
import { PageTitle } from '@/components/PageTitle';
import { VersionCard } from '@/components/VersionCard';
import { ItemThumb } from '@/components/AssetVisual';
import { tintOf } from '@/components/Tint';
import { ASSET_KINDS } from './assetKinds';

/** Contenu d'un sous-dossier d'assets : fil d'Ariane, titre, grille de `VersionCard`. */
export function AssetFolderPage({ kind }: { kind: Exclude<AssetKind, 'logo'> }) {
  const to = useTo();
  const startup = useStartup();
  const { category, folder, items } = useAssetFolder(kind);
  const view = ASSET_KINDS[kind];
  const parent = { label: category.name, to: to(view.list) };

  return (
    <StartupPage
      tab="assets"
      back={parent}
      crumbs={[{ label: 'Assets', to: to('P2Assets') }, parent, { label: folder.name }]}
    >
      <PageTitle title={folder.name} subtitle={folder.summary} />
      <section className="grid" style={{ gridTemplateColumns: `repeat(auto-fill, minmax(${view.minCol ?? 240}px, 1fr))` }} aria-label={view.gridLabel ?? folder.name}>
        {items.map((it, i) => {
          const tint = tintOf(startup.brand, i);
          const flat = view.flat && it.visual.type === 'icon' ? { bg: tint[0], fg: tint[1], d: ICONS[it.visual.icon] } : null;
          return (
            <VersionCard key={it.slug} i={i} to={to(view.item, { item: it.slug })} name={it.cardName} meta={it.meta} aspect={view.gridAspect} flat={flat ?? undefined}>
              {flat ? <Ph d={flat.d} size={view.gridIcon} /> : <ItemThumb s={startup} visual={it.visual} tint={tint} icon={view.gridIcon} />}
            </VersionCard>
          );
        })}
      </section>
    </StartupPage>
  );
}
