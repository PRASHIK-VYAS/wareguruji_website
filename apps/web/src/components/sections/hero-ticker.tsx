'use client';

import { Link } from '@/lib/i18n/routing';

export type HeroTickerProps = {
  message: string;
  ctaLabel: string;
  ctaHref: string;
};

function TickerChunk({ message, ctaLabel, ctaHref }: HeroTickerProps) {
  return (
    <div className="mx-8 flex shrink-0 items-center gap-4">
      <span className="h-2 w-2 shrink-0 rounded-full bg-saffron-500" aria-hidden />
      <span className="whitespace-nowrap text-sm font-medium text-white md:text-base">{message}</span>
      <Link
        href={ctaHref}
        className="inline-flex shrink-0 items-center gap-1.5 rounded-md bg-white px-3 py-1 text-sm font-semibold text-green-800 transition hover:bg-cream-50"
      >
        {ctaLabel}
        <span aria-hidden>↗</span>
      </Link>
    </div>
  );
}

export function HeroTicker({ message, ctaLabel, ctaHref }: HeroTickerProps) {
  if (!message) return null;

  const props = { message, ctaLabel, ctaHref };
  // Two identical halves so translateX(-50%) loops seamlessly
  const half = (
    <div className="flex shrink-0 items-center">
      <TickerChunk {...props} />
      <TickerChunk {...props} />
    </div>
  );

  return (
    <div className="hero-ticker relative z-30 flex h-12 shrink-0 items-center overflow-hidden border-t border-white/10 bg-ink-900 text-white">
      <div className="relative flex h-full flex-1 items-center overflow-hidden">
        <div
          className="flex w-max will-change-transform animate-marquee-left"
          style={{ animationDuration: '40s' }}
        >
          {half}
          {half}
        </div>
      </div>
    </div>
  );
}
