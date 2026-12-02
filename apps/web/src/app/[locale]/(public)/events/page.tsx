import { setRequestLocale } from 'next-intl/server';
import { apiGet } from '@/lib/api-client';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  let items: any[] = [];
  try { items = await apiGet('/events', locale); } catch { items = []; }
  return (
    <div className="mx-auto max-w-4xl px-6 pb-20 pt-32">
      <h1 className="font-heading text-4xl font-semibold tracking-tight">Events</h1>
      <ul className="mt-8 space-y-4">
        {items.map((e) => (
          <li key={e.id || e.slug} className="rounded-xl border border-border bg-white shadow-card p-5">
            <h2 className="font-heading text-lg font-semibold">{e.title}</h2>
            <p className="text-sm text-ink-600">{e.startsAt ? new Date(e.startsAt).toLocaleString(locale) : ''}</p>
            <p className="mt-2 text-ink-600">{e.description}</p>
          </li>
        ))}
        {!items.length ? <p className="text-ink-600">No upcoming events yet.</p> : null}
      </ul>
    </div>
  );
}
