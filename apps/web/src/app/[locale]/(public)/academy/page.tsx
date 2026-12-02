import { setRequestLocale } from 'next-intl/server';
import Image from 'next/image';
import { apiGet } from '@/lib/api-client';
import { Link } from '@/lib/i18n/routing';
import { SectionHeading } from '@/components/ui/section-heading';
import { pickLocalized } from '@wareguruji/shared';
import { Button } from '@/components/ui/button';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lang = locale as 'mr' | 'en' | 'hi';
  let intro = {
    title: 'Training academy',
    body: 'Three tracks for teachers and school leaders — teaching method, syllabus, and school development.',
    imageUrl: '/images/schools/school-3.jpg',
  };
  let courses: any[] = [];
  let sessions: any[] = [];
  try {
    const page = await apiGet<any>('/content/academy', locale);
    const s = page?.sections?.find((x: any) => x.key === 'intro') || page?.sections?.[0];
    if (s?.blocks) {
      if (s.blocks.title) intro.title = pickLocalized(s.blocks.title, lang);
      if (s.blocks.body) intro.body = pickLocalized(s.blocks.body, lang);
      if (s.blocks.imageUrl) intro.imageUrl = s.blocks.imageUrl;
    }
  } catch {}
  try {
    courses = await apiGet('/academy/courses', locale);
  } catch {
    courses = [];
  }
  try {
    sessions = await apiGet('/academy/sessions', locale);
  } catch {
    sessions = [];
  }

  return (
    <div className="pb-20 pt-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2 md:px-10">
        <div>
          <SectionHeading eyebrow="Academy" title={intro.title} />
          <p className="mt-5 text-ink-600 leading-relaxed">{intro.body}</p>
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
          <Image src={intro.imageUrl} alt="" fill className="object-cover" />
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-7xl px-6 md:px-10">
        <h2 className="font-heading text-xl font-semibold">Tracks</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {courses.map((c) => (
            <Link
              key={c.slug}
              href={`/academy/${c.slug}`}
              className="rounded-xl border border-border bg-white p-6 shadow-card transition hover:border-green-700"
            >
              <h3 className="font-heading text-xl">{c.title}</h3>
              <p className="mt-3 text-sm text-ink-600">{c.description}</p>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.14em] text-ink-600">
                {(c.modules || []).length} modules
              </p>
            </Link>
          ))}
        </div>
      </div>

      {sessions.length ? (
        <div className="mx-auto mt-16 max-w-7xl px-6 md:px-10">
          <h2 className="font-heading text-xl font-semibold">Upcoming sessions</h2>
          <ul className="mt-6 space-y-3">
            {sessions.slice(0, 6).map((s) => (
              <li key={s.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-white px-4 py-3">
                <div>
                  <p className="font-semibold">{s.title}</p>
                  <p className="text-xs text-ink-600">
                    {s.course} · {s.location || 'Online'} · {new Date(s.startsAt).toLocaleString(locale)}
                  </p>
                </div>
                <Button asChild variant="outline">
                  <Link href="/academy/teaching-method">View course</Link>
                </Button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
