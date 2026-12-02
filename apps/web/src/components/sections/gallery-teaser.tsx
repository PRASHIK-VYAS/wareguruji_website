import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Link } from '@/lib/i18n/routing';
import { SectionHeading } from '@/components/ui/section-heading';
import { apiGet } from '@/lib/api-client';

export async function GalleryTeaser({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: 'gallery' });
  let imgs: Array<{ id: string; url: string; title?: any }> = [];
  try {
    imgs = await apiGet('/gallery', locale);
  } catch {
    imgs = [];
  }
  const fallback = ['/images/schools/school-1.jpg', '/images/schools/school-2.jpg', '/images/schools/school-3.jpg'];
  const list = imgs.length ? imgs.slice(0, 6) : fallback.map((url, i) => ({ id: String(i), url }));
  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
      <div className="flex items-end justify-between gap-4">
        <SectionHeading title={t('title')} />
        <Link href="/gallery" className="text-sm font-semibold text-green-700 hover:text-ink-900">
          See all →
        </Link>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
        {list.map((img) => (
          <div key={img.id} className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image src={img.url} alt="School activity" fill className="object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
