'use client';

import { useEffect, useState } from 'react';
import { Languages } from 'lucide-react';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from '@/lib/i18n/routing';

const ORDER = ['mr', 'en', 'hi'] as const;
const labels: Record<(typeof ORDER)[number], string> = {
  mr: 'मराठी',
  en: 'English',
  hi: 'हिंदी',
};

export function LanguageSwitch() {
  const locale = useLocale() as (typeof ORDER)[number];
  const router = useRouter();
  const pathname = usePathname();
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(null), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  function cycle() {
    const idx = ORDER.indexOf(locale);
    const next = ORDER[(idx + 1) % ORDER.length];
    setToast(labels[next]);
    router.replace(pathname, { locale: next });
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={cycle}
        aria-label={`Language: ${labels[locale]}. Click to switch`}
        title={labels[locale]}
        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white text-ink-900 shadow-card transition hover:border-green-700/40 hover:bg-cream-50"
      >
        <Languages className="h-4 w-4" />
      </button>
      {toast ? (
        <div
          role="status"
          className="absolute right-0 top-11 z-[60] whitespace-nowrap rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-ink-900 shadow-soft"
        >
          Language: {toast}
        </div>
      ) : null}
    </div>
  );
}
