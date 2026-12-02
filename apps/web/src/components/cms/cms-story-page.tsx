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

export async function CmsStoryPage({
  locale,
  pageKey,
  sectionKey = 'main',
  fallbackTitle,
  fallbackEyebrow,
  fallbackBody,
  fallbackImage = '/images/schools/school-1.jpg',
}: Props) {
  let title = fallbackTitle;
  let eyebrow = fallbackEyebrow || '';
  let subtitle = '';
  let body = fallbackBody;
  let imageUrl = fallbackImage;
  const lang = locale as 'mr' | 'en' | 'hi';

  try {
    const page = await apiGet<any>(`/content/${pageKey}`, locale);
    const pageTitle = page?.title ? pickLocalized(page.title, lang) : '';
    if (pageTitle) title = pageTitle;
    const section =
      page?.sections?.find((s: any) => s.key === sectionKey) || page?.sections?.[0];
    const b = section?.blocks || {};
    if (b.title) title = pickLocalized(b.title, lang);
    if (b.eyebrow) eyebrow = pickLocalized(b.eyebrow, lang);
    if (b.subtitle) subtitle = pickLocalized(b.subtitle, lang);
    if (b.body) body = pickLocalized(b.body, lang);
    if (b.imageUrl) imageUrl = b.imageUrl;
  } catch {
    /* fallbacks */
  }

  return (
    <div className="mx-auto grid max-w-7xl gap-10 px-6 pb-20 pt-32 md:grid-cols-2 md:px-10">
      <div>
        <SectionHeading eyebrow={eyebrow || undefined} title={title} />
        {subtitle ? <p className="mt-3 text-sm font-semibold text-rust-700">{subtitle}</p> : null}
        <p className="mt-6 whitespace-pre-line text-ink-600 leading-relaxed">{body}</p>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-xl md:aspect-[3/4]">
        <Image src={imageUrl} alt={title} fill className="object-cover" priority />
      </div>
    </div>
  );
}
