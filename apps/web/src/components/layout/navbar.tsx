'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Menu, X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { DEFAULT_DRIVE_LINKS, publicNav } from '@/config/nav';
import { Button } from '@/components/ui/button';
import { LanguageSwitch } from './language-switch';
import { getApiClient } from '@/lib/api-client';
import { useLocale } from 'next-intl';
import { cn } from '@/lib/utils';

export function Navbar() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [drive, setDrive] = useState(DEFAULT_DRIVE_LINKS);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    getApiClient(locale)
      .get<any>('/content/home')
      .then((r) => {
        const section = r.data?.sections?.find((s: any) => s.key === 'drive_links');
        if (section?.blocks) {
          setDrive({
            videosUrl: section.blocks.videosUrl || DEFAULT_DRIVE_LINKS.videosUrl,
            documentsUrl: section.blocks.documentsUrl || DEFAULT_DRIVE_LINKS.documentsUrl,
          });
        }
      })
      .catch(() => undefined);
  }, [locale]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 p-3 md:p-5">
      <div
        className={cn(
          'pointer-events-auto mx-auto grid max-w-[92rem] grid-cols-[auto_1fr_auto] items-center gap-3 rounded-pill border px-4 py-2.5 shadow-soft transition-colors duration-300 md:px-7',
          scrolled ? 'border-ink-900/80 bg-ink-900' : 'border-ink-900/60 bg-ink-900/95',
        )}
      >
        <Link href="/" className="flex h-16 w-44 shrink-0 items-center py-1 md:h-[4.5rem] md:w-52" aria-label="wareguruji">
          <Image
            src="/images/brand/logo.svg"
            alt="Ware Guruji"
            className="h-full w-auto max-w-full object-contain object-left"
            priority
          />
        </Link>

        <nav className="hidden items-center justify-center gap-4 lg:flex xl:gap-7">
          {publicNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-[16px] font-medium text-white/75 transition hover:text-white"
            >
              {t(item.key)}
            </Link>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2 justify-self-end">
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href={drive.videosUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-pill border border-white/15 px-3 py-1.5 text-xs font-medium text-white/85 hover:border-white/40"
            >
              {t('videos')}
            </a>
            <a
              href={drive.documentsUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-pill border border-white/15 px-3 py-1.5 text-xs font-medium text-white/85 hover:border-white/40"
            >
              {t('documents')}
            </a>
            <LanguageSwitch />
            <Button asChild variant="outline">
              <Link href="/login">{t('account')}</Link>
            </Button>
            <Button asChild variant="saffron" withArrow>
              <Link href="/join">{t('join')}</Link>
            </Button>
          </div>

          <button
            type="button"
            className="rounded-full p-2 text-white lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Menu"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="pointer-events-auto mx-auto mt-2 max-w-[92rem] rounded-2xl border border-white/10 bg-ink-900 p-4 shadow-soft lg:hidden">
          <div className="flex flex-col gap-3">
            {publicNav.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="text-white/85 hover:text-white">
                {t(item.key)}
              </Link>
            ))}
            <a href={drive.videosUrl} target="_blank" rel="noreferrer" className="font-semibold text-saffron-300">
              {t('videos')}
            </a>
            <a href={drive.documentsUrl} target="_blank" rel="noreferrer" className="font-semibold text-saffron-300">
              {t('documents')}
            </a>
            <LanguageSwitch />
            <Button asChild variant="outline">
              <Link href="/login">{t('account')}</Link>
            </Button>
            <Button asChild variant="saffron" withArrow>
              <Link href="/join">{t('join')}</Link>
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
