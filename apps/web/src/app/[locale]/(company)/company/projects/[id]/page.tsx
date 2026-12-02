'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getApiClient } from '@/lib/api-client';
import { PortalShell, companyPortalLinks } from '@/components/layout/portal-shell';
const STAGES = ['PROPOSAL','APPROVED','FUNDS_RELEASED','WORK_STARTED','MIDWAY_PHOTOS','COMPLETED','REPORT_SENT'];
export default function Page() {
  const { id } = useParams();
  const [p, setP] = useState<any>(null);
  useEffect(() => { getApiClient().get(`/company/projects/${id}`).then((r) => setP(r.data)).catch(() => null); }, [id]);
  if (!p) return <div className="px-6 pt-32">Loading…</div>;
  return (
    <PortalShell title="Company" links={companyPortalLinks}>
      <h1 className="font-heading text-2xl font-semibold tracking-tight">{p.title}</h1>
      <p className="mt-2 text-ink-600">{p.school?.name} · {p.company?.name}</p>
      <ol className="mt-8 space-y-3">
        {STAGES.map((s) => (
          <li key={s} className={`rounded-xl border px-4 py-3 ${p.currentStage === s ? 'border-saffron-500 bg-saffron-100' : 'border-border bg-white'}`}>{s}</li>
        ))}
      </ol>
      <a className="mt-6 inline-block text-green-700 underline" href={`${process.env.NEXT_PUBLIC_API_URL}/company/reports/${id}/pdf`}>Download PDF report</a>
    </PortalShell>
  );
}