import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/ui/section-heading';
import { apiGet } from '@/lib/api-client';

type News = {
  slug: string;
  title: string;
  excerpt: string;
  coverUrl?: string | null;
  publishedAt?: string | null;
};

export async function NewsGrid({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'news' });
  let items: News[] = [];
  try {
    items = await apiGet('/news', locale);
  } catch {
    items = [];
  }
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
      <SectionHeading title={t('title')} className="mx-auto text-center" />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {items.slice(0, 6).map((n) => (
          <article
            key={n.slug}
            className="overflow-hidden rounded-xl border border-border bg-white shadow-card"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={n.coverUrl || '/images/news/1.png'}
                alt=""
                fill
                className="object-cover"
              />
            </div>
            <div className="p-5">
              <p className="text-xs uppercase tracking-[0.14em] text-ink-600">
                {n.publishedAt
                  ? new Date(n.publishedAt).toLocaleDateString(
                      locale === 'hi' ? 'hi-IN' : locale === 'mr' ? 'mr-IN' : 'en-IN',
                    )
                  : 'News'}
              </p>
              <h3 className="mt-2 font-heading text-lg font-semibold">{n.title}</h3>
              <p className="mt-2 text-sm text-ink-600">{n.excerpt}</p>
              <Link href={`/news/${n.slug}`} className="mt-3 inline-block text-sm font-semibold text-green-700">
                {t('readMore')}
              </Link>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <Button asChild variant="outline" withArrow>
          <Link href="/news">{t('seeAll')}</Link>
        </Button>
      </div>
    </section>
  );
}
