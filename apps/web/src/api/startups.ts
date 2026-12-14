import { useParams } from 'react-router-dom';
import { http } from './http';
import { invalidate, useResource } from './resource';
import type { App, AssetCategory, AssetCategoryDetail, AssetFolderDetail, AssetKind, BrandBook, NewApp, NewAsset, Startup, Template } from './types';

/** Identifiant de la startup de la page courante (paramètre `:startup` de l'URL). */
export function useStartupSlug(): string {
  const { startup } = useParams();
  if (!startup) throw new Error('Cette page n’est pas dans l’espace d’une startup.');
  return startup;
}

export const useStartups = () => useResource<Startup[]>('/startups');
/** Une startup désignée par son identifiant, hors de son espace. */
export const useStartupById = (slug: string) => useResource<Startup>(`/startups/${slug}`);
/** Startup de la page courante. */
export const useStartup = () => useResource<Startup>(`/startups/${useStartupSlug()}`);
export const useBrandBook = () => useResource<BrandBook>(`/startups/${useStartupSlug()}/brand`);

export const useAssetCategories = () => useResource<AssetCategory[]>(`/startups/${useStartupSlug()}/assets`);
export const useAssetCategory = (kind: AssetKind) => useResource<AssetCategoryDetail>(`/startups/${useStartupSlug()}/assets/${kind}`);
/** Dossier courant (paramètre `:folder`) d'une catégorie d'assets. */
export function useAssetFolder(kind: AssetKind) {
  const { folder } = useParams();
  return useResource<AssetFolderDetail>(`/startups/${useStartupSlug()}/assets/${kind}/${folder}`);
}

export const useApps = () => useResource<App[]>(`/startups/${useStartupSlug()}/apps`);
/** Application courante : paramètre `:app`, ou à défaut la première du type `fallback`. */
export function useApp(fallback: string) {
  const { app } = useParams();
  return useResource<App>(`/startups/${useStartupSlug()}/apps/${app ?? fallback}`);
}

export const useTemplates = (family: string) => useResource<Template[]>(`/startups/${useStartupSlug()}/marketing/${family}`);

export async function addAsset(startup: string, asset: NewAsset): Promise<void> {
  await http.post(`/startups/${startup}/assets`, asset);
  invalidate(`/startups/${startup}/assets`);
}

export async function addApp(startup: string, app: NewApp): Promise<App> {
  const created = await http.post<App>(`/startups/${startup}/apps`, app);
  invalidate(`/startups/${startup}/apps`);
  return created;
}
