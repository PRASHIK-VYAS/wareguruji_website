'use client';

import { useEffect, useMemo, useState } from 'react';
import { Play } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { getApiClient } from '@/lib/api-client';
import Carousel from '@/components/react-bits/carousel/Carousel';

type Video = { id: string; youtubeId: string; title: string };

function VideoSlide({
  video,
  playing,
  onPlay,
}: {
  video: Video;
  playing: boolean;
  onPlay: () => void;
}) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[inherit] bg-ink-900">
      {playing ? (
        <iframe
          className="h-full w-full"
          src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPlay();
          }}
          className="relative flex h-full w-full flex-col items-center justify-center gap-3 text-white"
          style={{
            backgroundImage: `linear-gradient(rgba(23,22,26,0.45), rgba(23,22,26,0.7)), url(https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-saffron-500 shadow-soft transition group-hover:scale-105">
            <Play className="h-7 w-7 fill-white text-white" />
          </span>
          <span className="max-w-[85%] text-center text-sm font-semibold md:text-base">{video.title}</span>
        </button>
      )}
    </div>
  );
}

export function VideoBlock({ locale: localeProp }: { locale?: string }) {
  const t = useTranslations('videos');
  const locale = useLocale() || localeProp || 'mr';
  const [videos, setVideos] = useState<Video[]>([]);
  const [active, setActive] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);

  useEffect(() => {
    getApiClient(locale)
      .get<Video[]>('/videos')
      .then((r) => setVideos(r.data || []))
      .catch(() => setVideos([]));
  }, [locale]);

  const items = useMemo(
    () =>
      videos.map((video) => (
        <VideoSlide
          key={video.id}
          video={video}
          playing={playingId === video.id && videos[active]?.id === video.id}
          onPlay={() => setPlayingId(video.id)}
        />
      )),
    [videos, playingId, active],
  );

  if (!videos.length) {
    return (
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <h2 className="mb-6 text-center font-heading text-3xl font-semibold tracking-tight">{t('title')}</h2>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-6 py-16 md:px-10">
      <h2 className="mb-8 text-center font-heading text-3xl font-semibold tracking-tight md:text-4xl">{t('title')}</h2>
      <div className="video-carousel mx-auto flex w-full justify-center">
        <Carousel
          items={items}
          baseWidth={1200}
          aspectRatio={16 / 9}
          gap={20}
          radius={16}
          frame={false}
          effect="slide"
          indicator="dots"
          arrows
          loop
          peek={48}
          theme="light"
          className="w-full max-w-7xl"
          onChange={(index) => {
            setActive(index);
            setPlayingId(null);
          }}
        />
      </div>
    </section>
  );
}
