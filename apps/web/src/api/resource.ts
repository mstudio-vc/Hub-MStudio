import { startTransition, use, useEffect, useState } from 'react';
import { http } from './http';

/** Réponses GET en cours ou reçues, par URL. */
const cache = new Map<string, Promise<unknown>>();
const listeners = new Set<() => void>();

/**
 * Lit une ressource GET. Suspend le rendu pendant le chargement (voir le `Suspense` du routeur)
 * et relance la lecture quand la ressource est invalidée.
 */
export function useResource<T>(url: string): T {
  const [, refresh] = useState(0);
  useEffect(() => {
    const listener = () => startTransition(() => refresh((n) => n + 1));
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  }, []);

  let pending = cache.get(url);
  if (!pending) {
    pending = http.get<T>(url);
    pending.catch(() => cache.delete(url));
    cache.set(url, pending);
  }
  return use(pending as Promise<T>);
}

/** Oublie les ressources dont l'URL commence par `prefix` : à appeler après une écriture. */
export function invalidate(prefix = ''): void {
  for (const url of [...cache.keys()]) if (url.startsWith(prefix)) cache.delete(url);
  listeners.forEach((l) => l());
}
