'use client';

import { useEffect, useState } from 'react';
import { getApiClient } from '@/lib/api-client';
import { PortalShell, companyPortalLinks } from '@/components/layout/portal-shell';

export default function Page() {
  const [p, setP] = useState<any>(null);
  useEffect(() => {
    getApiClient()
      .get('/company/profile')
      .then((r) => setP(r.data))
      .catch(() => null);
  }, []);
  return (
    <PortalShell title="Company" links={companyPortalLinks}>
      <h1 className="font-heading text-2xl font-semibold tracking-tight text-ink-900 md:text-3xl">Company profile</h1>
      <pre className="mt-6 overflow-auto rounded-xl border border-border bg-white p-4 text-sm shadow-card font-mono">
        {JSON.stringify(p, null, 2)}
      </pre>
    </PortalShell>
  );
}
