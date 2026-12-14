import { ICONS } from './icons';
import { paths, type ScreenId } from './paths';

/** Famille de modèles : `slug` est son identifiant dans l'API et le dernier segment de son URL. */
export type MktFamily = { id: ScreenId; slug: string; name: string; desc: string; icon: string; domaine: string[] };

export const MKT_DOMAINES = ['Digital', 'Print', 'Événementiel', 'Communication'] as const;

const family = (id: ScreenId, name: string, desc: string, domaine: string, icon: string): MktFamily => ({ id, slug: paths[id].split('/').pop()!, name, desc, icon, domaine: [domaine] });

/** Familles de modèles marketing, dans l'ordre d'affichage. */
export const MKT_FAMILIES: MktFamily[] = [
  family('P2MktSocial', 'Réseaux sociaux', 'Posts, stories, carrousels, couvertures', 'Digital', ICONS.heart),
  family('P2Mkt1', 'Publicité', 'Bannières web, annonces Meta et Google', 'Digital', ICONS.target),
  family('P2Mkt2', 'Emailing', 'Newsletters et e-mails de campagne', 'Digital', ICONS.mail),
  family('P2Mkt3', 'Vidéo et motion', 'Intros, stories animées, sous-titres', 'Digital', ICONS.video),
  family('P2MktPrint', 'Print', 'Flyers, affiches, kakemonos, papeterie', 'Print', ICONS.flag),
  family('P2Mkt4', 'Packaging et signalétique', 'Emballages, étiquettes, PLV, enseignes', 'Print', ICONS.pack),
  family('P2Mkt5', 'Événementiel', 'Stands, badges, invitations, goodies, textile', 'Événementiel', ICONS.ticket),
  family('P2Mkt6', 'Presse et lancement', 'Communiqués, présentations, campagnes', 'Communication', ICONS.megaphone),
];

export function mktFamily(id: ScreenId): MktFamily {
  const f = MKT_FAMILIES.find((x) => x.id === id);
  if (!f) throw new Error(`Famille marketing inconnue : ${id}`);
  return f;
}
