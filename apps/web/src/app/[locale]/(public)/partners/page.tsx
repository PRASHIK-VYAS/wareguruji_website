import { setRequestLocale } from 'next-intl/server';
import { PartnersStrip } from '@/components/sections/partners-strip';
import { Link } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/button';
import { GlassPanel } from '@/components/ui/glass-panel';

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <div className="pt-24">
      <PartnersStrip locale={locale} />
      <div className="mx-auto max-w-3xl px-6 pb-20">
        <GlassPanel className="p-8 text-center">
          <p className="text-ink-600">
            CSR partners can find schools, show interest, and track projects. Logos are managed from Admin →
            Partners.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild variant="saffron" withArrow>
              <Link href="/login?mode=register">Show interest / Register</Link>
            </Button>
            <Button asChild variant="outline" withArrow>
              <Link href="/login">Partner login</Link>
            </Button>
            <Button asChild variant="ghost">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}
