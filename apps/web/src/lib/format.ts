/** Transforme un libellé en segment de nom de fichier (comportement de la maquette : les lettres accentuées deviennent des tirets). */
export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-');
