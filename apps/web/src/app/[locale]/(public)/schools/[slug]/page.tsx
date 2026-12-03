import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { apiGet } from '@/lib/api-client';
import { SectionHeading } from '@/components/ui/section-heading';
import { Button } from '@/components/ui/button';
import { Link } from '@/lib/i18n/routing';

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
  let school: any = null;
  try {
    school = await apiGet(`/schools/${slug}`, locale);
  } catch {
    school = null;
  }
  if (!school) {
    return <div className="px-6 pb-20 pt-32 text-ink-600">School not found or not public yet.</div>;
  }
  return (
    <div className="mx-auto max-w-4xl px-6 pb-20 pt-32 md:px-10">
      <SectionHeading
        eyebrow={`${school.villageName} · ${school.district}`}
        title={school.name}
      />
      <p className="mt-4 text-ink-600">Level {school.currentLevel} · Students {school.studentCount}</p>
      <div className="mt-8">
        <Button asChild variant="saffron" withArrow>
          <Link href="/partners">Support this school</Link>
        </Button>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {(school.photos || []).map((p: any) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={p.url} src={p.url} alt={p.caption || 'School photo'} className="rounded-xl" />
        ))}
      </div>
    </div>
  );
}
