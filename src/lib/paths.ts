export const BASE_URL = import.meta.env.BASE_URL;

function normalizedBase(): string {
  if (!BASE_URL) return '/';
  return BASE_URL.endsWith('/') ? BASE_URL.slice(0, -1) : BASE_URL;
}

export function withBase(path: string): string {
  const base = normalizedBase();

  if (!path.startsWith('/')) {
    path = `/${path}`;
  }

  if (base === '' || base === '/') {
    return path;
  }

  if (path === '/') {
    return `${base}/`;
  }

  return `${base}${path}`;
}

export function stripBase(pathname: string): string {
  const base = normalizedBase();
  if (base === '' || base === '/') return pathname;
  if (!pathname.startsWith(base)) return pathname;

  const stripped = pathname.slice(base.length);
  return stripped === '' ? '/' : stripped;
}
