'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { SectionHeading } from '@/components/ui/section-heading';
import { getApiClient } from '@/lib/api-client';
import { cn } from '@/lib/utils';

type Milestone = { id: string; yearLabel: string; title: string; body: string; imageUrl?: string | null };

export function Milestones({ title, locale: localeProp }: { title: string; locale: string }) {
  const locale = useLocale() || localeProp;
  const [items, setItems] = useState<Milestone[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    getApiClient(locale)
      .get<Milestone[]>('/milestones')
      .then((r) => setItems(r.data || []))
      .catch(() => setItems([]));
  }, [locale]);

  return (
    <section className="bg-green-50 px-6 py-20 md:px-10">
      <div className="mx-auto max-w-5xl">
        <SectionHeading title={title} />
        <div className="relative mt-14 space-y-10 pl-6 md:pl-0">
          <div className="absolute bottom-2 left-[0.85rem] top-2 w-px bg-green-700/25 md:left-1/2 md:-translate-x-1/2" />
          {items.map((m, i) => {
            const left = i % 2 === 0;
            const open = active === i;
            return (
              <div key={m.id} className="relative grid items-stretch gap-4 md:grid-cols-2 md:gap-12">
                <span className="absolute left-[0.85rem] top-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-green-700 bg-cream-50 md:left-1/2" />
                <div className={left ? 'md:col-start-1 md:pr-10 md:text-right' : 'md:col-start-2 md:pl-10'}>
                  <article
                    onMouseEnter={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    onClick={() => setActive(i)}
                    tabIndex={0}
                    className={cn(
                      'group max-w-md cursor-pointer overflow-hidden rounded-xl border text-left shadow-card transition duration-300',
                      left ? 'md:ml-auto' : '',
                      open
                        ? 'min-h-[280px] border-transparent bg-ink-900 text-white shadow-soft md:scale-[1.02]'
                        : 'min-h-[240px] border-border bg-white text-ink-900 hover:border-green-700/40',
                    )}
                  >
                    {m.imageUrl ? (
                      <div className={cn('relative w-full transition-all duration-300', open ? 'h-44' : 'h-40')}>
                        <Image
                          src={m.imageUrl}
                          alt=""
                          fill
                          className={cn('object-cover', open ? 'opacity-100' : 'opacity-90')}
                        />
                      </div>
                    ) : null}
                    <div className="flex min-h-[140px] flex-col p-6 md:p-7">
                      <p
                        className={cn(
                          'text-sm font-semibold uppercase tracking-[0.14em]',
                          open ? 'text-saffron-300' : 'text-green-700',
                        )}
                      >
                        {m.yearLabel}
                      </p>
                      <h3 className="mt-2 font-heading text-xl font-semibold md:text-2xl">{m.title}</h3>
                      <p
                        className={cn(
                          'mt-3 text-base leading-relaxed transition-all duration-300',
                          open ? 'text-white/95' : 'line-clamp-2 text-ink-600',
                        )}
                      >
                        {m.body}
                      </p>
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
