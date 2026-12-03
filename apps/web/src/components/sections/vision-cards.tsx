'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';
import { SectionHeading } from '@/components/ui/section-heading';
import { getApiClient } from '@/lib/api-client';
import { pickLocalized } from '@wareguruji/shared';
import { cn } from '@/lib/utils';

type Card = { key: string; title: string; short: string; body: string };

export function VisionCards({ locale: localeProp }: { locale: string }) {
  const locale = useLocale() || localeProp;
  const [cards, setCards] = useState<Card[]>([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    getApiClient(locale)
      .get<any>('/content/home')
      .then((r) => {
        const s = r.data?.sections?.find((x: any) => x.key === 'vision');
        const lang = locale as 'mr' | 'en' | 'hi';
        const list = (s?.blocks?.cards || []).map((c: any) => ({
          key: c.key,
          title: pickLocalized(c.title, lang),
          short: pickLocalized(c.short, lang),
          body: pickLocalized(c.body, lang),
        }));
        setCards(list);
      })
      .catch(() => setCards([]));
  }, [locale]);

  if (!cards.length) {
    return (
      <section className="bg-green-100/50 px-6 py-20 md:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Vision · Mission · Beneficiaries" />
        </div>
      </section>
    );
  }

  return (
    <section className="bg-green-50 px-6 py-20 md:px-10">
      <div className="mx-auto max-w-7xl">
        <SectionHeading title="Vision · Mission · Beneficiaries" />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {cards.map((c, i) => {
            const open = active === i;
            return (
              <article
                key={c.key}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                tabIndex={0}
                className="group cursor-pointer rounded-xl border border-border bg-white p-6 text-left text-ink-900 shadow-card transition duration-300 hover:border-green-700/40 hover:shadow-soft focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700"
              >
                <h3
                  className={cn(
                    'font-heading text-xl font-semibold transition-colors duration-300',
                    open ? 'text-saffron-500' : 'text-ink-900 group-hover:text-saffron-500',
                  )}
                >
                  {c.title}
                </h3>
                <p className="mt-3 text-sm text-ink-600">{c.short}</p>
                <div
                  className={cn(
                    'grid transition-all duration-300',
                    open ? 'mt-4 grid-rows-[1fr] opacity-100' : 'mt-0 grid-rows-[0fr] opacity-0',
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="text-sm leading-relaxed text-ink-600">{c.body}</p>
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
