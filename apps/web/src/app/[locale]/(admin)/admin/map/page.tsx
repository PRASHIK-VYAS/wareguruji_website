'use client';
import { AdminShell } from '@/features/admin/admin-shell';
import { MaharashtraMap } from '@/features/map/maharashtra-map';
import { useEffect, useState } from 'react';
import { getApiClient } from '@/lib/api-client';
export default function Page() {
  const [schools, setSchools] = useState<any[]>([]);
  useEffect(() => { getApiClient().get('/schools').then((r) => setSchools(r.data as any[])).catch(() => []); }, []);
  return <AdminShell><h1 className="mb-4 font-heading text-2xl font-semibold tracking-tight">Map</h1><div className="rounded-xl border border-border bg-white p-4 shadow-card"><MaharashtraMap schools={schools} /></div></AdminShell>;
}
