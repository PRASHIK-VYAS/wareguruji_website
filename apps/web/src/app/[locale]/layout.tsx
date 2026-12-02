import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { Baloo_2, Inter, Mukta } from 'next/font/google';
import { routing } from '@/lib/i18n/routing';
import { AppProviders } from '@/providers/app-providers';
import { PageFrame } from '@/components/layout/frame';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { StickyJoinCta } from '@/components/layout/sticky-join-cta';
import '@/styles/globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-baloo',
  display: 'swap',
});

const baloo2 = Baloo_2({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-display',
  display: 'swap',
});

const mukta = Mukta({
  subsets: ['latin', 'devanagari'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-mukta',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!routing.locales.includes(locale as any)) notFound();
  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${inter.variable} ${baloo2.variable} ${mukta.variable}`}>
      <body>
        <NextIntlClientProvider messages={messages}>
          <AppProviders>
            <PageFrame>
              <Navbar />
              <main>{children}</main>
              <Footer />
              <StickyJoinCta />
            </PageFrame>
          </AppProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
