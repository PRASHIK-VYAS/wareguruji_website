'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { SampleTag } from '@/components/ui/sample-tag';

const QUOTES = [
  {
    text: 'Our village school started changing when teachers and parents worked together on small weekly tasks.',
    name: 'Teacher (placeholder)',
    role: 'Mission school · Sample',
  },
  {
    text: 'The level map made progress visible for our team — one pillar at a time.',
    name: 'Principal (placeholder)',
    role: 'Mission school · Sample',
  },
  {
    text: 'CSR follow-up stages helped us finish the campus work with clear photos and reports.',
    name: 'CSR partner (placeholder)',
    role: 'Company · Sample',
  },
];

export function VoicesCarousel() {
  const t = useTranslations('voices');
  const [i, setI] = useState(0);
  const visible = [QUOTES[i % 3], QUOTES[(i + 1) % 3], QUOTES[(i + 2) % 3]];
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 md:px-10">
      <div className="mb-8 flex items-center justify-between">
        <h2 className="font-heading text-3xl font-semibold tracking-tight">{t('title')}</h2>
        <SampleTag label={t('sample')} />
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {visible.map((q) => (
          <article key={q.text} className="rounded-xl border border-border bg-white p-6 shadow-card">
            <p className="font-heading text-4xl font-semibold text-green-700">“</p>
            <p className="mt-2 text-ink-600">{q.text}</p>
            <div className="mt-6 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-green-100" />
              <div>
                <p className="text-sm font-semibold">{q.name}</p>
                <p className="text-xs text-ink-600">{q.role}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-6 flex gap-2">
        <button
          type="button"
          aria-label="Previous"
          className="rounded-full border border-border bg-white p-2 shadow-card hover:bg-cream-50"
          onClick={() => setI((v) => (v + 2) % 3)}
        >
          <ChevronLeft />
        </button>
        <button
          type="button"
          aria-label="Next"
          className="rounded-full border border-border bg-white p-2 shadow-card hover:bg-cream-50"
          onClick={() => setI((v) => (v + 1) % 3)}
        >
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}
