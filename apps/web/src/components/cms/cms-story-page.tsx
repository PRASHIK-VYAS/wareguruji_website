'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { apiGet } from '@/lib/api-client';
import { SectionHeading } from '@/components/ui/section-heading';
import { pickLocalized } from '@wareguruji/shared';

type Props = {
  locale: string;
  pageKey: string;
  sectionKey?: string;
  fallbackTitle: string;
  fallbackEyebrow?: string;
  fallbackBody: string;
  fallbackImage?: string;
};

export function CmsStoryPage({
  locale,
  pageKey,
  sectionKey = 'main',
  fallbackTitle,
  fallbackEyebrow,
  fallbackBody,
  fallbackImage = '/images/schools/school-1.jpg',
}: Props) {
  const [title, setTitle] = useState(fallbackTitle);
  const [eyebrow, setEyebrow] = useState(fallbackEyebrow || '');
  const [subtitle, setSubtitle] = useState('');
  const [body, setBody] = useState(fallbackBody);
  const [imageUrl, setImageUrl] = useState(fallbackImage);

  useEffect(() => {
    const lang = locale as 'mr' | 'en' | 'hi';
    apiGet<any>(`/content/${pageKey}`, locale)
      .then((page) => {
        const pageTitle = page?.title ? pickLocalized(page.title, lang) : '';
        if (pageTitle) setTitle(pageTitle);
        const section = page?.sections?.find((s: any) => s.key === sectionKey) || page?.sections?.[0];
        const b = section?.blocks || {};
        if (b.title) setTitle(pickLocalized(b.title, lang));
        if (b.eyebrow) setEyebrow(pickLocalized(b.eyebrow, lang));
        if (b.subtitle) setSubtitle(pickLocalized(b.subtitle, lang));
        if (b.body) setBody(pickLocalized(b.body, lang));
        if (b.imageUrl) setImageUrl(b.imageUrl);
      })
      .catch(() => null);
  }, [locale, pageKey, sectionKey]);

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-32 md:grid-cols-2 md:px-10">
      <div>
        <SectionHeading eyebrow={eyebrow || undefined} title={title} />
        {subtitle ? <p className="mt-3 text-sm font-semibold text-rust-700">{subtitle}</p> : null}
        <p className="mt-6 whitespace-pre-line text-ink-600 leading-relaxed">{body}</p>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl md:aspect-[3/4]">
        <Image src={imageUrl} alt={title} fill className="object-cover" />
      </div>
    </div>
  );
}
