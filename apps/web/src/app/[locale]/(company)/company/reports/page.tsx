import { PortalShell, companyPortalLinks } from '@/components/layout/portal-shell';

export default function Page() {
  return (
    <PortalShell title="Company" links={companyPortalLinks}>
      <h1 className="font-heading text-2xl font-semibold tracking-tight text-ink-900 md:text-3xl">Reports</h1>
      <p className="mt-4 text-ink-600">Open a project to download its PDF impact report.</p>
    </PortalShell>
  );
}
