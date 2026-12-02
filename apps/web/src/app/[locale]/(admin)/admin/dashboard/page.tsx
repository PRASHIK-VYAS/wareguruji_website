'use client';
import { useEffect, useState } from 'react';
import { AdminShell } from '@/features/admin/admin-shell';
import { getApiClient } from '@/lib/api-client';
export default function Page() {
  const [stats, setStats] = useState<any>(null);
  useEffect(() => { getApiClient().get('/admin/stats').then((r) => setStats(r.data)).catch(() => setStats(null)); }, []);
  return (
    <AdminShell>
      <h1 className="font-heading text-2xl font-semibold tracking-tight">Dashboard</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          ['Schools joined', stats?.schoolsJoined],
          ['Districts', stats?.districts],
          ['Waiting review', stats?.waitingReview],
        ].map(([l, v]) => (
          <div key={String(l)} className="rounded-xl border border-border bg-white p-5 shadow-card"><p className="text-sm text-ink-600">{l}</p><p className="font-heading text-3xl font-semibold text-green-700">{v ?? '—'}</p></div>
        ))}
      </div>
    </AdminShell>
  );
}
