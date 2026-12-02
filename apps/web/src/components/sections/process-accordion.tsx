'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Minus, Plus } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Link } from '@/lib/i18n/routing';
import { Button } from '@/components/ui/button';
import { getApiClient } from '@/lib/api-client';
import { GlassPanel } from '@/components/ui/glass-panel';

type Pillar = { key: string; name: string; description: string; progressPercent: number };

export function ProcessAccordion({ locale: localeProp }: { locale: string }) {
  const t = useTranslations('process');
  const locale = useLocale() || localeProp;
  const [open, setOpen] = useState(0);
  const [pillars, setPillars] = useState<Pillar[]>([]);
  const [bars, setBars] = useState<Record<string, number>>({});

  useEffect(() => {
    Promise.all([
      getApiClient(locale).get<Pillar[]>('/pillars'),
      getApiClient(locale).get<any>('/content/home'),
    ])
      .then(([p, home]) => {
        setPillars(p.data || []);
        const section = home.data?.sections?.find((s: any) => s.key === 'pillar_progress');
        const map: Record<string, number> = {};
        for (const b of section?.blocks?.bars || []) map[b.key] = b.percent;
        for (const pillar of p.data || []) {
          if (pillar.progressPercent) map[pillar.key] = pillar.progressPercent;
        }
        setBars(map);
      })
      .catch(() => undefined);
  }, [locale]);

  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:px-10">
      <div>
        <div className="mb-8 flex items-start justify-between gap-4">
          <h2 className="font-heading text-3xl font-semibold tracking-tight text-ink-900 md:text-4xl">{t('title')}</h2>
          <Button asChild variant="outline" withArrow className="shrink-0">
            <Link href="/pillars">{t('cta')}</Link>
          </Button>
        </div>

        <GlassPanel className="mb-8 space-y-3 p-5">
          <p className="text-sm font-semibold text-ink-900">
            Every level has tasks in all five pillars — progress per pillar
          </p>
          {(pillars.length
            ? pillars
            : Object.keys(bars).map((k) => ({ key: k, name: k, description: '', progressPercent: bars[k] }))
          ).map((p) => {
            const pct = bars[p.key] ?? p.progressPercent ?? 0;
            return (
              <div key={p.key}>
                <div className="mb-1 flex justify-between text-xs">
                  <span>{p.name}</span>
                  <span>{pct}%</span>
                </div>
                <div className="h-2.5 rounded-full bg-track">
                  <div className="h-2.5 rounded-full bg-green-700" style={{ width: `${Math.min(100, pct)}%` }} />
                </div>
              </div>
            );
          })}
        </GlassPanel>

        <ul className="space-y-3">
          {pillars.map((item, idx) => {
            const active = open === idx;
            return (
              <li key={item.key} onMouseEnter={() => setOpen(idx)}>
                <button
                  type="button"
                  onClick={() => setOpen(idx)}
                  className={`flex w-full items-start justify-between gap-3 rounded-xl px-4 py-4 text-left transition ${
                    active
                      ? 'bg-ink-900 text-white shadow-soft'
                      : 'bg-white text-ink-900 shadow-card hover:bg-cream-50'
                  }`}
                >
                  <div>
                    <p className="font-heading text-lg">{item.name}</p>
                    {active ? <p className="mt-2 text-sm text-cream-100/70">{item.description}</p> : null}
                  </div>
                  {active ? <Minus className="mt-1 h-5 w-5" /> : <Plus className="mt-1 h-5 w-5" />}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-6 text-sm text-ink-600">10 levels · week-by-week tasks · admin review · badges</p>
      </div>
      <div className="relative min-h-[360px] overflow-hidden rounded-xl shadow-soft">
        <Image src="/images/schools/school-2.jpg" alt="Mission process" fill className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/50 to-transparent" />
      </div>
    </section>
  );
}
