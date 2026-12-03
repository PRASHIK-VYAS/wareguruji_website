import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { apiGet } from '@/lib/api-client';
import { pickLocalized } from '@wareguruji/shared';

export function generateStaticParams() {
  return [{ courseSlug: '__placeholder__' }];
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; courseSlug: string }>;
}) {
  const { locale, courseSlug } = await params;
  setRequestLocale(locale);
  if (courseSlug === '__placeholder__') notFound();
  const lang = locale as 'mr' | 'en' | 'hi';
  let course: any = { title: courseSlug, description: '', modules: [], sessions: [] };
  try {
    course = await apiGet(`/academy/courses/${courseSlug}`, locale);
  } catch {}

  return (
    <div className="mx-auto max-w-3xl px-6 pb-20 pt-32">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-600">Training track</p>
      <h1 className="mt-2 font-heading text-4xl font-semibold tracking-tight">{course.title}</h1>
      <p className="mt-4 text-ink-600">{course.description}</p>
      <h2 className="mt-10 font-heading text-2xl">Lessons & modules</h2>
      <ul className="mt-6 space-y-3">
        {(course.modules || []).map((m: any) => (
          <li key={m.id} className="rounded-xl border border-border p-4">
            <p className="font-semibold">
              {typeof m.title === 'object' ? pickLocalized(m.title, lang) : m.title || 'Module'}
            </p>
            {(m.lessons || []).length ? (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-600">
                {m.lessons.map((l: any) => (
                  <li key={l.id}>
                    {typeof l.title === 'object' ? pickLocalized(l.title, lang) : l.title}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-1 text-sm text-ink-600">Sessions and materials managed in CMS.</p>
            )}
          </li>
        ))}
      </ul>
      {(course.sessions || []).length ? (
        <>
          <h2 className="mt-10 font-heading text-2xl">Live sessions</h2>
          <ul className="mt-4 space-y-2">
            {course.sessions.map((s: any) => (
              <li key={s.id} className="rounded-xl border border-border px-4 py-3 text-sm">
                {typeof s.title === 'object' ? pickLocalized(s.title, lang) : s.title} ·{' '}
                {s.startsAt ? new Date(s.startsAt).toLocaleString(locale) : 'TBA'}
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );
}
