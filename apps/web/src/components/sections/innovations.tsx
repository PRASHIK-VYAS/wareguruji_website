'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { SectionHeading } from '@/components/ui/section-heading';
import { getApiClient } from '@/lib/api-client';
import { cn } from '@/lib/utils';

type Item = { id: string; title: string; body: string; coverUrl?: string | null };

const FALLBACK_INNOVATIONS: Item[] = [
  {
    id: 'fallback-tablet-school',
    title: 'First Tablet School in India',
    body: 'All students from Std 1 learn on tablets. Dr. Vijay Bhatkar called it his dream school.',
    coverUrl: '/images/news/1.png',
  },
  {
    id: 'fallback-subject-friend',
    title: 'Subject Friend',
    body: 'Strong students teach juniors under teacher guidance — solving teacher shortage and building confidence.',
    coverUrl: '/images/news/2.png',
  },
  {
    id: 'fallback-iso-2012',
    title: 'ISO Certified School (2012)',
    body: 'ISO certified in 2012 — first ISO certified government school.',
    coverUrl: '/images/news/3.png',
  },
  {
    id: 'fallback-health-fitness',
    title: 'Health & Fitness',
    body: 'Morning yoga; some learn judo; evening games.',
    coverUrl: '/images/news/4.png',
  },
  {
    id: 'fallback-zero-energy',
    title: 'Zero Energy School',
    body: 'Glass walls, double roof, no electricity, 4 lakh litres rainwater.',
    coverUrl: '/images/news/5.png',
  },
  {
    id: 'fallback-avishkar',
    title: 'Avishkar Learning Innovation',
    body: 'After-school design for research-oriented students across multiple intelligences.',
    coverUrl: '/images/news/6.png',
  },
  {
    id: 'fallback-foundation',
    title: 'Foundation Batch',
    body: 'Foundation batches from Std 7 for engineering & medical careers.',
    coverUrl: '/images/news/7.png',
  },
  {
    id: 'fallback-palak-balak',
    title: 'Palak Balak Friends',
    body: 'Parent training on education/psychology plus Career Nurturing Center.',
    coverUrl: '/images/news/8.png',
  },
  {
    id: 'fallback-international',
    title: 'International School Project',
    body: 'Global perspectives, technology and cross-cultural learning.',
    coverUrl: '/images/news/9.png',
  },
  {
    id: 'fallback-future-ready',
    title: 'Future Ready Education',
    body: 'Critical thinking, problem-solving, creativity and adaptability.',
    coverUrl: '/images/schools/school-1.jpg',
  },
];

export function Innovations({ title, locale: localeProp }: { title: string; locale: string }) {
  const locale = useLocale() || localeProp;
  const [items, setItems] = useState<Item[]>(FALLBACK_INNOVATIONS);

  useEffect(() => {
    getApiClient(locale)
      .get<Item[]>('/innovations')
      .then((r) => {
        const next = r.data || [];
        setItems(next.length ? next : FALLBACK_INNOVATIONS);
      })
      .catch(() => setItems(FALLBACK_INNOVATIONS));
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
