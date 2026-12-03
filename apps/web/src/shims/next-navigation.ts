import { useLocation, useNavigate, useParams as useRouteParams, useSearchParams as useRouteSearch } from 'react-router-dom';

export function useParams<T extends Record<string, string | undefined> = Record<string, string>>() {
  return useRouteParams() as T;
}

export function usePathname() {
  return useLocation().pathname;
}

export function useSearchParams() {
  return useRouteSearch();
}

export function useRouter() {
  const navigate = useNavigate();
  return {
    push: (href: string) => navigate(href),
    replace: (href: string) => navigate(href, { replace: true }),
    back: () => navigate(-1),
    refresh: () => window.location.reload(),
  };
}

export function notFound() {
  throw new Error('Not found');
}

export function redirect(url: string) {
  if (typeof window !== 'undefined') window.location.assign(url);
}
