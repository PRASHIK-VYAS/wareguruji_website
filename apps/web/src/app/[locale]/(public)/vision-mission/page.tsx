import { setRequestLocale } from 'next-intl/server';
import { VisionCards } from '@/components/sections/vision-cards';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="pt-24">
      <VisionCards locale={locale} />
    </div>
  );
}
