import { getTranslations } from 'next-intl/server';
import { Link } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { apiGet } from '@/lib/api-client';
import { MaharashtraMap } from '@/features/map/maharashtra-map';

export async function MapSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'map' });
  let schools: any[] = [];
  try {
    schools = await apiGet('/schools', locale);
  } catch {
    schools = [];
  }
  return (
    <section className="bg-green-50 px-6 py-20 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading title={t('title')} />
          <Button asChild withArrow>
            <Link href="/map">{t('cta')}</Link>
          </Button>
        </div>
        <div className="mt-8 rounded-xl border border-border bg-white p-4 shadow-card md:p-6">
          <MaharashtraMap schools={schools} />
        </div>
      </div>
    </section>
  );
}
