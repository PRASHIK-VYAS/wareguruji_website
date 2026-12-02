'use client';
import { useEffect, useState } from 'react';
import { AdminShell } from '@/features/admin/admin-shell';
import { getApiClient } from '@/lib/api-client';
export default function Page() {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => { getApiClient().get('/admin/teachers/star').then((r) => setRows(r.data as any[])).catch(() => []); }, []);
  return <AdminShell><h1 className="font-heading text-2xl font-semibold tracking-tight">Star teachers</h1><ul className="mt-6 space-y-2 text-sm">{rows.map((t) => <li key={t.id}>{t.name} · {t.school?.name}</li>)}</ul></AdminShell>;
}
