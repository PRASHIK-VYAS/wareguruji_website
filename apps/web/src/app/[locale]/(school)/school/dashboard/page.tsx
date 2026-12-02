'use client';

import { useEffect, useState } from 'react';
import { Link } from '@/lib/i18n/routing';
import { getApiClient } from '@/lib/api-client';
import { PortalShell, schoolPortalLinks } from '@/components/layout/portal-shell';

export default function SchoolDashboard() {
  const [school, setSchool] = useState<any>(null);
  useEffect(() => {
    getApiClient()
      .get('/me/school')
      .then((r) => setSchool(r.data))
      .catch(() => setSchool(null));
  }, []);
  return (
    <PortalShell title="School" links={schoolPortalLinks}>
      <h1 className="font-heading text-2xl font-semibold tracking-tight text-ink-900 md:text-3xl">My school</h1>
      {school ? (
        <div className="mt-6 space-y-4">
          <p className="text-ink-600">
            {school.name} · Level {school.currentLevel}
          </p>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {[
              ['Journey', '/school/journey'],
              ['Assessment', '/school/assessment'],
              ['Resources', '/school/resources'],
              ['ERP · LMS', '/school/erp-lms'],
              ['CSR', '/school/csr'],
            ].map(([label, href]) => (
              <Link
                key={href}
                href={href}
                className="rounded-xl border border-border bg-white p-5 font-semibold text-ink-900 shadow-card transition hover:border-green-700/40"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <p className="mt-4 text-ink-600">Login as a school user to see your dashboard.</p>
      )}
    </PortalShell>
  );
}
