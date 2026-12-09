import { delay } from 'msw';
import { HttpResponse, http } from 'msw/http';
import type { GeneralSettings, NewApp, NewAsset, SourceKey, Startup } from '@/api/types';
import * as db from './db';

/** Délai de réponse simulé, en millisecondes (`VITE_API_DELAY`). */
const LATENCY = Number(import.meta.env.VITE_API_DELAY ?? 120);

const json = async (data: unknown, status = 200) => { await delay(LATENCY); return HttpResponse.json(data as never, { status }); };
const notFound = () => json({ message: 'Introuvable' }, 404);
const invalid = () => json({ message: 'Requête invalide' }, 400);

/** Exécute `fn` pour la startup de l'URL, ou répond 404 si elle n'existe pas. */
const withStartup = (id: unknown, fn: (s: Startup) => unknown) => {
  const s = db.startup(String(id));
  const data = s && fn(s);
  return data === undefined ? notFound() : json(data);
};

export const handlers = [
  /* Startups */
  http.get('/api/startups', () => json(db.startups())),
  http.get('/api/startups/:startup', ({ params }) => withStartup(params.startup, (s) => s)),
  http.get('/api/startups/:startup/brand', ({ params }) => withStartup(params.startup, db.brandBook)),

  /* Assets */
  http.get('/api/startups/:startup/assets', ({ params }) => withStartup(params.startup, db.categories)),
  http.get('/api/startups/:startup/assets/:kind', ({ params }) => withStartup(params.startup, (s) => db.categoryDetail(s, String(params.kind)))),
  http.get('/api/startups/:startup/assets/:kind/:folder', ({ params }) => withStartup(params.startup, (s) => db.folderDetail(s, String(params.kind), String(params.folder)))),
  http.post('/api/startups/:startup/assets', async ({ params, request }) => {
    const s = db.startup(String(params.startup));
    if (!s) return notFound();
    return db.addAsset(s, (await request.json()) as NewAsset) ? json({ ok: true }, 201) : invalid();
  }),

  /* Applications */
  http.get('/api/startups/:startup/apps', ({ params }) => withStartup(params.startup, db.apps)),
  http.get('/api/startups/:startup/apps/:app', ({ params }) => withStartup(params.startup, (s) => db.apps(s).find((a) => a.slug === params.app))),
  http.post('/api/startups/:startup/apps', async ({ params, request }) => {
    const s = db.startup(String(params.startup));
    if (!s) return notFound();
    const created = db.addApp(s, (await request.json()) as NewApp);
    return created ? json(created, 201) : invalid();
  }),

  /* Marketing */
  http.get('/api/startups/:startup/marketing/:family', ({ params }) => withStartup(params.startup, () => db.studio.templates[String(params.family)])),

  /* Studio */
  http.get('/api/activity', () => json(db.studio.activity)),
  http.get('/api/settings/general', () => json(db.studio.general)),
  http.put('/api/settings/general', async ({ request }) => {
    db.studio.general = (await request.json()) as GeneralSettings;
    return json(db.studio.general);
  }),
  http.get('/api/settings/members', () => json(db.studio.members)),
  http.get('/api/settings/notifications', () => json(db.studio.notifications)),
  http.put('/api/settings/notifications/:key', async ({ params, request }) => {
    const pref = db.studio.notifications.find((n) => n.key === params.key);
    if (!pref) return notFound();
    Object.assign(pref, (await request.json()) as { email: boolean; inApp: boolean });
    return json(pref);
  }),
  http.get('/api/settings/sources', () => json(db.studio.sources)),
  http.put('/api/settings/sources/:source/associations', async ({ params, request }) => {
    const source = db.studio.sources.sources[params.source as SourceKey];
    if (!source) return notFound();
    const { startup, value } = (await request.json()) as { startup: string; value: string };
    source.assoc[startup] = value;
    return json(source);
  }),
  http.get('/api/onboarding/sources', () => json(db.studio.onboarding)),
  http.put('/api/onboarding/sources/:source', async ({ params, request }) => {
    const source = db.studio.onboarding[params.source as SourceKey];
    if (!source) return notFound();
    Object.assign(source, (await request.json()) as { connected?: boolean; root?: string });
    return json(source);
  }),
];
