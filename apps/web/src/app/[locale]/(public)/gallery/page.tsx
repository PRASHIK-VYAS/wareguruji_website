'use client';


import { useEffect, useState } from 'react';
import Image from 'next/image';
import { useLocale } from 'next-intl';
import { getApiClient } from '@/lib/api-client';

type Item = { id: string; url: string; theme?: string | null; title?: any };

export default function GalleryPage() {
  const locale = useLocale();
  const [items, setItems] = useState<Item[]>([]);
  const [theme, setTheme] = useState('all');

  useEffect(() => {
    const q = theme === 'all' ? '' : `?theme=${encodeURIComponent(theme)}`;
    getApiClient(locale)
      .get<Item[]>(`/gallery${q}`)
      .then((r) => setItems(r.data || []))
      .catch(() => setItems([]));
  }, [locale, theme]);

  const themes = Array.from(new Set(items.map((i) => i.theme).filter(Boolean))) as string[];

  return (
    <div className="mx-auto max-w-7xl px-6 pb-20 pt-32 md:px-10">
      <h1 className="font-heading text-4xl font-semibold tracking-tight">Gallery</h1>
      <p className="mt-3 text-ink-600">Photos from mission schools — admin moderated with consent.</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setTheme('all')}
          className={`rounded-pill px-3 py-1.5 text-sm font-semibold ${
            theme === 'all' ? 'bg-green-700 text-white' : 'bg-green-100/80 text-green-700'
          }`}
        >
          All
        </button>
        {themes.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTheme(t)}
            className={`rounded-pill px-3 py-1.5 text-sm font-semibold ${
              theme === t ? 'bg-green-700 text-white' : 'bg-green-100/80 text-green-700'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
        {items.map((img) => (
          <div key={img.id} className="relative aspect-[4/3] overflow-hidden rounded-xl">
            <Image src={img.url} alt="" fill className="object-cover" />
          </div>
        ))}
      </div>
      {!items.length ? <p className="mt-8 text-ink-600">No approved images yet.</p> : null}
    </div>
  );
}
