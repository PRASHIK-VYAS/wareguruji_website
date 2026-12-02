import { getTranslations } from 'next-intl/server';
import { Link } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/button';

export async function JoinCtaBand({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'joinCta' });
  return (
    <section className="px-6 py-16 md:px-10">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 rounded-xl bg-ink-900 px-8 py-12 text-white md:flex-row md:items-center">
        <div>
          <h2 className="font-heading text-3xl font-semibold tracking-tight md:text-4xl">{t('title')}</h2>
          <p className="mt-3 max-w-xl text-cream-100/70">{t('body')}</p>
        </div>
        <Button asChild variant="saffron" withArrow>
          <Link href="/join">{t('cta')}</Link>
        </Button>
      </div>
    </section>
  );
}
