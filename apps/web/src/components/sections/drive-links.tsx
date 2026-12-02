import { getTranslations } from 'next-intl/server';
import { apiGet } from '@/lib/api-client';
import { Button } from '@/components/ui/button';

const DEFAULTS = {
  videosUrl: 'https://drive.google.com/drive/folders/1rU-unIDB5xjXp-TKLZ7TkxkWQLJatXgY',
  documentsUrl: 'https://drive.google.com/drive/folders/1DMiyZuHOyl2BLzyqiDrJzQYZ7J26rVm8',
};

export async function DriveLinks({ locale }: { locale: string }) {
  let links = DEFAULTS;
  try {
    const page = await apiGet<any>('/content/home', locale);
    const section = page?.sections?.find((s: any) => s.key === 'drive_links');
    if (section?.blocks) {
      links = {
        videosUrl: section.blocks.videosUrl || DEFAULTS.videosUrl,
        documentsUrl: section.blocks.documentsUrl || DEFAULTS.documentsUrl,
      };
    }
  } catch {
    /* defaults */
  }
  const t = await getTranslations({ locale, namespace: 'nav' });
  return (
    <section className="mx-auto flex max-w-7xl flex-wrap justify-center gap-4 px-6 py-10 md:px-10">
      <Button asChild variant="saffron" withArrow>
        <a href={links.videosUrl} target="_blank" rel="noreferrer">
          Videos
        </a>
      </Button>
      <Button asChild variant="primary" withArrow>
        <a href={links.documentsUrl} target="_blank" rel="noreferrer">
          Documents
        </a>
      </Button>
      <span className="sr-only">{t('home')}</span>
    </section>
  );
}
