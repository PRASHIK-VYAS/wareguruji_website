'use client';

import { Facebook, Instagram, Mail, Phone, Youtube } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { LanguageSwitch } from './language-switch';

const PHONE_DISPLAY = '+91 8668515224';
const PHONE_HREF = 'tel:+918668515224';
const EMAIL = 'dattajiware@gmail.com';
const EMAIL_HREF = 'mailto:dattajiware@gmail.com';

const socials = [
  { href: 'https://www.youtube.com', label: 'YouTube', Icon: Youtube },
  { href: 'https://www.instagram.com', label: 'Instagram', Icon: Instagram },
  { href: 'https://www.facebook.com', label: 'Facebook', Icon: Facebook },
] as const;

export function Footer() {
  const t = useTranslations('footer');
  const nav = useTranslations('nav');

  return (
    <footer className="relative border-t border-border bg-white px-6 pb-24 pt-14 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xl space-y-5">
            <p className="font-heading text-2xl font-semibold tracking-tight text-ink-900 md:text-3xl">
              wareguruji.com
            </p>

            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2.5 text-base text-ink-700 transition hover:text-green-700"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-cream-50 text-green-700">
                  <Phone className="h-4 w-4" aria-hidden />
                </span>
                <span>{PHONE_DISPLAY}</span>
              </a>
              <a
                href={EMAIL_HREF}
                className="inline-flex items-center gap-2.5 text-base text-ink-700 transition hover:text-green-700"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-cream-50 text-green-700">
                  <Mail className="h-4 w-4" aria-hidden />
                </span>
                <span className="break-all">{EMAIL}</span>
              </a>
            </div>

            <a
              href="https://wa.me/918668515224"
              className="inline-flex items-center gap-2 rounded-pill bg-green-700 px-5 py-2.5 text-base font-medium text-white shadow-card transition hover:bg-ink-900"
            >
              WhatsApp
            </a>
          </div>

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-10">
            <nav className="flex flex-wrap gap-x-6 gap-y-3 text-base text-ink-700">
              <Link href="/about" className="transition hover:text-green-700">
                {nav('about')}
              </Link>
              <Link href="/join" className="transition hover:text-green-700">
                {nav('join')}
              </Link>
              <Link href="/contact" className="transition hover:text-green-700">
                {nav('contact')}
              </Link>
              <Link href="/partners" className="transition hover:text-green-700">
                {nav('partners')}
              </Link>
              <Link href="/academy" className="transition hover:text-green-700">
                {nav('training')}
              </Link>
              <Link href="/contact#privacy" className="transition hover:text-green-700">
                {t('privacy')}
              </Link>
            </nav>
            <LanguageSwitch />
          </div>
        </div>

        <div className="w-full overflow-hidden py-2" aria-hidden>
          <p className="select-none whitespace-nowrap text-center font-heading text-[18vw] font-bold leading-none tracking-tighter text-ink-900/10 md:text-[14vw] lg:text-[12vw]">
            wareguruji
          </p>
        </div>

        <div className="flex flex-col gap-5 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-600">{t('rights')}</p>
          <div className="flex flex-wrap items-center gap-5">
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-ink-800 transition hover:text-green-700"
                aria-label={label}
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-cream-50 text-green-700">
                  <Icon className="h-4 w-4" aria-hidden />
                </span>
                <span>{label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
