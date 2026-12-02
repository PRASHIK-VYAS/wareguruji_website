import { PortalShell, schoolPortalLinks } from '@/components/layout/portal-shell';

export default function ErpLmsPage() {
  return (
    <PortalShell title="School" links={schoolPortalLinks}>
      <h1 className="font-heading text-2xl font-semibold tracking-tight text-ink-900 md:text-3xl">ERP · LMS</h1>
      <p className="mt-3 text-ink-600">Single sign-on tiles for future apps (shared cookie session).</p>
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <a
          href="https://erp.wareguruji.com"
          className="rounded-xl border border-border bg-white p-8 shadow-card transition hover:border-green-700/40"
        >
          <h2 className="font-heading text-2xl">School ERP</h2>
          <p className="mt-2 text-sm text-ink-600">erp.wareguruji.com</p>
        </a>
        <a
          href="https://learn.wareguruji.com"
          className="rounded-xl border border-border bg-white p-8 shadow-card transition hover:border-green-700/40"
        >
          <h2 className="font-heading text-2xl">Learning LMS</h2>
          <p className="mt-2 text-sm text-ink-600">learn.wareguruji.com</p>
        </a>
      </div>
    </PortalShell>
  );
}
