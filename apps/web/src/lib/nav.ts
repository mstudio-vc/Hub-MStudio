import { useParams } from 'react-router-dom';
import { pathTo, type PathParams, type ScreenId } from './paths';

/**
 * Fabrique de liens relative à la page courante : `to('P2Assets')` reprend les paramètres de l'URL
 * (startup, dossier, élément) ; `extra` les complète ou les remplace.
 */
export function useTo() {
  const current = useParams();
  return (id: ScreenId, extra?: PathParams): string => pathTo(id, { ...current, ...extra });
}
