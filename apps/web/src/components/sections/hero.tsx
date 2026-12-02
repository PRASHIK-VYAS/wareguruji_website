import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/button';
import { apiGet } from '@/lib/api-client';
import { pickLocalized } from '@wareguruji/shared';

type Stats = {
  schoolsJoined: number;
  districts: number;
  studentsReached: number;
  teachersReached: number;
};

export async function Hero({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'hero' });
  const st = await getTranslations({ locale, namespace: 'stats' });
  let stats: Stats = { schoolsJoined: 0, districts: 0, studentsReached: 0, teachersReached: 0 };
  let headline = t('headline');
  let sub = t('sub');
  let imageUrl = '/images/hero/jalindarnagar.jpg';
  const lang = locale as 'mr' | 'en' | 'hi';
  try {
    stats = await apiGet<Stats>('/stats/public', locale);
  } catch {}
  try {
    const page = await apiGet<any>('/content/home', locale);
    const hero = page?.sections?.find((s: any) => s.key === 'hero');
    if (hero?.blocks?.headline) headline = pickLocalized(hero.blocks.headline, lang);
    if (hero?.blocks?.quote) sub = pickLocalized(hero.blocks.quote, lang);
    if (hero?.blocks?.imageUrl) imageUrl = hero.blocks.imageUrl;
  } catch {}

  const items = [
    { label: st('schools'), value: stats.schoolsJoined },
    { label: st('districts'), value: stats.districts },
    { label: st('students'), value: stats.studentsReached },
    { label: st('teachers'), value: stats.teachersReached },
  ];

  return (
    <section className="relative mb-2">
      <div className="relative mx-4 mt-4 overflow-hidden rounded-xl md:mx-6 md:mt-6">
        <div className="relative min-h-[78vh]">
          <Image
            src={imageUrl}
            alt="ZP School Jalindarnagar"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/85 via-ink-900/45 to-ink-900/35" />
          <div className="relative z-10 flex min-h-[78vh] flex-col justify-end px-6 pb-28 pt-32 md:px-12 md:pb-32">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-saffron-300">
              {t('eyebrow')}
            </p>
            <h1 className="max-w-3xl font-heading text-4xl font-semibold leading-tight text-white md:text-6xl">
              {headline}
            </h1>
            <p className="mt-4 max-w-xl text-base text-cream-100/85 md:text-lg">{sub}</p>
            <div className="mt-8">
              <Button asChild variant="saffron" withArrow>
                <Link href="/join">{t('cta')}</Link>
              </Button>
            </div>
          </div>
          <div className="absolute inset-x-4 bottom-4 z-10 grid grid-cols-2 gap-3 md:inset-x-8 md:grid-cols-4">
            {items.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-ink-900/75 px-4 py-3 text-white shadow-card backdrop-blur-md"
              >
                <p className="font-heading text-2xl font-semibold text-saffron-300 md:text-3xl">
                  {item.value}
                </p>
                <p className="text-xs text-green-50 md:text-sm">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
