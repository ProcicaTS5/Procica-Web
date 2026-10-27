export function getSiteUrl(): URL | undefined {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return undefined;
  const url = new URL(raw);
  if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password || url.pathname !== '/' || url.search || url.hash) {
    throw new Error("NEXT_PUBLIC_SITE_URL debe ser un origen válido sin ruta, credenciales ni parámetros.");
  }
  return url;
}

export function canIndexSite(): boolean {
  const url = getSiteUrl();
  return process.env.CONTENT_SOURCE === 'sanity' && process.env.CONTENT_APPROVED === 'true' && !!url && url.protocol === 'https:' && url.hostname !== 'localhost';
}

export function canonical(path: string): string | undefined {
  const url = getSiteUrl();
  return url ? new URL(path, url).toString() : undefined;
}
