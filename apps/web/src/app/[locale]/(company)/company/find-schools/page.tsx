'use client';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { getApiClient } from '@/lib/api-client';
import { PortalShell, companyPortalLinks } from '@/components/layout/portal-shell';
export default function Page() {
  const [schools, setSchools] = useState<any[]>([]);
  useEffect(() => { getApiClient().get('/company/schools').then((r) => setSchools(r.data as any[])).catch(() => setSchools([])); }, []);
  async function interest(schoolId: string) {
    await getApiClient().post('/company/interests', { schoolId, message: 'Interested via portal' });
    alert('Interest sent to admin');
  }
  return (
    <PortalShell title="Company" links={companyPortalLinks}>
      <h1 className="font-heading text-4xl font-semibold tracking-tight">Find schools</h1>
      <ul className="mt-8 space-y-3">
        {schools.map((s) => (
          <li key={s.id} className="flex items-center justify-between rounded-xl border border-border bg-white p-4 shadow-card">
            <div><p className="font-semibold">{s.name}</p><p className="text-xs text-ink-600">Level {s.currentLevel}</p></div>
            <Button onClick={() => interest(s.id)}>Show interest</Button>
          </li>
        ))}
      </ul>
    </PortalShell>
  );
}