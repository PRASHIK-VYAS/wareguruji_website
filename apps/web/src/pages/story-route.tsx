import { useLocale } from 'next-intl';
import { CmsStoryPage } from '@/components/cms/cms-story-page';
import { Milestones } from '@/components/sections/milestones';
import { Innovations } from '@/components/sections/innovations';

export function AboutPage() {
  const locale = useLocale();
  return (
    <>
      <CmsStoryPage
        locale={locale}
        pageKey="about"
        sectionKey="bio"
        fallbackTitle="Dattatray Ware"
        fallbackEyebrow="Ware Guruji"
        fallbackBody="Head Master at ZP School Jalindar Nagar (2022–present). Principal at ZP School Wablewadi (2012–2022)."
        fallbackImage="/images/brand/guru.png"
      />
      <Milestones title="Experience timeline" locale={locale} />
      <Innovations title="Skills & innovations" locale={locale} />
    </>
  );
}

export function JalindarnagarPage() {
  const locale = useLocale();
  return (
    <CmsStoryPage
      locale={locale}
      pageKey="jalindarnagar"
      fallbackTitle="Jalindarnagar"
      fallbackEyebrow="ZP School"
      fallbackBody="The living school at Jalindarnagar."
      fallbackImage="/images/hero/jalindarnagar.jpg"
    />
  );
}
