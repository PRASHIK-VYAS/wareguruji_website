'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { SectionHeading } from '@/components/ui/section-heading';
import { getApiClient } from '@/lib/api-client';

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
        <div className="mt-8 flex gap-4 overflow-x-auto pb-4">
          {items.map((item, i) => (
            <article
              key={item.id}
              className={`min-w-[260px] max-w-[280px] rounded-xl border p-5 shadow-sm backdrop-blur-md ${
                i === 0
                  ? 'border-transparent bg-ink-900 text-white shadow-soft'
                  : 'border-border bg-white text-ink-900 shadow-card'
              }`}
            >
              <p className="font-heading text-lg font-semibold">{item.title}</p>
              <p className={`mt-2 line-clamp-3 text-sm ${i === 0 ? 'text-cream-100/70' : 'text-ink-600'}`}>{item.body}</p>
              <div className="relative mt-6 h-32 overflow-hidden rounded-xl">
                <Image src={item.coverUrl || '/images/schools/school-1.jpg'} alt="" fill className="object-cover" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
