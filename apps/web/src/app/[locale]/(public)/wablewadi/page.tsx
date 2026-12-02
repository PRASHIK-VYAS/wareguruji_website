import { setRequestLocale } from 'next-intl/server';
import { CmsStoryPage } from '@/components/cms/cms-story-page';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <CmsStoryPage
      locale={locale}
      pageKey="wablewadi"
      sectionKey="main"
      fallbackTitle="Wablewadi school"
      fallbackEyebrow="Proof 1"
      fallbackBody="Built as an international-standard ZP school. First Zero Energy School in India, OJAS International School recognition, waiting list of 2500+ admissions."
      fallbackImage="/images/schools/school-2.jpg"
    />
  );
}
