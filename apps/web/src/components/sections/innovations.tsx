'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { SectionHeading } from '@/components/ui/section-heading';
import { getApiClient } from '@/lib/api-client';
import { cn } from '@/lib/utils';

type Item = { id: string; title: string; body: string; coverUrl?: string | null };

export function Innovations({ title, locale: localeProp }: { title: string; locale: string }) {
  const locale = useLocale() || localeProp;
  const [items, setItems] = useState<Item[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    getApiClient(locale)
      .get<Item[]>('/innovations')
      .then((r) => setItems(r.data || []))
      .catch(() => setItems([]));
  }, [locale]);

  return (
    <section className="px-6 py-20 md:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title={title} />
        <div className="mt-8 flex gap-4 overflow-x-auto pb-4">
          {items.map((item, i) => {
            const open = active === i;
            return (
              <article
                key={item.id}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                tabIndex={0}
                className={cn(
                  'flex min-w-[280px] max-w-[300px] cursor-pointer flex-col overflow-hidden rounded-xl border shadow-card transition duration-300 md:min-w-[300px]',
                  open
                    ? 'border-transparent bg-ink-900 text-white shadow-soft md:scale-[1.02]'
                    : 'border-border bg-white text-ink-900 hover:border-green-700/40',
                )}
              >
                <div className="relative h-52 w-full shrink-0 md:h-56">
                  <Image
                    src={item.coverUrl || '/images/schools/school-1.jpg'}
                    alt=""
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="font-heading text-xl font-semibold">{item.title}</p>
                  <div
                    className={cn(
                      'grid transition-all duration-300',
                      open ? 'mt-3 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0',
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className={cn('text-base leading-relaxed', open ? 'text-white/95' : 'text-ink-600')}>
                        {item.body}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
