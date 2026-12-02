import { setRequestLocale } from 'next-intl/server';
import { apiGet } from '@/lib/api-client';
import { Link } from '@/lib/i18n/routing';
import { SampleTag } from '@/components/ui/sample-tag';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  let items: any[] = [];
  try { items = await apiGet('/campaigns', locale); } catch { items = []; }
  return (
    <div className="mx-auto max-w-5xl px-6 pb-20 pt-32 md:px-10">
      <h1 className="font-heading text-4xl font-semibold tracking-tight">Campaigns</h1>
      <div className="mt-8 space-y-4">
        {items.map((c) => (
          <Link key={c.slug} href={`/campaigns/${c.slug}`} className="block rounded-xl border border-border bg-white shadow-card p-5">
            <div className="flex items-center gap-2"><h2 className="font-heading text-lg font-semibold">{c.title}</h2>{c.isSample ? <SampleTag label="Sample" /> : null}</div>
            <p className="mt-2 text-sm text-ink-600">{c.goal}</p>
            <div className="mt-3 h-2 rounded-full bg-track"><div className="h-2 rounded-full bg-green-700" style={{ width: `${Math.min(100, (c.progress / c.target) * 100)}%` }} /></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
