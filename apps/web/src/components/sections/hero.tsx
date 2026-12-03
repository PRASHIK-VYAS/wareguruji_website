'use client';

import { useEffect, useMemo, useState } from 'react';
import { useLocale } from 'next-intl';
import { pickLocalized, type LocalizedText } from '@wareguruji/shared';
import { getApiClient } from '@/lib/api-client';
import Carousel from '@/components/react-bits/carousel/Carousel';
import { HeroTicker } from '@/components/sections/hero-ticker';

type Slide =
  | { type: 'video'; src: string; poster?: string }
  | { type: 'image'; src: string; alt?: string };

type TickerBlock = {
  enabled?: boolean;
  message?: LocalizedText | string;
  ctaLabel?: LocalizedText | string;
  ctaHref?: string;
};

const FALLBACK_SLIDES: Slide[] = [
  { type: 'video', src: '/videos/hero.mp4', poster: '/images/hero/jalindarnagar.jpg' },
  { type: 'image', src: '/images/hero/jalindarnagar.jpg', alt: 'Jalindarnagar' },
  { type: 'image', src: '/images/schools/school-1.jpg', alt: 'School campus' },
  { type: 'image', src: '/images/schools/school-2.jpg', alt: 'Learning together' },
  { type: 'image', src: '/images/schools/school-3.jpg', alt: 'Village school' },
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

function SlideMedia({ slide }: { slide: Slide }) {
  if (slide.type === 'video') {
    return (
      <video
        className="h-full w-full scale-[1.08] object-cover"
        src={slide.src}
        poster={slide.poster || '/images/hero/jalindarnagar.jpg'}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-label="Wareguruji mission video"
      />
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="h-full w-full object-cover" src={slide.src} alt={slide.alt || ''} draggable={false} />
  );
}

export function Hero({ locale: localeProp }: { locale: string }) {
  const locale = useLocale() || localeProp;
  const lang = locale as 'mr' | 'en' | 'hi';
  const [slides, setSlides] = useState<Slide[]>(FALLBACK_SLIDES);
  const [ticker, setTicker] = useState<TickerBlock>(FALLBACK_TICKER);

  useEffect(() => {
    getApiClient(locale)
      .get<any>('/content/home')
      .then((r) => {
        const blocks = r.data?.sections?.find((x: any) => x.key === 'hero')?.blocks;
        if (Array.isArray(blocks?.slides) && blocks.slides.length) {
          setSlides(
            blocks.slides
              .map((s: any) => {
                if (s?.type === 'video' && s.src) {
                  return { type: 'video' as const, src: String(s.src), poster: s.poster ? String(s.poster) : undefined };
                }
                if ((s?.type === 'image' || !s?.type) && s?.src) {
                  return { type: 'image' as const, src: String(s.src), alt: s.alt ? String(s.alt) : '' };
                }
                return null;
              })
              .filter(Boolean) as Slide[],
          );
        }
        if (blocks?.ticker && typeof blocks.ticker === 'object') {
          setTicker({ ...FALLBACK_TICKER, ...blocks.ticker });
        }
      })
      .catch(() => {
        /* keep fallbacks */
      });
  }, [locale]);

  const items = useMemo(
    () =>
      slides.map((slide, i) => (
        <div key={`${slide.type}-${i}`} className="h-full w-full overflow-hidden">
          <SlideMedia slide={slide} />
        </div>
      )),
    [slides],
  );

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
      <div className="relative mx-4 mt-4 overflow-hidden rounded-xl md:mx-6 md:mt-6">
        <div className="relative flex min-h-[78vh] flex-col bg-ink-900">
          <div className="hero-carousel relative min-h-0 flex-1">
            <Carousel
              items={items}
              baseWidth="100%"
              aspectRatio={16 / 10}
              gap={0}
              radius={0}
              frame={false}
              effect="fade"
              indicator="dots"
              arrows={false}
              loop
              autoplay
              autoplayDelay={6000}
              pauseOnHover
              draggable
              theme="dark"
              className="hero-media-carousel h-full w-full max-w-none"
              style={{ width: '100%', maxWidth: 'none', height: '100%' }}
            />
          </div>
          {showTicker ? <HeroTicker message={message} ctaLabel={ctaLabel} ctaHref={ctaHref} /> : null}
        </div>
      </div>
    </section>
  );
}
