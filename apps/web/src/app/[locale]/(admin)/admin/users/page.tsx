'use client';
import { useEffect, useState } from 'react';
import { AdminShell } from '@/features/admin/admin-shell';
import { getApiClient } from '@/lib/api-client';
export default function Page() {
  const [users, setUsers] = useState<any[]>([]);
  useEffect(() => { getApiClient().get('/admin/users').then((r) => setUsers(r.data as any[])).catch(() => []); }, []);
  return <AdminShell><h1 className="font-heading text-2xl font-semibold tracking-tight">Users & roles</h1><ul className="mt-6 space-y-2 text-sm">{users.map((u) => <li key={u.id}>{u.name || u.mobile} · {(u.roles||[]).map((r:any)=>r.role).join(', ')}</li>)}</ul></AdminShell>;
}
