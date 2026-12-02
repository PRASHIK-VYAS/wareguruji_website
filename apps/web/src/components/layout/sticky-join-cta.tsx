'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/button';

export function StickyJoinCta() {
  const t = useTranslations('nav');
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white/95 p-3 shadow-soft backdrop-blur-md md:hidden">
      <Button asChild variant="saffron" withArrow className="w-full justify-center">
        <Link href="/join">{t('join')}</Link>
      </Button>
    </div>
  );
}
