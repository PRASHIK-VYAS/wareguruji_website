'use client';
import { useEffect, useState } from 'react';
import { AdminShell } from '@/features/admin/admin-shell';
import { Button } from '@/components/ui/button';
import { getApiClient } from '@/lib/api-client';
export default function Page() {
  const [queue, setQueue] = useState<any[]>([]);
  async function load() {
    const r = await getApiClient().get('/admin/reviews');
    setQueue(r.data as any[]);
  }
  useEffect(() => { load().catch(() => setQueue([])); }, []);
  async function decide(id: string, decision: 'APPROVED' | 'SENT_BACK') {
    await getApiClient().post(`/admin/reviews/${id}/decision`, { decision, comment: decision === 'SENT_BACK' ? 'Please retry uploads' : 'Great work' });
    await load();
  }
  return (
    <AdminShell>
      <h1 className="font-heading text-2xl font-semibold tracking-tight">Review queue</h1>
      <ul className="mt-6 space-y-3">
        {queue.map((item) => (
          <li key={item.id} className="rounded-xl border border-border bg-white p-4 shadow-card">
            <p className="font-semibold">{item.school?.name} · Level {item.level?.number}</p>
            <div className="mt-3 flex gap-2">
              <Button onClick={() => decide(item.id, 'APPROVED')}>Approve</Button>
              <Button variant="outline" onClick={() => decide(item.id, 'SENT_BACK')}>Send back</Button>
            </div>
          </li>
        ))}
        {!queue.length ? <p>No submissions waiting.</p> : null}
      </ul>
    </AdminShell>
  );
}
