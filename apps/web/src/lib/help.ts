import { ICONS } from './icons';
import type { ScreenId } from './paths';

/** Raccourci de la page d'aide : une tâche courante et l'écran où la faire. */
export type HelpGuide = { screen: ScreenId; title: string; desc: string; icon: string };

/** Question fréquente de la page d'aide. */
export type HelpQuestion = { q: string; a: string };

/** Tâches courantes, dans l'ordre d'affichage. */
export const HELP_GUIDES: HelpGuide[] = [
  { screen: 'P2Home', title: 'Trouver une startup', desc: 'Les 20 startups du studio, leur brand book, leurs assets et leurs applications.', icon: ICONS.store },
  { screen: 'P2Onboarding', title: 'Configurer le hub', desc: 'Relier Drive, Canva, Figma et Claude, puis choisir le dossier de chaque startup.', icon: ICONS.bolt },
  { screen: 'P2Connect', title: 'Gérer les sources', desc: 'Voir l’état des connexions et changer le dossier lié à une startup.', icon: ICONS.shield },
  { screen: 'P2Settings', title: 'Inviter l’équipe', desc: 'Donner accès au hub et choisir ce que chacun peut voir.', icon: ICONS.users },
  { screen: 'P2SetNotif', title: 'Régler les notifications', desc: 'Choisir quand le hub vous prévient d’un changement.', icon: ICONS.bell },
  { screen: 'P2Activity', title: 'Suivre l’activité', desc: 'Ce qui a changé récemment, toutes startups confondues.', icon: ICONS.chart },
];

/** Questions fréquentes, dans l'ordre d'affichage. */
export const HELP_FAQ: HelpQuestion[] = [
  {
    q: 'D’où viennent les assets d’une startup ?',
    a: 'Des sources connectées : Google Drive pour les fichiers, Figma pour les logos et la charte, Canva pour les modèles marketing. Le hub les lit dans le dossier choisi pour chaque startup ; il ne les recopie pas.',
  },
  {
    q: 'Comment ajouter un logo, une photo ou un document ?',
    a: 'Dans l’espace de la startup, ouvrez Assets puis « Ajouter un asset ». Choisissez la catégorie, déposez le fichier : il rejoint le dossier de la startup.',
  },
  {
    q: 'Une startup peut-elle voir les fichiers des autres ?',
    a: 'Non. Chaque startup ne voit que son propre dossier. Seule l’équipe du M Studio a accès à toutes les startups.',
  },
  {
    q: 'Comment ajouter une application ?',
    a: 'Dans l’espace de la startup, ouvrez Applications puis « Ajouter une application » et collez le lien publié de l’application. Elle apparaît ensuite dans le menu Applications de la startup.',
  },
  {
    q: 'Je ne trouve pas un modèle marketing.',
    a: 'Les modèles viennent du dossier Canva de la startup. Vérifiez dans Réglages › Connexions que le bon dossier est lié, puis rouvrez l’onglet Marketing.',
  },
  {
    q: 'Le hub n’affiche pas la dernière version d’un fichier.',
    a: 'Rechargez la page : le hub relit les sources à chaque ouverture. Si le fichier manque toujours, vérifiez qu’il est bien dans le dossier lié à la startup.',
  },
];

/** Contact pour toute question restée sans réponse : la liste de l'équipe du studio. */
export const HELP_CONTACT: { screen: ScreenId; label: string } = { screen: 'P2Settings', label: 'Voir l’équipe du studio' };
