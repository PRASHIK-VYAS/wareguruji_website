'use client';

import Image from 'next/image';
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

const columns = [
  {
    title: 'Mission',
    links: [
      { href: '/about', label: 'About' },
      { href: '/jalindarnagar', label: 'Jalindarnagar' },
      { href: '/wablewadi', label: 'Wablewadi' },
      { href: '/vision-mission', label: 'Vision & Mission' },
      { href: '/map', label: 'Map' },
    ],
  },
  {
    title: 'Schools',
    links: [
      { href: '/schools', label: 'All schools' },
      { href: '/pillars', label: 'Five pillars' },
      { href: '/join', label: 'Join a school' },
    ],
  },
  {
    title: 'Media',
    links: [
      { href: '/gallery', label: 'Gallery' },
      { href: '/news', label: 'News' },
      { href: '/#videos', label: 'Videos' },
    ],
  },
  {
    title: 'Partners',
    links: [
      { href: '/partners', label: 'Partners & CSR' },
      { href: '/academy', label: 'Academy' },
    ],
  },
  {
    title: 'Support',
    links: [
      { href: '/join', label: 'Join the mission' },
      { href: '/contact', label: 'Contact' },
      { href: '/contact#privacy', label: 'Privacy' },
      { href: '/login', label: 'Account' },
    ],
  },
] as const;

export function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="relative border-t border-green-900/20 bg-ink-900 px-6 pb-24 pt-14 text-white md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-md space-y-5">
            <Link href="/" className="flex h-20 w-56 items-center" aria-label="wareguruji">
              <Image src="/images/brand/logo.svg" alt="Ware Guruji" className="h-full w-auto max-w-full object-contain object-left" />
            </Link>
            <p className="text-sm leading-relaxed text-white/70 md:text-base">
              Mission Raytechi Shala — village ZP schools as places of living, learning, achieving, growing and
              earning.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-x-6">
              <a href={PHONE_HREF} className="inline-flex items-center gap-2.5 text-sm text-white/85 transition hover:text-saffron-300">
                <Phone className="h-4 w-4 text-saffron-400" aria-hidden />
                {PHONE_DISPLAY}
              </a>
              <a href={EMAIL_HREF} className="inline-flex items-center gap-2.5 text-sm text-white/85 transition hover:text-saffron-300">
                <Mail className="h-4 w-4 text-saffron-400" aria-hidden />
                <span className="break-all">{EMAIL}</span>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/join"
                className="inline-flex items-center rounded-pill bg-saffron-500 px-5 py-2.5 text-sm font-semibold text-ink-900 transition hover:bg-saffron-400"
              >
                Join the mission
              </Link>
              <a
                href="https://wa.me/918668515224"
                className="inline-flex items-center rounded-pill border border-white/20 px-5 py-2.5 text-sm font-medium text-white transition hover:border-white/50"
              >
                WhatsApp
              </a>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="mb-3 text-sm font-semibold tracking-wide text-white">{col.title}</p>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link.href + link.label}>
                      <Link href={link.href} className="text-sm text-white/65 transition hover:text-saffron-300">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="w-full overflow-hidden py-1" aria-hidden>
          <p className="select-none whitespace-nowrap text-center font-heading text-[18vw] font-bold leading-none tracking-tighter text-saffron-500/15 md:text-[14vw] lg:text-[12vw]">
            wareguruji
          </p>
        </div>

        <div className="flex flex-col gap-5 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-white/55">{t('rights')}</p>
          <div className="flex flex-wrap items-center gap-4">
            <LanguageSwitch />
            {socials.map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-saffron-400 hover:text-saffron-300"
                aria-label={label}
              >
                <Icon className="h-4 w-4" aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
