import { Link as RouterLink, useLocation, useNavigate, useParams } from 'react-router-dom';
import type { ReactNode } from 'react';

export const routing = {
  locales: ['mr', 'en', 'hi'] as const,
  defaultLocale: 'mr',
  localePrefix: 'always' as const,
};

function withLocale(href: string, locale: string) {
  if (!href.startsWith('/')) return href;
  if (/^\/(mr|en|hi)(\/|$)/.test(href)) return href;
  if (href === '/') return `/${locale}`;
  return `/${locale}${href}`;
}

export function Link({
  href,
  locale,
  children,
  className,
  ...rest
}: {
  href: string;
  locale?: string;
  children?: ReactNode;
  className?: string;
}) {
  const params = useParams();
  const loc = locale || params.locale || routing.defaultLocale;
  return (
    <RouterLink to={withLocale(href, loc)} className={className} {...rest}>
      {children}
    </RouterLink>
  );
}

export function usePathname() {
  const { pathname } = useLocation();
  const { locale } = useParams();
  if (locale && (pathname === `/${locale}` || pathname.startsWith(`/${locale}/`))) {
    const rest = pathname.slice(locale.length + 1);
    return rest || '/';
  }
  return pathname;
}

export function useRouter() {
  const navigate = useNavigate();
  const params = useParams();
  return {
    push: (href: string) => navigate(withLocale(href, params.locale || routing.defaultLocale)),
    replace: (href: string, opts?: { locale?: string }) =>
      navigate(withLocale(href, opts?.locale || params.locale || routing.defaultLocale), { replace: true }),
    back: () => navigate(-1),
  };
}

export function redirect({ href, locale }: { href: string; locale: string }) {
  if (typeof window !== 'undefined') window.location.assign(withLocale(href, locale));
}
