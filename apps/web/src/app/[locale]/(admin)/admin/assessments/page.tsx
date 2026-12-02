'use client';
import { useEffect, useState } from 'react';
import { AdminShell } from '@/features/admin/admin-shell';
import { getApiClient } from '@/lib/api-client';
export default function Page() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { getApiClient().get('/admin/assessments/summary').then((r) => setRows(r.data as any[])).catch(() => []); }, []);
  return <AdminShell><h1 className="font-heading text-2xl font-semibold tracking-tight">Assessments</h1><pre className="mt-6 overflow-auto rounded-xl bg-cream-50 p-4 text-xs">{JSON.stringify(rows, null, 2)}</pre></AdminShell>;
}
