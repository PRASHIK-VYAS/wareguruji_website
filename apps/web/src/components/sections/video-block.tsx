'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { getApiClient } from '@/lib/api-client';
import { GlassPanel } from '@/components/ui/glass-panel';

type Video = { id: string; youtubeId: string; title: string };

export function VideoBlock({ locale: localeProp }: { locale?: string }) {
  const t = useTranslations('videos');
  const locale = useLocale() || localeProp || 'mr';
  const [videos, setVideos] = useState<Video[]>([]);
  const [active, setActive] = useState(0);
  const [play, setPlay] = useState(false);

  useEffect(() => {
    getApiClient(locale)
      .get<Video[]>('/videos')
      .then((r) => setVideos(r.data || []))
      .catch(() => setVideos([]));
  }, [locale]);

  const current = videos[active];

  function go(delta: number) {
    if (!videos.length) return;
    setPlay(false);
    setActive((i) => (i + delta + videos.length) % videos.length);
  }

  return (
    <section className="mx-auto max-w-5xl px-6 py-16 md:px-10">
      <h2 className="mb-6 text-center font-heading text-3xl font-semibold tracking-tight">{t('title')}</h2>
      <div className="relative">
        {videos.length > 1 ? (
          <>
            <button
              type="button"
              aria-label="Previous video"
              onClick={() => go(-1)}
              className="absolute -left-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white/90 shadow md:-left-5"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next video"
              onClick={() => go(1)}
              className="absolute -right-2 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white/90 shadow md:-right-5"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        ) : null}

        <div className="relative aspect-video overflow-hidden rounded-xl bg-ink-900 shadow-soft">
          {current && play ? (
            <iframe
              className="h-full w-full"
              src={`https://www.youtube.com/embed/${current.youtubeId}?autoplay=1`}
              title={current.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlay(true)}
              className="relative flex h-full w-full flex-col items-center justify-center gap-3 text-white"
              style={{
                backgroundImage: current
                  ? `linear-gradient(rgba(23,22,26,0.55), rgba(23,22,26,0.75)), url(https://img.youtube.com/vi/${current.youtubeId}/hqdefault.jpg)`
                  : undefined,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              <GlassPanel dark className="flex flex-col items-center gap-3 px-6 py-5">
                <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-saffron-500">
                  <Play className="h-7 w-7 fill-white" />
                </span>
                <span className="text-sm font-semibold">{current?.title || t('watch')}</span>
              </GlassPanel>
            </button>
          )}
        </div>
      </div>

      {videos.length > 1 ? (
        <div className="mt-4 flex justify-center gap-2">
          {videos.map((v, i) => (
            <button
              key={v.id}
              type="button"
              aria-label={v.title}
              onClick={() => {
                setActive(i);
                setPlay(false);
              }}
              className={`h-2.5 w-2.5 rounded-full ${i === active ? 'bg-green-700' : 'bg-green-100'}`}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
