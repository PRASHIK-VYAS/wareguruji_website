'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { SectionHeading } from '@/components/ui/section-heading';
import { getApiClient } from '@/lib/api-client';
import { GlassPanel } from '@/components/ui/glass-panel';

type Milestone = { id: string; yearLabel: string; title: string; body: string; imageUrl?: string | null };

export function Milestones({ title, locale: localeProp }: { title: string; locale: string }) {
  const locale = useLocale() || localeProp;
  const [items, setItems] = useState<Milestone[]>([]);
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
        <div className="relative mt-14 space-y-8 pl-6 md:pl-0">
          <div className="absolute bottom-2 left-[0.85rem] top-2 w-px bg-green-700/25 md:left-1/2 md:-translate-x-1/2" />
          {items.map((m, i) => {
            const left = i % 2 === 0;
            return (
              <div key={m.id} className="relative grid items-center gap-4 md:grid-cols-2 md:gap-12">
                <span className="absolute left-[0.85rem] top-8 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-green-700 bg-cream-50 md:left-1/2" />
                <div className={left ? 'md:col-start-1 md:pr-10 md:text-right' : 'md:col-start-2 md:pl-10'}>
                  <GlassPanel className={`overflow-hidden p-0 ${left ? 'md:ml-auto' : ''} max-w-md`}>
                    {m.imageUrl ? (
                      <div className="relative h-36 w-full">
                        <Image src={m.imageUrl} alt="" fill className="object-cover opacity-90" />
                      </div>
                    ) : null}
                    <div className="p-5 text-left">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-green-700">{m.yearLabel}</p>
                      <h3 className="mt-2 font-heading text-xl font-semibold">{m.title}</h3>
                      <p className="mt-3 text-sm text-ink-600">{m.body}</p>
                    </div>
                  </GlassPanel>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
