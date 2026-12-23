import { NextRequest, NextResponse } from 'next/server';
import { defaultLocale, locales } from '@/i18n/config';
import { detectPreferredLanguage } from '@/lib/language-detector';

// Set by next-intl when the visitor picks a language in the selector.
const LOCALE_COOKIE = 'NEXT_LOCALE';

// Only the root path: every other URL already names its language.
export const config = { matcher: '/' };

export function proxy(request: NextRequest) {
  const chosen = request.cookies.get(LOCALE_COOKIE)?.value;
  const locale =
    locales.find((l) => l === chosen) ??
    detectPreferredLanguage(request.headers.get('accept-language'));

  // The default language stays at / through the rewrite in next.config.mjs.
  if (locale === defaultLocale) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;
  const response = NextResponse.redirect(url);
  response.headers.set('Cache-Control', 'private, no-store');
  response.headers.set('Vary', 'Accept-Language, Cookie');
  return response;
}
