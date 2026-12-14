import { lazy, Suspense, type ComponentType } from 'react';
import { createBrowserRouter, createHashRouter, Navigate, Outlet, ScrollRestoration } from 'react-router-dom';
import { paths, type ScreenId } from './lib/paths';

const modules = import.meta.glob<{ default: ComponentType }>('./screens/*.tsx');

function screen(id: ScreenId) {
  const load = modules[`./screens/${id}.tsx`];
  if (!load) throw new Error(`Écran manquant : ${id}`);
  const Screen = lazy(load);
  return <Screen />;
}

function Root() {
  return (
    <Suspense fallback={null}>
      <ScrollRestoration />
      <Outlet />
    </Suspense>
  );
}

/** Une ressource introuvable (startup, dossier ou application inconnus) ramène à l'accueil. */
function Missing() {
  return <Navigate to={paths.P2Home} replace />;
}

// Aperçu hébergé (artifact) : routage par hash, car le serveur ne connaît pas les URL de l'app.
const createRouter = import.meta.env.VITE_ROUTER === 'hash' ? createHashRouter : createBrowserRouter;

export const router = createRouter([
  {
    element: <Root />,
    errorElement: <Missing />,
    children: [
      ...(Object.keys(paths) as ScreenId[]).map((id) => ({ path: paths[id], element: screen(id) })),
      { path: '*', element: <Navigate to={paths.P2Home} replace /> },
    ],
  },
]);
