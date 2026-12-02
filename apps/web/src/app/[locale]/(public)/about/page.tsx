import { setRequestLocale } from 'next-intl/server';
import { CmsStoryPage } from '@/components/cms/cms-story-page';
import { Milestones } from '@/components/sections/milestones';
import { Innovations } from '@/components/sections/innovations';

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <CmsStoryPage
        locale={locale}
        pageKey="about"
        sectionKey="bio"
        fallbackTitle="Dattatray Ware"
        fallbackEyebrow="Ware Guruji"
        fallbackBody="Head Master at ZP School Jalindar Nagar (2022–present). Principal at ZP School Wablewadi (2012–2022) — first Zero Energy School in India, OJAS International School recognition. Earlier: Jategaon Khurd (2001–2012), Gardare Wadi (1996–2001)."
        fallbackImage="/images/brand/guru.png"
      />
      <Milestones title="Experience timeline" locale={locale} />
      <Innovations title="Skills & innovations" locale={locale} />
    </>
  );
}
