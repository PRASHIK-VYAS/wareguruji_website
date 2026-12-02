'use client';

import { useEffect, useState } from 'react';
import { Link } from '@/lib/i18n/routing';
import { getApiClient } from '@/lib/api-client';
import { PortalShell, schoolPortalLinks } from '@/components/layout/portal-shell';

export default function JourneyPage() {
  const [data, setData] = useState<any>(null);
  useEffect(() => {
    getApiClient().get('/me/journey').then((r) => setData(r.data)).catch(() => setData(null));
  }, []);
  const levels = data?.levels || Array.from({ length: 10 }, (_, i) => ({
    number: i + 1,
    status: i < 3 ? 'APPROVED' : i === 3 ? 'IN_PROGRESS' : 'LOCKED',
    name: `Level ${i + 1}`,
  }));
  return (
    <PortalShell title="School" links={schoolPortalLinks}>
      <h1 className="font-heading text-4xl font-semibold tracking-tight">10-level journey</h1>
      <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
        {levels.map((l: any) => {
          const done = l.status === 'APPROVED';
          const active = l.status === 'IN_PROGRESS';
          const locked = l.status === 'LOCKED';
          return (
            <Link
              key={l.number}
              href={locked ? '#' : `/school/journey/${l.number}`}
              className={`rounded-xl border p-4 text-center shadow-card ${
                done ? 'border-transparent bg-green-700 text-white' :
                active ? 'border-transparent bg-saffron-500 text-white' :
                'border-border bg-white text-ink-600'
              }`}
            >
              <p className="font-heading text-2xl">{l.number}</p>
              <p className="mt-1 text-xs">{done ? 'Completed' : active ? 'In progress' : 'Locked'}</p>
            </Link>
          );
        })}
      </div>
    </PortalShell>
  );
}