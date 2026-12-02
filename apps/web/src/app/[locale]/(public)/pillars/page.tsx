import { setRequestLocale } from 'next-intl/server';
import { ProcessAccordion } from '@/components/sections/process-accordion';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="pt-24">
      <ProcessAccordion locale={locale} />
    </div>
  );
}
