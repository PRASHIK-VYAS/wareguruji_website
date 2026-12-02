'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { SectionHeading } from '@/components/ui/section-heading';
import { getApiClient } from '@/lib/api-client';
import { Button } from '@/components/ui/button';

const FALLBACK_LOGOS = Array.from({ length: 18 }, (_, i) => `/images/partners/logo-${String(i + 1).padStart(2, '0')}.png`);

type Partner = { slug: string; name: string; logoUrl?: string | null };

export function PartnersStrip({ locale: localeProp }: { locale: string }) {
  const t = useTranslations('partners');
  const locale = useLocale() || localeProp;
  const [partners, setPartners] = useState<Partner[]>([]);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    getApiClient(locale)
      .get<Partner[]>('/partners')
      .then((r) => setPartners(r.data || []))
      .catch(() => setPartners([]));
  }, [locale]);

  const items =
    partners.length > 0
      ? partners
      : FALLBACK_LOGOS.map((logoUrl, i) => ({ slug: `partner-${i + 1}`, name: `Partner ${i + 1}`, logoUrl }));

  function scrollBy(dir: number) {
    scroller.current?.scrollBy({ left: dir * 280, behavior: 'smooth' });
  }

  return (
    <section className="bg-cream-100 px-6 py-14 md:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title={t('title')} className="mx-auto text-center" />
        <div className="relative mt-8">
          <button
            type="button"
            aria-label="Previous partners"
            onClick={() => scrollBy(-1)}
            className="absolute -left-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white/90 shadow md:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <div
            ref={scroller}
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((p, i) => {
              const logo =
                p.logoUrl && !p.logoUrl.endsWith('demo.svg')
                  ? p.logoUrl
                  : FALLBACK_LOGOS[i % FALLBACK_LOGOS.length];
              return (
                <Link
                  key={p.slug}
                  href={`/partners/${p.slug}`}
                  className="flex h-28 w-44 shrink-0 snap-start items-center justify-center rounded-xl border border-border bg-white px-4 shadow-card transition hover:shadow-soft"
                >
                  <Image src={logo} alt={p.name} width={140} height={56} className="max-h-12 w-auto object-contain" />
                </Link>
              );
            })}
          </div>
          <button
            type="button"
            aria-label="Next partners"
            onClick={() => scrollBy(1)}
            className="absolute -right-2 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white/90 shadow md:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
        <div className="mt-8 flex justify-center">
          <Button asChild variant="outline" withArrow>
            <Link href="/partners">Partners & CSR connect</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
