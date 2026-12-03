'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { SectionHeading } from '@/components/ui/section-heading';
import { getApiClient } from '@/lib/api-client';
import ScrollStack, { ScrollStackItem } from '@/components/react-bits/scroll-stack/ScrollStack';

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

  if (!items.length) {
    return (
      <section className="bg-cream-100 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-5xl">
          <SectionHeading title={title} />
        </div>
      </section>
    );
  }

  return (
    <section className="relative bg-gradient-to-b from-cream-100 via-green-50 to-cream-50 py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <div className="mb-4 flex items-center gap-3">
          <span className="h-px w-8 bg-saffron-500" aria-hidden />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron-500">Timeline</p>
        </div>
        <SectionHeading title={title} />
      </div>

      <div className="mt-8">
        <ScrollStack
          useWindowScroll
          snap
          itemDistance={120}
          itemStackDistance={28}
          stackPosition="18%"
          baseScale={0.88}
          itemScale={0.04}
          dimAmount={0.12}
          holdDistance={220}
          className="mx-auto max-w-5xl"
        >
          {items.map((m) => (
            <ScrollStackItem key={m.id} itemClassName="!min-h-[26rem] md:!min-h-[28rem]">
              {m.imageUrl ? (
                <div className="relative h-44 w-full md:h-52">
                  <Image src={m.imageUrl} alt="" fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 to-transparent" />
                </div>
              ) : (
                <div className="h-28 w-full bg-gradient-to-br from-green-700 to-ink-900 md:h-32" />
              )}
              <div className="relative z-[1] space-y-3 p-6 md:p-8">
                <p className="inline-flex rounded-pill bg-saffron-100 px-3 py-1 text-sm font-semibold uppercase tracking-[0.12em] text-saffron-500">
                  {m.yearLabel}
                </p>
                <h3 className="font-heading text-2xl font-semibold text-ink-900 md:text-3xl">{m.title}</h3>
                <p className="text-base leading-relaxed text-ink-700 md:text-lg">{m.body}</p>
              </div>
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>
    </section>
  );
}
