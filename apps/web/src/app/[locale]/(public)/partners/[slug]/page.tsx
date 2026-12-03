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
  let p: any = { name: slug, description: '', projects: [] };
  try { p = await apiGet(`/partners/${slug}`, locale); } catch {}
  return (
    <div className="mx-auto max-w-3xl px-6 pb-20 pt-32">
      <h1 className="font-heading text-4xl font-semibold tracking-tight">{p.name}</h1>
      <p className="mt-4 text-ink-600">{p.description}</p>
      <h2 className="mt-10 font-heading text-2xl">Projects</h2>
      <ul className="mt-4 space-y-3">
        {(p.projects || []).map((pr: any) => (
          <li key={pr.id} className="rounded-xl border border-border p-4">
            <p className="font-semibold">{pr.title}</p>
            <p className="text-sm text-ink-600">{pr.schoolName} · {pr.currentStage}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
