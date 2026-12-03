'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { pickLocalized, type LocalizedText } from '@wareguruji/shared';
import { getApiClient } from '@/lib/api-client';
import { Link } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/button';
import { HeroTicker } from '@/components/sections/hero-ticker';
import { cn } from '@/lib/utils';

type BgSlide = { src: string; alt?: string };

type TickerBlock = {
  enabled?: boolean;
  message?: LocalizedText | string;
  ctaLabel?: LocalizedText | string;
  ctaHref?: string;
};

const FALLBACK_BACKGROUNDS: BgSlide[] = [
  { src: '/images/hero/campus-1.jpg', alt: 'School campus' },
  { src: '/images/hero/campus-2.jpg', alt: 'Campus grounds' },
  { src: '/images/hero/jalindarnagar.jpg', alt: 'Jalindarnagar' },
  { src: '/images/schools/school-1.jpg', alt: 'School campus' },
  { src: '/images/schools/school-2.jpg', alt: 'Learning together' },
  { src: '/images/hero/visitors.jpg', alt: 'Visitors with students' },
];

const FALLBACK_TICKER = {
  enabled: true,
  message: {
    mr: 'मिशन रयतेची शाळा: गावातील शाळांसाठी सामील व्हा — वेळेवर अपडेट, लिंक्स आणि सूचना मिळवा.',
    en: 'Join Mission Raytechi Shala — get updates, links, and school-building notifications on your phone.',
    hi: 'मिशन रयतेची शाळा से जुड़ें — अपडेट, लिंक और सूचनाएँ सीधे अपने फ़ोन पर पाएँ।',
  },
  ctaLabel: { mr: 'सामील व्हा', en: 'Join Now', hi: 'जुड़ें' },
  ctaHref: '/join',
};

const SLIDE_MS = 5500;

export function Hero({ locale: localeProp }: { locale: string }) {
  const locale = useLocale() || localeProp;
  const lang = locale as 'mr' | 'en' | 'hi';
  const t = useTranslations('hero');
  const [backgrounds, setBackgrounds] = useState<BgSlide[]>(FALLBACK_BACKGROUNDS);
  const [active, setActive] = useState(0);
  const [ticker, setTicker] = useState<TickerBlock>(FALLBACK_TICKER);

  useEffect(() => {
    getApiClient(locale)
      .get<any>('/content/home')
      .then((r) => {
        const blocks = r.data?.sections?.find((x: any) => x.key === 'hero')?.blocks;
        if (Array.isArray(blocks?.slides) && blocks.slides.length) {
          const images = blocks.slides
            .map((s: any) => {
              if ((s?.type === 'image' || !s?.type) && s?.src) {
                return { src: String(s.src), alt: s.alt ? String(s.alt) : '' };
              }
              return null;
            })
            .filter(Boolean) as BgSlide[];
          if (images.length) {
            // FALLBACK already swapped school-3 → visitors; keep CMS from re-adding it.
            const seen = new Set([
              ...FALLBACK_BACKGROUNDS.map((b) => b.src),
              '/images/schools/school-3.jpg',
            ]);
            const extras = images.filter((b) => !seen.has(b.src));
            setBackgrounds([...FALLBACK_BACKGROUNDS, ...extras]);
          }
        }
        if (blocks?.ticker && typeof blocks.ticker === 'object') {
          setTicker({ ...FALLBACK_TICKER, ...blocks.ticker });
        }
      })
      .catch(() => {
        /* keep fallbacks */
      });
  }, [locale]);

  useEffect(() => {
    if (backgrounds.length < 2) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % backgrounds.length);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [backgrounds.length]);

  const showTicker = ticker.enabled !== false;
  const message =
    typeof ticker.message === 'string'
      ? ticker.message
      : pickLocalized(ticker.message || FALLBACK_TICKER.message, lang);
  const ctaLabel =
    typeof ticker.ctaLabel === 'string'
      ? ticker.ctaLabel
      : pickLocalized(ticker.ctaLabel || FALLBACK_TICKER.ctaLabel, lang);
  const ctaHref = ticker.ctaHref || '/join';

  return (
    <section className="relative mb-2">
      <div className="relative mx-4 mt-28 overflow-hidden rounded-xl md:mx-6 md:mt-32">
        <div className="relative flex min-h-[78vh] flex-col bg-ink-900">
          <div className="relative min-h-[68vh] flex-1 overflow-hidden md:min-h-[72vh]">
            {backgrounds.map((bg, i) => (
              <img
                key={`${bg.src}-${i}`}
                src={bg.src}
                alt={bg.alt || ''}
                draggable={false}
                className={cn(
                  'absolute inset-0 h-full w-full object-cover transition-opacity duration-[1200ms] ease-out',
                  i === active ? 'opacity-100' : 'opacity-0',
                )}
              />
            ))}
            <div className="absolute inset-0 bg-gradient-to-r from-ink-900/75 via-ink-900/35 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-ink-900/20" />

            <div className="pointer-events-none absolute bottom-0 right-0 z-[15] w-[min(88%,20rem)] sm:w-[24rem] md:w-[28rem] lg:w-[34rem]">
              <img
                src="/images/brand/guru-cutout.png"
                alt="Ware Guruji"
                draggable={false}
                className="h-auto w-full object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.45)]"
              />
            </div>

            <div className="relative z-20 flex h-full min-h-[68vh] flex-col justify-end px-6 pb-[min(48%,18rem)] pt-28 md:min-h-[72vh] md:max-w-[55%] md:px-10 md:pb-12 lg:px-14">
              <div className="max-w-xl space-y-4 text-white md:pb-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron-300">{t('eyebrow')}</p>
                <h1 className="font-heading text-3xl font-semibold leading-tight md:text-5xl lg:text-6xl">{t('headline')}</h1>
                <p className="max-w-md text-base leading-relaxed text-white/85 md:text-lg">{t('sub')}</p>
                <Button asChild variant="saffron" withArrow className="mt-2">
                  <Link href="/join">{t('cta')}</Link>
                </Button>
              </div>
            </div>

            <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2 md:bottom-6">
              {backgrounds.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  aria-current={i === active ? 'true' : undefined}
                  onClick={() => setActive(i)}
                  className={cn(
                    'h-2 w-2 rounded-full transition',
                    i === active ? 'bg-white' : 'bg-white/40 hover:bg-white/70',
                  )}
                />
              ))}
            </div>
          </div>

          {showTicker ? <HeroTicker message={message} ctaLabel={ctaLabel} ctaHref={ctaHref} /> : null}
        </div>
      </div>
    </section>
  );
}
