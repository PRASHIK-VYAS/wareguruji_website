'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { SectionHeading } from '@/components/ui/section-heading';
import { getApiClient } from '@/lib/api-client';
import ScrollStack, { ScrollStackItem } from '@/components/react-bits/scroll-stack/ScrollStack';

type Milestone = { id: string; yearLabel: string; title: string; body: string; imageUrl?: string | null };

const FALLBACK_MILESTONES: Milestone[] = [
  {
    id: 'fallback-1',
    yearLabel: '1996–2001',
    title: 'Gardare Wadi',
    body: 'New one-teacher school under a tree; land from villagers; children and village made vegetarian and addiction-free.',
    imageUrl: '/images/schools/school-3.jpg',
  },
  {
    id: 'fallback-2',
    yearLabel: '2001–2012',
    title: 'Jategaon Khurd',
    body: 'School became a garden; scholarship tradition resumed; seven acres; solar light in 2005; large-scale tree planting.',
    imageUrl: '/images/schools/school-1.jpg',
  },
  {
    id: 'fallback-3',
    yearLabel: '2012–2022',
    title: 'Wablewadi ZP',
    body: 'First Zero Energy School; OJAS recognition; 2500+ waitlist; tablet school and innovations.',
    imageUrl: '/images/schools/school-2.jpg',
  },
  {
    id: 'fallback-4',
    yearLabel: '2022–',
    title: 'Jalindarnagar ZP',
    body: 'International standard in seven months; skill school announcement by Dr. Vijay Bhatkar; next version of Wablewadi.',
    imageUrl: '/images/hero/jalindarnagar.jpg',
  },
];

export function Milestones({ title, locale: localeProp }: { title: string; locale: string }) {
  const locale = useLocale() || localeProp;
  const [items, setItems] = useState<Milestone[]>(FALLBACK_MILESTONES);

  useEffect(() => {
    getApiClient(locale)
      .get<Milestone[]>('/milestones')
      .then((r) => {
        const next = r.data || [];
        setItems(next.length ? next : FALLBACK_MILESTONES);
      })
      .catch(() => setItems(FALLBACK_MILESTONES));
  }, [locale]);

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
