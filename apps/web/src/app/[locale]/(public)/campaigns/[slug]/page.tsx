import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { apiGet } from '@/lib/api-client';

export function generateStaticParams() {
  return [{ slug: '__placeholder__' }];
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (slug === '__placeholder__') notFound();
  let c: any = { title: slug, goal: '', progress: 0, target: 100 };
  try { c = await apiGet(`/campaigns/${slug}`, locale); } catch {}
  return (
    <div className="mx-auto max-w-3xl px-6 pb-20 pt-32">
      <h1 className="font-heading text-4xl font-semibold tracking-tight">{c.title}</h1>
      <p className="mt-4 text-ink-600">{c.goal}</p>
      <p className="mt-6">Progress: {c.progress} / {c.target}</p>
    </div>
  );
}
