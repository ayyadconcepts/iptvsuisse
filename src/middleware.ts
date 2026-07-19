import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const locales = ['fr', 'de', 'it', 'en'];
const defaultLocale = 'fr';

// Map specific landing pages to their default languages
const defaultCityLocales: Record<string, string> = {
  'television-ip': 'fr',
  'iptv-geneve': 'fr',
  'iptv-lausanne': 'fr',
  'iptv-zurich': 'de',
  'iptv-basel': 'de',
  'iptv-bern': 'de',
  'iptv-ticino': 'it'
};

function getLocale(request: NextRequest): string {
  // Simple check for accept-language header
  const acceptLang = request.headers.get('accept-language');
  if (acceptLang) {
    const preferredLocale = acceptLang.split(',')[0].split('-')[0].toLowerCase();
    if (locales.includes(preferredLocale)) {
      return preferredLocale;
    }
  }
  return defaultLocale;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static files and API routes
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.') // like /favicon.ico, /images/logo.png
  ) {
    return NextResponse.next();
  }

  // Check if the path already has a locale
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  if (pathnameHasLocale) {
    return NextResponse.next();
  }

  // Handle paths without a locale
  // 1. Check if it's a specific city landing page that requires a default locale
  const slug = pathname.split('/')[1]; // e.g. "iptv-zurich" from "/iptv-zurich"
  if (slug && defaultCityLocales[slug]) {
    const cityLocale = defaultCityLocales[slug];
    request.nextUrl.pathname = `/${cityLocale}${pathname}`;
    return NextResponse.redirect(request.nextUrl);
  }

  // 2. Default redirect for everything else
  const locale = getLocale(request);
  request.nextUrl.pathname = `/${locale}${pathname === '/' ? '' : pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: [
    // Skip all internal paths (_next)
    '/((?!_next).*)',
    // Optional: only run on root (/) URL
    // '/'
  ],
};
