import { useCallback, useEffect, useState } from 'react';

export type RoutePath =
  | '/'
  | '/products'
  | '/support'
  | '/privacy'
  | '/terms'
  | '/contact';

const VALID_ROUTES = new Set<RoutePath>([
  '/',
  '/products',
  '/support',
  '/privacy',
  '/terms',
  '/contact',
]);

function normalizePath(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.has(clean as RoutePath)) {
    return clean as RoutePath;
  }
  return '/';
}

export function useRouter() {
  const [path, setPath] = useState<RoutePath>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const [rawPath, hash] = to.split('#');
    const targetPath = normalizePath(rawPath || '/');
    const currentPath = normalizePath(window.location.pathname);

    if (targetPath !== currentPath) {
      window.history.pushState({}, '', hash ? `${targetPath}#${hash}` : targetPath);
      setPath(targetPath);
    } else if (hash) {
      window.history.pushState({}, '', `${targetPath}#${hash}`);
    }

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return { path, navigate };
}
