import Image from 'next/image';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { Link } from '@/lib/i18n/routing';
import { apiGet } from '@/lib/api-client';

export function generateStaticParams() {
  return [{ slug: '__placeholder__' }];
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (slug === '__placeholder__') notFound();
  let post: any = null;
  try {
    post = await apiGet(`/news/${slug}`, locale);
  } catch {
    post = { title: slug, body: 'Article coming soon.', excerpt: '' };
  }

  return (
    <article className="mx-auto max-w-3xl px-6 pb-20 pt-32 md:px-10">
      <Link href="/news" className="text-sm font-semibold text-green-700">
        ← All news
      </Link>
      <p className="mt-6 text-xs uppercase tracking-[0.14em] text-ink-600">
        {post.publishedAt
          ? new Date(post.publishedAt).toLocaleDateString(
              locale === 'hi' ? 'hi-IN' : locale === 'mr' ? 'mr-IN' : 'en-IN',
            )
          : 'News'}
      </p>
      <h1 className="mt-2 font-heading text-4xl md:text-5xl">{post.title}</h1>
      {post.excerpt ? <p className="mt-4 text-lg text-ink-600">{post.excerpt}</p> : null}
      {post.coverUrl ? (
        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl">
          <Image src={post.coverUrl} alt="" fill className="object-cover" priority />
        </div>
      ) : null}
      <div className="prose prose-green mt-8 max-w-none whitespace-pre-wrap text-ink-700 leading-relaxed">
        {post.body || post.excerpt || 'Full article body will appear here once published in the admin CMS.'}
      </div>
    </article>
  );
}
