'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { LanguageSwitch } from './language-switch';

export function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');
  return (
    <footer className="relative border-t border-border bg-white px-6 pb-24 pt-16 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:justify-between">
        <div>
          <p className="font-heading text-xl font-semibold text-ink-900">wareguruji.com</p>
          <p className="mt-2 max-w-sm text-sm text-ink-600">{t('contact')}</p>
          <a
            href="https://wa.me/918668515224"
            className="mt-4 inline-flex items-center gap-2 rounded-pill bg-green-700 px-4 py-2 text-sm font-medium text-white shadow-card transition hover:bg-ink-900"
          >
            WhatsApp
          </a>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-ink-600">
          <Link href="/about" className="hover:text-green-700">
            {nav('about')}
          </Link>
          <Link href="/join" className="hover:text-green-700">
            {nav('join')}
          </Link>
          <Link href="/contact" className="hover:text-green-700">
            {nav('contact')}
          </Link>
          <Link href="/partners" className="hover:text-green-700">
            {nav('partners')}
          </Link>
          <Link href="/academy" className="hover:text-green-700">
            {nav('training')}
          </Link>
          <span>{t('privacy')}</span>
        </div>
        <LanguageSwitch />
      </div>
      <div className="mx-auto mt-10 max-w-7xl overflow-hidden">
        <p className="select-none whitespace-nowrap font-heading text-[13vw] font-bold leading-none tracking-tighter text-cream-100 md:text-[11vw]">
          wareguruji
        </p>
      </div>
      <div className="mx-auto mt-4 flex max-w-7xl items-center justify-between border-t border-border pt-4 text-xs text-ink-600">
        <p>{t('rights')}</p>
        <div className="flex gap-3 font-semibold text-ink-700">
          <a href="https://www.youtube.com" aria-label="YouTube">
            YT
          </a>
          <a href="https://www.instagram.com" aria-label="Instagram">
            IG
          </a>
          <a href="https://www.facebook.com" aria-label="Facebook">
            FB
          </a>
        </div>
      </div>
    </footer>
  );
}
