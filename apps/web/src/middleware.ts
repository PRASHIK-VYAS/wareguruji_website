import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './lib/i18n/routing';

const intlMiddleware = createMiddleware(routing);

const protectedPrefixes = ['/school', '/company', '/admin'];

export default function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  const localeMatch = pathname.match(/^\/(mr|en|hi)(\/.*)?$/);
  const pathWithoutLocale = localeMatch?.[2] || '/';
  const needsAuth = protectedPrefixes.some((p) => pathWithoutLocale.startsWith(p));
  if (needsAuth) {
    const token = req.cookies.get('access_token')?.value || req.cookies.get('refresh_token')?.value;
    if (!token) {
      const locale = localeMatch?.[1] || 'mr';
      const url = req.nextUrl.clone();
      url.pathname = `/${locale}/login`;
      url.searchParams.set('returnUrl', pathname);
      return NextResponse.redirect(url);
    }
  }
  return intlMiddleware(req);
}

export const config = {
  matcher: ['/', '/(mr|en|hi)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)'],
};
