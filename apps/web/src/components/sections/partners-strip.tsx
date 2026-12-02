'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { SectionHeading } from '@/components/ui/section-heading';
import { getApiClient } from '@/lib/api-client';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const FALLBACK_LOGOS = Array.from(
  { length: 18 },
  (_, i) => `/images/partners/logo-${String(i + 1).padStart(2, '0')}.png`,
);

const MIN_TRACK_LENGTH = 10;

type Partner = { slug: string; name: string; logoUrl?: string | null };

type LogoItem = { key: string; slug: string; name: string; logo: string };

function chunkIntoRows(items: LogoItem[], rowCount: number): LogoItem[][] {
  const rows: LogoItem[][] = Array.from({ length: rowCount }, () => []);
  items.forEach((item, i) => {
    rows[i % rowCount].push(item);
  });
  return rows.map((row) => {
    if (!row.length) return items.slice(0, MIN_TRACK_LENGTH);
    const track: LogoItem[] = [];
    let n = 0;
    while (track.length < MIN_TRACK_LENGTH) {
      track.push({
        ...row[n % row.length],
        key: `${row[n % row.length].key}-r${track.length}`,
      });
      n += 1;
    }
    return track;
  });
}

function MarqueeRow({
  items,
  direction,
  duration,
  rowKey,
}: {
  items: LogoItem[];
  direction: 'left' | 'right';
  duration: number;
  rowKey: string;
}) {
  // Exact duplicate of one track → translateX(-50%) is a seamless cycle
  const loop = useMemo(() => [...items, ...items], [items]);

  return (
    <div className="partners-marquee-row relative overflow-hidden">
      <div
        className={cn(
          'flex w-max gap-3 will-change-transform md:gap-4',
          direction === 'left' ? 'animate-marquee-left' : 'animate-marquee-right',
        )}
        style={{ animationDuration: `${duration}s` }}
      >
        {loop.map((item, i) => (
          <Link
            key={`${rowKey}-${item.key}-${i}`}
            href={`/partners/${item.slug}`}
            className="flex h-20 w-36 shrink-0 items-center justify-center rounded-xl bg-white px-4 py-3 shadow-sm transition hover:shadow-md md:h-24 md:w-44 md:px-5"
          >
            <Image
              src={item.logo}
              alt={item.name}
              width={148}
              height={64}
              className="max-h-[70%] max-w-[70%] object-contain"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

export function PartnersStrip({ locale: localeProp }: { locale: string }) {
  const t = useTranslations('partners');
  const locale = useLocale() || localeProp;
  const [partners, setPartners] = useState<Partner[]>([]);

  useEffect(() => {
    getApiClient(locale)
      .get<Partner[]>('/partners')
      .then((r) => setPartners(r.data || []))
      .catch(() => setPartners([]));
  }, [locale]);

  const items = useMemo<LogoItem[]>(() => {
    const source =
      partners.length > 0
        ? partners
        : FALLBACK_LOGOS.map((logoUrl, i) => ({
            slug: `partner-${i + 1}`,
            name: `Partner ${i + 1}`,
            logoUrl,
          }));

    return source.map((p, i) => ({
      key: p.slug,
      slug: p.slug,
      name: p.name,
      logo:
        p.logoUrl && !p.logoUrl.endsWith('demo.svg')
          ? p.logoUrl
          : FALLBACK_LOGOS[i % FALLBACK_LOGOS.length],
    }));
  }, [partners]);

  const itemSignature = useMemo(() => items.map((i) => i.slug).join('|'), [items]);

  const rows = useMemo(() => chunkIntoRows(items, 3), [itemSignature, items]);
  const speeds = [18, 22, 20];
  const directions: Array<'left' | 'right'> = ['left', 'right', 'left'];

  return (
    <section className="mt-8 bg-ink-900 px-0 py-16 md:mt-10 md:py-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <SectionHeading title={t('title')} dark className="mx-auto text-center" />
      </div>

      <div className="partners-marquee relative mt-10 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-ink-900 via-ink-900/80 to-transparent md:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-ink-900 via-ink-900/80 to-transparent md:w-32" />

        <div className="flex flex-col gap-3 py-2 md:gap-4">
          {rows.map((row, i) => (
            <MarqueeRow
              key={`row-${i}-${itemSignature}`}
              rowKey={`row-${i}`}
              items={row}
              direction={directions[i]}
              duration={speeds[i]}
            />
          ))}
        </div>
      </div>

      <div className="mt-10 flex justify-center px-6">
        <Button
          asChild
          variant="outline"
          withArrow
          className="border-white/30 bg-transparent text-base text-white hover:bg-white/10"
        >
          <Link href="/partners">Partners & CSR connect</Link>
        </Button>
      </div>
    </section>
  );
}
