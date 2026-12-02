import { setRequestLocale } from 'next-intl/server';
import { CmsStoryPage } from '@/components/cms/cms-story-page';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <CmsStoryPage
      locale={locale}
      pageKey="jalindarnagar"
      sectionKey="main"
      fallbackTitle="Jalindarnagar model"
      fallbackEyebrow="Proof 2"
      fallbackBody="Community-built school recognised worldwide. Announced as India's first skill school by Dr. Vijay Bhatkar. International-standard ZP school set up within seven months — the next version of Wablewadi."
      fallbackImage="/images/hero/jalindarnagar.jpg"
    />
  );
}
