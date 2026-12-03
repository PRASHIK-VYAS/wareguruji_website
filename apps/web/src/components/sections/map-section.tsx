'use client';

import { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { apiGet } from '@/lib/api-client';
import { MaharashtraMap } from '@/features/map/maharashtra-map';

export function MapSection({ locale: localeProp }: { locale: string }) {
  const locale = useLocale() || localeProp;
  const t = useTranslations('map');
  const [schools, setSchools] = useState<any[]>([]);

  useEffect(() => {
    apiGet<any[]>('/schools', locale)
      .then((rows) => setSchools(rows || []))
      .catch(() => setSchools([]));
  }, [locale]);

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
