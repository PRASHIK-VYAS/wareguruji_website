'use client';
import { useEffect, useState } from 'react';
import { AdminShell } from '@/features/admin/admin-shell';
import { getApiClient } from '@/lib/api-client';
export default function Page() {
  const [schools, setSchools] = useState<any[]>([]);
  useEffect(() => { getApiClient().get('/admin/schools').then((r) => setSchools(r.data as any[])).catch(() => setSchools([])); }, []);
  return (
    <AdminShell>
      <h1 className="font-heading text-2xl font-semibold tracking-tight">Schools</h1>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead><tr className="text-xs uppercase tracking-[0.14em] text-ink-600"><th className="p-2">Name</th><th>UDISE</th><th>Level</th><th>Status</th></tr></thead>
          <tbody>
            {schools.map((s) => (
              <tr key={s.id} className="border-t border-border/70"><td className="p-2">{s.name}</td><td>{s.udiseCode}</td><td>{s.currentLevel}</td><td>{s.status}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminShell>
  );
}
