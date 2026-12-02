import { setRequestLocale } from 'next-intl/server';
import { MapSection } from '@/components/sections/map-section';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="pt-24">
      <MapSection locale={locale} />
    </div>
  );
}
