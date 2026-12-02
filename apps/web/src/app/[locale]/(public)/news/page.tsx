import { setRequestLocale } from 'next-intl/server';
import { NewsGrid } from '@/components/sections/news-grid';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <div className="pt-24"><NewsGrid locale={locale} /></div>;
}
