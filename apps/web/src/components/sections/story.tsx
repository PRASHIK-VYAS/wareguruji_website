'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { apiGet } from '@/lib/api-client';
import { pickLocalized } from '@wareguruji/shared';

export function JalindarnagarStory({ locale: localeProp }: { locale: string }) {
  const locale = useLocale() || localeProp;
  const t = useTranslations('story');
  const [copy, setCopy] = useState({
    eyebrow: t('eyebrow'),
    title: t('title'),
    body: t('body'),
    float: t('float'),
    imageUrl: '/images/schools/school-1.jpg',
  });

  useEffect(() => {
    let cancelled = false;
    apiGet<any>('/content/home', locale)
      .then((page) => {
        const s = page?.sections?.find((x: any) => x.key === 'jalindarnagar_story');
        if (!s?.blocks || cancelled) return;
        const b = s.blocks;
        const lang = locale as 'mr' | 'en' | 'hi';
        setCopy((prev) => ({
          eyebrow: b.eyebrow ? pickLocalized(b.eyebrow, lang) : prev.eyebrow,
          title: b.title ? pickLocalized(b.title, lang) : prev.title,
          body: b.body ? pickLocalized(b.body, lang) : prev.body,
          float: b.float ? pickLocalized(b.float, lang) : prev.float,
          imageUrl: b.imageUrl || prev.imageUrl,
        }));
      })
      .catch(() => null);
    return () => {
      cancelled = true;
    };
  }, [locale]);

  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center md:px-10">
      <div>
        <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
        <p className="mt-5 whitespace-pre-line text-ink-600 leading-relaxed">{copy.body}</p>
        <div className="mt-8">
          <Button asChild withArrow>
            <Link href="/jalindarnagar">{t('cta')}</Link>
          </Button>
        </div>
      </div>
      <div className="relative">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
          <Image src={copy.imageUrl} alt="Jalindarnagar school" fill className="object-cover" />
        </div>
        <div className="absolute -bottom-6 -left-4 max-w-[280px] rounded-xl border border-border bg-white p-4 shadow-soft md:left-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-600">Featured</p>
          <p className="mt-2 text-sm font-semibold text-ink-900">{copy.float}</p>
        </div>
      </div>
    </section>
  );
}
