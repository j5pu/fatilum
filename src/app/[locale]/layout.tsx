import './globals.css'
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { locales } from "@/i18n/config";
import React from "react";
import { getDirection, getIntl } from "@/lib/intl";
import { getHost } from "@/lib/host";
import LayoutClient from "./layout-client";
import { getEnhancedMetadata } from "./layout-metadata";
import en from '@/messages/en.json';
import es from '@/messages/es.json';
import ee from '@/messages/ee.json';
import pt from '@/messages/pt.json';
import it from '@/messages/it.json';
import fr from '@/messages/fr.json';
import de from '@/messages/de.json';

type LayoutProps = {
  params: Promise<{ locale: string }>;
  children: React.ReactNode;
};

const messagesByLocale = {
  en,
  es,
  ee,
  pt,
  it,
  fr,
  de,
} as const;

type Locale = keyof typeof messagesByLocale;

export async function generateMetadata(
  props: any,
): Promise<Metadata> {
  const { locale } = await props.params;
  if (!hasLocale(locales, locale)) notFound();
  const intl = await getIntl(locale);
  const info = await getHost()

  return getEnhancedMetadata(locale, info, intl);
}


export default async function RootLayout({params, children}: LayoutProps) {
  const { locale } = await params;
  // Any other first segment is a 404 instead of a copy of the home page.
  if (!hasLocale(locales, locale)) notFound();
  const dir = getDirection(locale);
  const messages = messagesByLocale[locale as Locale] || messagesByLocale.en;

  return (
    <html lang={locale === 'ee' ? 'et' : locale} dir={dir} suppressHydrationWarning>
      <head />
      <body>
        <LayoutClient
          locale={locale}
          messages={messages}
        >
          {children}
        </LayoutClient>
      </body>
    </html>
  )
}
