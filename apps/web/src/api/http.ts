/** Erreur renvoyée par l'API (statut HTTP hors 2xx). */
export class ApiError extends Error {
  constructor(public readonly status: number, public readonly url: string) {
    super(`API ${status} : ${url}`);
  }
}

const BASE = import.meta.env.VITE_API_URL ?? '/api';

async function request<T>(method: string, url: string, body?: unknown): Promise<T> {
  const res = await fetch(BASE + url, {
    method,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!res.ok) throw new ApiError(res.status, url);
  return (res.status === 204 ? undefined : await res.json()) as T;
}

/** Seul point de sortie réseau du front. */
export const http = {
  get: <T>(url: string) => request<T>('GET', url),
  post: <T>(url: string, body?: unknown) => request<T>('POST', url, body),
  put: <T>(url: string, body?: unknown) => request<T>('PUT', url, body),
};
