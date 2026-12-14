import { getResponse } from 'msw';
import { handlers } from './handlers';

/**
 * Variante sans service worker, pour l'aperçu hébergé (artifact) où ils sont interdits :
 * les appels `fetch` vers `/api` sont résolus directement par les handlers MSW.
 */
export function installInlineMock() {
  const native = window.fetch.bind(window);
  window.fetch = async (input, init) => {
    const request = new Request(input instanceof Request ? input : new URL(String(input), location.href), init);
    if (new URL(request.url).pathname.startsWith('/api')) {
      const response = await getResponse(handlers, request);
      if (response) return response;
    }
    return native(input, init);
  };
}
