'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import { useLocale, useTranslations } from 'next-intl';
import { X } from 'lucide-react';
import { Link } from '@/lib/i18n/routing';
import { SectionHeading } from '@/components/ui/section-heading';
import { getApiClient } from '@/lib/api-client';
import { pickLocalized } from '@wareguruji/shared';
import { cn } from '@/lib/utils';

type GalleryItem = {
  id: string;
  img: string;
  title: string;
  heightClass: string;
};

const FALLBACKS: GalleryItem[] = [
  { id: 'f1', img: '/images/schools/school-1.jpg', title: 'Campus life', heightClass: 'h-72' },
  { id: 'f2', img: '/images/schools/school-2.jpg', title: 'Learning together', heightClass: 'h-52' },
  { id: 'f3', img: '/images/schools/school-3.jpg', title: 'Village school', heightClass: 'h-64' },
  { id: 'f4', img: '/images/hero/jalindarnagar.jpg', title: 'Jalindarnagar', heightClass: 'h-56' },
  { id: 'f5', img: '/images/news/1.png', title: 'Mission moment', heightClass: 'h-72' },
  { id: 'f6', img: '/images/news/2.png', title: 'Community', heightClass: 'h-60' },
  { id: 'f7', img: '/images/news/3.png', title: 'Celebration', heightClass: 'h-48' },
  { id: 'f8', img: '/images/news/5.png', title: 'Skills day', heightClass: 'h-80' },
  { id: 'f9', img: '/images/news/4.png', title: 'Together', heightClass: 'h-56' },
];

const HEIGHTS = ['h-72', 'h-52', 'h-64', 'h-56', 'h-60', 'h-48', 'h-80', 'h-44'];
const COLUMN_DURATIONS = [28, 36, 31];

function splitColumns(items: GalleryItem[], count: number) {
  const cols: GalleryItem[][] = Array.from({ length: count }, () => []);
  items.forEach((item, i) => cols[i % count].push(item));
  return cols;
}

function GalleryCard({
  item,
  onOpen,
}: {
  item: GalleryItem;
  onOpen: (item: GalleryItem) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className={cn(
        'group relative w-full shrink-0 overflow-hidden rounded-2xl bg-white shadow-[0_12px_28px_-18px_rgba(31,82,51,0.35)]',
        item.heightClass,
      )}
    >
      <Image
        src={item.img}
        alt={item.title}
        fill
        className="object-cover transition duration-500 group-hover:scale-105"
        sizes="(max-width: 768px) 50vw, 33vw"
      />
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-900/70 to-transparent px-3 pb-3 pt-8 text-left text-sm font-medium text-white opacity-0 transition group-hover:opacity-100">
        {item.title}
      </span>
    </button>
  );
}

function ScrollingColumn({
  items,
  duration,
  onOpen,
}: {
  items: GalleryItem[];
  duration: number;
  onOpen: (item: GalleryItem) => void;
}) {
  const loop = useMemo(() => [...items, ...items], [items]);
  if (!items.length) return null;

  return (
    <div className="h-full overflow-hidden">
      <div
        className="flex flex-col gap-5 will-change-transform animate-marquee-up"
        style={{ animationDuration: `${duration}s` }}
      >
        {loop.map((item, i) => (
          <GalleryCard key={`${item.id}-${i}`} item={item} onOpen={onOpen} />
        ))}
      </div>
    </div>
  );
}

export function GalleryTeaser({ locale: localeProp }: { locale: string }) {
  const t = useTranslations('gallery');
  const locale = useLocale() || localeProp;
  const [items, setItems] = useState<GalleryItem[]>(FALLBACKS);
  const [active, setActive] = useState<GalleryItem | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    getApiClient(locale)
      .get<Array<{ id: string; url: string; title?: any }>>('/gallery')
      .then((r) => {
        const rows = r.data || [];
        if (!rows.length) {
          setItems(FALLBACKS);
          return;
        }
        setItems(
          rows.slice(0, 12).map((img, i) => {
            const title =
              img.title && typeof img.title === 'object'
                ? pickLocalized(img.title, locale as 'mr' | 'en' | 'hi')
                : typeof img.title === 'string'
                  ? img.title
                  : 'Gallery';
            return {
              id: img.id,
              img: img.url,
              title,
              heightClass: HEIGHTS[i % HEIGHTS.length],
            };
          }),
        );
      })
      .catch(() => setItems(FALLBACKS));
  }, [locale]);

  const columns = useMemo(() => splitColumns(items, 3), [items]);

  return (
    <section className="bg-cream-50 px-6 py-16 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex items-end justify-between gap-4">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-saffron-500" aria-hidden />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron-500">Galleries</p>
            </div>
            <SectionHeading title={t('title')} />
          </div>
          <Link href="/gallery" className="shrink-0 text-sm font-semibold text-green-700 hover:text-saffron-500">
            See all →
          </Link>
        </div>

        <div
          className="mt-10 h-[560px] overflow-hidden md:h-[640px]"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent, black 12%, black 88%, transparent)',
          }}
        >
          <div className="flex h-full justify-center gap-5">
            {columns.map((col, i) => (
              <div
                key={i}
                className={cn('h-full min-w-0', i === 2 ? 'hidden md:block md:flex-1' : 'flex-1')}
              >
                <ScrollingColumn items={col} duration={COLUMN_DURATIONS[i]} onOpen={setActive} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {mounted && active
        ? createPortal(
            <div
              className="fixed inset-0 z-[80] flex items-center justify-center bg-ink-900/70 p-4"
              onClick={() => setActive(null)}
              role="dialog"
              aria-modal="true"
            >
              <button
                type="button"
                className="absolute right-4 top-4 rounded-full bg-white/90 p-2 text-ink-900"
                aria-label="Close"
                onClick={() => setActive(null)}
              >
                <X className="h-5 w-5" />
              </button>
              <div
                className="relative max-h-[85vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-black"
                onClick={(e) => e.stopPropagation()}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={active.img} alt={active.title} className="max-h-[85vh] w-full object-contain" />
                <p className="bg-ink-900 px-4 py-3 text-center text-sm text-white">{active.title}</p>
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
