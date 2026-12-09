import { lazy, Suspense, type ComponentType } from 'react';
import { createBrowserRouter, Navigate, Outlet, ScrollRestoration } from 'react-router-dom';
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

export const router = createBrowserRouter([
  {
    element: <Root />,
    errorElement: <Missing />,
    children: [
      ...(Object.keys(paths) as ScreenId[]).map((id) => ({ path: paths[id], element: screen(id) })),
      { path: '*', element: <Navigate to={paths.P2Home} replace /> },
    ],
  },
]);
