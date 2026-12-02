'use client';

import { useEffect, useState } from 'react';
import { Link } from '@/lib/i18n/routing';
import { getApiClient } from '@/lib/api-client';
import { PortalShell, companyPortalLinks } from '@/components/layout/portal-shell';

export default function Page() {
  const [projects, setProjects] = useState<any[]>([]);
  useEffect(() => {
    getApiClient()
      .get('/company/projects')
      .then((r) => setProjects(r.data as any[]))
      .catch(() => setProjects([]));
  }, []);
  return (
    <PortalShell title="Company" links={companyPortalLinks}>
      <h1 className="font-heading text-2xl font-semibold tracking-tight text-ink-900 md:text-3xl">My CSR projects</h1>
      <ul className="mt-8 space-y-3">
        {projects.map((p) => (
          <li key={p.id} className="rounded-xl border border-border bg-white p-4 shadow-card">
            <Link href={`/company/projects/${p.id}`} className="font-semibold text-green-700">
              {p.title}
            </Link>
            <p className="text-sm text-ink-600">
              {p.school?.name} · {p.currentStage}
            </p>
          </li>
        ))}
      </ul>
    </PortalShell>
  );
}
