'use client';
import { AdminShell } from '@/features/admin/admin-shell';
export default function Page() {
  return <AdminShell><h1 className="font-heading text-2xl font-semibold tracking-tight">Reports</h1><a className="mt-6 inline-block underline" href={`${process.env.NEXT_PUBLIC_API_URL}/admin/reports/export?format=xlsx`}>Export schools XLSX</a></AdminShell>;
}
