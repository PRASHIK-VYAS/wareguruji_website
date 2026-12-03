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
        <div className="mt-8 flex gap-5 overflow-x-auto pb-4">
          {items.map((item, i) => {
            const wash = i % 2 === 0 ? 'from-green-800/55' : 'from-saffron-500/45';
            return (
              <article
                key={item.id}
                tabIndex={0}
                className="group relative aspect-[3/4] w-[min(78vw,300px)] shrink-0 overflow-hidden rounded-2xl shadow-card transition duration-300 hover:scale-[1.02] hover:shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
              >
                <Image
                  src={item.coverUrl || '/images/schools/school-1.jpg'}
                  alt=""
                  fill
                  className="object-cover transition duration-500 group-hover:scale-105"
                  sizes="300px"
                />
                <div className={cn('absolute inset-0 bg-gradient-to-t to-transparent via-transparent', wash)} />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-ink-900/35 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 md:p-6">
                  <h3 className="font-heading text-2xl font-semibold leading-tight text-white">{item.title}</h3>
                  <p className="line-clamp-4 text-sm leading-relaxed text-white/90 md:text-base">{item.body}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
