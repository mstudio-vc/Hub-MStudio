import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

/** Intercepte les appels `/api/*` du navigateur et y répond avec les données simulées. */
export const worker = setupWorker(...handlers);
