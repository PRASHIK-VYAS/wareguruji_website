'use client';

import { Link } from '@/lib/i18n/routing';
import { GlassPanel } from '@/components/ui/glass-panel';

type School = {
  slug: string;
  name: string;
  currentLevel: number;
  district?: { id?: string; name: string };
};

const ADDRESS = 'At Post Jategaon Budruk, Tal. Shirur, Dist. Pune 412208';
const EMBED_SRC =
  'https://www.google.com/maps?q=Jategaon+Budruk,+Shirur,+Pune,+Maharashtra+412208&hl=en&z=13&output=embed';
const OPEN_MAPS =
  'https://www.google.com/maps/search/?api=1&query=Jategaon+Budruk,+Shirur,+Pune,+Maharashtra+412208';

export function MaharashtraMap({ schools }: { schools?: School[] }) {
  const list = schools || [];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="relative overflow-hidden rounded-[1.75rem] border border-border bg-white shadow-sm">
        <a
          href={OPEN_MAPS}
          target="_blank"
          rel="noreferrer"
          className="absolute left-3 top-3 z-10 inline-flex items-center gap-2 rounded-lg border border-border bg-white px-3 py-2 text-xs font-semibold text-ink-800 shadow"
        >
          Open in Maps
          <span aria-hidden>↗</span>
        </a>
        <iframe
          title={ADDRESS}
          src={EMBED_SRC}
          className="h-[360px] w-full border-0 md:h-[420px]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
        <GlassPanel className="absolute bottom-3 left-3 right-3 p-3 text-xs md:left-auto md:right-3 md:max-w-xs">
          <p className="font-semibold text-green-900">Ware Guruji · Mission HQ area</p>
          <p className="mt-1 text-ink-600">{ADDRESS}</p>
        </GlassPanel>
      </div>

      <div className="flex max-h-[420px] flex-col rounded-xl border border-border bg-white shadow-card">
        <div className="border-b border-border px-4 py-3">
          <p className="font-heading text-lg text-ink-900">Mission schools</p>
          <p className="text-xs text-ink-600">{list.length} school(s) on the map journey</p>
        </div>
        <div className="flex-1 space-y-2 overflow-y-auto p-3">
          {list.length === 0 ? (
            <p className="p-2 text-sm text-ink-600">No schools yet — join the mission.</p>
          ) : (
            list.map((s) => (
              <Link
                key={s.slug}
                href={`/schools/${s.slug}`}
                className="block rounded-xl border border-border px-4 py-3 hover:bg-green-100"
              >
                <p className="font-semibold text-ink-900">{s.name}</p>
                <p className="text-xs text-ink-600">
                  {s.district?.name} · Level {s.currentLevel}
                </p>
              </Link>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
