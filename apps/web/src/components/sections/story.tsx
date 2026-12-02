import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { apiGet } from '@/lib/api-client';
import { pickLocalized } from '@wareguruji/shared';

export async function JalindarnagarStory({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'story' });
  let eyebrow = t('eyebrow');
  let title = t('title');
  let body = t('body');
  let float = t('float');
  let imageUrl = '/images/schools/school-1.jpg';
  try {
    const page = await apiGet<any>('/content/home', locale);
    const s = page?.sections?.find((x: any) => x.key === 'jalindarnagar_story');
    if (s?.blocks) {
      const b = s.blocks;
      const lang = locale as 'mr' | 'en' | 'hi';
      if (b.eyebrow) eyebrow = pickLocalized(b.eyebrow, lang);
      if (b.title) title = pickLocalized(b.title, lang);
      if (b.body) body = pickLocalized(b.body, lang);
      if (b.float) float = pickLocalized(b.float, lang);
      if (b.imageUrl) imageUrl = b.imageUrl;
    }
  } catch {}

  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center md:px-10">
      <div>
        <SectionHeading eyebrow={eyebrow} title={title} />
        <p className="mt-5 whitespace-pre-line text-ink-600 leading-relaxed">{body}</p>
        <div className="mt-8">
          <Button asChild withArrow>
            <Link href="/jalindarnagar">{t('cta')}</Link>
          </Button>
        </div>
      </div>
      <div className="relative">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
          <Image src={imageUrl} alt="Jalindarnagar school" fill className="object-cover" />
        </div>
        <div className="absolute -bottom-6 -left-4 max-w-[280px] rounded-xl border border-border bg-white p-4 shadow-soft md:left-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-600">Featured</p>
          <p className="mt-2 text-sm font-semibold text-ink-900">{float}</p>
        </div>
      </div>
    </section>
  );
}
