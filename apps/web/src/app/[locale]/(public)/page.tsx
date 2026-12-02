import { setRequestLocale, getTranslations } from 'next-intl/server';
import { Hero } from '@/components/sections/hero';
import { JalindarnagarStory } from '@/components/sections/story';
import { VisionCards } from '@/components/sections/vision-cards';
import { ProcessAccordion } from '@/components/sections/process-accordion';
import { Milestones } from '@/components/sections/milestones';
import { Innovations } from '@/components/sections/innovations';
import { MapSection } from '@/components/sections/map-section';
import { NewsGrid } from '@/components/sections/news-grid';
import { PartnersStrip } from '@/components/sections/partners-strip';
import { VideoBlock } from '@/components/sections/video-block';
import { GalleryTeaser } from '@/components/sections/gallery-teaser';

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const milestones = await getTranslations({ locale, namespace: 'milestones' });
  const innovations = await getTranslations({ locale, namespace: 'innovations' });

  return (
    <div className="home-page">
      <Hero locale={locale} />
      <PartnersStrip locale={locale} />
      <JalindarnagarStory locale={locale} />
      <VisionCards locale={locale} />
      <ProcessAccordion locale={locale} />
      <Milestones title={milestones('title')} locale={locale} />
      <Innovations title={innovations('title')} locale={locale} />
      <MapSection locale={locale} />
      <GalleryTeaser locale={locale} />
      <VideoBlock locale={locale} />
      <NewsGrid locale={locale} />
    </div>
  );
}
