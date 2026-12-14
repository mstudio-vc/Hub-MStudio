import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import './styles/hubv2.css';
import './styles/global.css';

/** Tant qu'il n'y a pas de backend, l'API est simulée dans le navigateur (désactivable avec `VITE_API_MOCK=off`). */
async function startMock() {
  if (import.meta.env.VITE_API_MOCK === 'off') return;
  if (import.meta.env.VITE_API_MOCK === 'inline') {
    const { installInlineMock } = await import('./mocks/inline');
    return installInlineMock();
  }
  const { worker } = await import('./mocks/browser');
  await worker.start({ onUnhandledFrame: 'bypass', quiet: true });
}

startMock().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
});
