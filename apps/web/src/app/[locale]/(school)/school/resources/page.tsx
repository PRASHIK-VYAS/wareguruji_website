'use client';

import { useEffect, useState } from 'react';
import { getApiClient } from '@/lib/api-client';
import { PortalShell, schoolPortalLinks } from '@/components/layout/portal-shell';

export default function ResourcesPage() {
  const [items, setItems] = useState<any[]>([]);
  useEffect(() => {
    getApiClient().get('/me/resources').then((r) => setItems(r.data as any[])).catch(() => setItems([]));
  }, []);
  return (
    <PortalShell title="School" links={schoolPortalLinks}>
      <h1 className="font-heading text-4xl font-semibold tracking-tight">Resources & syllabus</h1>
      <ul className="mt-8 space-y-3">
        {items.map((r) => (
          <li key={r.id} className="rounded-xl border border-border bg-white p-4">
            <a href={r.url} className="font-semibold text-green-700">{r.title?.en || r.title?.mr || r.type}</a>
            <p className="text-xs text-ink-600">{r.audience} · {r.language}</p>
          </li>
        ))}
        {!items.length ? <p className="text-ink-600">No resources yet.</p> : null}
      </ul>
    </PortalShell>
  );
}