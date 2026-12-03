'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Plus, X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { getApiClient } from '@/lib/api-client';
import { cn } from '@/lib/utils';

type News = {
  slug: string;
  title: string;
  excerpt: string;
  body?: string;
  coverUrl?: string | null;
  publishedAt?: string | null;
};

function categoryFromSlug(slug: string) {
  if (slug.includes('teacher') || slug.includes('training')) return 'Training';
  if (slug.includes('mission') || slug.includes('school')) return 'Mission';
  if (slug.includes('csr') || slug.includes('partner')) return 'Partners';
  return 'News';
}

export function NewsGrid({ locale: localeProp }: { locale: string }) {
  const t = useTranslations('news');
  const locale = useLocale() || localeProp;
  const [items, setItems] = useState<News[]>([]);
  const [open, setOpen] = useState<News | null>(null);
  const [loadingBody, setLoadingBody] = useState(false);

  useEffect(() => {
    getApiClient(locale)
      .get<News[]>('/news')
      .then((r) => setItems((r.data || []).slice(0, 3)))
      .catch(() => setItems([]));
  }, [locale]);

  async function openStory(item: News) {
    setOpen(item);
    if (item.body) return;
    setLoadingBody(true);
    try {
      const res = await getApiClient(locale).get<News>(`/news/${item.slug}`);
      setOpen({ ...item, ...(res.data || {}) });
    } catch {
      /* keep excerpt-only */
    } finally {
      setLoadingBody(false);
    }
  }

  useEffect(() => {
    if (!open) return undefined;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.documentElement.style.overflow = previous;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const dateLocale = locale === 'hi' ? 'hi-IN' : locale === 'mr' ? 'mr-IN' : 'en-IN';

  return (
    <section className="bg-cream-50 px-6 py-20 md:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-3">
              <span className="h-px w-8 bg-saffron-500" aria-hidden />
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron-500">News & announcements</p>
            </div>
            <h2 className="font-heading text-3xl font-semibold tracking-tight text-ink-900 md:text-[2.5rem] md:leading-[1.15]">
              {t('title')}
            </h2>
          </div>
          <Link href="/news" className="text-sm font-semibold text-green-700 hover:text-saffron-500">
            {t('seeAll')} →
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {items.map((n) => {
            const category = categoryFromSlug(n.slug);
            return (
              <article
                key={n.slug}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-card transition hover:shadow-soft"
                onClick={() => openStory(n)}
              >
                <div className="relative aspect-square overflow-hidden bg-green-50">
                  <Image
                    src={n.coverUrl || '/images/news/1.png'}
                    alt=""
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="relative flex flex-1 flex-col gap-2 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-saffron-500">{category}</p>
                  <h3 className="font-heading text-xl font-semibold text-ink-900">{n.title}</h3>
                  <button
                    type="button"
                    aria-label={`Open ${n.title}`}
                    className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-saffron-500 text-white shadow-card transition hover:bg-green-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      openStory(n);
                    }}
                  >
                    <Plus className="h-5 w-5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {open ? (
        <div className="fixed inset-0 z-[80] flex items-center justify-center p-4 md:p-8" role="dialog" aria-modal="true">
          <button type="button" className="absolute inset-0 bg-ink-900/40" aria-label="Close" onClick={() => setOpen(null)} />
          <div className="relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white shadow-soft">
            <button
              type="button"
              className="absolute right-3 top-3 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-ink-900 shadow"
              aria-label="Close story"
              onClick={() => setOpen(null)}
            >
              <X className="h-5 w-5" />
            </button>
            <div className="relative aspect-[16/10] w-full bg-green-50">
              <Image src={open.coverUrl || '/images/news/1.png'} alt="" fill className="object-cover" />
            </div>
            <div className="space-y-4 p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-pill bg-saffron-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-saffron-500">
                  {categoryFromSlug(open.slug)}
                </span>
                {open.publishedAt ? (
                  <span className="text-sm text-ink-600">
                    {new Date(open.publishedAt).toLocaleDateString(dateLocale, {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                ) : null}
              </div>
              <h3 className="font-heading text-2xl font-semibold text-ink-900 md:text-3xl">{open.title}</h3>
              <p className={cn('text-base leading-relaxed text-ink-700 md:text-lg', loadingBody && 'opacity-70')}>
                {open.body || open.excerpt}
              </p>
              <Link href={`/news/${open.slug}`} className="inline-flex font-semibold text-green-700 hover:text-saffron-500">
                {t('readMore')} →
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
